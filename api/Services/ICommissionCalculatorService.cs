using FCamara.CommissionCalculator.Models;

namespace FCamara.CommissionCalculator.Services;

public interface ICommissionCalculatorService
{
    CommissionCalculationResponse CalculateCommission(CommissionCalculationRequest request);
} 