const eyeBtn = document.getElementById("show-password-btn")
const passwordInput = document.getElementById("password-signup")

let isPasswordHidden = true

eyeBtn.addEventListener("click",  () => {
    
    if(isPasswordHidden){
        passwordInput.type = "text"
        eyeBtn.src = "./pics/crossed-eye-icon.svg"
        isPasswordHidden = false
    }
    else{
        passwordInput.type = "password"
        eyeBtn.src = "./pics/eye-icon.svg"
        isPasswordHidden = true
    }

    
})