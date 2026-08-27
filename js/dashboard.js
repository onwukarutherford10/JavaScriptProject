const dashboardBox = document.querySelector('#dashboardBox');
const homeArrow = document.querySelector('#homeArrow');
const homeDownArrow = document.querySelector('#homeDownArrow');
const dashboardActiveState = document.querySelector('#dashboardActiveState');
const dashboardItems = document.querySelector('#dashboardItems');

// ACCESSING PLAYERS

const playersBox = document.querySelector('#playersBox');
const playersArrow = document.querySelector('#playersArrow');
const playersDownArrow = document.querySelector('#playersDownArrow');
const playerActiveState = document.querySelector('#playerActiveState');
const playersItems = document.querySelector('#playersItems');

// ACCESSING TEAMS

const teamsBox = document.querySelector('#teamsBox');
const teamsItems = document.querySelector('#teamsItems');
const teamsArrow = document.querySelector('#teamsArrow');
const teamsDownArrow = document.querySelector('#teamsDownArrow');
const teamsActiveState = document.querySelector('#teamsActiveState');

// ACCESSING COACHES

const coachesBox = document.querySelector('#coachesBox');
const coachesItems = document.querySelector('#coachesItems');
const coachesArrow = document.querySelector('#coachesArrow');
const coachesDownArrow = document.querySelector('#coachesDownArrow');
const coachesActiveState = document.querySelector('#coachesActiveState')

// ACCESSING LEAGUES
const leaguesBox = document.querySelector('#leaguesBox');
const leaguesItems = document.querySelector('#leaguesItems');
const leaguesArrow = document.querySelector('#leaguesArrow');
const leaguesDownArrow = document.querySelector('#leaguesDownArrow');
const leaguesActiveState = document.querySelector('#leaguesActiveState');

// ACCESSS TOURNAMENT 
const tournamentBox = document.querySelector('#tournamentBox');
const tournamentItems = document.querySelector('#tournamentItems');
const tournamentArrow = document.querySelector('#tournamentArrow');
const tournamentDownArrow = document.querySelector('#tournamentDownArrow');
const tournamentActiveState = document.querySelector('#tournamentActiveState');

// ACCESS STATS
const statsBox = document.querySelector('#statsBox');
const statsItems = document.querySelector('#statsItems');
const statsArrow = document.querySelector('#statsArrow');
const statsDownArrow = document.querySelector('#statsDownArrow');
const statsActiveState = document.querySelector('#statsActiveState');

// ACCESS NEWS 
const newsBox = document.querySelector('#newsBox');
const newsItems = document.querySelector('#newsItems');
const newsArrow = document.querySelector('#newsArrow');
const newsDownArrow = document.querySelector('#newsDownArrow');
const newsActiveState = document.querySelector('#newsActiveState');



function hideContentOfDashboard(){
    if(homeDownArrow.style.display === 'block'){
        homeDownArrow.style.display = 'none'
    }
    homeArrow.style.display = 'block'
    dashboardActiveState.style.display = 'none'
    dashboardItems.style.backgroundColor =  'transparent'
}

function hideContentOfPlayers(){
    if(playersDownArrow.style.display === 'block'){
        playersDownArrow.style.display = 'none'
    }
    playersArrow.style.display = 'block'
    playerActiveState.style.display = 'none'
    playersItems.style.backgroundColor =  'transparent'
}
function hideContentOfTeams(){
    if(teamsDownArrow.style.display === 'block'){
        teamsDownArrow.style.display = 'none'
    }
    teamsArrow.style.display = 'block'
    teamsActiveState.style.display = 'none'
    teamsItems.style.backgroundColor =  'transparent'
}
function hideContentOfCoaches(){
    if(coachesDownArrow.style.display === 'block'){
        coachesDownArrow.style.display = 'none'
    }
    coachesArrow.style.display = 'block'
    coachesActiveState.style.display = 'none'
    coachesItems.style.backgroundColor =  'transparent'
}

function hideContentOfLeagues(){
    if(leaguesDownArrow.style.display === 'block'){
        leaguesDownArrow.style.display = 'none'
    }
    leaguesArrow.style.display = 'block'
    leaguesActiveState.style.display = 'none'
    leaguesItems.style.backgroundColor =  'transparent'
}

