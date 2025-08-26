using Microsoft.AspNetCore.Mvc;
using FCamara.CommissionCalculator.Models;
using FCamara.CommissionCalculator.Services;

namespace FCamara.CommissionCalculator.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class CommisionController : ControllerBase
    {
        private readonly ICommissionCalculatorService _commissionCalculatorService;

        public CommisionController(ICommissionCalculatorService commissionCalculatorService)
        {
            _commissionCalculatorService = commissionCalculatorService;
        }

        [ProducesResponseType(typeof(CommissionCalculationResponse), 200)]
        [ProducesResponseType(400)]
        [ProducesResponseType(500)]
        [HttpPost]
        public IActionResult Calculate([FromBody] CommissionCalculationRequest calculationRequest)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest(ModelState);
                }

                var result = _commissionCalculatorService.CalculateCommission(calculationRequest);
                return Ok(result);
            }
            catch (ArgumentException ex)
            {
                return BadRequest(ex.Message);
            }
            catch (Exception ex)
            {
                // Log the exception here in a real application
                return StatusCode(500, "An error occurred while calculating the commission");
            }
        }
    }
}
