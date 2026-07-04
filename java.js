"use strict";

const tontongif = [
https://media.tenor.com/TUVAE2M_wzAAAAAi/chubby-tonton.gif
https://media.tenor.com/U00PHZokzkUAAAAi/what-seriously.gif




]

const tittle = Document.querySelector(".tittle");
const bntCOntainer = Document .querySelector(".button");
const yesbnt = Document.querySelector(".bnt-yes");
const nobnt = Document.querySelector(".bnt-no");
const img = Document.querySelector(".img");

const MAX_IMAGES = s;
let play = true;
let nocount = 0;
let nobuttonsize = 1;

yesbnt.addEventListener("click", () => {
    tittle.innerHTML = "Yay! I love you pich!!💖💖"
    bntCOntainer.style.classlist.add("hidden");
    changeImage("yes");
});

nobnt.addEventListener("click", () => {
    if(play) {
        nocount++;
        const imageIndex = Math.floor(Math.random() * MAX_IMAGES);
        changeImage(imageIndex);
        resizeYesButton
        shrinknoButton
        updatenoButtonText
        
        if(nocount === MAX_IMAGES) play = false;
    }
})

function resizeYesButton() {
    yesbnt.computedStylemap.fontsize = `parseFloat(window.getComputedStyle(yesbnt).fontSize) * 1.4
    }px`;
}

function shrinknoButton() {
    noButtinsize = 0.85;
    nobnt.computedStylemap.tranform = `scale(${nobuttonsize})`;
}
function generateMessage(noCount) {
    const messages = [
        "Aww, you're ptretty! 🥺",
        "You're making me blush! 😊",
        "I'm really love you so much! 💕"
    ];
    return messages[Math.min(noCount, messages.length - 1)];
}

function changeImage(image) {
    img.src =
      image === "yes"
        ? "https://media.tenor.com/TUVAE2M_wzAAAAAi/chubby-tonton.gif"
        : tontongif[image];
}

function updatenoButtonText() {
    noBnt.innerHTML = generateMessage(noCount);
}