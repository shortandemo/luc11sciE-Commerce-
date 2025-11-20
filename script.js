function signin() {
    let email = document.getElementById("Email").value;
    let password = document.getElementById("Password").value;
    let error = document.getElementById("Error");

    if(email ==="admin" && password ==="12345")  {
        alert("Sign In Succesful!!");
        window.location.href="home.html";
    } else {
        error.textcontent ="Invalid Username or Password!";
    }      
}