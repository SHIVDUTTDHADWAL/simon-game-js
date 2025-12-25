// Available colors (same as sound names)
const colors = ["red", "blue", "green", "yellow"];

let gamePattern = [];
let userPattern = [];

let level = 0;
let started = false;


document.addEventListener("keydown", function () {

  if (started === false) {
    started = true;
    level = 0;
    gamePattern = [];

    nextSequence();
  }
});



function nextSequence() {

  // reset user input
  userPattern = [];

  level++;
  document.querySelector("h1").innerText = "Level " + level;

  const randomNumber = Math.floor(Math.random() * 4);
  const randomColor = colors[randomNumber];

  gamePattern.push(randomColor);

  playSound(randomColor);
  flashButton(randomColor);
}


function flashButton(color) {
  const button = document.getElementById(color);

  button.classList.add("flash");

  setTimeout(function () {
    button.classList.remove("flash");
  }, 100);
}



function playSound(color) {
  const audio = new Audio("sounds/" + color + ".mp3");
  audio.play();
}




const buttons = document.querySelectorAll(".btn");

for (let i = 0; i < buttons.length; i++) {

  buttons[i].addEventListener("click", function () {

    const userColor = this.id;

    userPattern.push(userColor);

    playSound(userColor);
    animatePress(userColor);

    checkAnswer(userPattern.length - 1);
  });
}



function checkAnswer(currentIndex) {

  if (userPattern[currentIndex] === gamePattern[currentIndex]) {

    if (userPattern.length === gamePattern.length) {
      setTimeout(function () {
        nextSequence();
      }, 1000);
    }

  } else {
    playWrongSound();
    gameOver();
  }
}

function gameOver() {

  document.querySelector("h1").innerText =
    "Game Over, Press Any Key to Restart";

  document.body.classList.add("game-over");

  setTimeout(function () {
    document.body.classList.remove("game-over");
  }, 200);

  started = false;
  gamePattern = [];
  level = 0;
}


function playWrongSound() {
  const wrongAudio = new Audio("sounds/wrong.mp3");
  wrongAudio.play();
}


function animatePress(color) {
  const button = document.getElementById(color);

  button.classList.add("pressed");

  setTimeout(function () {
    button.classList.remove("pressed");
  }, 100);
}











