<%@page contentType="text/html" pageEncoding="UTF-8"%>
<%
    if(session.getAttribute("admin")==null)
    {
        response.sendRedirect("index.jsp");
    }    
%>
<%@page import="admin.DB" %>
<%@ include file="header.jsp" %>
<div class="main">
    <p align="center">Hello <%=session.getAttribute("admin") %></p>
    <p style="border:solid 1px #ccc;padding: 20px;background-color: #ffffff;">
        <b>Total Dictionary Word : </b>
        <%
            DB d=new DB();
            out.print(d.totalWord());
        %>
    </p>
    
    <p style="border:solid 1px #ccc;padding: 20px;background-color: #ffffff;">
        <b>Total User Inquiry : </b>
        <%
            DB dd=new DB();
            out.print(dd.totalInquiry());
        %>
    </p>
    
    <div style="border:solid 1px #ccc;padding: 20px;background-color: #ffffff;">
        <b>Change Password:</b><br/><br/>
        <table>
            <tr>
                <td align="right">Old Password: </td><td><input type="hidden" id="email" value="<%=session.getAttribute("admin") %>" /><input type="password" name="old-password" id="old-password" maxlength="20" /></td>
            </tr>
            <tr>
                <td align="right">New Password: </td><td><input type="password" name="new-password" id="new-password" maxlength="20" /></td>
            </tr>
            <tr>
                <td align="right">Confirm New Password: </td><td><input type="password" name="cnew-password" id="cnew-password" maxlength="20" /></td>
            </tr>
            <tr>
                <td align="right"></td><td><input type="button" value="Change Password" onclick="changePassword()" /></td>
            </tr>
            <tr>
                <td align="right"></td><td id="change-password-msg"></td>
            </tr>
        </table>
    </div>    
</div>
<script>
    function changePassword()
    {
        var valid=true;
        var email = $("#email").val();
        if($("#old-password").val()=="")
        {
            $("#old-password").focus();
            $("#change-password-msg").html("<font color='red'>Please enter old password!</font>");
            return false;
            valid = false;
        }
        else
        {
            var old_password = $("#old-password").val();
        }
        
        if($("#new-password").val().length < 6)
        {
            $("#new-password").focus();
            $("#change-password-msg").html("<font color='red'>Please enter min. 6 characters new password!</font>");
            return false;
            valid = false;
        }
        else
        {
            if($("#new-password").val()!=$("#cnew-password").val())
            {
                $("#cnew-password").focus();
                $("#change-password-msg").html("<font color='red'>Confirm password does not match!</font>");
                return false;
                valid = false;
            }
            else
            {
                var new_password = $("#new-password").val();
            }
        }

        if(valid)
        {
            $.post("../ChangePassword",{email:email, old_password:old_password,new_password:new_password},function(data){
               if(data)
               {
                   $("#change-password-msg").html(data);
                   $("#old-password").val('');
                   $("#new-password").val('');
                   $("#cnew-password").val('');
               }
               else
               {
                   $("#change-password-msg").html("Password Does Not Change");
               }
            });
        }                
    }       
</script>
<%@ include file="footer.jsp" %>