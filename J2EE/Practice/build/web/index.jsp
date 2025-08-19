<%-- 
    Document   : index
    Created on : Dec 26, 2020, 12:14:27 PM
    Author     : mukesh
--%>
<jsp:useBean id="obj" class="mukesh.Calculator"></jsp:useBean>
<%@page contentType="text/html" pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html>
    <head>
        <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
        <title>JSP Page</title>        
    </head>
    <body>
        <h1>Hello World!</h1>
        <%  
            int m=obj.cube(5);  
            out.print("Cube of 5 is "+ m + "<br>");
            out.print("Square of 3 is "+ obj.square(3) + "<br>");
        %>
    </body>
</html>
