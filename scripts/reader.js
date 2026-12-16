const year = document.querySelector("#currentYear");
const thisYear = new Date();
year.innerHTML = `©${thisYear.getFullYear()} SI Yoon Designs`

const hamburgerBtn = document.querySelector("#hamburger");
const navigation = document.querySelector("nav");

hamburgerBtn.addEventListener("click", () => {
    const nowOpen = navigation.classList.toggle("open");
    // one class, open, used as a marker to flip two elements the button (hamburgerBtn) and the nav (navigation) to the opposite state
    hamburgerBtn.classList.toggle("open");
    if (nowOpen) {
        hamburgerBtn.textContent = "x";
    }
    else {
        hamburgerBtn.textContent = "☰";
    }
    // shorthand of above conditional: hamburgerBtn.textContent = nowOpen ? "✕" : "☰";
});
