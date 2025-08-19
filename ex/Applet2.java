import java.applet.*;
import java.awt.*;
/*
<applet code="Applet2.class" width="500" height="500"></applet>
*/
public class Applet2 extends Applet
{
	 int count,i;  
	public void init()
	{
		 this.count=20;
    	}

	public void paint(Graphics g)
	{
		for(i=1;i<=10;i++)
		{
			g.drawString(i+ " x 10 = " +i*10,150,count);
			count=count+20;
		}   
	}
}