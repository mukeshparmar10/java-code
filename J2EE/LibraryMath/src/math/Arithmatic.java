package math;
public class Arithmatic
{
    public Arithmatic()
    {
    }
    
    public double sum(double n1,double n2)
    {
        return n1+n2;
    }
    
    public double subtract(double n1,double n2)
    {
        return n1-n2;
    }
    
    public double multiply(double n1,double n2)
    {
        return n1*n2;
    }
    
    public double divide(double n1,double n2)
    {
        if(n2==0)
        {
            return 0;
        }
        else
        {
            return n1/n2;
        }
    }    
}
