function togglePassword(id){

let input =
document.getElementById(id);

if(input.type==="password"){

input.type="text";

}
else{

input.type="password";

}

}


function signup(){

let name =
document.getElementById("name");

let email =
document.getElementById("email");

let password =
document.getElementById("password");

let confirm =
document.getElementById("confirm");

let error =
document.getElementById("error");


if(
name.value===""||
email.value===""||
password.value===""||
confirm.value===""
){

error.innerHTML=
"Please fill all fields";

return;

}


if(
password.value!==
confirm.value
){

error.innerHTML=
"Passwords do not match";

return;

}

error.innerHTML="";


document
.getElementById("popup")
.style.display="block";


name.value="";
email.value="";
password.value="";
confirm.value="";


setTimeout(()=>{

document
.getElementById("popup")
.style.display="none";

},3000);

}