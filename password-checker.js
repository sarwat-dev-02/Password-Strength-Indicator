const inputfield = document.querySelector("#password");
const outputfield = document.querySelector("span");

inputfield.addEventListener("input", function(){
 const inputPassword = inputfield.value;
 console.log(inputPassword);
 if(inputPassword.length < 8){
    outputfield.innerText = "Password is too short";
    outputfield.style.color = "red";
 }else{
   //  outputfield.innerText = "Password is long enough";
   //  outputfield.style.color = "green";
//upper case : A-Z
//Lower case : a-z
// numeric letter : 0-9
// special key : !@#$%^&*()-_=+\|[]{};:/?.>
console.log(inputPassword.search(/[A-Z]/));
 if(inputPassword.search(/[A-Z]/) == -1){
   outputfield.innerText = "Password is missing Upper Case Letter";
   outputfield.style.color = "red";
}
else if(inputPassword.search(/[a-z]/) == -1){
   outputfield.innerText = "Password is missing Lower Case Letter";
   outputfield.style.color = "red";
}
else if(inputPassword.search(/[0-9]/) == -1){
   outputfield.innerText = "Password is missing Numeric Letter";
   outputfield.style.color = "red";
}
else if(inputPassword.search(/[\!\@\#\$\%\^\&\*\(\)\-\_\=\+\\\|\[\]\{\}\;\:\/\?\.\>]/) == -1){
   outputfield.innerText = "Password is missing Special Key";
   outputfield.style.color = "red";
}
else{
   outputfield.innerText = "Password is strong enough";
   outputfield.style.color = "green";
}}
});