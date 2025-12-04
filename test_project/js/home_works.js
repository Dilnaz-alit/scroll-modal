
const gmailInput = document.getElementById('gmail_input')
const gmailButton = document.getElementById('gmail_button')
const gmailResult = document.getElementById('gmail_result')

gmailButton.onclick = () => {
    const value = gmailInput.value.trim()
    const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/ 

    if (gmailRegex.test(value)) {
        gmailResult.style.color = "green"
        gmailResult.textContent = "Beaty Gmail!"
    } else {
        gmailResult.style.color = "red"
        gmailResult.textContent = "Bad Gmail!"
    }
}



// ghghghghghgh second -----------------

const childBlock = document.querySelector('.child_block');
const parentBlock = document.querySelector('.parent_block');

let leftMove = 0;
let topMove = 0;
let rightMove = 0;
let bottomMove = 0;

// границы
let maxRight = parentBlock.clientWidth - childBlock.offsetWidth;
let maxBottom = parentBlock.clientHeight - childBlock.offsetHeight;

function move() {

    if (leftMove < maxRight && topMove === 0) {
        leftMove = leftMove + 1;
        childBlock.style.left = `${leftMove}px`;
        requestAnimationFrame(move);
    }

    else if (leftMove === maxRight && topMove < maxBottom) {
        topMove = topMove + 1;
        childBlock.style.top = `${topMove}px`;
        requestAnimationFrame(move);
    } else if (topMove === maxBottom && leftMove > 0) {
        leftMove = leftMove - 1;
        childBlock.style.left = `${leftMove}px`;
        requestAnimationFrame(move);
    } else if (leftMove === 0 && topMove > 0) {
        topMove = topMove - 1;
        childBlock.style.top = `${topMove}px`;
        requestAnimationFrame(move);
    } else if (leftMove === 0 && topMove === 0) {
        requestAnimationFrame(move);
    }
}

move();

// -------------------------------------3333333333333333333333333333333333-------------------------

let seconds = 0;
let timer = null;

const secondsBlock = document.querySelector('#seconds');
const startBtn = document.querySelector('#start');
const stopBtn = document.querySelector('#stop');
const resetBtn = document.querySelector('#reset');

startBtn.addEventListener("click", () => {
    if (timer === null) {
        timer = setInterval(() => {
            seconds = seconds + 1;
            secondsBlock.textContent = seconds;
        }, 500);
    }
});

stopBtn.addEventListener("click", () => {
    clearInterval(timer);
    timer = null;
});

resetBtn.addEventListener("click", () => {
    clearInterval(timer);
    timer = null;
    seconds = 0;
    secondsBlock.textContent = seconds;
});
