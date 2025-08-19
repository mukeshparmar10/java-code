package admin;
import java.sql.*;
public class DB
{
    Statement st;
    ResultSet rs;
    public DB()
    {
        try
        {
            Class.forName("com.mysql.jdbc.Driver");
            java.sql.Connection con = DriverManager.getConnection("jdbc:mysql://localhost:3306/online-dictionary","root","");
            st= con.createStatement();
        }
        catch(Exception e){}
    }
    
    public int totalWord() throws Exception
    {
        rs = st.executeQuery("select count(*) from dictionary_master");
        int word=0;
        while(rs.next())
        {
            word=Integer.parseInt(rs.getString(1));
        }
        return word;
    }
    
    public int totalInquiry() throws Exception
    {
        rs = st.executeQuery("select count(*) from contact_form_data_master");
        int inquiry=0;
        while(rs.next())
        {
            inquiry=Integer.parseInt(rs.getString(1));
        }
        return inquiry;
    }
    
    public String changePassword(String em,String op, String np) throws Exception
    {
        int count=0;
        String msg="";
        String query = "select * from admin_master where Email='"+ em +"' and binary Password='"+ op +"'";
        rs = st.executeQuery(query);
        
        if(rs.next())
        {
            count++;
        }
        
        if(count>0)
        {
            query = "update admin_master set Password='"+ np +"' where Email='"+ em +"'";
            count = st.executeUpdate(query);
            if(count > 0)
            {
                msg = "Password Change Successfully!";
            }
            else
            {
                msg = "Password Does Not Change!";
            }
        }
        else
        {
            msg = "Invalid Old Password!";
        }
        return msg;
    }
    
    public String showInquiry()
    {
        String query = "select * from contact_form_data_master order by ID desc";
        String tbl="<table width='100%' bgcolor='#fff' align='center' border='1' cellspacing='0px' cellpadding='5px'><tr><th>#</th><th>Name</th><th>Email</th><th>Message</th><th>Date</th></tr>";
        try
        {
            rs = st.executeQuery(query);
            int no=0;
            while(rs.next())
            {
                no++;
                tbl += "<tr align='center'>";
                tbl += "<td>"+ no +"</td>";
                tbl += "<td>"+ rs.getString(2) +"</td>";
                tbl += "<td>"+ rs.getString(3) +"</td>";
                tbl += "<td>"+ rs.getString(4) +"</td>";
                tbl += "<td>"+ rs.getString(5) +"</td>";
                tbl += "</tr>";
            }
        }
        catch(Exception e)
        {
            tbl = e.getMessage().toString();
        }
        tbl = tbl + "</table>";
        return tbl;
    }
    
    public String showDictionary()
    {
        String query = "select * from dictionary_master order by ID asc";
        String tbl="<table width='100%' bgcolor='#fff' align='center' border='1' cellspacing='0px' cellpadding='5px'><tr><th>#</th><th>Word</th><th>Meaning</th><th>Action</th></tr>";
        try
        {
            rs = st.executeQuery(query);
            int no=0;
            while(rs.next())
            {
                no++;
                tbl += "<tr align='center'>";
                tbl += "<td valign='top'>"+ no +"</td>";                
                tbl += "<td valign='top'>"+ rs.getString(2) +"</td>";
                tbl += "<td valign='top'>"+ rs.getString(3).substring(0, 100) +"...</td>";
                tbl += "<td valign='top'><input type='button' value='Edit' onclick='editDictionary(" + rs.getInt(1) + ")' />";
                tbl += "<input type='button' value='Delete' onclick='deleteDictionary(" + rs.getInt(1) + ")' /></td>";
                tbl += "</tr>";
            }
        }
        catch(Exception e)
        {
            tbl = e.getMessage().toString();
        }
        tbl = tbl + "</table>";
        return tbl;
    }
}