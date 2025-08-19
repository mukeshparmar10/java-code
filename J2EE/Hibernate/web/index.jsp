<%@page contentType="text/html" pageEncoding="UTF-8"%>
<%@page import="math.Arithmatic"%>
<%@page import="math.Statistics"%>
<%@page import="hibernate.ManageEmployee"%>
<!DOCTYPE html>
<html>
    <head>
        <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
        <title>JSP Page</title>
    </head>
    <body>
        <h1>Hello World!</h1>
        <%
            Arithmatic a=new Arithmatic();
            out.print("<br>Sum : " + a.sum(50,20));
            out.print("<br>Subtract : " + a.subtract(50,20));
            out.print("<br>Multiply : " + a.multiply(50,20));
            out.print("<br>Divide : " + a.divide(50,20));
            
            Statistics s=new Statistics();
            out.print("<br>Square : " + s.square(5));
            out.print("<br>Cube : " + s.cube(5));
            out.print("<br>Power : " + s.power(5,5));            
            
            //ManageEmployee m=new ManageEmployee();
        %>
    </body>
</html>
