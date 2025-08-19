package mukesh;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;  
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.servlet.ModelAndView;
@Controller
public class User
{
    @RequestMapping("/")
    public String display()
    {
        return "index";
    }
    
    @RequestMapping("/about")
    public String about()
    {
        return "about";
    }
    
    @RequestMapping("/contact-{rno}-us")
    public String contact(@PathVariable(value="rno") String rno)
    {
        return "contact";
    }
    
    @RequestMapping("/gallery")
    public ModelAndView gallery(HttpServletRequest request, HttpServletResponse response)
    {
        int n1 = 0;
        int n2 = 0;
        
        if(request.getParameter("n1") !=null && request.getParameter("n1") !="")
        {
            n1 = Integer.parseInt(request.getParameter("n1"));
        }
        
        if(request.getParameter("n2") !=null && request.getParameter("n2") !="")
        {
            n2 = Integer.parseInt(request.getParameter("n2"));
        }
        
        int ans = n1+n2;
        
        ModelAndView mv = new ModelAndView();
        
        mv.setViewName("gallery");
        mv.addObject("ans",ans);
        
        return mv;
    }
    
    /*@ExceptionHandler()
    @ResponseStatus(HttpStatus.NOT_FOUND)
    public String handleResourceNotFoundException()
    {
        return "page404";
    }*/
}
