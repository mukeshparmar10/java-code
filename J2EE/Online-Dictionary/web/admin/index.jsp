<%@page contentType="text/html" pageEncoding="UTF-8"%>
<%@page import="java.util.*" %>
<!DOCTYPE html>
<html>
    <head>
        <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
        <link rel="stylesheet" type="text/css" href="../css/style.css" />
        <title>Dictionary Admin</title>
        <script src="../js/jquery-3.4.1.js"></script>
        <script>
        function login()
        {
            var valid=true;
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
            
            if($("#password").val()=="")
            {
                $("#password").focus();
                return false;
                valid = false;
            }
            else
            {
                var password = $("#password").val();
            }
            
            if(valid)
            {
                $.post("../AdminLogin",{email:email,password:password},function(data){
                   if(data) 
                   {                       
                       if(data=="1")
                       {
                           window.location.href = "home.jsp";
                       }
                       else
                       {
                           $("#login-msg").html("<font color='red'>Invalid Login!</font>");
                       }    
                           
                   }
                   else
                   {
                       $("#login-msg").html("Invalid Login!");
                   }
                });
            }                
        }
        
        function submitForm(event)
        {
            if(event.keyCode==13)
            {
                login();	
            }
        }
        </script>
    </head>
    <body>        
        <div class="container">
            <h1 align="center"><span class="heading">Online</span> Dictionary</h1>            
            <div class="search-area">
                <table style="width:70%;min-width: 310px" align="center">
                    <tr>
                        <td align="left">Email:</td><td><input class="txt-search" type="text" name="email" id="email" onKeyUp="submitForm(event)" /></td>
                    </tr>
                    <tr>
                        <td align="left">Password:</td><td><input class="txt-search" type="password" name="password" id="password" onKeyUp="submitForm(event)" /></td>
                    </tr>                    
                    <tr>
                        <td></td><td align="left"><input class="btn-search" type="button" value="Login" onclick="login()" /></td>
                    </tr>
                    
                    <tr>
                        <td></td><td id="login-msg" align="left"></td>
                    </tr>
                </table>
            </div>
            <div id="search-result"></div>
            <div class="about">
                &copy; 2020, Online Dictionary
            </div>
        </div>
    </body>
</html>
