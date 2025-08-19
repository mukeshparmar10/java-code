import java.util.*;
class Ex3
{
	// this is example of scanner and input
	public static void main(String args[])
	{
		Scanner sc=new Scanner(System.in);
		System.out.println("Enter No1:");
		int no1 = sc.nextInt();
		System.out.println("Enter No2:");
		int no2 = sc.nextInt();

		System.out.println("Addition is : " + (no1+no2));
		System.out.println("Subtraction is : " + (no1-no2));
		System.out.println("Multiplication is : " + (no1*no2));
		System.out.println("Division is : " + (no1/no2));
	}
}