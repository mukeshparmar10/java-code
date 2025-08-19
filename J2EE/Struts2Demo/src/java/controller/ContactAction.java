package controller;
import com.opensymphony.xwork2.ActionSupport;
public class ContactAction extends ActionSupport
{
    String name;
    String email;
    String message;
    
    public String getName()
    {
        return name;
    }
    
    public void setName(String name)
    {
        if(name.equals(null))
        {
            this.name="";
        }
        else
        {
            this.name = name;
        }
    }
    
    public String getEmail()
    {
        return email;
    }
    
    public void setEmail(String email)
    {
        if(email.equals(null))
        {
            this.email = "";
        }
        else
        {
            this.email = email;
        }
    }
    
    public String getMessage()
    {
        return message;        
    }
    
    public void setMessage(String message)
    {
        if(message.equals(null))
        {
            this.message="";
        }
        else
        {
            this.message = message;
        }        
    }
    
    @Override
    public String execute() throws Exception
    {
        if(getName().equals(null) || getEmail().equals(null) || getMessage().equals(null))
        {
            return ERROR;
        }
        else
        {
            return SUCCESS;
        }        
    }
}