function hideContentOfTournament(){
    if(tournamentDownArrow.style.display === 'block'){
        tournamentDownArrow.style.display = 'none'
    }
    tournamentArrow.style.display = 'block'
    tournamentActiveState.style.display = 'none'
    tournamentItems.style.backgroundColor =  'transparent'
}
function hideContentOfStats(){
    if(statsDownArrow.style.display === 'block'){
        statsDownArrow.style.display = 'none'
    }
    statsArrow.style.display = 'block'
    statsActiveState.style.display = 'none'
    statsItems.style.backgroundColor =  'transparent'
}
function hideContentOfNews(){
    if(newsDownArrow.style.display === 'block'){
        newsDownArrow.style.display = 'none'
    }
    newsArrow.style.display = 'block'
    newsActiveState.style.display = 'none'
    newsItems.style.backgroundColor =  'transparent'
}

dashboardBox.addEventListener('click', ()=>{
    hideContentOfPlayers()
    hideContentOfTeams()
    hideContentOfCoaches()
    hideContentOfTournament()
    hideContentOfLeagues()
    hideContentOfStats()
    hideContentOfNews()

    if(dashboardItems.style.backgroundColor === 'rgba(233, 233, 233, 0.3)'){
        dashboardItems.style.backgroundColor =  'transparent'
    }else{
        dashboardItems.style.backgroundColor = 'rgba(233, 233, 233, 0.3)'
    }
    if(homeArrow.style.display === 'none'){
        homeArrow.style.display = 'block'
    }else{
          homeArrow.style.display = 'none'
    }


    if(homeDownArrow.style.display === 'block'){
        homeDownArrow.style.display = 'none'
    }else{
          homeDownArrow.style.display = 'block'
    }


    if(dashboardActiveState.style.display === 'block'){
         dashboardActiveState.style.display = 'none'
    }else{
        dashboardActiveState.style.display = 'block' 
    }
})


playersBox.addEventListener('click', ()=>{
    hideContentOfTeams()
    hideContentOfDashboard()
    hideContentOfCoaches()
    hideContentOfTournament()
    hideContentOfLeagues()
    hideContentOfStats()
    hideContentOfNews()

    // APPLYING JS TO PLAYERS
   if(playersItems.style.backgroundColor === 'rgba(233, 233, 233, 0.3)'){
        playersItems.style.backgroundColor =  'transparent'
    }else{
        playersItems.style.backgroundColor = 'rgba(233, 233, 233, 0.3)'
    }

    if(playersArrow.style.display === 'none'){
        playersArrow.style.display = 'block'
    }else{
         playersArrow.style.display = 'none'
    }

    if(playersDownArrow.style.display === 'block'){
        playersDownArrow.style.display = 'none'
    }else{
         playersDownArrow.style.display = 'block'
    }


    if(playerActiveState.style.display === 'block'){
         playerActiveState.style.display = 'none'
    }else{
        playerActiveState.style.display = 'block' 
    } 
})

teamsBox.addEventListener('click', ()=>{
    hideContentOfDashboard()
    hideContentOfPlayers()
    hideContentOfCoaches()
    hideContentOfTournament()
    hideContentOfLeagues()
    hideContentOfStats()
    hideContentOfNews()


    // APPLYING JS TO TEAMS
   if(teamsItems.style.backgroundColor === 'rgba(233, 233, 233, 0.3)'){
        teamsItems.style.backgroundColor =  'transparent'
    }else{
        teamsItems.style.backgroundColor = 'rgba(233, 233, 233, 0.3)'
    }

    if(teamsArrow.style.display === 'none'){
        teamsArrow.style.display = 'block'
    }else{
        teamsArrow.style.display = 'none'
    }

    if(teamsDownArrow.style.display === 'block'){
       teamsDownArrow.style.display = 'none'
    }else{
         teamsDownArrow.style.display = 'block'
    }

    if(teamsActiveState.style.display === 'block'){
         teamsActiveState.style.display = 'none'
    }else{
        teamsActiveState.style.display = 'block' 
    } 
})

coachesBox.addEventListener('click', ()=>{
    hideContentOfDashboard()
    hideContentOfPlayers()
    hideContentOfTeams()
    hideContentOfTournament()
    hideContentOfLeagues()
    hideContentOfStats()
    hideContentOfNews()


    // APPLYING JS TO Coaches
   if(coachesItems.style.backgroundColor === 'rgba(233, 233, 233, 0.3)'){
        coachesItems.style.backgroundColor =  'transparent'
    }else{
        coachesItems.style.backgroundColor = 'rgba(233, 233, 233, 0.3)'
    }

    if(coachesArrow.style.display === 'none'){
        coachesArrow.style.display = 'block'
    }else{
        coachesArrow.style.display = 'none'
    }

    if(coachesDownArrow.style.display === 'block'){
       coachesDownArrow.style.display = 'none'
    }else{
         coachesDownArrow.style.display = 'block'
    }

    if(coachesActiveState.style.display === 'block'){
         coachesActiveState.style.display = 'none'
    }else{
        coachesActiveState.style.display = 'block' 
    } 
})

