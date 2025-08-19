<%@include file="header.jsp" %>
<%@include file="db.jsp" %>
<%
	int product_id;
	String title;
	String description;
	String currency;
	float price;
	float sellprice;
	String mainimage;
	int actual_quantity;
	String brand;
	int category_id;
	String alias;
	String category;
	String video;
	String product_manual;
	
	String query = "select pm.*,bm.Brand,cm.Category from product_master pm,brand_master bm,category_master cm where pm.ID="+ request.getParameter("pid") +" and pm.Alias like '%" + request.getParameter("alias") + "%' and pm.Status=1 and pm.BrandID=bm.ID and pm.CategoryID=cm.ID";
	ResultSet rs=st.executeQuery(query);
	while(rs.next())
	{		
		product_id = rs.getInt(1);
		title = rs.getString(3);
		description = rs.getString(11);
		currency = rs.getString(7);
		price = rs.getFloat(5);
		sellprice = rs.getFloat(6);
		mainimage = rs.getString(12);
		actual_quantity = rs.getInt(4);
		brand = rs.getString(27);
		category_id = rs.getInt(8);
		alias = rs.getString(14);
		category = rs.getString(28);
		if(rs.getString(21)!=null || rs.getString(21)!="")
		{
			video = rs.getString(21);
		}
		else
		{
			video = "";
		}
			
		if(rs.getString(25)!=null || rs.getString(25)!="")
		{
			product_manual = rs.getString(25);
		}
		else
		{
			product_manual = null;
		}
	}
