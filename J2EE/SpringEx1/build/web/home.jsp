<%@page contentType="text/html" pageEncoding="UTF-8"%>
<%@page import="model.User" %>
<!DOCTYPE html>
<html>
    <head>
        <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
        <title>JSP Page</title>
    </head>
    <body>
        <h1>Index2</h1>
        <p><%
            User user  = (User)session.getAttribute("user");
            out.print(user.getEmail());
            %></p>
    </body>
</html>
