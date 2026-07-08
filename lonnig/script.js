const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");

passwordInput.addEventListener("keypress", function(e){

    if(e.key === "Enter"){

        login();

    }

});

function login(){

    const username = usernameInput.value.trim();

    const password = passwordInput.value.trim();

    const error = document.getElementById("error");

    if(username === "admin" && password === "123456"){

        document.getElementById("loginBox").classList.add("hidden");

        document.getElementById("welcome").classList.remove("hidden");

    }
    else{

        error.textContent = "❌ Username หรือ Password ไม่ถูกต้อง";

    }

}