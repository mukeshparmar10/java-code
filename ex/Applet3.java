import java.applet.*;
import java.awt.*;
import java.awt.event.*;
/*
	<applet code="Applet3.class" width="300" height="300"></applet>
*/

public class Applet3 extends Applet implements ActionListener
{	
		Label lbl;
		TextField txt;
		Button btn;
		int no;
		public void init()
		{			
			lbl = new Label("No:");
			txt = new TextField(20);
			btn = new Button("OK");
			btn.addActionListener(this);
			
			add(lbl);
			add(txt);
			add(btn);
		}		
		
		public void actionPerformed(ActionEvent ae)
		{
			no = Integer.parseInt(txt.getText());			
		}
}