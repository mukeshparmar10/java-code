package dictionary;

import java.io.IOException;
import java.io.PrintWriter;
import javax.servlet.ServletException;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.sql.*;

public class SearchWord extends HttpServlet
{    
    public void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException
    {
        response.setContentType("text/html;charset=UTF-8");
        try (PrintWriter out = response.getWriter())
        {
            Class.forName("com.mysql.jdbc.Driver");
            java.sql.Connection con = DriverManager.getConnection("jdbc:mysql://localhost:3306/online-dictionary","root","");
            Statement st= con.createStatement();
            String query = "select * from dictionary_master where upper(Word) like '%" + request.getParameter("keyword").toUpperCase() + "%'";
            
            ResultSet rs=st.executeQuery(query);
            int count=0;
            while(rs.next())
            {
                count++;
                out.println("<hr/>");
                out.println("<p><b>Word:</b> "+ rs.getString(2)  +"</p>");
                out.println("<p><b>Meaning:</b> "+ rs.getString(3)  +"</p>");                
                out.println("<hr/>");
            }
            
            if(count <=0)
            {
                out.println("<hr/>");
                out.println("Word Does Not Available!");
                out.println("<hr/>");
            }
        }
        catch(Exception e)
        {}
    }
}
