import java.applet.*;
import java.awt.*;
/* 
<applet code="Applet1.class" width="300" height="300"></applet> 
*/  
public class Applet1 extends Applet
{
	Button btn;
	TextField txt;
	Label lbl;
	public void init()
	{
		btn=new Button("OK");
		txt=new TextField(20);
		lbl=new Label("Name:");
		add(lbl);		
		add(txt);
		add(btn);
	}
	public void paint(Graphics g)
	{
		//g.drawString("Hello",10,10);
	}
}