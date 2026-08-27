const hamburgerIcon = document.querySelector('#hamburgerIcon');
const hamburgerNavContainner = document.querySelector('#hamburgerNavContainner');
const signUp = document.querySelector('#signUp');
const logIn = document.querySelector('#logIn');
const homePageInterface = document.querySelector('#homePageContainner');
const signUpInterface = document.querySelector('#signUpInterface');
const logInInterface = document.querySelector('#logInInterface');
const signUpToSignIn = document.querySelector('#SignUpToSignIn');
const signInToSignUp = document.querySelector('#SignInToSignUp');

const adminDashboard = document.querySelector('#adminDashboard')

// MOBILE SIGN IN AND OUT
const SignUpToSignInMobile = document.querySelector('#SignUpToSignInMobile')
const SignInToSignUpMobile = document.querySelector('#SignInToSignUpMobile')

//  VERIFICATION INPUT
const signUpBtn = document.querySelector('#signUpBtn')
const personEmail = document.querySelector('#userEmail')
const personPassword = document.querySelector('#userPassword')
const retypedPassword = document.querySelector('#confirmPassword')
const signUpErrorMessage = document.querySelector('#signUpErrorMessage')

const logInPersonEmail = document.querySelector('#logInUserEmail')
const logInPersonPassword = document.querySelector('#logInUserPassword')
const logInErrorMessage = document.querySelector('#logInErrorMessage')
const logInBtn = document.querySelector('#logInBtn')

// BACK TO HOME PAGE
const  logoLogIn = document.querySelector('#logoLogIn');
const  logoSignUp = document.querySelector('#logoSignUp');
const  adminImage = document.querySelector('#adminImage');
const adminMenuContainer = document.querySelector('#adminMenuContainer');
const adminHome = document.querySelector('#adminHome');
const adminLogOut = document.querySelector('#adminLogOut')



const usersDetails = JSON.parse(localStorage.getItem('usersDetails')) || []

hamburgerIcon.addEventListener('click', ()=>{
    if(hamburgerNavContainner.style.display === 'block'){
        hamburgerNavContainner.style.display = 'none'
    }else{
        hamburgerNavContainner.style.display = 'block'
    }
})

signUp.addEventListener('click', ()=>{
    signUpInterface.style.display = 'block'
    homePageInterface.style.display = 'none'
    logInInterface.style.display = 'none'
    adminDashboard.style.display = 'none'
})

logIn.addEventListener('click', ()=>{
    logInInterface.style.display = 'block'
    homePageInterface.style.display = 'none'
    signUpInterface.style.display = 'none'
    adminDashboard.style.display = 'none'
})


signUpToSignIn.addEventListener('click', ()=>{
    signUpInterface.style.display = 'none'
    homePageInterface.style.display = 'none'
    logInInterface.style.display = 'block'
    adminDashboard.style.display = 'none'
})
SignUpToSignInMobile.addEventListener('click', ()=>{
    signUpInterface.style.display = 'none'
    homePageInterface.style.display = 'none'
    logInInterface.style.display = 'block'
    adminDashboard.style.display = 'none'
})


signInToSignUp.addEventListener('click', ()=>{
    logInInterface.style.display = 'none'
    homePageInterface.style.display = 'none'
    signUpInterface.style.display = 'block'
    adminDashboard.style.display = 'none'
})
SignInToSignUpMobile.addEventListener('click', ()=>{
    logInInterface.style.display = 'none'
    homePageInterface.style.display = 'none'
    signUpInterface.style.display = 'block'
    adminDashboard.style.display = 'none'
})


// VERIFICATION SIGN UP
signUpBtn.addEventListener('click', ()=>{
    const userEmail = personEmail.value
    const userPassword = personPassword.value
    const confirmPassword = retypedPassword.value
    if(userEmail.trim() === ''){
        signUpErrorMessage.textContent = 'Email is required'
    }else if(!userEmail.includes('@') || !userEmail.includes('.')){
        signUpErrorMessage.textContent = 'Please enter a valid email'
    }else if(confirmPassword !== userPassword){
        signUpErrorMessage.textContent = 'Passwords are not the same'
    }else if(userPassword.length < 6){
        signUpErrorMessage.textContent = 'Password must be at least 6 charaters'
    }else{
        usersDetails.push({
            userEmail : userEmail,
            userPassword : userPassword
        })
        adminDashboard.style.display = 'block'
        signUpInterface.style.display = 'none'
        homePageInterface.style.display = 'none'
        logInInterface.style.display = 'none'
    }
    localStorage.setItem('usersDetails', JSON.stringify(usersDetails))
    console.log(usersDetails)
})

// VERIFICATION LOGIN

logInBtn.addEventListener('click', ()=>{
    const logInUserEmail = logInPersonEmail.value
    const logInUserPassword = logInPersonPassword.value
    const foundUser = usersDetails.find(user=>
        user.userEmail === logInUserEmail && user.userPassword === logInUserPassword
    )

    if(logInUserEmail.trim() === '' || logInUserPassword === ''){
        logInErrorMessage.textContent = 'Please provide account information'
    }else if(foundUser){
        adminDashboard.style.display = 'block'
        logInInterface.style.display = 'none'
        homePageInterface.style.display = 'none'
        signUpInterface.style.display = 'none'
    }else{
        logInErrorMessage.textContent = 'user not found'
    }
})


logoLogIn.addEventListener('click', ()=>{
    logInInterface.style.display = 'none'
    signUpInterface.style.display = 'none'
    homePageInterface.style.display = 'block'
})
logoSignUp.addEventListener('click', ()=>{
    logInInterface.style.display = 'none'
    signUpInterface.style.display = 'none'
    homePageInterface.style.display = 'block'
})


adminImage.addEventListener('click', ()=>{
    adminMenuContainer.style.display = 'block'
})

adminHome.addEventListener('click', ()=>{
    homePageInterface.style.display = 'block'
    adminDashboard.style.display = 'none'
})
adminLogOut.addEventListener('click', ()=>{
    adminDashboard.style.display = 'none'
    logInInterface.style.display = 'block'
    signUpInterface.style.display = 'none'
})