using CalculatorInterfaces;
using Microsoft.AspNetCore.Mvc;
using System.ComponentModel;

namespace CalculatorAPI.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class SimpleCalculatorController : ControllerBase
    {
        private readonly ISimpleCalculator _simpleCalculator;
        public SimpleCalculatorController(ISimpleCalculator simpleCalculator)
        {
            _simpleCalculator = simpleCalculator;
        }

        [HttpGet(Name = "GetSum")]
        public decimal GetSum(decimal start, decimal adjustment)
        {
            if (adjustment >= 0)
                return _simpleCalculator.Add(start, adjustment); //Form of the request is debateable. There is no need for me to even use subtract if I'm using a single endpoint here.
            else
                return _simpleCalculator.Subtract(start, adjustment * -1);
        }
    }
}

