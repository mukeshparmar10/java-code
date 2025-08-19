package model;
import java.sql.*;
public class ContactData
{
    String msg="";
    public String showData() throws Exception
    {        
        Class.forName("com.mysql.jdbc.Driver");
	java.sql.Connection con = DriverManager.getConnection("jdbc:mysql://localhost:3306/online-dictionary","root","");
	Statement st= con.createStatement();
        String query = "select * from contact_form_data_master";
	ResultSet rs=st.executeQuery(query);
        msg += "<table border='1' cellspacing='0' cellpadding='5' align='center'>";
        msg += "<tr><th>ID</th><th>Name</th><th>Email</th><th>Message/Inquiry</th><th>Date</th></tr>";
	while(rs.next())
	{
            msg += "<tr>";
            msg += "<td>" + rs.getInt(1) + "</td>";
            msg += "<td>" + rs.getString(2) + "</td>";
            msg += "<td>" + rs.getString(3) + "</td>";
            msg += "<td>" + rs.getString(4) + "</td>";
            msg += "<td>" + rs.getString(5) + "</td>";
            msg += "</tr>";
        }
        msg += "</table>";
        return msg;
    }
}
