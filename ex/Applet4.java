import java.applet.*;
import java.awt.*;
import java.awt.event.*;

/*
<applet code="Applet.class" width=300 height=300>
</applet> 
*/

public class Applet4 extends Applet implements ActionListener
{
	Button btn;
	public void init()
	{
		btn=new Button("OK");
		btn.addActionListener(this);
		add(btn);
	}

	/*public void paint(Graphics g)
	{
	   for(int i = 1; i <= 10; i ++)
		{
			g.drawString(String.valueOf(i), 100, 100 + (i * 15));
		}
	}*/

	public void actionPerformed(ActionEvent ae)
	{
		//repaint();
	}
	
}