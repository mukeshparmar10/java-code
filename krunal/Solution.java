import java.util.Calendar;
import java.util.*;
import java.text.SimpleDateFormat;  
class Solution
{
	public static void main(String args[])
	{		
		MyDate md = new MyDate(args[0]);		
		System.out.println("Date : " + md.toString(Integer.parseInt(args[1])));
		System.out.println("Day of Year : " + md.getDayOfYear());
		System.out.println("Day of Week : " + md.getDayOfWeek());
		System.out.println("Is Leap Year : " + md.isALeapYear());
	}
}

class MyDate
{
	int month,day,year,dayOfTheYear,dayOfTheWeek;
	boolean isALeapYear;
	String date;
	public MyDate()
	{
		this.month = 0;
		this.day = 0;
		this.year = 0;
		this.dayOfTheYear = 0;
		this.dayOfTheWeek = 0;
		this.isALeapYear = false;
		this.date = "";
	}
	
	public MyDate(String dt)
	{
		this.date = dt;
		
		if(isDateValid()==false)		
		{
			System.out.println("Invalid Date! Must be MM/DD/YYYY format");
		}
		else
		{
			setDate();
		}			
	}
	
	public void setDate()
	{
		if(isDateValid())
		{
			String[] dateParts = null;
			dateParts = this.date.split("/");
			this.day = Integer.parseInt(dateParts[0]);
			this.month = Integer.parseInt(dateParts[1]);
			this.year = Integer.parseInt(dateParts[2]);
		}
		else
		{
			System.out.println("Invalid Date! Must be MM/DD/YYYY format");
		}
		
	}
	
	public boolean isDateValid()
	{
		String[] dateParts = null;		
		dateParts = this.date.split("/");
		boolean isValid = true;
		
		if(dateParts.length != 3)
		{
			return false;
		}
		
		if(Integer.parseInt(dateParts[0]) <= 0 || Integer.parseInt(dateParts[0]) > 31)
		{
			return false;
		}
		
		if(Integer.parseInt(dateParts[1]) <= 0 || Integer.parseInt(dateParts[1]) > 12)
		{
			return false;
		}
		
		if(Integer.parseInt(dateParts[2]) <= 1970 || Integer.parseInt(dateParts[2]) > 2025)
		{
			return false;
		}
		
		return isValid;
	}
	
	public boolean isALeapYear()
	{
		if(isDateValid())
		{
			if(this.year % 4 ==0)
			{
				return true;
			}
			else
			{
				return false;
			}
		}
		else
		{
			System.out.println("Invalid Date! Must be MM/DD/YYYY format");
			return false;
		}
	}
	
	public int getDayOfYear()
	{	
		if(isDateValid())
		{
			int[] dayOfMonth = {0,31,29,31,30,31,30,31,31,30,31,30,31};		
			
			for(int i = 1;i<this.month;i++)
			{
				this.dayOfTheYear += dayOfMonth[i];
			}
			
			this.dayOfTheYear += this.day;
			
			if(isALeapYear())
			{
				this.dayOfTheYear--;
			}		
			
			return this.dayOfTheYear;
		}
		else
		{
			System.out.println("Invalid Date! Must be MM/DD/YYYY format");
			return 0;
		}
	}
	
	public String getDayOfWeek()
	{
		int dayOfWeek=0;
		String days[] = {"","Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"};
		try
		{
			Date date1 = new SimpleDateFormat("dd/MM/yyyy").parse(this.date);  
			Calendar c = Calendar.getInstance();
			c.setTime(date1);
			dayOfWeek = c.get(Calendar.DAY_OF_WEEK);			
		}
		catch(Exception e)
		{
			System.out.println(e);
		}
		return days[dayOfWeek];
	}	
	
	public String toString(int dateFormat)
	{		
		String date;		
		switch(dateFormat)
		{			
			case 1:
				date = this.day + "/" + this.month + "/" + this.year + " (DD/MM/YYYY)";
				break;
			case 2:
				date = this.month + "/" + this.day + "/" + this.year + " (MM/DD/YYYY)";
				break;
			case 3:
				date = this.year + "/" + this.month + "/" + this.day + " (YYYY/MMM/DD)";
				break;
			case 4:
				date = this.day + "/" + this.month + "/" + this.year + "-" + getDayOfWeek() + " (DD/MM/YYYY-DAY)";
				break;
			default:
				date = this.date;
		}
		
		return date;
	}	
}