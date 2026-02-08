const envelope = document.getElementById("envelope");
const envelopeScene = document.getElementById("envelopeScene");
const letterScene = document.getElementById("letterScene");
const proposalScene = document.getElementById("proposalScene");
const letter = document.getElementById("letter");

const box = document.getElementById("box");
const question = document.getElementById("question");
const buttons = document.getElementById("buttons");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const success = document.getElementById("success");

const paperSound = document.getElementById("paperSound");
const appearSound = document.getElementById("appearSound");
const boxSound = document.getElementById("boxSound");
const yesSound = document.getElementById("yesSound");
const noSound = document.getElementById("noSound");

/* Envelope click */
envelope.addEventListener("click", () => {
    envelopeScene.classList.add("hidden");
    letterScene.classList.remove("hidden");
    paperSound.play();
});

/* Letter click */
letter.addEventListener("click", () => {
    letterScene.classList.add("hidden");
    proposalScene.classList.remove("hidden");
    appearSound.play();
});

/* Box open */
box.addEventListener("click", () => {
    box.classList.add("open"); // animation untouched
    question.style.display = "block";
    buttons.style.display = "block";
    boxSound.play();
});

/* YES */
yesBtn.addEventListener("click", () => {
    yesSound.play();
    success.style.display = "block";
});

/* NO runs away */
function moveNoButton() {
    noSound.play();
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 50);
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
}

noBtn.addEventListener("mouseover", moveNoButton);
noBtn.addEventListener("click", moveNoButton);