%>
<link rel="stylesheet" href="//code.jquery.com/ui/1.12.1/themes/base/jquery-ui.css">
<link href="http://www.jqueryscript.net/css/jquerysctipttop.css" rel="stylesheet" type="text/css">
<link rel="stylesheet" type="text/css" href="css/jquery-picZoomer.css">
<script src="https://code.jquery.com/jquery-1.12.4.js"></script>
<script src="https://code.jquery.com/ui/1.12.1/jquery-ui.js"></script>
<script>
var $w = jQuery.noConflict();
function addToCart(id)
{
    $w.post("add-cart", {pid: id, quantity: $w("#demoInput").val()}, function (data) {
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

function buyNow(id)
{
    $w.post("add-cart", {pid: id, quantity: $w("#demoInput").val()}, function (data) {
        if (data)
        {		
			window.location.href="cart";
        }
		else
        {
            alert("Can't add.");
        }
    });
}

function wishlist_add(id)
{
	$w.post("wishlist-add",{id:id},function(data)
	{
		if(data)
		{			
			window.location.href="wishlist";			
		}
		else
		{
			alert("Can't process");
		}
	});
}

function write_review(product_id)
{
	window.location.href="write-review?product_id=" + product_id;
}
</script>
<style>
    input[type=number]::-webkit-inner-spin-button {
    display: none;
}
input[type=number]::-webkit-outer-spin-button,
input[type=number]::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
}
input[type=number] {
  -moz-appearance: textfield;
}
.piclist{
        margin-top: 15px;
        margin-left: 15px;
    }
    
    .piclist li {
    display: inline-block;
    width: 90px;
    height: 90px;
    margin-right: 10px;
    margin-bottom: 10px;
}
    .piclist li img{
        width: 100%;
        height: auto;
        border-radius: 3%;
    }

    .picZoomer-pic-wp,
    .picZoomer-zoom-wp
    {
        border-radius: 1% !important;
    }
    .picZoomer-zoom-wp{
        border: 1px solid #000;
         background: #ffffff;
        z-index: 999;
    }
    .picZoomer-pic-wp
    {
    	z-index: 0;
    	width: 100% !important;
    	height: 332px !important;
    }
    @media only screen and (min-device-width :414px) and (max-device-width :515px) {
    .piclist li {
        width: 107px !important;
        height: 107px !important;
    }
    }
</style> 
<ul class="breadcrumb">
	<div class="container">
		<li><a href="<%=base_url%>">Home</a></li>
		<li><a href="shop.jsp">Shop</a></li>
		<li><%=title%></li>
	</div>
</ul>
<div class="container bootdey">
	<div class="row">      
        <div class="col-md-6">
			<div class="pro-img-details">
			<%
				if(mainimage==null || mainimage=="")
				{
			%>
			<img src="images/no-image.jpg" border="1px" alt="">
			<%
				}
				else
				{
			%>
				<img id="mainimage" name="mainimage" src="<%=mainimage%>" alt="<%=title%>">
			<%
				}
			%>
				<!--
				<div class="pro-img-list">					
					<?php
						if(isset($pro_gallery) && count($pro_gallery) > 0)
						{
					?>
					<a><img src="<?=$mainimage;?>" alt="<?=$title;?>" style="width:70px;" onclick="mainimage.src=this.src" /></a>
					<?php
							foreach($pro_gallery as $pgal)
							{
					?>
					<a><img src="<?=$pgal;?>" alt="<?=$title;?>" style="width:70px;" onclick="mainimage.src=this.src" /></a>
					<?php
							}							
						}
					?>
				</div>
				-->
			</div>
		</div>
		<div class="col-md-6">
			<h4 class="pro-d-title"><?=$title;?></h4>
			<div class="rating1">
				<?php
					$query = "SELECT count(*) as TotalReview,sum(Rating) as TotalRating FROM product_review_master WHERE ProductID= " . $product_id;
			
					$reviews = $this->User_Model->exe_query($query);

					$totalreview = 0;
					$totalrating = 0;

					if($reviews->num_rows() > 0)
					{
						foreach($reviews->result() as $re)
						{
							$totalreview = $re->TotalReview;
							$totalrating = $re->TotalRating;
						}
					}
					$starrating = number_format($totalrating / $totalreview,0)*10;
																		
					if($starrating>0)
					{
						$starrating = $starrating/10;
						for($i=1;$i<=$starrating;$i++)
						{
				?>
					<span class="fa fa-star checked"></span>
				<?php
						}
						
						for($j=$i;$j<=5;$j++)
						{
				?>
					<span class="fa fa-star"></span>
				<?php
						}
					}
					else
					{
				?>
					<span class="far fa-star"></span>
					<span class="far fa-star"></span>
					<span class="far fa-star"></span>
					<span class="far fa-star"></span>
					<span class="far fa-star"></span>
				<?php
					}
				?>								
			</div>
			<div class="price">
				<?php
					if((float)$sellprice < (float)$price)
					{
				?>
				<span class="amount-old"><?=$currency.$price;?></span> <span class="pro-price"> <?=$currency.$sellprice;?></span>
				<?php
					}
					else
					{
				?>
				<span class="pro-price"> <?=$currency.$price;?></span>
				<?php
					}
				?>
			</div>
			<div class="category" style="padding-top:0 !important">Category: <?=$category;?></div>
			<div class="brand-product">Brand: <?=$brand;?></div>
			<div class="pcode-product">Product Code: <?=$product_id;?></div>
			<div class="stock-product">Availability: 
				<?php 
					if($actual_quantity>0)
					{
						echo "In Stock";
					}
					else
					{
						echo "Out of Stock";
					}
				?>
			</div>
			<p class="title"><?=$description;?></p>
			<div class="row add-to-cart">
				<h4>Quantity</h4>
			</div>
			<div class="col-md-4 product-qty">
					<span class="btn btn-default btn-lg btn-qty">
					<span class="fa fa-plus" aria-hidden="true" onclick="increment()"></span>
  						</span>
  					<input class="btn btn-default btn-lg btn-qty" type="number" id="demoInput" value="1" min="1" max="50" readonly>
  						<span class="btn btn-default btn-lg btn-qty">
                                                    <span class="fa fa-minus" aria-hidden="true" onclick="decrement()"></span>
   						
  						</span>
			</div> 
			<script>
				function increment() {
						   document.getElementById('demoInput').stepUp();
						}
				function decrement() {
						   document.getElementById('demoInput').stepDown();
						}
			</script>
			<?php
				if($actual_quantity > 0)
				{
			?>
				<button class="cart" onclick="addToCart(<?=$product_id;?>)">Add To Cart</button>
				<button class="cart" onclick="buyNow(<?=$product_id;?>)">Buy Now</button>
			<?php
				}
			?>
 			<button class="cart" onclick="wishlist_add(<?=$product_id;?>)">Add To Wishlist</button> 			
			<div class="row">
				<div class="col-md-4 socialmedia3">
					<a href="http://www.facebook.com/sharer.php?u=<?=BASEURL;?>product/<?=$alias;?>"><img src="<?=IMAGES;?>fb.png" alt=""></a>
					<a href="http://twitter.com/share?text=<?=$title;?>&url=<?=BASEURL;?>product/<?=$alias;?>"><img src="<?=IMAGES;?>twitter.png" alt=""></a>
					<a href="https://api.whatsapp.com/send?text=<?=BASEURL?>/product/<?=$alias;?>"><img src="<?=IMAGES;?>whatsapp.png" alt=""></a>
				</div>
				<?php
				if(isset($product_manual) && !empty($product_manual))
				{
				?>
				<div class="col-md-6 manual">					
					<a href="<?=$product_manual?>" class="menual" target="_blank">Download Manual</a>
				</div>
				<?php
				}
				?>
			</div>
		</div>
	</div>
</div>
<div id="main" class="main-5">
	<div class="container">
		<div class="accordion" id="faq">
		<?php
		$product_tab = $this->User_Model->exe_query("SELECT * FROM product_info_tab_master where ProductID = " . $product_id);
		if($product_tab->num_rows() > 0)
		{
			foreach($product_tab->result() as $ptab)
			{
		?>
			<div class="card" id="common-card">				
				<div class="card-header" id="faqhead<?=$ptab->ID;?>">
					<a href="#" class="btn btn-header-link collapsed" data-toggle="collapse" data-target="#faq<?=$ptab->ID;?>"
                                           aria-expanded="true" aria-controls="faq<?=$ptab->ID;?>" style="background-color: #e1e1e1 !important; font-size:22px !important;"><?=$ptab->TabTitle;?></a>
				</div>
				<div id="faq<?=$ptab->ID;?>" class="collapse" aria-labelledby="faqhead<?=$ptab->ID;?>" data-parent="#faq" style="background-color:#f9f9f9">
					<div class="card-body">
						<?=$ptab->TabContent;?>
					</div>
				</div>
			</div>
		<?php
			}
		}
		
		if($video!="0")
		{
		?>
			<div class="card" id="common-card">				
				<div class="card-header" id="faqhead0">
					<a href="#" class="btn btn-header-link collapsed" data-toggle="collapse" data-target="#faq0"
                                           aria-expanded="true" aria-controls="faq0" style="background-color: #e1e1e1 !important; font-size:22px !important;">Video</a>
				</div>
				<div id="faq0" class="collapse" aria-labelledby="faqhead0" data-parent="#faq" style="background-color:#f9f9f9">
					<div class="card-body">
						<div class="embed-responsive embed-responsive-16by9">
							<iframe width="100%" height="500px" src="<?=$video?>" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>
						</div>
					</div>
				</div>
			</div>
		<?php
		}
		?>			
		</div>
    </div>
</div>

<div class="bgarrivals-product">
	<div class="arrivals mt-5">		
		<div class="col-md-12">
			<div class="arrivals-title"><h6>RELATED PRODUCT</h6></div>
			<div class="w-100"></div>			
			<%@include file="related-products.jsp" %>
		</div>
	</div>
</div>
<%@include file="customer-reviews.jsp" %>
<%@include file="footer.jsp" %>
