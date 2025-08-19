package math;
public class Statistics 
{
    public Statistics()
    {
    
    }
    
    public double square(double n)
    {
        return n*n;
    }
    
    public double cube(double n)
    {
        return n*n*n;
    }
    
    public double power(double n1, double n2)
    {
        double ans=1;
        double i;
        for(i=1;i<=n2;i++)
        {
            ans = ans*n1;
        }
        
        return ans;
    }
}
