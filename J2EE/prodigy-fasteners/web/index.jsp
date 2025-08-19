<%@ include file="header.jsp" %>
<div class="banner">
	<div class="w3-content w3-section">
		<a href=""><img class="mySlides" src="images/banner1.png" alt="" title="" style="width:100%" /></a>
	</div>
</div>
<div class="category">
	<div class="row justify-content-center">
		<div class="col-sm-4" id="cat-top">
			<div class="card2">
				<img src="images/cat1.png" />
        		<h5 class="card-title-home" onclick="window.location.href='category/head-studs'">HEAD STUDS</a></h5>
    		</div>
		</div>

		<div class="col-sm-4" id="cat-top">
			<div class="card2">
				<img src="images/cat2.png" />
				<h5 class="card-title-home" onclick="window.location.href='category/fasteners'">FASTENERS</h5>
    		</div>
		</div>
  			
		<div class="w-100"></div>
		
		<div class="col-sm-4 pt-3">
			<div class="card2">
				<img src="images/cat3.png" />
				<h5 class="card-title-home" onclick="window.location.href='category/tools'">TOOLS</h5>
			</div>
		</div>

		<div class="col-sm-4 pt-3">
			<div class="card2">
				<img src="images/cat4.png" />
				<h5 class="card-title-home" onclick="window.location.href='category/apparel'">APPAREL</h5>
			</div>
		</div>
	</div>
</div>

<div class="bgarrivals">
	<div class="arrivals mt-5">		
		<div class="col-md-12">
			<div class="arrivals-title-home"><h6>TOP SELLERS</h6></div>
			<div class="w-100"></div>
			<div class="row">
				<%@ include file="home-products.jsp" %>  
			</div>
		</div>	
	</div>
</div>

<div class="aboutus">
	<a href="about-us"><img src="images/aboutus.png" /></a>
</div>

<div class="brand">
		<div class="container">		
			<%@ include file="brand.jsp" %>  
		</div>
</div>
<%@ include file="footer.jsp" %>