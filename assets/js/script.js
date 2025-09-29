const history = document.getElementById("history")
const power = document.getElementById("power")
const weaknesses = document.getElementById("weaknesses")

const history__btn = document.getElementById("history__btn")
const power__btn = document.getElementById("power__btn")
const weaknesses__btn = document.getElementById("weaknesses__btn")

const scream = document.getElementById("scream")

var audio = new Audio('assets/scream.mp3');

function showContent(id) {
    history.style = "display: none;"
    power.style = "display: none;"
    weaknesses.style = "display: none;"

    if (history__btn.classList.contains('active')) {
        history__btn.classList.remove('active');
    }
    if (power__btn.classList.contains('active')) {
        power__btn.classList.remove('active');
    }
    if (weaknesses__btn.classList.contains('active')) {
        weaknesses__btn.classList.remove('active');
    }
    document.getElementById(id).style = "display: block;"
    document.getElementById(id + "__btn").classList.add("active")
}

function screamer() {
    scream.style = "display: block;"
    audio.play();
    setTimeout(() => {
        scream.style = "display: none;"
        audio.stop();
    }, 1500)
}