/*
Objective
In this exercise, you'll build a simple Rock-Paper-Scissors game using HTML, CSS (via Tailwind CSS), and JavaScript. This game will allow a user to play against the computer, and it will keep track of the score.

Instructions and setup
1. HTML with Tailwind CSS:
    A card at the top to display the score (User vs. Computer).
    A card with three buttons for selecting Rock, Paper, or Scissors.
    An empty card to display the result of each round.
    A button to play the round.
2. JavaScript:
    Listen for a click on the play button.
    Check if the user selected something; if not, alert the user.
    Mark the user selected button in some way.
    Randomly select Rock, Paper, or Scissors for the computer.
    Compare the user's selection with the computer's selection.
    Display the result in the output area.
    Update the score and the DOM accordingly.
*/

const playButton = document.getElementById("play-button")
playButton.addEventListener("click", validate)

const rockBtn = document.getElementById("rock")
const paperBtn = document.getElementById("paper")
const scissorsBtn = document.getElementById("scissors")
const result = document.getElementById("result")
const options = ["rock", "paper", "scissors"]
let userSelection = ""
let computerSelection = ""
let userScore = document.getElementById("user-score")
let computerScore = document.getElementById("computer-score")


rockBtn.addEventListener("click",selectedRock)
paperBtn.addEventListener("click",selectedPaper)
scissorsBtn.addEventListener("click",selectedScissors)

function selectedRock(e){
    e.preventDefault()
    resetSelectionStyles()
    userSelection = options[0]
    console.log(userSelection);
    rockBtn.style.border = "2px solid DarkBlue"
}

function selectedPaper(e) {
    e.preventDefault()
    resetSelectionStyles()
    userSelection = options[1]
    console.log(userSelection);
    paperBtn.style.border = "2px solid DarkGreen"
}

function selectedScissors(e) {
    e.preventDefault()
    resetSelectionStyles()
    userSelection = options[2]
    console.log(userSelection);
    scissorsBtn.style.border = "2px solid DarkRed"
}

function validate(e) {
    e.preventDefault()
    if (userSelection == ""){
        alert("Please choose Rock, Paper or Scissors");
    } else{
        randomSelect()
        compare()
        console.log(userSelection)
        console.log(computerSelection)
    };
}

function randomSelect() {
    computerSelection = options[Math.floor(Math.random()*options.length)]
    return computerSelection    
}

function compare() {
    if (userSelection == computerSelection){
        console.log("It's a tie")
        result.textContent = `It's a tie! You chose ${userSelection}, the computer chose ${computerSelection}`
    } else if(userSelection == "rock" && computerSelection == "paper" || userSelection =="scissors" && computerSelection == "rock" || userSelection == "paper" && computerSelection == "scissors"){
        console.log("User looses");
        computerScore.textContent = Number(computerScore.textContent) + 1
        result.textContent = `Sorry, you lost! You chose ${userSelection}, the computer chose ${computerSelection}!`
    } else {
        console.log("User wins")
        userScore.textContent = Number(userScore.textContent) + 1
        result.textContent = `congratualations, you won! You chose ${userSelection}, the computer chose ${computerSelection}`
    }
    
}

function resetSelectionStyles() {
    rockBtn.style.border = "none"
    paperBtn.style.border = "none"
    scissorsBtn.style.border = "none"
}

//too complicated:

/*
const playButton = document.getElementById("play-button")
playButton.addEventListener("click", validate)

const rockBtn = document.getElementById("rock")
const paperBtn = document.getElementById("paper")
const scissorsBtn = document.getElementById("scissors")
const options = [
    {rock: false, paper: false, scissors: false},
    {rock: true, paper: false, scissors: false},
    {rock: false, paper: true, scissors: false},
    {rock: false, paper: false, scissors: true}
]
let userSelection = {}
let computerSelection = {}

rockBtn.addEventListener("click",selectedRock)
paperBtn.addEventListener("click",selectedPaper)
scissorsBtn.addEventListener("click",selectedScissors)

function selectedRock(e){
    e.preventDefault()
    userSelection = options[1]
    console.log(userSelection);
}

function selectedPaper(e) {
    e.preventDefault()
    userSelection = options[2]
    console.log(userSelection);
}

function selectedScissors(e) {
    e.preventDefault()
    userSelection = options[3]
    console.log(userSelection);
}

function validate(e) {
    e.preventDefault()
    if (!userSelection.rock && !userSelection.paper && !userSelection.scissors){
        alert("Please choose Rock, Paper or Scissors");
    } else{
        randomSelect()
        compare()
        console.log(userSelection)
        console.log(computerSelection)
    };
}

function randomSelect() {
    computerSelection = options[Math.floor(Math.random()*options.length)]
    return computerSelection    
}

function compare() {
    if (userSelection == computerSelection){
        console.log("It's a tie")
    } else {
        console.log("Let's investigate further")
        const userChoice = userSelection.find((i)=>{userSelection.i = true})
        const computerChoice = computerSelection.find((i) => {computerSelection.i = true})
        if (userChoice == )
    }
}
*/