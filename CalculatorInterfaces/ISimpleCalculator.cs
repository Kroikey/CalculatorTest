namespace CalculatorInterfaces
{
    public interface ISimpleCalculator
    {
        int Add(int start, int amount);
        int Subtract(int start, int amount);

        //support for decimal precision
        decimal Add(decimal start, decimal amount);
        decimal Subtract(decimal start, decimal amount);
    }
}
