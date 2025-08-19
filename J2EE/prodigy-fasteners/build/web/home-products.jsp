<script>
var $ww = jQuery.noConflict();
function addToCart(id,target=1)
{
    $ww.post("add-cart", {pid: id, quantity: 1}, function (data) {
        if (data)
        {
			if(target==1)
			{
				alert(data);
				if(data=="Added in Cart")
				{
					var total = parseInt($w("#cart-total2").html());
					total=total+1;
					$w("#cart-total1").html(total);
					$w("#cart-total2").html(total);				
				}
			}
			else
			{
				window.location.href="<?=BASEURL;?>cart";
			}
        }
		else
        {
            alert("Does not add");
        }
    });
}
</script>
<%@ include file="db.jsp" %>
<%
	String query = "select * from product_master limit 4";
	ResultSet rs=st.executeQuery(query);
	while(rs.next())
	{
%>
<div class="col-sm-3  mb-4 pt-3">
	<div class="card" style="border-radius: 0 !important;">
		<div class="view overlay">
			<a href="product.jsp?pid=<%=rs.getInt(1)%>&alias=<%=rs.getString(14)%>"><img class="card-img-top" src="<%=rs.getString(12)%>" alt="Card image cap" /></a>
		</div>
		<p class="card-text"><a href="product.jsp?pid=<%=rs.getInt(1)%>&alias=<%=rs.getString(14)%>" style="text-decoration:none;color:#000000"><%=rs.getString(3)%></a></p>
		<p class="card-price">
			<%
				if(rs.getFloat(6)< rs.getFloat(5))
				{
					out.print(rs.getString(7)+ "" + rs.getString(6));
				}
				else
				{
					out.print(rs.getString(7)+ "" + rs.getString(5));
				}
			%>
		</p>					
		<form class="rating">
			<label>
				<ul>								
					<li><i class="far fa-star"></i></li>
					<li><i class="far fa-star"></i></li>
					<li><i class="far fa-star"></i></li>
					<li><i class="far fa-star"></i></li>
					<li><i class="far fa-star"></i></li>							
				</ul>
			</label>
		</form>					
	</div>
	<input type="button" class="button" style="border:none;" value="Shop Now" onclick="addToCart(<%=rs.getInt(1)%>)" />
</div>
	<%
	}
	%>

	
