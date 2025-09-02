let gameSeq = [];
let userSeq = [];
let btns = ["red", "green", "yellow", "blue"];

let start = false;
let level = 0;
let h2 = document.querySelector("h2");

function btnFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash");
    }, 200);
}

function levelUp() {
    userSeq = []; // Reset user sequence
    level++;
    h2.innerText = `Level ${level}`;

    let randomIdx = Math.floor(Math.random() * 4); // 0 to 3
    let randomColor = btns[randomIdx];
    let rdmBtn = document.querySelector(`.${randomColor}`);
    gameSeq.push(randomColor);

    console.log("Game Sequence:", gameSeq);
    btnFlash(rdmBtn);
}

document.addEventListener("click", function () {
    if (start == false) {
        console.log("Game started");
        start = true;
        levelUp();
    }
});

function checkAns(idx) {
    console.log("Checking... Level:", level);

    if (userSeq[idx] === gameSeq[idx]) {
        if (userSeq.length === gameSeq.length) {
            setTimeout(levelUp, 1000);
        }
    } else {
        h2.innerText = "Wrong! Game Over.";
        reset();
    }
}

function btnPress() {
    console.log("Button pressed");
    let btn = this;
    btnFlash(btn);

    let userColor = btn.getAttribute("id");
    userSeq.push(userColor);

    checkAns(userSeq.length - 1);
}

let allBtns = document.querySelectorAll(".btn");
for (let btn of allBtns) {
    btn.addEventListener("click", btnPress);
}

function reset() {
    start = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}
