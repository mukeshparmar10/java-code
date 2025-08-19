package ex;
class A extends Thread
{
	public void run()
	{
		try
		{
			for(int i=1;i<=10;i++)
			{
				System.out.println(i + " from class A");
				Thread.sleep(1000);
			}
		}
		catch(Exception e)
		{}
	}
}
class B extends Thread
{
	public void run()
	{
		try
		{
			for(int i=11;i<=20;i++)
			{
				System.out.println(i + " from class B");
				Thread.sleep(1000);
			}
		}
		catch(Exception e)
		{}
	}
}
class Ex3
{
	public static void main(String args[])
	{
		A a=new A();
		B b=new B();
		a.start();
		b.start();
	}
}