<%@page contentType="text/html" pageEncoding="UTF-8"%>
<%@page import="java.util.*" %>
<!DOCTYPE html>
<html>
    <head>
        <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
        <link rel="stylesheet" type="text/css" href="css/style.css" />
        <title>Dictionary</title>
        <script src="js/jquery-3.4.1.js"></script>
        <script>
        function contact()
        {
            var valid=true;
            if($("#name").val()=="")
            {
                $("#name").focus();
                return false;
                valid = false;
            }
            else
            {
                var name = $("#name").val();
            }
            
            if($("#email").val()=="")
            {
                $("#email").focus();
                return false;
                valid = false;
            }
            else
            {
                var email = $("#email").val();
            }
            
            if($("#message").val()=="")
            {
                $("#message").focus();
                return false;
                valid = false;
            }
            else
            {
                var message = $("#message").val();
            }
            
            if(valid)
            {
                $.post("Contact",{name:name,email:email,message:message},function(data){
                   if(data)
                   {
                       alert(data);
                       $("#name").val('');
                       $("#email").val('');
                       $("#message").val('');
                   }
                   else
                   {
                       alert("Does Not Submit!");
                   }
                });
            }
                
        }
        </script>
    </head>
    <body>        
        <div class="container">
            <h1 align="center"><span class="heading">Online</span> Dictionary</h1>
            <%@include file="menu.jsp" %>
            <div class="search-area">
                <table style="width:70%;min-width: 310px" align="center">
                    <tr>
                        <td align="left">Your Name:</td><td><input class="txt-search" type="text" name="name" id="name" /></td>
                    </tr>
                    <tr>
                        <td align="left">Your Email:</td><td><input class="txt-search" type="text" name="email" id="email" /></td>
                    </tr>
                    <tr>
                        <td align="left">Message/Feedback:</td><td><textarea rows="5" class="txt-search" name="messaege" id="message"></textarea></td>
                    </tr>
                    <tr>
                        <td></td><td align="left"><input class="btn-search" type="button" value="Submit" onclick="contact()" /></td>
                    </tr>
                </table>
            </div>            
            <div class="about">
                &copy; 2021, Online Dictionary
            </div>
        </div>
    </body>
</html>
