<%@ page import ="java.sql.*" %>
<%@ page import ="javax.sql.*" %>
<%
	
	Class.forName("com.mysql.jdbc.Driver");
	java.sql.Connection con = DriverManager.getConnection("jdbc:mysql://localhost:3306/prodigy-fasteners","root","");
	Statement st= con.createStatement();				
%>