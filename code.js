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

let getHumanChoice=() => {
  let userEntry=prompt('enter ur choice rock, paper or scissor')
  return userEntry.toLowerCase()
}

let humanScore =0,
    robotScore =0,
    roundNum =0,
    humanChoice,
    compChoice;

for (;humanScore<5 && robotScore<5;) {  
    humanChoice=getHumanChoice()
    compChoice=getComputerChoice()
    if (humanChoice==='rock' || humanChoice==='paper' || humanChoice==='scissor') {
        roundNum++
    if (humanChoice===compChoice) {
       alert(`round ${roundNum}: draw`)
    } else if ((humanChoice==='rock' && compChoice==='paper') || (humanChoice==='scissor' && compChoice==='rock') || (humanChoice==='paper' && compChoice==='scissor')) {
       alert(`round ${roundNum}: loss`)
       robotScore++
    } else {
       alert(`round ${roundNum}: win`)
       humanScore++
    }
    } else {
      alert('wrong input')
    }
}

if (humanScore===5) {
   alert(`u won after playing with the computer for ${roundNum} rounds, congrats`)
} else {
   alert(`u lost after playing with the computer for ${roundNum} rounds, congrats`)
}