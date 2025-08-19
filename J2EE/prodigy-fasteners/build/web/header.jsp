<%@ include file="settings.jsp" %>
<!DOCTYPE html>
<html>
<head>
<title>Prodigy Fasteners</title>
<!-- for-mobile-apps -->
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
<meta name="keywords" content="Prdogy Fasteners" />
<meta name="description" content="Prdogy Fasteners" />
<script type="application/x-javascript"> addEventListener("load", function() { setTimeout(hideURLbar, 0); }, false);
		function hideURLbar(){ window.scrollTo(0,1); } </script>
<script>
function search()
{
	if($("#keyword").val()=="")
	{
		$("#keyword").focus();
	}
	else
	{
		window.location.href="search.jsp?mode=normal&keyword=" + $("#keyword").val();
	}
}
function advancesearch()
{
	if($("#search-make").val()!="" && $("#search-model").val()!="" && $("#search-year").val()!="")
	{
		window.location.href="search.jsp?mode=adv&keyword=" + $("#search-make").val() + "-" + $("#search-model").val() + "-" + $("#search-year").val();
	}
}
function submitSearch(event)
{
	if(event.keyCode==13)
	{
		search();	
	}
}
</script>
<!-- //for-mobile-apps -->
<link href="css/bootstrap.css" rel="stylesheet" type="text/css" media="all" />
<link href="css/style.css" rel="stylesheet" type="text/css" media="all" />
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css">
<link rel="stylesheet" href="https://pro.fontawesome.com/releases/v5.10.0/css/all.css" integrity="sha384-AYmEC3Yw5cVb3ZcuHtOA93w35dYTsvhLPVnYs9eStHfGJvOvKxVfELGroGkvsg+p" crossorigin="anonymous"/>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.1/css/all.min.css" integrity="sha512-+4zCK9k+qNFUR5X+cKL9EIR+ZOhtIloNl9GIKS57V1MyNsYpYcUrUeQc9vNfzsWfV28IaLL3i96P9sdNyeRssA==" crossorigin="anonymous" />

