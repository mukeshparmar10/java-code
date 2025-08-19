package ved;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.RequestMapping;
@Controller
public class Website 
{    
    @RequestMapping("/")
    public String index()
    {
        return "index";
    }
    
    @RequestMapping("/login")
    public String add(HttpServletRequest request, HttpServletResponse response ,Model model) throws Exception
    {
        HttpSession session=request.getSession();        
        
        if(request.getParameter("username").toString().equals("ved") && request.getParameter("password").toString().equals("ved"))
        {            
            session.setAttribute("user",request.getParameter("username"));
            response.sendRedirect("/vedtechnology/home");
        }       
                
        model.addAttribute("err","Invalid Login Details!");
        return "login";
    }
    
    @RequestMapping("/home")
    public String home(HttpServletRequest request) throws Exception
    {
        HttpSession session=request.getSession();
        if(session.getAttribute("user")==null)
        {
            return "index";
        }
        else
        {        
            return "home";
        }
        
    }
    
    @RequestMapping("/logoff")
    public String logoff(HttpServletRequest request, HttpServletResponse response ,Model model) throws Exception
    {
        HttpSession session=request.getSession();        
        session.invalidate();
        response.sendRedirect("/vedtechnology/");
        return "index";
    }
}
