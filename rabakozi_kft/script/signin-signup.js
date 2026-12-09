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

const formBtnWrapper = document.getElementById("signin-up-form-btn")
const signinToggleBtn = document.getElementById("signin-toggle-btn")
const signupToggleBtn = document.getElementById("signup-toggle-btn")
const formSignin = document.getElementById("signin-form")
const formSignup = document.getElementById("signup-form")

signinToggleBtn.addEventListener("click", () => {

    formBtnWrapper.classList.add("active-form-btn")
    signinToggleBtn.classList.add("active-form-btn-bg")
    signupToggleBtn.classList.remove("active-form-btn-bg")
    
    formSignin.style.display = "block"
    formSignup.style.display = "none"

})

signupToggleBtn.addEventListener("click", () => {

    formBtnWrapper.classList.remove("active-form-btn")
    signupToggleBtn.classList.add("active-form-btn-bg")
    signinToggleBtn.classList.remove("active-form-btn-bg")

    formSignup.style.display = "block"
    formSignin.style.display = "none"
    
})






