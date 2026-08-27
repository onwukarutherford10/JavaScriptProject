const newsDesktop = document.querySelector('#newsDesktop');
const newsInterface = document.querySelector('#newsInterface');
newsDesktop.addEventListener('click', ()=>{
      newsInterface.style.display = 'block'
      signUpInterface.style.display ='none'
      logInInterface.style.display = 'none'
      adminDashboard.style.display = 'none'
      homePageInterface.style.display ='none'
})

