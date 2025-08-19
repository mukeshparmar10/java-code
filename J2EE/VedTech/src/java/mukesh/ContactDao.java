package mukesh;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.List;
import org.springframework.jdbc.core.BeanPropertyRowMapper;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import mukesh.Contact;
public class ContactDao
{
    JdbcTemplate template;
    
    public void setTemplate(JdbcTemplate template)
    {
        this.template = template;    
    }
    
    public int save(Contact c)
    {    
        String sql = "insert into contact_master(name,email,phone,message) values('" + c.getName() + "','" + c.getEmail() + "','" + c.getPhone() + "','" + c.getMessage() + "')";
        return template.update(sql);    
    }
}