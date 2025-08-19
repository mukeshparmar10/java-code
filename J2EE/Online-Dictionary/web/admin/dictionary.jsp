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
        <b>Dictionary : </b>
        <%
            DB d=new DB();
            out.print(d.showDictionary());
        %>
    </p>
</div>
<script>
function editDictionary(id)
{
    alert(id);
}

function deleteDictionary(id)
{
    alert(id);
}
</script>
<%@ include file="footer.jsp" %>