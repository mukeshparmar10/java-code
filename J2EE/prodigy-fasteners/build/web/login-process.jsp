<%@ include file="db.jsp" %>
<%@ include file="settings.jsp" %>
<%
	if(request.getParameter("email")!=null && request.getParameter("password")!=null)
	{
		int count = 0;
		String query = "select * from customer_master where Binary Email='" + request.getParameter("email") + "' and Binary Password='"+ request.getParameter("password") + "'";
				
		ResultSet rs=st.executeQuery(query);		
		while(rs.next())
		{
			count++;
			session.setAttribute("user_id",rs.getInt(1));
			session.setAttribute("user_name",rs.getString(4) + " " + rs.getString(5));
		}
		
		if(count > 0)
		{
			out.print("<script>window.location.href='"+base_url+"';</script>");
		}
		else
		{
			out.print("<span class='err'>Invalid login details</span>");
		}
	}
	else
	{
		out.print("Invalid access!");
	}
%>
			