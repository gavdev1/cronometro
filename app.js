const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");

let startTime;
let elapsedTime = 0;
let timerInterval;


function timeToString(time) {
    let diffInHrs = time / 3600000;
    let hh = Math.floor(diffInHrs);

    let diffInMin = (diffInHrs - hh) * 60;
    let mm = Math.floor(diffInMin);

    let diffInSec = (diffInMin - mm) * 60;
    let ss = Math.floor(diffInSec);

    let diffInMs = (diffInSec - ss) * 100;
    let ms = Math.floor(diffInMs);

    return (
        hh.toString().padStart(2, "0") + ":" +
        mm.toString().padStart(2, "0") + ":" +
        ss.toString().padStart(2, "0") + "." +
        ms.toString().padStart(2, "0")
    );
}

function updateDisplay() {
    elapsedTime = Date.now() - startTime;
    display.innerHTML = timeToString(elapsedTime);
}


event()
function event() {

    startBtn.addEventListener("click", () => {
        startTime = Date.now() - elapsedTime;
        timerInterval = setInterval(updateDisplay, 10);

        startBtn.disabled = true;
        pauseBtn.disabled = false;
    });

    pauseBtn.addEventListener("click", () => {
        clearInterval(timerInterval);

        startBtn.disabled = false;
        pauseBtn.disabled = true;
        startBtn.innerText = "Reanudar";
    });

    resetBtn.addEventListener("click", () => {
        clearInterval(timerInterval);
        display.innerHTML = "00:00:00.00";
        elapsedTime = 0;

        startBtn.disabled = false;
        pauseBtn.disabled = true;
        startBtn.innerText = "Iniciar";
    });
}