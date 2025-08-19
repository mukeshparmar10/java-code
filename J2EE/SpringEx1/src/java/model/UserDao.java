package model;

import java.sql.ResultSet;    
import java.sql.SQLException;    
import java.util.List;    
import org.springframework.jdbc.core.BeanPropertyRowMapper;    
import org.springframework.jdbc.core.JdbcTemplate;    
import org.springframework.jdbc.core.RowMapper;    
import model.User;

public class UserDao
{
    JdbcTemplate template;
    
    public void setTemplate(JdbcTemplate template)
    {
        this.template = template;
    }
    
    public int save(User u)
    {
        String sql="insert into abc(name,email) values('" + u.getName() + "','" + u.getEmail() + "')";
        return template.update(sql);
    }
    
    public int update(User u)
    {
        String sql="update abc set name='" + u.getName() + "', email= '" + u.getEmail() + "' where id=1";
        return template.update(sql);
    }
}
