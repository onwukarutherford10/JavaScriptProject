// DISPLAY PLAYERS
const displayPlayers = document.querySelector('#displayPlayers')
const displayPlayersContainner = document.querySelector('#displayPlayersContainner')
const displayPlayersMain = document.querySelector('#displayPlayersMain')


// DISPLAY TEAMS
const displayTeams = document.querySelector('#displayTeams')
const displayTeamsContainner = document.querySelector('#displayTeamsContainner')
const displayTeamsMain = document.querySelector('#displayTeamsMain')


displayPlayers.addEventListener('click', ()=>{
    displayPlayersContainner.style.display = 'block'
    displayTeamsContainner.style.display = 'none'
    hideDashboard()
    playersInputBoxContainner.style.display = 'none'
    teamsInputBoxContainner.style.display = 'none'
    coachesInputBoxContainner.style.display = 'none'
    dashboardLocation.textContent = 'Players' 
    
    displayPlayersMain.innerHTML = ''
    playersStorage.forEach(player => {
        displayPlayersMain.innerHTML +=`
             <section id="displayPlayerDetailsBox">
               <p>${player.fullName}</p>
               <p>${player.nationality}</p>
               <p>${player.playersAge}</p>
             </section>
        `
    });
})

displayTeams.addEventListener('click', ()=>{
      displayTeamsContainner.style.display = 'block'
      hideDashboard()
      dashboardLocation.textContent = 'Teams'
      displayPlayersContainner.style.display = 'none'
      playersInputBoxContainner.style.display = 'none'
      teamsInputBoxContainner.style.display = 'none'
      coachesInputBoxContainner.style.display = 'none'

    displayTeamsMain.innerHTML = ''
    teamsStorage.forEach(team => {
        displayTeamsMain.innerHTML +=`
             <section id="displayTeamsDetailsBox">
               <p>${team.teamName}</p>
               <p>${team.managerName}</p>
               <p>${team.leagueName}</p>
               <p>${team.nationality}</p>
             </section>
        `
    }); 
    
})


