let gameSeq = [];
let userSeq = [];
let started = false;
let level = 0;
let timer;        
let timeLimit = 5; 
let highScore = localStorage.getItem("highScore") 
                ? parseInt(localStorage.getItem("highScore")) 
                : 0; 
let btns = ["yellow", "red", "blue", "green"];
let h2 = document.querySelector("h2");
let highScoreDisplay = document.querySelector("#high-score");
highScoreDisplay.innerText = `High Score: ${highScore}`;
let countdownEl = document.createElement("h3");
countdownEl.id = "countdown";
document.body.insertBefore(countdownEl, highScoreDisplay);

document.addEventListener("keypress", function () {
    if (started == false) {
        console.log("Game start");
        started = true;
        levelUp();
    }
});

function gameFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash");
    }, 250);
}

function userFlash(btn) {
    btn.classList.add("user-flash");
    setTimeout(function () {
        btn.classList.remove("user-flash");
    }, 250);
}

function levelUp() {
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;
    let randIdx = Math.floor(Math.random() * 4); 
    let randColor = btns[randIdx];
    let randbtn = document.querySelector(`.${randColor}`);
    gameFlash(randbtn);
    gameSeq.push(randColor);
    timeLimit = Math.max(2, 5 - Math.floor(level / 5));
    startTimer();
}

let allBtns = document.querySelectorAll(".btn");
for (btn of allBtns) {
    btn.addEventListener("click", btnPress);
}

function btnPress() {
    let btn = this;
    userFlash(btn);
    let userColor = btn.getAttribute("id");
    userSeq.push(userColor);
    clearInterval(timer);  
    checkAns(userSeq.length - 1);
}

function checkAns(idx) {
    if (userSeq[idx] === gameSeq[idx]) {
        if (userSeq.length == gameSeq.length) {
            setTimeout(levelUp, 1000);
        } else {
            startTimer();
        }
    } else {
        gameOver("Wrong Move!");
    }
}


function gameOver(reason = "Game Over!") {
    if (level > highScore) {
        highScore = level;
        localStorage.setItem("highScore", highScore); 
        highScoreDisplay.innerText = `High Score: ${highScore}`;
    }

    h2.innerHTML = `${reason} <br> Your score was <b>${level}</b> <br> Press any key to start.`;
    document.querySelector("body").style.backgroundColor = "red";
    setTimeout(function () {
        document.querySelector("body").style.backgroundColor = "white";
    }, 150);

    clearInterval(timer); 
    reset();
}


function reset() {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}

function startTimer() {
    let timeLeft = timeLimit;
    countdownEl.innerText = `⏳ Time Left: ${timeLeft}s`;

    clearInterval(timer);
    timer = setInterval(() => {
        timeLeft--;
        countdownEl.innerText = `⏳ Time Left: ${timeLeft}s`;

        if (timeLeft <= 0) {
            clearInterval(timer);
            gameOver("⏰ Time Out!");
        }
    }, 1000);
}
