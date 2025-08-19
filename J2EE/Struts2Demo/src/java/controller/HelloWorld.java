package controller;
import com.opensymphony.xwork2.ActionSupport;
import model.Message; 
public class HelloWorld extends ActionSupport 
{
    private Message message;
     
    @Override
    public String execute() {
        setMessage(new Message()); // get data from model
        return SUCCESS;
    }
 
    public Message getMessage() {
        return message;
    }
 
    public void setMessage(Message message) {
        this.message = message;
    }
}
