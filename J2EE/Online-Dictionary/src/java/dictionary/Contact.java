package dictionary;
import java.io.IOException;
import java.io.PrintWriter;
import java.sql.*;
import javax.servlet.ServletException;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class Contact extends HttpServlet
{
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException
    {
        response.setContentType("text/html;charset=UTF-8");
        try (PrintWriter out = response.getWriter())
        {
            Class.forName("com.mysql.jdbc.Driver");
            java.sql.Connection con = DriverManager.getConnection("jdbc:mysql://localhost:3306/online-dictionary","root","");
            Statement st= con.createStatement();
            String query = "insert into contact_form_data_master(Fullname,Email,Message) values('" + request.getParameter("name") + "','" + request.getParameter("email") + "','" + request.getParameter("message") + "')";
            
            int res = st.executeUpdate(query);
            
            if(res>0)
            {
                out.println("Thank You! Submitted Successfully");
            }
            else
            {
                out.println("Sorry! Doest Not Submit!");
            }
        }
        catch(Exception e)
        {}
    }
}
