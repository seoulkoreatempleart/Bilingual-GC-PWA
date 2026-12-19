const year = document.querySelector("#currentYear");
const thisYear = new Date();
year.innerHTML = `©${thisYear.getFullYear()} SI Yoon Designs`

const hamburgerBtn = document.querySelector("#hamburger");
const navigation = document.querySelector("nav");

hamburgerBtn.addEventListener("click", () => {
    const nowOpen = navigation.classList.toggle("open");  // This line does 2 things: 1. adds the class open to nav; 2. returns the Boolean value true, ie: const nowOpen = true;
    // one class, open, used as a marker to flip two elements the button (hamburgerBtn) and the nav (navigation) to the opposite state
    hamburgerBtn.classList.toggle("open");
    hamburgerBtn.setAttribute("aria-expanded", nowOpen);
    // There are two arguments inside the parentheses:
    // 1. "aria-expanded" — the name of the HTML attribute you want to change.It's a string, so it's in quotation marks.
    // 2. nowOpen — the value you want to assign to that attribute.It's a variable, so you don't put it in quotation marks.
    // JavaScript takes the value stored in nowOpen and assigns it to aria - expanded.

    if (nowOpen) {
        hamburgerBtn.textContent = "x";
    }
    else {
        hamburgerBtn.textContent = "☰";
    }
    // shorthand of above conditional: hamburgerBtn.textContent = nowOpen ? "✕" : "☰";
    // - If nowOpen is true, display X.
    // If nowOpen is false, display ☰.
});

// for the text-size slider
const slider = document.getElementById("text-size-slider");
const smallBtn = document.querySelector(".size-small"); // never try to target a class with getElementById. It literally can't do tha
const largeBtn = document.querySelector(".size-large");
const readerText = document.querySelector(".reader-text");

function updateFontSize() {
    const size = `${slider.value}px`;
    readerText.style.fontSize = size;
}

slider.addEventListener("input", updateFontSize);

smallBtn.addEventListener("click", () => {
    slider.stepDown(2);
    updateFontSize();
});

largeBtn.addEventListener("click", () => {
    slider.stepUp(2);
    updateFontSize();
});

updateFontSize();

const importBtn = document.querySelector(".import-button");
const filePicker = document.getElementById("talk-file-picker");


let currentTalkKey = "oaks";

function openFilePicker() {
    filePicker.click();
}

function parseTalkText(rawText) {
    const pairs = [];
    const lines = rawText.replaceAll("\r\n", "\n").split("\n");
    // this is method chaining, where JavaScript runs two methods back-to-back on the same line:

    //.replaceAll("\r\n", "\n") — returns a new string with Windows line breaks swapped to \n.
    /*After .replaceAll("\r\n", "\n") it is still one string, just with uniform \n line breaks (and blank lines still sitting between the three lines): “Fear Not, I Am with Thee”~~“두려워하지 말라 내가 너와 함께 함이라”\n\nBy President Henry B. Eyring, First Counselor in the First Presidency~~헨리 비 아이어링 회장 제일회장단 제1보좌\n\nThe Lord will comfort all of those who try to follow Him.~~주님께서 그분을 따르고자 힘쓰는 모든 사람을 위로해 주실 것입니다.*/

    /*After .split("\n") now it is an array of 5 strings (because of the two empty lines between the three lines): [
        "“Fear Not, I Am with Thee”~~“두려워하지 말라 내가 너와 함께 함이라”",
        "",
        "By President Henry B. Eyring, First Counselor in the First Presidency~~헨리 비 아이어링 회장 제일회장단 제1보좌",
        "",
        "The Lord will comfort all of those who try to follow Him.~~주님께서 그분을 따르고자 힘쓰는 모든 사람을 위로해 주실 것입니다."
    ]*/

    for (let i = 0; i < lines.length; i++) {
        // this loop first takes a line, [i], splits it at the ~~, then adds it to the [] pairs array
        const line = lines[i].trim();
        //eg. line is: "“Fear Not, I Am with Thee”~~“두려워하지 말라 내가 너와 함께 함이라”"
        if (!line) continue; // for blank line
        const parts = line.split("~~");
        // parts is now:
        // [
        //     "“Fear Not, I Am with Thee”",
        //     "“두려워하지 말라 내가 너와 함께 함이라”"
        // ]

        pairs.push({
            en: (parts[0] || "").trim(), // "“Fear Not, I Am with Thee”"
            ko: (parts[1] || "").trim() //"“두려워하지 말라 내가 너와 함께 함이라”"

            //.push() is an array method in JavaScript that adds one or more new items to the very end of an array, and changes that array in place.
            //.trim() cleans up whitespace (leading, trailing and spaces around delimiter)
        });
    }
    return pairs;
}

