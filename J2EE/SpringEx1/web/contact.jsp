<%@page contentType="text/html" pageEncoding="UTF-8"%>
<%@ taglib prefix = "c" uri = "http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="form" uri="http://www.springframework.org/tags/form"%>   
<!DOCTYPE html>
<html>
    <head>
        <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
        <title>JSP Page</title>
    </head>
    <body>
        <h1>Contact</h1>
        <%
            if(request.getParameter("a")!=null)
            {
                out.println(request.getParameter("a"));
            }
            else
            {
                out.println("sorry");
            }
        %>
        <h1>${name}</h1>
        <h1><c:out value="${name}"/></h1>
        <c:if test="${name=='Ved M Parmar'}">
            <h1>Hello</h1>
        </c:if>
        
            <form:form action="submitForm" method="post" modelAttribute="userForm">
                Name : <input type="text" name="name" /><br>
                Email: <input type="text" name="email" /><br>
                <input type="submit" value="OK" />
            </form:form>
    </body>
</html>
