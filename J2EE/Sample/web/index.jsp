<%@page contentType="text/html" pageEncoding="UTF-8"%>
<%@page import="mukesh.Ex" %>
<!DOCTYPE html>
<html>
    <head>
        <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
        <title>JSP Page</title>
    </head>
    <body>
        <h1>Hello World!</h1>
        <p>
            <%
                Ex ee = new Ex();
                out.print(ee.square(5));
            %>
        </p>
    </body>
</html>
