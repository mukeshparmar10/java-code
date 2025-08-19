class Ex6
{
	// this is example of loop statement
	public static void main(String args[])
	{
		int i,no=19;
		for(i=1;i<=10;i++)
		{
			System.out.println(i);
		}
		
		for(i=10;i>=1;i--)
		{
			System.out.println(i);
		}
		
		for(i=1;i<=10;i++)
		{
			System.out.println(no + " x " + i + " = " + no*i);
		}
		
		i=1;
		while(i<=10)
		{
			System.out.println(i);
			i = i + 1;
		}
		
		i=5;
		do
		{
			System.out.println(i);
			i++;
		}
		while(i<=15);
	}
	
}