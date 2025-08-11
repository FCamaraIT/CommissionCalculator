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
            if (calculationRequest == null)
                return BadRequest("Invalid request");

            var fcamaraLocalCommission = 0.20m * calculationRequest.LocalSalesCount * calculationRequest.AverageSaleAmount;
            var fcamaraForeignCommission = 0.35m * calculationRequest.ForeignSalesCount * calculationRequest.AverageSaleAmount;
            var fcamaraTotalCommission = fcamaraLocalCommission + fcamaraForeignCommission;

            var competitorLocalCommission = 0.02m * calculationRequest.LocalSalesCount * calculationRequest.AverageSaleAmount;
            var competitorForeignCommission = 0.0755m * calculationRequest.ForeignSalesCount * calculationRequest.AverageSaleAmount;
            var competitorTotalCommission = competitorLocalCommission + competitorForeignCommission;

            return Ok(new CommissionCalculationResponse() { 
                FCamaraCommissionAmount = fcamaraTotalCommission,
                CompetitorCommissionAmount = competitorTotalCommission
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
