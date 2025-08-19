package admin;
import java.io.IOException;
import java.io.PrintWriter;
import admin.DB;
import javax.servlet.ServletException;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class ChangePassword extends HttpServlet
{
    DB d = new DB();
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException
    {
        response.setContentType("text/html;charset=UTF-8");
        try (PrintWriter out = response.getWriter())
        {
            out.println(d.changePassword(request.getParameter("email"), request.getParameter("old_password") , request.getParameter("new_password")));
        }
        catch(Exception e){}
    }
}