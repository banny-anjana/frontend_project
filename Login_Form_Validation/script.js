function validate(){
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;

  if(user === "" || pass === ""){
    document.getElementById("message").innerHTML = "Please fill all fields";
  } else {
    document.getElementById("message").innerHTML = "Login Successful";
  }
}