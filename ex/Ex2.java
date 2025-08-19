package ex;
class A
{
	void dispA()
	{
		System.out.println("Class A");
	}
}

interface B
{
	void dispB();
}

interface B1
{
	void dispB1();
}

class C extends A implements B,B1
{
	public void dispB()
	{
		System.out.println("Class B");
	}
	public void dispB1()
	{
		System.out.println("Class B1");
	}
	void dispC()
	{
		System.out.println("Class C");
	}
}
class Ex2
{
	public static void main(String args[])
	{
		int no[]=new int[5];
		C c=new C();
		no[0]=11;
		no[1]=22;
		no[2]=33;
		no[3]=44;
		no[4]=55;
		for(int i=0;i<5;i++)
		{
			System.out.println(no[i]);
		}
		c.dispA();
		c.dispB();
		c.dispB1();
		c.dispC();		
	}
}