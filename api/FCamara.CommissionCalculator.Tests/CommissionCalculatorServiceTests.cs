using FCamara.CommissionCalculator.Services;
using FCamara.CommissionCalculator.Models;

namespace FCamara.CommissionCalculator.Tests;

public class CommissionCalculatorServiceTests
{
    private readonly CommissionCalculatorService _service;

    public CommissionCalculatorServiceTests()
    {
        _service = new CommissionCalculatorService();
    }

    [Fact]
    public void CalculateCommission_WithValidInput_ReturnsCorrectFCamaraCommission()
    {
        // Arrange
        var request = new CommissionCalculationRequest
        {
            LocalSalesCount = 10,
            ForeignSalesCount = 10,
            AverageSaleAmount = 100
        };

        // Act
        var result = _service.CalculateCommission(request);

        // Assert
        Assert.Equal(550m, result.FCamaraCommissionAmount);
    }

    [Fact]
    public void CalculateCommission_WithValidInput_ReturnsCorrectCompetitorCommission()
    {
        // Arrange
        var request = new CommissionCalculationRequest
        {
            LocalSalesCount = 10,
            ForeignSalesCount = 10,
            AverageSaleAmount = 100
        };

        // Act
        var result = _service.CalculateCommission(request);

        // Assert
        Assert.Equal(95.5m, result.CompetitorCommissionAmount);
    }

    [Fact]
    public void CalculateCommission_WithZeroLocalSales_CalculatesOnlyForeignSales()
    {
        // Arrange
        var request = new CommissionCalculationRequest
        {
            LocalSalesCount = 0,
            ForeignSalesCount = 5,
            AverageSaleAmount = 200
        };

        // Act
        var result = _service.CalculateCommission(request);

        // Assert - Only foreign sales commission
        // FCamara: 35% * 5 * 200 = 350
        Assert.Equal(350m, result.FCamaraCommissionAmount);
        // Competitor: 7.55% * 5 * 200 = 75.5
        Assert.Equal(75.5m, result.CompetitorCommissionAmount);
    }

    [Fact]
    public void CalculateCommission_WithZeroForeignSales_CalculatesOnlyLocalSales()
    {
        // Arrange
        var request = new CommissionCalculationRequest
        {
            LocalSalesCount = 8,
            ForeignSalesCount = 0,
            AverageSaleAmount = 150
        };

        // Act
        var result = _service.CalculateCommission(request);

        // Assert - Only local sales commission
        // FCamara: 20% * 8 * 150 = 240
        Assert.Equal(240m, result.FCamaraCommissionAmount);
        // Competitor: 2% * 8 * 150 = 24
        Assert.Equal(24m, result.CompetitorCommissionAmount);
    }

    [Fact]
    public void CalculateCommission_WithZeroSales_ReturnsZeroCommission()
    {
        // Arrange
        var request = new CommissionCalculationRequest
        {
            LocalSalesCount = 0,
            ForeignSalesCount = 0,
            AverageSaleAmount = 100
        };

        // Act
        var result = _service.CalculateCommission(request);

        // Assert
        Assert.Equal(0m, result.FCamaraCommissionAmount);
        Assert.Equal(0m, result.CompetitorCommissionAmount);
    }

    [Fact]
    public void CalculateCommission_WithDecimalAverageAmount_HandlesDecimalPrecision()
    {
        // Arrange
        var request = new CommissionCalculationRequest
        {
            LocalSalesCount = 1,
            ForeignSalesCount = 1,
            AverageSaleAmount = 99.99m
        };

        // Act
        var result = _service.CalculateCommission(request);

        // Assert
        // FCamara: (20% * 1 * 99.99) + (35% * 1 * 99.99) = 19.998 + 34.9965 = 54.9945
        Assert.Equal(54.9945m, result.FCamaraCommissionAmount);
        // Competitor: (2% * 1 * 99.99) + (7.55% * 1 * 99.99) = 1.9998 + 7.549245 = 9.549045
        Assert.Equal(9.549045m, result.CompetitorCommissionAmount);
    }

    [Theory]
    [InlineData(-1, 5, 100)]
    [InlineData(5, -1, 100)]
    [InlineData(5, 5, -100)]
    public void CalculateCommission_WithNegativeValues_ThrowsArgumentException(int localSales, int foreignSales, decimal averageAmount)
    {
        // Arrange
        var request = new CommissionCalculationRequest
        {
            LocalSalesCount = localSales,
            ForeignSalesCount = foreignSales,
            AverageSaleAmount = averageAmount
        };

        // Act & Assert
        Assert.Throws<ArgumentException>(() => _service.CalculateCommission(request));
    }

    [Fact]
    public void CalculateCommission_WithNullRequest_ThrowsArgumentNullException()
    {
        // Act & Assert
        Assert.Throws<ArgumentNullException>(() => _service.CalculateCommission(null!));
    }
} 