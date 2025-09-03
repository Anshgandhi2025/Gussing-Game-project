let randomnumber = (parseInt(Math.random()*10+1))
// console.log(randomnumber);

const submitguess = document.querySelector("#sub");
const userinput = document.querySelector("#guessfield");

const guessSlot = document.querySelector(".guesses");
const remaining = document.querySelector(".lastResult");
const lowhi = document.querySelector(".loworhigh");

const startOver = document.querySelector(".resultparas")



const para = document.createElement('p');

let prevGuess = [];
let numGuess = 1;

let playgame = true;

if(playgame){
    submitguess.addEventListener("click",function(e){
        e.preventDefault();
        const guess = parseInt(userinput.value);
        console.log(guess);
        validateGuess(guess)
    })
}

function validateGuess(guess){
    if(isNaN(guess)){
        alert('Please enter a valid number');
    }
    else if(guess<1){
        alert('Please enter the number more than 1')
    }
    else if(guess>100){
        alert('Please enter the number less than 100');
    }
    else{
        prevGuess.push(guess);
        if(numGuess === 11){
            displayGuess(guess)
            displaymessage(`Game over. Random number was ${randomnumber}`)
            endGame();
        }
        else{
            displayGuess(guess);
            checkguess(guess)
        }
    }
}

function checkguess(guess){
    if(guess === randomnumber){
        displaymessage(`You guessed it right and win the game`);
        endGame();
    }
    else if(guess<randomnumber){
        displaymessage(`Number is too low`);
    }
    else if(guess>randomnumber){
        displaymessage(`Number is too high`);
    }
}

function displayGuess(guess){
    userinput.value = '';
    guessSlot.innerHTML += `${guess}  `;
    numGuess++;
    remaining.innerHTML = `${11 - numGuess}`;
}
function displaymessage(message){
    lowhi.innerHTML = `<h2>${message}</h2>`
}

function newGame(){
const newGamebutton = document.querySelector("#newGame");
newGamebutton.addEventListener("click",function(e){
    randomnumber = parseInt(Math.random()*100+1);
    prevGuess = [];
    numGuess = 1;
    guessSlot.innerHTML = ''
    remaining.innerHTML = `${11 - numGuess}`;
    userinput.removeAttribute('disabled');
    startOver.removeChild(para);
    playgame = true;

})
}

function endGame(){
   userinput.value = '';
   userinput.setAttribute('disabled','');
   para.classList.add('button');
   para.innerHTML = `<h2 id = "newGame"> Start new Game </h2> `
   startOver.appendChild(para);
   playgame = false;
   newGame();
}