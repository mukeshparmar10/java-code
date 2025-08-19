package controller;
import com.opensymphony.xwork2.ActionSupport;
public class Contact extends ActionSupport
{
    String msg;
    public Contact()
    {
        msg = "Hello Mukesh";
    }
    public String execute()
    {        
        return SUCCESS;
    }
}
