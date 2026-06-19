function login(){
    let email = document.getElementById("email").value;
    let pass = document.getElementById("pass").value;

    if(email === "teacher@gmail.com" && pass === "123"){
        window.location.href = "teacher.html";
    } else {
        alert("Wrong login");
    }
}