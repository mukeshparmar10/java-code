<%@page contentType="text/html" pageEncoding="UTF-8" isELIgnored="false" %>
<!DOCTYPE html>
<html>
    <head>
        <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
        <title>Spring</title>
    </head>
    <body>
        <h1>Gallery</h1>
        Answer : <%= request.getAttribute("ans") %> Method1<br>
        Answer : ${ans} Method2<br>
    </body>
</html>
