class AA
{	
	public AA()
	{		
		System.out.println("Class AA Constructor");
	}
	
	public int square(int n)
	{
		return n*n;
	}
}
class A extends AA
{
	public A()
	{
		System.out.println("Class A Constructor");
	}
}