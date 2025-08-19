package mukesh;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.SessionAttributes;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.GetMapping;
import model.User;
import org.springframework.web.bind.annotation.SessionAttribute;
@Controller
@SessionAttributes("user")
public class HelloController
{
    @RequestMapping("/")
    public String display(@ModelAttribute("user") User u)
    {        
        u.setName("mukesh");
        u.setEmail("mukesh@");
        return "index";
    }
    
    @RequestMapping("/home")
    //public String home(@SessionAttribute("user") User user,Model m)
    public String home()
    {
        /*
        if(ses.getAttribute("user")!=null)
        {
            String user = ses.getAttribute("user").toString();
        }
        m.addAttribute("user",user);*/
        
        return "home";
    }
    
    @ModelAttribute("user")
    public User setUpUserForm()
    {
        return new User();
    }
}