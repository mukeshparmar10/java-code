<%@ include file="header.jsp" %>
<%
	if(session.getAttribute("user_id")==null)
	{
		response.sendRedirect(base_url);
	}
%>
<style>
.err{color:#ff0000;}
.suc{color:#158423;}
</style>
<ul class="breadcrumb">
	<div class="container">
		<li><a href="<?=BASEURL;?>">Home</a></li>
		<li>Change Password</li>  
	</div>
</ul>
<div id="main" class="main-pass">
	<div class="container">
		<h4>Change Password</h4>
		<div class="cpassword">		
			<p>You can change password here.</p>
			<h5>Your Password Details</h5>
			<div class="row mb-3">
				<label for="colFormLabelLg" class="opass col-sm-3 col-form-label col-form-label-lg text-left"><span style= "color: #ff0000">*</span> Old Password</label>
				<div class="col-sm-8">
					<input type="password" class="form-control form-control-lg" name="old-password" id="input-old-password"  placeholder="Old Password" onkeyup="submitForm(event);" />
				</div>
			</div>

			<div class="row mb-3">
				<label for="colFormLabelLg" class="opass col-sm-3 col-form-label col-form-label-lg text-left"><span style= "color: #ff0000">*</span> New Password</label>
				<div class="col-sm-8">
					<input type="password" class="form-control form-control-lg" name="new-password" id="input-new-password" placeholder="New Password" maxlength="20" onkeyup="submitForm(event);" />
				</div>
			</div>

			<div class="row mb-3">
				<label for="colFormLabelLg" class="opass col-sm-3 col-form-label col-form-label-lg text-left"><span style= "color: #ff0000">*</span> Confirm New Password</label>
				<div class="col-sm-8">
					<input type="password" class="form-control form-control-lg" name="confirm-new-password" id="input-confirm-new-password" placeholder="Confirm New Password" maxlength="20" onkeyup="submitForm(event);" />
				</div>
			</div>  
			<button class="btn btn-success btn-lg cbsp" id="Changebutton" onclick="change_password()">Change Password</button>
			<div class="cpassword" style="margin:10px;" id="cp-message">&nbsp;</div>
		</div>		
		
	</div>
</div>
<script>
var $w = jQuery.noConflict();
function change_password()
{
	var valid=true;

	if($w("#input-old-password").val()=="")
	{
		$w("#cp-message").html('<span class="err">Please enter old password</span>');
		$w("#input-old-password").focus();
		valid = false;
		return false;
	}
	else
	{
		var old_password = $w("#input-old-password").val();
	}
	
	if($w("#input-new-password").val().length < 6)
	{
		$w("#cp-message").html('<span class="err">New password must be minimum 6 characters long</span>');
		$w("#input-new-password").focus();
		valid=false;
		return false;
	}
	else
	{
		if($w("#input-new-password").val()!=$w("#input-confirm-new-password").val())
		{
			$w("#cp-message").html('<span class="err">Confirm new password does not match</span>');
			$w("#input-confirm-new-password").focus();
			valid=false;
			return false;
		}
		else
		{
			var new_password = $w("#input-new-password").val()
		}
	}
	
	if(valid==true)
	{
		$w("#cp-message").html('<img src="<?= IMAGES ?>lazy-loader.gif" />');
		$w.post("change-password-process",{old_password:old_password,new_password:new_password},function(data){
			if(data)
			{
				$w("#cp-message").html(data);
				$w("#input-old-password").val('');
				$w("#input-new-password").val('');
				$w("#input-confirm-new-password").val('');				
			}
			else
			{
				$w("#cp-message").html("<font color='red'>Does not Register. Please try again later.</font>");				
			}
		});		
	}		
}

function submitForm(event)
{
	if(event.keyCode==13)
	{
		change_password();	
	}
}
</script>
<%@ include file="footer.jsp" %>
