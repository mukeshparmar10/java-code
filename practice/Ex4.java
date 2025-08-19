class Ex4
{
	// this is example of conditional statement
	public static void main(String args[])
	{		
		int no1 = 75;
		int no2 = 55;
		int no3 = 85;
		int math = 85;
		int sci = 78;
		int eng = 8;
		float per = (float)88.7;

		if(no1>no2)
		{
			System.out.println(no1 + " is big!");
		}
		else
		{
			System.out.println(no2 + " is big!");
		}

		if(no1>no2)
		{
			if(no1>no3)
			{
				System.out.println(no1 + " is big!");
			}
			else
			{
				System.out.println(no3 + " is big!");
			}
		}
		else
		{
			if(no2>no3)
			{
				System.out.println(no2 + " is big!");
			}
			else
			{
				System.out.println(no3 + " is big!");
			}
		}
		
		if(math>=35 && sci>=35 && eng>=35)
		{
			System.out.println("Your result is Pass!");
		}
		else
		{
			System.out.println("Your result is fail!");
		}
		
		if(per>=70)
		{
			System.out.println("Distinction");
		}
		else if(per>=60)
		{
			System.out.println("First Class");
		}
		else if(per>=50)
		{
			System.out.println("Second Class");
		}
		else if(per>=35)
		{
			System.out.println("Pass Class");
		}
		else
		{
			System.out.println("Fail");
		}		
	}
}