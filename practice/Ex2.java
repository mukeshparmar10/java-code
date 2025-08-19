class Ex2
{
	// this is example of command line arguments...
	public static void main(String args[])
	{
		int no1 = Integer.parseInt(args[0]);
		int no2 = Integer.parseInt(args[1]);

		System.out.println("Addition is : " + (no1+no2));
		System.out.println("Subtraction is : " + (no1-no2));
		System.out.println("Multiplication is : " + (no1*no2));
		System.out.println("Division is : " + (no1/no2));
	}
}