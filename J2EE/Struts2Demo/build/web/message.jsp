<%@ taglib prefix="s" uri="/struts-tags" %>
<%@page contentType="text/html" pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html>
    <head>
        <title><s:property value="message.message" /></title>
    </head>
    <body>
        <%@include file="header.jsp" %>
        <h1 align="center"><s:property value="message.message" /></h1>
    </body>
</html>