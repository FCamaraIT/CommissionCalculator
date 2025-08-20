using Microsoft.AspNetCore.Mvc;

namespace FCamara.CommissionCalculator.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class CommisionController : ControllerBase
    {
        private const decimal FCAMARA_LOCAL_COMMISSION_RATE = 0.20m;
        private const decimal FCAMARA_FOREIGN_COMMISSION_RATE = 0.35m;
        private const decimal COMPETITOR_LOCAL_COMMISSION_RATE = 0.02m;
        private const decimal COMPETITOR_FOREIGN_COMMISSION_RATE = 0.0755m;

        [ProducesResponseType(typeof(CommissionCalculationResponse), 200)]
        [HttpPost]
        public IActionResult Calculate(CommissionCalculationRequest calculationRequest)
        {
            if (calculationRequest.LocalSalesCount < 0 || calculationRequest.ForeignSalesCount < 0)
                {
                    return BadRequest("Sales counts cannot be negative");
                }

            if (calculationRequest.AverageSaleAmount < 0)
                {
                    return BadRequest("Average sale amount cannot be negative");
                }

            var fCamaraLocalCommission = FCAMARA_LOCAL_COMMISSION_RATE * 
                calculationRequest.LocalSalesCount * 
                calculationRequest.AverageSaleAmount;
            
            var fCamaraForeignCommission = FCAMARA_FOREIGN_COMMISSION_RATE * 
                calculationRequest.ForeignSalesCount * 
                calculationRequest.AverageSaleAmount;
            
            var totalFCamaraCommission = fCamaraLocalCommission + fCamaraForeignCommission;

            var competitorLocalCommission = COMPETITOR_LOCAL_COMMISSION_RATE * 
                calculationRequest.LocalSalesCount * 
                calculationRequest.AverageSaleAmount;
            
            var competitorForeignCommission = COMPETITOR_FOREIGN_COMMISSION_RATE * 
                calculationRequest.ForeignSalesCount * 
                calculationRequest.AverageSaleAmount;
            
            var totalCompetitorCommission = competitorLocalCommission + competitorForeignCommission;

            return Ok(new CommissionCalculationResponse
            {
                FCamaraCommissionAmount = totalFCamaraCommission,
                CompetitorCommissionAmount = totalCompetitorCommission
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