leaguesBox.addEventListener('click', ()=>{
    hideContentOfDashboard()
    hideContentOfPlayers()
    hideContentOfTeams()
    hideContentOfTournament()
    hideContentOfCoaches()
    hideContentOfStats()
    hideContentOfNews()

    // APPLYING JS TO LEAGUES
   if(leaguesItems.style.backgroundColor === 'rgba(233, 233, 233, 0.3)'){
        leaguesItems.style.backgroundColor =  'transparent'
    }else{
       leaguesItems.style.backgroundColor = 'rgba(233, 233, 233, 0.3)'
    }

    if(leaguesArrow.style.display === 'none'){
        leaguesArrow.style.display = 'block'
    }else{
        leaguesArrow.style.display = 'none'
    }

    if(leaguesDownArrow.style.display === 'block'){
       leaguesDownArrow.style.display = 'none'
    }else{
         leaguesDownArrow.style.display = 'block'
    }

    if(leaguesActiveState.style.display === 'block'){
         leaguesActiveState.style.display = 'none'
    }else{
        leaguesActiveState.style.display = 'block' 
    } 
})

tournamentBox.addEventListener('click', ()=>{
    hideContentOfDashboard()
    hideContentOfPlayers()
    hideContentOfTeams()
    hideContentOfCoaches()
    hideContentOfLeagues()
    hideContentOfStats()
    hideContentOfNews()
    
    // APPLYING JS TO TOURNAMENT
    if(tournamentItems.style.backgroundColor === 'rgba(233, 233, 233, 0.3)'){
        tournamentItems.style.backgroundColor =  'transparent'
    }else{
       tournamentItems.style.backgroundColor = 'rgba(233, 233, 233, 0.3)'
    }

    if(tournamentArrow.style.display === 'none'){
        tournamentArrow.style.display = 'block'
    }else{
        tournamentArrow.style.display = 'none'
    }

    if(tournamentDownArrow.style.display === 'block'){
       tournamentDownArrow.style.display = 'none'
    }else{
         tournamentDownArrow.style.display = 'block'
    }

    if(tournamentActiveState.style.display === 'block'){
         tournamentActiveState.style.display = 'none'
    }else{
        tournamentActiveState.style.display = 'block' 
    } 
})

statsBox.addEventListener('click', ()=>{
    hideContentOfDashboard()
    hideContentOfPlayers()
    hideContentOfTeams()
    hideContentOfCoaches()
    hideContentOfLeagues()
    hideContentOfTournament()
    hideContentOfNews()
     
    // APPLYING JS TO STATS
    if(statsItems.style.backgroundColor === 'rgba(233, 233, 233, 0.3)'){
        statsItems.style.backgroundColor =  'transparent'
    }else{
       statsItems.style.backgroundColor = 'rgba(233, 233, 233, 0.3)'
    }

    if(statsArrow.style.display === 'none'){
        statsArrow.style.display = 'block'
    }else{
        statsArrow.style.display = 'none'
    }

    if(statsDownArrow.style.display === 'block'){
       statsDownArrow.style.display = 'none'
    }else{
         statsDownArrow.style.display = 'block'
    }

    if(statsActiveState.style.display === 'block'){
         statsActiveState.style.display = 'none'
    }else{
        statsActiveState.style.display = 'block' 
    } 
})

newsBox.addEventListener('click', ()=>{
    hideContentOfDashboard()
    hideContentOfPlayers()
    hideContentOfTeams()
    hideContentOfCoaches()
    hideContentOfLeagues()
    hideContentOfTournament()
    hideContentOfStats()

    // APPLYING JS TO NEWS
    if(newsItems.style.backgroundColor === 'rgba(233, 233, 233, 0.3)'){
        newsItems.style.backgroundColor =  'transparent'
    }else{
       newsItems.style.backgroundColor = 'rgba(233, 233, 233, 0.3)'
    }

    if(newsArrow.style.display === 'none'){
        newsArrow.style.display = 'block'
    }else{
        newsArrow.style.display = 'none'
    }

    if(newsDownArrow.style.display === 'block'){
       newsDownArrow.style.display = 'none'
    }else{
         newsDownArrow.style.display = 'block'
    }

    if(newsActiveState.style.display === 'block'){
         newsActiveState.style.display = 'none'
    }else{
        newsActiveState.style.display = 'block' 
    } 
})