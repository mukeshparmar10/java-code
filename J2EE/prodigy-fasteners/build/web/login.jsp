<%@ include file="header.jsp" %>
<style>
.err{color:#ff0000;}
.suc{color:#ffffff;}
</style>
<ul class="breadcrumb">
	<div class="container breadcrumb-container">
		<li><a href="<%=base_url%>">Home</a></li>
		<li>Login</li>
	</div>
</ul>
<div class="container-login-form">
	<div class="row">
		<div class="col-sm-6 new-customer">
			<div class="new-customer-container">
				<div class="new-customer-head">
					<img src="./images/edit.svg" alt="">
					<h5>New Customer</h5>					
				</div>
				<hr>
				<div class="new-customer-content">
					<p>By creating an account you will be able to shop faster, be up to date on an order's status, and keep track of the orders you have previously made.</p>
				</div>
				<hr>
				<div class="button-container">
					<button class="new-customer-button" onclick="window.location.href='<?=BASEURL;?>register'">Continue</button>	
				</div>					
			</div>
		</div>
		<div class="col-sm-6 login-customer">
			<div class="login-customer-container">
				<h5>Returning Customer</h5>
				<div class="email">
					<p>E-Mail Address</p>					
					<input type="text" name="email" id="input-email" onKeyUp="submitForm(event)" />
				</div>
				<div class="password">
					<p>Password</p>
					<input type="password" name="password" id="input-password" onKeyUp="submitForm(event)" />
				</div>
				<div class="button-container2">
					<button class="login-customer-button" onclick="login()">Login</button>
					<button class="login-customer-button2" onclick="window.location.href='<?=BASEURL;?>forget-password'">Forget Password</button>
				</div>
				<div class="button-container2" id="login-message" style="text-align:center !important;"></div>
			</div>
		</div>
	</div>	
</div>
<script>
var $w = jQuery.noConflict();
function login()
{
	var valid=true;
	if($w("#input-email").val()=="")
	{
		$w("#login-message").html('<span class="err">Please enter email</span>');
		$w("#input-email").focus();
		valid=false;
		return false;
	}
	else
	{
		var re = /^([\w-]+(?:\.[\w-]+)*)@((?:[\w-]+\.)*\w[\w-]{0,66})\.([a-z]{2,6}(?:\.[a-z]{2})?)$/i;
		if(re.test($("#input-email").val())==false)
		{
			$w("#login-message").html('<span class="err">Please enter valid email</span>');
			$w("#input-email").focus();
			valid=false;
			return false;
		}
		else
		{
			var email = $w("#input-email").val();
		}
	}
	
	if($w("#input-password").val()=="")
	{
		$w("#login-message").html('<span class="err">Please enter password</span>');
		$w("#input-password").focus();
		valid = false;
		return false;
	}
	else
	{
		var password = $w("#input-password").val();
	}

	if(valid==true)
	{
		$w("#login-message").html('<img src="images/lazy-loader.gif" />');
		$w.post("login-process.jsp",{email:email,password:password},function(data){
			if(data)
			{				
				$w("#login-message").html(data);
			}
			else
			{
				$w("#login-message").html("<font color='red'>Does not Login. Please try again later.</font>");
			}
		});
	}
		
}
	
function submitForm(event)
{
	if(event.keyCode==13)
	{
		login();	
	}
}
</script>
<%@ include file="footer.jsp" %>