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
        function search()
        {
            var valid=true;
            if($("#keyword").val()=="")
            {
                $("#keyword").focus();
                return false;
                valid = false;
            }
            else
            {
                var keyword = $("#keyword").val();
            }
            
            if(valid)
            {
                $.post("SearchWord",{keyword:keyword},function(data){
                   if(data) 
                   {
                       $("#search-result").html(data);
                   }
                   else
                   {
                       $("#search-result").html("Does Not Search");
                   }
                });
            }                
        }
        
        function submitForm(event)
        {
            if(event.keyCode==13)
            {
                search();	
            }
        }
        </script>
    </head>
    <body>        
        <div class="container">
            <h1 align="center"><span class="heading">Online</span> Dictionary</h1>
            <%@include file="menu.jsp" %>
            <div class="search-area">
                <input class="txt-search" type="text" name="keyword" id="keyword" onKeyUp="submitForm(event)" />
                <input class="btn-search" type="button" value="Search" onclick="search()" />
            </div>
            <div id="search-result"></div>
            <div class="about">
                &copy; 2020, Online Dictionary
            </div>
        </div>
    </body>
</html>
