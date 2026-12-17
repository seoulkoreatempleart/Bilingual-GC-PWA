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
const smallBtn = document.getElementById(".size-small");
const largeBtn = document.getElementById(".size-large");

function updateFontSize() {
    const size = `${slider.value}px`;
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

const oaksTalk = {
    title: {
        en: "",
        ko: "",
    },
    highlight: [
        {
            en: "",
            ko: "",
        }],
    sections: [
        {
            number: null,
            pairs: [
                {
                    en: "",
                    ko: "",
                }
            ]
        }
    ]


}



