package mukesh;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import model.User;
import model.UserDao;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.beans.factory.annotation.Autowired;

@Controller
public class Contact
{
    @Autowired
    UserDao u;
    @RequestMapping("/contact")
    public String contact(Model m)
    {
        String name="Ved M Parmar";
        m.addAttribute("name",name);
        return "contact";
    }
    
    @RequestMapping(value = "/submitForm", method = RequestMethod.POST)
    public String submitForm(@ModelAttribute("userForm")User user, Model model)
    {
        u.save(user);
        model.addAttribute("name", user.getName());
        model.addAttribute("email", user.getEmail());
        return "contact-form";
    }
}
