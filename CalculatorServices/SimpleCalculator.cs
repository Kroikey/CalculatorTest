using CalculatorInterfaces;

namespace CalculatorServices
{
    public class SimpleCalculatorService : ISimpleCalculator
    {
        public int Add(int start, int amount)
        {
            return start + amount;
        }

        public int Subtract(int start, int amount)
        {
            return start - amount;
        }

        public decimal Add(decimal start, decimal amount)
        {
            return start + amount;
        }

        public decimal Subtract(decimal start, decimal amount)
        {
            return start - amount;
        }
    }
}
