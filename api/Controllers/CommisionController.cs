using Microsoft.AspNetCore.Mvc;

namespace FCamara.CommissionCalculator.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class CommisionController : ControllerBase
    {
        [ProducesResponseType(typeof(CommissionCalculationResponse), 200)]
        [HttpPost]
        public IActionResult Calculate(CommissionCalculationRequest calculationRequest)
        {
            // FCamara commission rates
            const decimal FCamaraLocalRate = 0.20m;
            const decimal FCamaraForeignRate = 0.35m;

            // Competitor commission rates
            const decimal CompetitorLocalRate = 0.02m;
            const decimal CompetitorForeignRate = 0.0755m;

            decimal fCamaraLocalCommission = FCamaraLocalRate * calculationRequest.LocalSalesCount * calculationRequest.AverageSaleAmount;
            decimal fCamaraForeignCommission = FCamaraForeignRate * calculationRequest.ForeignSalesCount * calculationRequest.AverageSaleAmount;
            decimal competitorLocalCommission = CompetitorLocalRate * calculationRequest.LocalSalesCount * calculationRequest.AverageSaleAmount;
            decimal competitorForeignCommission = CompetitorForeignRate * calculationRequest.ForeignSalesCount * calculationRequest.AverageSaleAmount;

            decimal fCamaraTotal = fCamaraLocalCommission + fCamaraForeignCommission;
            decimal competitorTotal = competitorLocalCommission + competitorForeignCommission;

            return Ok(new CommissionCalculationResponse()
            {
                FCamaraCommissionAmount = fCamaraTotal,
                CompetitorCommissionAmount = competitorTotal
            });
        }
    }

    public class CommissionCalculationRequest
    {
        public int LocalSalesCount { get; set; }
        public int ForeignSalesCount { get; set; }
        public decimal AverageSaleAmount { get; set; }
    }

    public class CommissionCalculationResponse
    {
        public decimal FCamaraCommissionAmount { get; set; }

        public decimal CompetitorCommissionAmount { get; set; }
    }
}
