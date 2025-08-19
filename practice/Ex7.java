class Ex7
{
	public Ex7()
	{
		System.out.println("Constructor");
	}
	
	public static void main(String args[])
	{
		Ex7 ex7 = new Ex7();
		A a = new A();
		String color[] = {"red","green","blue"};
		System.out.println("Java!!!");
		System.out.println(add(5,5));
		System.out.println(ex7.sub(5,5));
		System.out.println(a.square(5));

		for(String c:color)
		{
			System.out.println(c);
		}
	}
	
	public static int add(int n1,int n2)
	{
		return n1+n2;
	}
	
	public int sub(int n1,int n2)
	{
		return n1-n2;
	}
}