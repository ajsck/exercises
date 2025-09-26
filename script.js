
function getComputerChoice() {
  const randomNumber = Math.random();
  let computerMove = '';

  if (randomNumber >= 0 && randomNumber < 1/3) {
    computerMove = 'rock';
  } else if (randomNumber >= 1/3 && randomNumber < 2/3) {
    computerMove = 'paper';
  } else if (randomNumber >= 2/3 && randomNumber < 1) {
    computerMove = 'scissors';
  }
  return computerMove;
}

function getHumanChoice() {
  const humanChoice = prompt("Pick your move: ").toLowerCase();

  if (humanChoice === 'rock' || humanChoice === 'paper' || humanChoice === 'scissors') {
    return humanChoice;
  } else {
    console.log('Invalid choice.')
    return humanChoice;
  }
  
}

const humanScore = 0;
const computerScore = 0;

function playRound(humanChoice, computerMove) {

  if (humanChoice === 'scissors') {
    if (computerMove === 'rock') {
      console.log('You lose! Rock beats Scissors.');
    } else if (computerMove === 'paper') {
      console.log('You win! Scissors beats Paper.');
    } else if (computerMove === 'scissors') {
      console.log(`It's a Tie. Both of you picked scissors.`)
    }
  } else if (humanChoice === 'paper') {
    if (computerMove === 'rock') {
      console.log('You win! Paper beats rock.');
    } else if (computerMove === 'paper') {
      console.log(`It's a tie. Both of you picked paper.`);
    } else if (computerMove === 'scissors') {
      console.log('You Lose! Scissors beats paper.');
    }
  } else if (humanChoice === 'rock') {
    if (computerMove === 'rock') {
      console.log(`It's a tie. Both of you picked rock.`);
    } else if (computerMove === 'paper') {
      console.log('You Lose! Paper beats rock.');
    } else if (computerMove === 'scissors') {
      console.log('You Win! Rock beats scissors.')
    }
  }
}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection);