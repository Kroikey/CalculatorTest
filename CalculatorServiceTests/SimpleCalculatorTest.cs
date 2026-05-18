using CalculatorInterfaces;
using CalculatorServices;

namespace CalculatorServiceTests
{
    public class SimpleCalculatorTest
    {
        public SimpleCalculatorTest()
        {
            _calculator = new SimpleCalculatorService();
        }

        private readonly ISimpleCalculator _calculator;

        [Theory(DisplayName = "Int Add: Returns correct sum for various inputs")]
        [InlineData(5, 3, 8)]
        [InlineData(-5, -3, -8)]
        [InlineData(5, -3, 2)]
        [InlineData(-5, 3, -2)]
        [InlineData(7, 0, 7)]
        [InlineData(0, 7, 7)]
        [InlineData(0, 0, 0)]
        [InlineData(int.MaxValue - 1, 1, int.MaxValue)]
        [InlineData(int.MinValue + 1, -1, int.MinValue)]
        public void Add_Int_Test(int start, int amount, int expected)
        {
            int actual = _calculator.Add(start, amount);
            Assert.Equal(expected, actual);
        }

        [Theory(DisplayName = "Int Subtract: Returns correct difference for various inputs")]
        [InlineData(5, 3, 2)]
        [InlineData(3, 5, -2)]
        [InlineData(-5, -3, -2)]
        [InlineData(-3, -5, 2)]
        [InlineData(5, -3, 8)]
        [InlineData(-5, 3, -8)]
        [InlineData(7, 0, 7)]
        [InlineData(0, 7, -7)]
        [InlineData(0, 0, 0)]
        [InlineData(int.MaxValue, 1, int.MaxValue - 1)] 
        [InlineData(int.MinValue, -1, int.MinValue + 1)]
        public void Subtract_Int_Test(int start, int amount, int expected)
        {
            int actual = _calculator.Subtract(start, amount);
            Assert.Equal(expected, actual);
        }

        [Theory(DisplayName = "Decimal Add: Returns correct sum for various inputs including precision")]
        [InlineData(5.5, 3.2, 8.7)]
        [InlineData(-5.5, -3.2, -8.7)]
        [InlineData(5.5, -3.2, 2.3)]
        [InlineData(-5.5, 3.2, -2.3)]
        [InlineData(7.1, 0.0, 7.1)]
        [InlineData(0.0, 7.1, 7.1)]
        [InlineData(0.0, 0.0, 0.0)]
        [InlineData(123.456, 789.012, 912.468)]
        public void Add_Decimal_Test(decimal start, decimal amount, decimal expected)
        {
            decimal actual = _calculator.Add(start, amount);
            Assert.Equal(expected, actual);
        }

        [Theory(DisplayName = "Decimal Subtract: Returns correct difference for various inputs including precision")]
        [InlineData(5.5, 3.2, 2.3)]
        [InlineData(3.2, 5.5, -2.3)]
        [InlineData(-5.5, -3.2, -2.3)]
        [InlineData(-3.2, -5.5, 2.3)]
        [InlineData(5.5, -3.2, 8.7)]
        [InlineData(-5.5, 3.2, -8.7)]
        [InlineData(7.1, 0.0, 7.1)]
        [InlineData(0.0, 7.1, -7.1)]
        [InlineData(0.0, 0.0, 0.0)]
        [InlineData(123.456, 789.012, -665.556)]
        public void Subtract_Decimal_Test(decimal start, decimal amount, decimal expected)
        {
            decimal actual = _calculator.Subtract(start, amount);
            Assert.Equal(expected, actual);
        }
    }
}
