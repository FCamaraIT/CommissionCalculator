using System.ComponentModel.DataAnnotations;

namespace FCamara.CommissionCalculator.Models;

public class CommissionCalculationRequest
{
    [Range(0, int.MaxValue, ErrorMessage = "Local sales count must be non-negative")]
    public int LocalSalesCount { get; set; }

    [Range(0, int.MaxValue, ErrorMessage = "Foreign sales count must be non-negative")]
    public int ForeignSalesCount { get; set; }

    [Range(0, double.MaxValue, ErrorMessage = "Average sale amount must be non-negative")]
    public decimal AverageSaleAmount { get; set; }
}

public class CommissionCalculationResponse
{
    public decimal FCamaraCommissionAmount { get; set; }
    public decimal CompetitorCommissionAmount { get; set; }
} 