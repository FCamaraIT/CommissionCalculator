using FCamara.CommissionCalculator.Models;

namespace FCamara.CommissionCalculator.Services;

public class CommissionCalculatorService : ICommissionCalculatorService
{
    // FCamara commission rates
    private const decimal FCAMARA_LOCAL_COMMISSION_RATE = 0.20m; // 20%
    private const decimal FCAMARA_FOREIGN_COMMISSION_RATE = 0.35m; // 35%

    // Competitor commission rates
    private const decimal COMPETITOR_LOCAL_COMMISSION_RATE = 0.02m; // 2%
    private const decimal COMPETITOR_FOREIGN_COMMISSION_RATE = 0.0755m; // 7.55%

    public CommissionCalculationResponse CalculateCommission(CommissionCalculationRequest request)
    {
        if (request == null)
            throw new ArgumentNullException(nameof(request));

        ValidateRequest(request);

        var fcamaraCommission = CalculateFCamaraCommission(request);
        var competitorCommission = CalculateCompetitorCommission(request);

        return new CommissionCalculationResponse
        {
            FCamaraCommissionAmount = fcamaraCommission,
            CompetitorCommissionAmount = competitorCommission
        };
    }

    private void ValidateRequest(CommissionCalculationRequest request)
    {
        if (request.LocalSalesCount < 0)
            throw new ArgumentException("Local sales count cannot be negative", nameof(request.LocalSalesCount));

        if (request.ForeignSalesCount < 0)
            throw new ArgumentException("Foreign sales count cannot be negative", nameof(request.ForeignSalesCount));

        if (request.AverageSaleAmount < 0)
            throw new ArgumentException("Average sale amount cannot be negative", nameof(request.AverageSaleAmount));
    }

    private decimal CalculateFCamaraCommission(CommissionCalculationRequest request)
    {
        var localCommission = FCAMARA_LOCAL_COMMISSION_RATE * request.LocalSalesCount * request.AverageSaleAmount;
        var foreignCommission = FCAMARA_FOREIGN_COMMISSION_RATE * request.ForeignSalesCount * request.AverageSaleAmount;

        return localCommission + foreignCommission;
    }

    private decimal CalculateCompetitorCommission(CommissionCalculationRequest request)
    {
        var localCommission = COMPETITOR_LOCAL_COMMISSION_RATE * request.LocalSalesCount * request.AverageSaleAmount;
        var foreignCommission = COMPETITOR_FOREIGN_COMMISSION_RATE * request.ForeignSalesCount * request.AverageSaleAmount;

        return localCommission + foreignCommission;
    }
} 