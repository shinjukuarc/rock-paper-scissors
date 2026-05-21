let getComputerChoice=() => {
  let randoNum=Math.random()*3
  if (randoNum>2) {
    return 'rock'
  } else if (randoNum<1) {
    return 'paper'
  } else {
    return 'scissor'
  }
}
let rock=document.querySelector('.rock')
let paper=document.querySelector('.paper')
let scissor=document.querySelector('.scissor')
let subContainer=document.querySelector('.sub-container')
let roundResult=document.createElement('div')
let gameResult=document.createElement('div')
const body=document.querySelector('body')
let scores=document.querySelector('.scores')

roundResult.classList.add('round-result')
gameResult.classList.add('game-result')
subContainer.appendChild(roundResult)
subContainer.appendChild(gameResult)

let humanScore =0,
    robotScore =0,
    roundNum =0,
    humanChoice,
    compChoice;

let result=()=> {
  if (humanScore===5) {
   gameResult.textContent=`Game Over → u won after playing with the computer for ${roundNum} rounds, congrats`
  } else if (robotScore===5) {
   gameResult.textContent=`Game Over → u lost after playing with the computer for ${roundNum} rounds`
  } else {
    gameResult.textContent=''
  }
  if (humanScore===5 || robotScore===5) {
    humanScore=0
    robotScore =0
    roundNum =0
  }
}

let playRound=()=>{
    if (humanChoice==='rock' || humanChoice==='paper' || humanChoice==='scissor') {
        roundNum++
    if (humanChoice===compChoice) {
       roundResult.textContent=`round ${roundNum}: draw`
    } else if ((humanChoice==='rock' && compChoice==='paper') || (humanChoice==='scissor' && compChoice==='rock') || (humanChoice==='paper' && compChoice==='scissor')) {
       roundResult.textContent=`round ${roundNum}: loss`
       robotScore++
    } else {
       roundResult.textContent=`round ${roundNum}: win`
       humanScore++
    }
    } 
    scores.textContent=`${humanScore} : ${robotScore}`
}

rock.addEventListener('click', ()=> {
  humanChoice= 'rock'
  compChoice=getComputerChoice()
  playRound()
  result()
})
paper.addEventListener('click', ()=> {
  humanChoice= 'paper'
  compChoice=getComputerChoice()
  playRound()
  result()
})
scissor.addEventListener('click', ()=> {
  humanChoice= 'scissor'
  compChoice=getComputerChoice()
  playRound()
  result()
})