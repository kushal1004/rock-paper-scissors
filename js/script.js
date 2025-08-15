let score = JSON.parse(localStorage.getItem('score')) || {
  Win: 0,
  Lose: 0,
  Tie: 0
}

updateScore()

document.querySelector('.js-button-rock').addEventListener('click', () => {
  playGame('rock')
})

document.addEventListener('keydown', event => {
  if (event.key === 'r') {
    playGame('rock')
  } else if (event.key === 'p') {
    playGame('paper')
  } else if (event.key === 's') {
    playGame('scissors')
  } else if (event.key === 'Backspace') {
    reset()
  } else if (event.key === 'a') {
    autoPlay()
  }
})

document.querySelector('.js-button-paper').addEventListener('click', () => {
  playGame('paper')
})

document.querySelector('.js-button-scissors').addEventListener('click', () => {
  playGame('scissors')
})

document.querySelector('.btn').addEventListener('click', () => {
  reset()
})

function computerSide () {
  let computer = ''
  const random = Math.random()
  if (random >= 0 && random < 1 / 3) {
    computer = 'rock'
  } else if (random >= 1 / 3 && random < 2 / 3) {
    computer = 'paper'
  } else if (random >= 2 / 3 && random < 1) {
    computer = 'scissors'
  }

  return computer
}

function playGame (playerMove) {
  let result = ''
  const computerMove = computerSide()
  if (playerMove === 'rock') {
    if (computerMove === 'rock') {
      result = 'Match Tie'
    } else if (computerMove === 'paper') {
      result = 'You lose'
    } else if (computerMove === 'scissors') {
      result = 'You won'
    }
  } else if (playerMove === 'paper') {
    if (computerMove === 'rock') {
      result = 'You won'
    } else if (computerMove === 'paper') {
      result = 'Match Tie'
    } else if (computerMove === 'scissors') {
      result = 'You lose'
    }
  } else if (playerMove === 'scissors') {
    if (computerMove === 'rock') {
      result = 'You lose'
    } else if (computerMove === 'paper') {
      result = 'You won'
    } else if (computerMove === 'scissors') {
      result = 'Match Tie'
    }
  }

  if (result === 'You won') {
    score.Win++
  } else if (result === 'You lose') {
    score.Lose++
  } else if (result === 'Match Tie') {
    score.Tie++
  }
  localStorage.setItem('score', JSON.stringify(score))
  move(computerMove, playerMove)
  document.querySelector('.show').innerHTML = `${result}`
  updateScore()
}

function reset () {
  score.Win = 0
  score.Lose = 0
  score.Tie = 0
  localStorage.removeItem('score')
  updateScore()
  document.querySelector('.show').innerHTML = ''
  document.querySelector('.move').innerHTML = ''
}

function move (computerMove, playerMove) {
  let Move = document.querySelector('.move')
  const playerImg = getImage(playerMove)
  const computerImg = getImage(computerMove)

  Move.innerHTML = `You ${playerImg} - ${computerImg} Computer`
}

function updateScore () {
  document.querySelector('.sc').innerText =
  `Win: ${score.Win}
  Lose: ${score.Lose}
  Tie: ${score.Tie}`
}

function getImage (move) {
  return `<img src="img/${move}-emoji.png" alt="${move}"
  style="width: 45px; height: 45px; vertical-align: middle;">`
}

let intervalId
function autoPlay () {
  const autoBtn = document.querySelector('.auto-btn')
  if(autoBtn.innerText === 'Auto'){
    intervalId = setInterval(()=>{
      const playerMove = computerSide()
      playGame(playerMove)
    },1000)
    autoBtn.innerText = 'Stop' 
  }else if(autoBtn.innerText === 'Stop'){
    clearInterval(intervalId)
    autoBtn.innerText ='Auto'
  }
}

document.querySelector('.auto-btn').addEventListener('click', autoPlay)

document.querySelector('.inst').addEventListener('click',()=>{
  const instruc = document.querySelector('.instruction')
  instruc.style.display = 'block'
  setTimeout(()=>{
    instruc.style.display = 'none'
  },10000)
})

