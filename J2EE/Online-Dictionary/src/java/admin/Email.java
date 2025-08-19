package admin;
import java.util.Properties;  
import javax.mail.*;  
import javax.mail.internet.*;
import javax.activation.*;
import java.io.IOException;
import java.io.PrintWriter;
import javax.servlet.ServletException;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class Email extends HttpServlet
{
    String host="smtp.ionos.com";  
    final String user="devlop@efusionworld.com";
    final String password="Efusion@123";
    String to="mukesh.p@olwaysoftware.info";
    
    Properties props = new Properties();  
    
    Session session = Session.getDefaultInstance(props,new javax.mail.Authenticator()
    {  
        @Override
        protected PasswordAuthentication getPasswordAuthentication()
        {  
            return new PasswordAuthentication(user,password);  
        }
    });  
    
    
    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException
    {
        response.setContentType("text/html;charset=UTF-8");
        try (PrintWriter out = response.getWriter())
        {
            props.put("mail.smtp.host",host);  
            props.put("mail.smtp.auth", "true");          
            MimeMessage message = new MimeMessage(session);  
            message.setFrom(new InternetAddress(user));  
            message.addRecipient(Message.RecipientType.TO,new InternetAddress(to));  
            message.setSubject("Test");  
            message.setText("This is simple program of sending email using JavaMail API");
            Transport.send(message);            
        }
        catch(Exception e){}
    }
}