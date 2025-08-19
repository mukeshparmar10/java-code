<script>
var $w = jQuery.noConflict();
</script>
<%@ include file="header.jsp" %>
<%	
	String url = request.getRequestURL().toString();
	String segment[] = url.split("/");	
	out.print("<script>$w('#keyword').val('" + request.getParameter("keyword") + "');</script>");
	String keyword = request.getParameter("keyword").toUpperCase();
	String mode = request.getParameter("mode");
	String query = "select * from product_master where UPPER(Title) like '%" + keyword + "%' OR UPPER(Description) like '%" + keyword + "%' AND Status=1 limit 10";	
%>
<script>
function addToCart(id)
{
    $w.post("add-cart", {pid: id, quantity:1}, function (data) {
        if (data)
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
            alert("Does not add");
        }
    });
}
function product_sort(para)
{
	window.location.href = "search?&mode=<%=mode%>&keyword=<%=keyword%>&sort=" + para + "&limit=" + $w("#show1").val();
}

function product_limit(para)
{
	window.location.href = "search?mode=<%=mode%>&keyword=<%=keyword%>&sort=" + $w("#sortby").val() + "&limit=" + para;
}
</script>
<ul class="breadcrumb">
 	
 	<div class="sizecontainer8">	
  <li><a href="<%=base_url%>">Home</a></li>
  <li>Search</li>
</div>
</ul>
	<div class="sizecontainer8">		
		<div class="cat-banner">
			<h4>Search result of <% out.print(keyword); %>  </h4>
		</div>		
	</div>
		<%@ include file="db.jsp" %> 
		<%
			ResultSet rs=st.executeQuery(query);
		%>
		<div class="sizecontainer8">
			<div class="row sepreter">
				<div class="col-sm-12 col-md-2">
                        <label class="sortby" for="input-sort">Sort By:</label>
				</div>
				<div class="col-sm-12 col-md-3">
					<select class="sortby" name="Sort By" id="sortby" onchange="product_sort(this.value)">
							<option value="1">Deafult</option>
							<option value="2">Name (A - Z)</option>
							<option value="3">Name (Z - A)</option>
							<option value="4">Price (Low &gt; High)</option>
							<option value="5">Price (High &gt; Low)</option>
							<option value="6">Ending Soon</option>
							<option value="7">New Listed</option>
					</select>						
				</div>
			<div class="col-sm-12 col-md-2">
				<label class="show1" for="input-sort">Show:</label>
			</div>

			<div class="col-sm-12 col-md-3">
				<select class="show1" name="Show" id="show1" onchange="product_limit(this.value)">
						<option value="10">10</option>
						<option value="25">25</option>
						<option value="50">50</option>
						<option value="75">75</option>
						<option value="100">100</option>
						<option value="250">250</option>
				</select>							
			</div>				
		</div>
		</div>

		<div class="sizecontainer8">
			<div class="col-sm-12 col-md-2">
			<label class="result1" for="input-sort">Showing  result</label>
		</div>			
</div>
<div class="bgarrivals-category">
	<div class="arrivals">		
		<div class="col-md-12">			
		<div class="w-100"></div>
			<div class="row">
			<%
				while(rs.next())
				{
			%>
				<div class="col-sm-3  mb-4 pt-3">
					<div class="card" style="border-radius:0px !important;">
						<div class="view overlay">
							<a href="product/" style="text-decoration:none;color:#000000;"><img class="card-img-top" src="<%=rs.getString(12) %>" alt="<%=rs.getString(3) %>" /></a>
						</div>
						<p class="card-text"><a href="product/" style="text-decoration:none;color:#000000;"><%=rs.getString(3) %></a></p>
						<p class="card-price">
						
						</p>
						<input type="button" class="button" value="Add To Cart" style="border:none;text-transform:capitalize !important;" onclick="addToCart(<%=rs.getInt(1) %>)" />
					</div>
				</div>
			<%
				}
			%>
			</div>	
		</div>
	</div>
	<div class="sizecontainer8">
		<div class="col-sm-12 col-md-2">
			<label class="result" for="input-sort">Showing  result</label>
		</div>	
	</div>
</div>
<%@ include file="footer.jsp" %>