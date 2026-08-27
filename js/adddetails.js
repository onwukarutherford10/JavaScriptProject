const dashboardLocation = document.querySelector('#dashboardLocation');
const createPlayers = document.querySelector('#createPlayers');
const rightAdminDashboardMain = document.querySelector('#rightAdminDashboardMain');
const playersInputBoxContainner = document.querySelector('#playersInputBoxContainner')
const dashboardLight = document.querySelector('#dashboardLight');
const adminDashboardShortRecordsContainner = document.querySelector('#adminDashboardShortRecordsContainner');
const adminDashboardShortRecords = document.querySelector('#adminDashboardShortRecords');
const rightAdminDashboardMainParent = document.querySelector('#rightAdminDashboardMainParent');
const createTeams = document.querySelector('#createTeams');
const teamsInputBoxContainner = document.querySelector('#teamsInputBoxContainner');
const createCoaches = document.querySelector('#createCoaches');
const coachesInputBoxContainner = document.querySelector('#coachesInputBoxContainner');
const playerSubmit = document.querySelector('#playersSubmit')
const addPlayerErrorMesseage = document.querySelector('#addPlayerErrorMesseage')
const teamSubmit = document.querySelector('#teamSubmit')
const teamsErrorMessage = document.querySelector('#teamsErrorMessage')



// RECORD COUNTS
const playersCount = document.querySelector('#playersCount')
const teamsCount = document.querySelector('#teamsCount')


// PLAYERS ACCESSING
const teamName = document.querySelector('#teamName');
const managerName = document.querySelector('#managerName');
const league = document.querySelector('#league');
const teamsNationality = document.querySelector('#teamsNationality');

function accessDashbord(){
    dashboardLocation.textContent = 'Dashboard'
    displayPlayersContainner.style.display = 'none'
    adminDashboardShortRecordsContainner.style.display = 'block'
    adminDashboardShortRecords.style.marginLeft = '2rem'
    rightAdminDashboardMainParent.style.marginLeft = '2rem'
    rightAdminDashboardMain.style.display = 'block'
    playersInputBoxContainner.style.display = 'none'
    coachesInputBoxContainner.style.display = 'none'
    teamsInputBoxContainner.style.display = 'none'
}
function hideDashboard(){
    adminDashboardShortRecordsContainner.style.display = 'none'
    rightAdminDashboardMain.style.display = 'none'
}
dashboardLight.addEventListener('click', ()=>{
    accessDashbord()
})

createPlayers.addEventListener('click', ()=>{
    hideDashboard()
    dashboardLocation.textContent = 'Add New Players'
    playersInputBoxContainner.style.display = 'block'
    teamsInputBoxContainner.style.display = 'none'
    coachesInputBoxContainner.style.display = 'none'
    displayPlayersContainner.style.display = 'none'
    displayTeamsContainner.style.display = 'none'
})

createTeams.addEventListener('click', ()=>{
    dashboardLocation.textContent = 'Add New Team'
    adminDashboardShortRecordsContainner.style.display = 'none'
    rightAdminDashboardMain.style.display = 'none'
    playersInputBoxContainner.style.display = 'none'
    coachesInputBoxContainner.style.display = 'none'
    teamsInputBoxContainner.style.display = 'block'
    displayPlayersContainner.style.display = 'none'
    displayTeamsContainner.style.display = 'none'
})

createCoaches.addEventListener('click', ()=>{
    dashboardLocation.textContent = 'Add New Coach'
    adminDashboardShortRecordsContainner.style.display = 'none'
    rightAdminDashboardMain.style.display = 'none'
    playersInputBoxContainner.style.display = 'none'
    teamsInputBoxContainner.style.display = 'none'
    coachesInputBoxContainner.style.display = 'block'
    displayPlayersContainner.style.display = 'none'
    displayTeamsContainner.style.display = 'none'
})

const playersStorage = JSON.parse(localStorage.getItem('playersStorage')) || []
playersCount.textContent = playersStorage.length

playerSubmit.addEventListener('click', ()=>{
    
      const playersFirstName = document.querySelector('#firstName');
      const playersLastName = document.querySelector('#lastName');
      const playersDateOfBirth = document.querySelector('#dateOfBirth');
      const playersNationality = document.querySelector('#nationality');

      const playerFullName = playersFirstName.value.trim() + ' ' + playersLastName.value.trim();
      const playersFullNameModifiedName = formatName(playerFullName)
      const thePlayerNationality = formatName(playersNationality.value.trim())
      

      const dob = new Date(playersDateOfBirth.value)
      const age = new Date().getFullYear() - dob.getFullYear()

       if(playersFirstName.value.trim() === '' || playersLastName.value.trim() === '' || thePlayerNationality === ''){
        addPlayerErrorMesseage.textContent = 'Please provide all the details'

        return
       }
       
        playersStorage.push({
               fullName : playersFullNameModifiedName,
               nationality : thePlayerNationality,
               playersAge : age
            })
        localStorage.setItem('playersStorage', JSON.stringify(playersStorage));  
        
    dashboardLocation.textContent = 'Dashboard'
    adminDashboardShortRecordsContainner.style.display = 'block'
    adminDashboardShortRecords.style.marginLeft = '2rem'
    rightAdminDashboardMainParent.style.marginLeft = '2rem'
    rightAdminDashboardMain.style.display = 'block'
    playersInputBoxContainner.style.display = 'none'
    coachesInputBoxContainner.style.display = 'none'    
})

console.log(playersStorage)

const teamsStorage = JSON.parse(localStorage.getItem('teamsStorage'))|| []
teamsCount.textContent = teamsStorage.length
teamSubmit.addEventListener('click', ()=>{
    const teamName = document.querySelector('#teamName')
    const managerName = document.querySelector('#managerName')
    const league = document.querySelector('#league')
    const teamNationality = document.querySelector('#teamNationality')

    const teamsModifliedName = formatName(teamName.value.trim())
    const managerModifliedName = formatName(managerName.value.trim())
    const leagueModifliedName = formatName(league.value.trim())
    const theTeamNationality = formatName(teamNationality.value.trim())
     
    if(teamsModifliedName === '' || managerModifliedName === '' || leagueModifliedName === '' || theTeamNationality === ''){
        teamsErrorMessage.textContent = 'Please provide all the details'


        return
    }

    teamsStorage.push({
        teamName : teamsModifliedName,
        managerName : managerModifliedName,
        leagueName : leagueModifliedName,
        nationality : theTeamNationality
    })
    localStorage.setItem('teamsStorage', JSON.stringify(teamsStorage))

    dashboardLocation.textContent = 'Dashboard'
    adminDashboardShortRecordsContainner.style.display = 'block'
    adminDashboardShortRecords.style.marginLeft = '2rem'
    rightAdminDashboardMainParent.style.marginLeft = '2rem'
    rightAdminDashboardMain.style.display = 'block'
    playersInputBoxContainner.style.display = 'none'
    coachesInputBoxContainner.style.display = 'none'
    teamsInputBoxContainner.style.display = 'none'
})

console.log(teamsStorage)




function formatName(name){
   return name.trim().split(' ').map(word =>{
       return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
   })
   .join(' ')
}