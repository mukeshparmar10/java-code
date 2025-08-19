package admin;
import java.io.IOException;
import java.io.PrintWriter;
import java.sql.*;
import javax.servlet.ServletException;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;

public class AdminLogin extends HttpServlet
{
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException
    {
        response.setContentType("text/html;charset=UTF-8");
        try (PrintWriter out = response.getWriter())
        {
            Class.forName("com.mysql.jdbc.Driver");
            java.sql.Connection con = DriverManager.getConnection("jdbc:mysql://localhost:3306/online-dictionary","root","");
            Statement st= con.createStatement();
            String query = "select * from admin_master where binary Email='" + request.getParameter("email") + "' and binary Password='" + request.getParameter("password") + "'";
            
            ResultSet rs=st.executeQuery(query);
            int count=0;
            while(rs.next())
            {
                count++;
            }
            
            if(count>0)
            {
                HttpSession session=request.getSession();
                session.setAttribute("admin",request.getParameter("email"));
                out.print("1");
            }
            else
            {
                out.print("0");
            }
        }
        catch(Exception e)
        {
        }
    }
}