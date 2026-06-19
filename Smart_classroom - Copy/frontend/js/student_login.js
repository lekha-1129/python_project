function login(){

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let pass = document.getElementById("pass").value;

    if(!name){
        alert("Enter name");
        return;
    }

    if(email === "student@gmail.com" && pass === "123"){

        localStorage.setItem("name", name);

        window.location.href = "student.html";

    } else {
        alert("Wrong login");
    }
}