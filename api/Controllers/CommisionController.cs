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
            {
                return BadRequest("Invalid request data.");
            }

            if (calculationRequest.LocalSalesCount < 0)
            {
                return BadRequest("Local sales count must be non-negative.");
            }

            if (calculationRequest.ForeignSalesCount < 0)
            {
                return BadRequest("Foreign sales count must be non-negative.");
            }

            if (calculationRequest.AverageSaleAmount <= 0)
            {
                return BadRequest("Average sale amount must be positive.");
            }

            var localSalesAmount = calculationRequest.LocalSalesCount * calculationRequest.AverageSaleAmount;
            var foreignSalesAmount = calculationRequest.ForeignSalesCount * calculationRequest.AverageSaleAmount;

            var fCamaraCommissionAmount = 0.2m * localSalesAmount + 0.35m * foreignSalesAmount;
            var competitorCommissionAmount = 0.02m * localSalesAmount + 0.0755m * foreignSalesAmount;

            return Ok(new CommissionCalculationResponse() { 
                FCamaraCommissionAmount = decimal.Round(fCamaraCommissionAmount, 2, MidpointRounding.AwayFromZero),
                CompetitorCommissionAmount = decimal.Round(competitorCommissionAmount, 2, MidpointRounding.AwayFromZero)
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
