<%@ taglib prefix="s" uri="/struts-tags" %>
<%@page contentType="text/html" pageEncoding="UTF-8"%>
<%@page import="model.ContactData" %>
<!DOCTYPE html>
<html>
    <head>
        <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
        <title>Struts</title>
    </head>
    <body>
        <%@include file="header.jsp" %>
        <p align="center">
            <s:form action="contactAction" method="post">
                <s:textfield label="Name" name="name"/>
                <s:textfield label="Email" name="email"/>
                <s:textfield label="Message" name="message"/>
                <s:submit value="OK "/>
            </s:form>            
        </p>
        <p>
            <input type="button" value="OK" onclick="message()" />
        </p>
        
        <p align="center">
            <form action="contactAction" method="post">
                <pre>
                Name:    <input type="text" name="name" required />
                Email:   <input type="text" name="email" required />
                Message: <input type="text" name="message" required />
                <input type="submit" value="OK" />
                </pre>
            </form>
        </p>
        
        <p>
        <%
            ContactData cd=new ContactData();
            out.print(cd.showData());
        %>
        </p>
        <script src="js/jquery.js"></script>
        <script>
            function message()
            {
                var valid = true;
                if($("#contactAction_name").val()=="")
                {
                    alert("Enter name!");
                    $("#contactAction_name").focus();
                    valid = false;
                    return false;
                }
                else
                {
                    var name = $("#contactAction_name").val();
                }
                
                if($("#contactAction_email").val()=="")
                {
                    alert("Enter email!");
                    $("#contactAction_email").focus();
                    valid = false;
                    return false;
                }
                else
                {
                    var email = $("#contactAction_email").val();
                }
                
                if($("#contactAction_message").val()=="")
                {
                    alert("Enter message!");
                    $("#contactAction_message").focus();
                    valid = false;
                    return false;
                }
                else
                {
                    var message = $("#contactAction_message").val();
                }
                
                if(valid==true)
                {
                    $.post("contactAction",{name:name,email:email,message:message},function(data){
                        alert(data)
                    });
                }
            }
        </script>
    </body>
</html>
