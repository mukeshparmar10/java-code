<%@page contentType="text/html" pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html>
    <head>
        <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
        <title>Spring</title>
        <style>
            body{
                font-family: sans-serif;
                background-color: #f9f9f9;
            }
            p{
                text-align: justify;
            }
            a{
                text-decoration: none;
                color:#006666;
            }
            h1{
                color:#000099;
            }
            .txt{
                width:100%;
                border:solid 1px #000000;
                padding : 3px;
            }
            .btn{
                background-color: #6600cc;
                border:none;
                color:#ffffff;
                padding: 5px 10px 5px 10px;
            }
            .copyright{
                position:fixed;
                right:10px;
                bottom:5px;
                padding:5px;
                background-color: #0066ff;
                color:#ffffff;
            }
        </style>
    </head>
    <body>
        <div class="copyright">&copy; All Right Reserved</div>
        <p>
            <a href="<%=request.getContextPath()%>">Home</a> | <a href="<%=request.getContextPath()%>/about">About</a> | <a href="<%=request.getContextPath()%>/contact">Contact</a> | <a href="<%=request.getContextPath()%>/gallery">Gallery</a>
        </p>
    
