<%@page contentType="text/html" pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html>
    <head>
        <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
        <title>Spring</title>
    </head>
    <body>
        <h1>Addition</h1>        
        <form method="post" action="<%= request.getContextPath() %>/gallery">
            No1 : <input type="text" name="n1" /><br>
            No2 : <input type="text" name="n2" /><br>
            <input type="submit" value="OK" /><br>
        </form>
    </body>
</html>
