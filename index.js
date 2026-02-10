const wordBank = ["manifest", "delusion", "envision", "dream", "aspiration", "intent"];
const word = wordBank[Math.floor(Math.random()*wordBank.length)];

let guessedWord = Array(word.length).fill("_");
let attempts = 10;

const gameElem = document.getElementById("game");
const attemptElem = document.getElementById("attempts");
const inputElem = document.getElementById("guessInput");
const buttonElem = document.getElementById("guessBtn");
const outputElem = document.getElementById("output");


function update_ui() {
    gameElem.textContent = guessedWord.join(" ");
    attemptElem.textContent = `Attempts left: ${attempts}`;
}

update_ui()

function make_guess() {
    const guess = inputElem.value.toLowerCase();
    inputElem.value = "";

    if (!guess || guess.length != 1) {
        return;
    }

    if (word.includes(guess)) {
        for (let i = 0; i < word.length; i++) {
            if (word[i] == guess) {
                guessedWord[i] = guess
            }
            outputElem.textContent = "Great guess!";
        }
    } else {
        attempts --;
        outputElem.textContent = "Wrong attempt!";
    }

update_ui()

    if (!(guessedWord.includes("_"))) {
        outputElem.textContent = `Good job! You guessed the word: ${word}`;
        buttonElem.disabled = true;
    } else if (attempts == 0) {
        outputElem.textContent = `You've run out of attempts! The word was: ${word}`;
        buttonElem.disabled = true;
    }
}

buttonElem.addEventListener("click", make_guess);
update_ui();