<link href="https://fonts.googleapis.com/css2?family=Lato:wght@400;700;900&display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Rubik:wght@400;500;600;700&display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700;900&display=swap" rel="stylesheet">
<!-- Brand Related css and js -->
<link href="css/brand.css" rel="stylesheet" type="text/css" media="all" />
<script src="https://code.jquery.com/jquery-2.2.0.min.js" type="text/javascript"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.6.0/slick.js"></script>
<script src="js/jquery.js"></script>
<script src="js/dropdown.js" type="text/javascript"></script>
<link rel="icon" href="images/favicon.png" type="image/png" sizes="32x32" />
<style>
.mySlides {display:none;}
</style>
</head>
<body>
	<div class="header-nav">
		<nav class="navbar navbar-expand-lg navbar navbar-dark">
			<button class="navbar-toggler" data-toggle="collapse" data-target="#collapse-toggler">
				<span class="navbar-toggler-icon"></span>
			</button>
			<div class="collapse navbar-collapse " id="collapse-toggler">				
				<div class="menu1" id="collapse-toggler">
					<div class="menu1nav">
						<h6>Categories</h6>
						<ul>
							<li><a href="category/powerstroke">Powerstroke</a></li>
							<li><a href="category/cumming">Cummins</a></li>
							<li><a href="category/duramax">Duramax</a></li>
							<li><a href="category/powersports">Powersports</a></li>
							<li><a href="category/apparel">Apparel</a></li>
						</ul>
					</div>
				</div>
				<h6>User links</h6>
				<ul class="navbar-nav ml-auto mr-auto">					
					<li class="nav-item"><a href="dealer-locator" class="nav-link">Dealer Locator</a></li>
					<li class="nav-item"><a href="contact-us" class="nav-link">Dealer Inquiry</a></li>
					<li class="nav-item"><a href="shop" class="nav-link">Shop</a></li>
				</ul>   
				<ul class="navbar-nav ml-auto mr-auto">
					<li class="nav-item"><a href="<%=base_url%>" class="nav-link">Home</a></li>
					<li class="nav-item"><a href="cart" class="nav-link">Shopping Cart</a></li>
					<li class="nav-item"><a href="checkout" class="nav-link">Checkout</a></li>
					<li class="nav-item">
						<div class="dropdown" >
						<button class="btn dropdown-toggle" id="acc-link" type="button" data-toggle="dropdown">
						<%
							if(session.getAttribute("user_id")!=null)
							{
								out.print(session.getAttribute("user_name"));
						%>
							<span class="caret"></span></button>
							<ul class="dropdown-menu" id="dropdown-menu-acc">
							<li><a href="change-password.jsp">Change Password</a></li>
							<li><a href="profile.jsp">Profile</a></li>
							<li><a href="manage-address.jsp">Manage Address</a></li>
							<li><a href="order.jsp">Order History</a></li>
							<li><a href="logoff.jsp">Log Off</a></li>
							</ul>
						<%
							}
							else
							{						
						%>
							My Account
							<span class="caret"></span></button>
							<ul class="dropdown-menu" id="dropdown-menu-acc">
							<li><a href="register.jsp">Register</a></li>
							<li><a href="login.jsp">Login</a></li>
							</ul>
						<%
							}
						%>						
						</div>
					</li>
				</ul>				
			</div>
			
			<div class="col-sm-2 icon1">
				<ul>
				<li><a href="wishlist"><i class="far fa-heart" style="font-size: 30px; color: #ffffff;"></i></a></li>
				<li>
				<a href="cart"><i class="fal fa-shopping-cart" style="font-size: 30px; color: #ffffff; font-weight: 900;">
				</i>
				<span id="cart-total1" class="cart-total2">
				0
				</span>
				</a></li>
				</ul>			
			</div>		
	</div>
	<div class="colorB2 row">
		<div class="sizeContainer3">
			<div class="col-sm-6">
				<div class="logo">
					<a class="" href="<%=base_url%>"><img src="images/logo.png" alt="Prodigy Fasteners" /></a>
				</div>					
			</div>

			<div class="col-sm-4 search-bar-header">					
				<div class="search-form">
					<input type="hidden" name="mode" value="normal" />
					<input type="text" placeholder="" name="keyword" id="keyword"  class="search" id="search" onKeyUp="submitSearch(event)"/>
					<input type="button" value="" class="search_button" onclick="search()"/>
				</div>					
			</div>
			<div class="col-sm-2 icon">
				<ul>
				<li><a href="wishlist"><i class="far fa-heart" style="font-size: 30px; color: #ffffff;"></i></a></li>
				<li>
				<a href="cart"><i class="fal fa-shopping-cart" style="font-size: 30px; color: #ffffff; font-weight: 900;">
				</i>
				<span id="cart-total2" class="cart-total2">
				0
				</span>
				</a></li>
				</ul>
			</div>		
		</div>
		</div>
	</div>
	
	<div class="row colorB">
		<div class="col-md-12">
		 <div class="sizeContainer2">	
	
			  <div class="row">
				<div class="col-sm-3">
					<h5>Select Vehicle</h5>
				</div>
				  <div class="col-sm-2">
						<select class="search_inventory-year" name="search-year" id="search-year"  onchange="selectyear()">
							<option value="">Year</option>		
						</select>
				</div>
	
				<div class="col-sm-2">
					<select class="search_inventory-make" name="search-make" id="search-make" disabled onchange="selectmake()">
						<option value="">Make</option>			
					</select>
	
				</div>
	
	
				<div class="col-sm-2">
	
					<select class="search_inventory-model" name="search-model" id="search-model" disabled>
						<option value="">Model</option>
					</select>
	
				</div>
				<div class="col-sm-2">
					<input type="submit" class="search_inventory-btn" value="SEARCH" onclick="advancesearch();" />
			  </div>
	
			  </div>
			</div>
		  </div>
	  </div>
	

	<div class="menu">
		<div class="menunav">
			<ul>
				<li><a href="category/powerstroke">Powerstroke</a></li>
				<li><a href="category/cummins">Cummins</a></li>
				<li><a href="category/duramax">Duramax</a></li>
				<li><a href="category/powersports">Powersports</a></li>
				<li><a href="category/apparel">Apparel</a></li>
			</ul>
		</div>
	</div>