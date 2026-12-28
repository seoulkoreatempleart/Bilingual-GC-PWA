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

function closeNavMenu() {
    navigation.classList.remove("open");
    hamburgerBtn.classList.remove("open");
    hamburgerBtn.setAttribute("aria-expanded", "false");
    hamburgerBtn.textContent = "☰"
}

// for the hide-ko toggle
const HIDE_KO_STORAGE_KEY = "hide_ko_gc_oct_2026";
const toggleKoBtn = document.getElementById("toggle-ko");

function applyKoState(isHidden) {
    document.body.classList.toggle("hide-ko", isHidden);
    if (toggleKoBtn) {
        toggleKoBtn.textContent = isHidden ? "한글 보기" : "한글 숨기기";
        toggleKoBtn.setAttribute("aria-pressed", String(isHidden));
    }
}

// handles startup read* and click listener
if (toggleKoBtn) { // 1. if (toggleKoBtn) means "if this button exists on the page (is not null)". It's a safety guard so the next lines don't crash with a null error.
    const savedHideKo = localStorage.getItem(HIDE_KO_STORAGE_KEY) === "true"; //2. reads the last saved preference ("true", "false", or null).
    applyKoState(savedHideKo); //3. sets the initial hide-ko class, button text, and aria-pressed so the reader matches what you left on last visit.

    toggleKoBtn.addEventListener("click", () => { //1. User clicks #toggle-ko
        const isNowHidden = !document.body.classList.contains("hide-ko"); //2. computes the new boolean (isNowHidden)
        localStorage.setItem(HIDE_KO_STORAGE_KEY, String(isNowHidden)); //3. localStorage.setItem(...) writes the new state
        applyKoState(isNowHidden); //4.applyKoState(...) updates the UI right away.
    })
}

//NOTES FOR applyKoState(isHidden)
// applyKoState, isHidden controls all three things at once:
// Toggles the hide - ko class on document.body
// Sets the button text("Show Korean" if true, "Hide Korean" if false)
// Sets aria - pressed to "true" or "false"

//NOTES FOR if (toggleKoBtn)
// * startup read means running localStorage.getItem(HIDE_KO_STORAGE_KEY) once when the page loads, before the user has clicked anything
// if no startup read, localStorage.setItem would still save user's clicks, but refreshing the page would reset the button and .ko text back to their default "shown" state instead of remembering user's choice.
//1a. CHECK THE BUTTON
//1b. toggleKoBtn is a DOM element (from document.getElementById("toggle-ko"))
//2a. READ & CONVERT: grabs saved string("true", "false", or null) and turns it into a true/fals boolean
//2b. localStorage.getItem(HIDE_KO_STORAGE_KEY) reads whatever string is saved under that key ("true", "false", or null). Checking === "true" turns that into a boolean
//2c. NOTE: Use === (and !==) by default for almost all comparisons
//3a. FEED INTO F'N applyKoState(isHidden): passes boolean into the isHidden parameter
//3b. applyKoState(savedHideKo); applies the result of the check: hides .ko if true, or shows .ko if false

//NOTES FOR toggleKoBtn click listener
//3. saves String(isNowHidden) to localStorage under HIDE_KO_STORAGE_KEY
//4. calls applyKoState(isNowHidden) so the page updates immediately (hiding when true, showing again when false)

// for the text-size slider
const slider = document.getElementById("text-size-slider");
const smallBtn = document.querySelector(".size-small"); // never try to target a class with getElementById. It literally can't do that
const largeBtn = document.querySelector(".size-large");
const readerText = document.querySelector(".reader-text");
const talkSection = document.querySelector(".talk");
const closeTalkBtn = document.querySelector(".close-talk");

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


let currentTalkKey = "";

// openFilePicker() (along with importBtn.addEventListener("click", openFilePicker)) opens the file dialog on computer 
// when the 말씀 가져오기 button is clicked (allows a .txt file to be manually picked).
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

function renderTalk(pairs) {
    readerText.innerHTML = "";
    for (let i = 0; i < pairs.length; i++) {
        const pair = pairs[i];
        const divBlock = document.createElement("div");
        divBlock.className = "pair-div-block";

        const enParag = document.createElement("p");
        enParag.className = "en";
        enParag.textContent = pair.en;

        const koParag = document.createElement("p");
        koParag.className = "ko";
        koParag.textContent = pair.ko;

        divBlock.appendChild(enParag);
        divBlock.appendChild(koParag);
        readerText.appendChild(divBlock);
    }
    //talkSection.hidden = false; // allows to open without scrolling
    openTalk();
}

importBtn.addEventListener("click", openFilePicker);
filePicker.addEventListener("change", () => {
    const file = filePicker.files[0];    //takes the first file
    if (!file) return; // inc ase the user cancels

    const reader = new FileReader();
    reader.onload = () => {
        // call saveTalk(...), to import a .txt file turn the file import into an immediate preview and a saved copy in localStorage.

        const rawText = reader.result; // 1. FileReader had already finished reading the file by the time reader.onload runs, so reader.result holds the finished text 
        const speakerKey = file.name.replace(/\.txt$/i, "").trim().toLowerCase();  //2. I pull the speaker key from the filename (oaks.txt → "oaks").

        if (speakerKey) {
            saveTalk(speakerKey, rawText); //3. saveTalk("oaks", rawText) writes it into localStorage under "gc_talks_2026_10".
            currentTalkKey = speakerKey;
            setActiveSpeakerButton(speakerKey);
        }

        const pairs = parseTalkText(rawText);
        renderTalk(pairs); //preview immediately
        filePicker.value = ""; // to clear it immediately and for file-import safety, best here or after right after reader.readAsText(file);
        //  What "safety" means: Clearing filePicker.value lets the change event fire again if the user picks the exact same file a second time (for example, after editing a .txt talk and re-importing it).
    };
    reader.onerror = () => {        // .onerror an event handler property that triggers automatically whenever a file read operation fails
        filePicker.value = "";
    };
    reader.readAsText(file);
});

const GC_OCT_2026 = {
    oaks: "gc-en-ko/oaks.txt",
    eyring: "gc-en-ko/eyring.txt",
    christofferson: "gc-en-ko/christofferson.txt"
};

//check whether the button’s data-speaker matches speakerKey (the speaker just clicked)
const speakerButtons = document.querySelectorAll("button[data-speaker]");
// speakerButtons holds all the speaker buttons found by "button[data-speaker]"
// speakerButtons = [ <button data-speaker="oaks">, <button data-speaker="eyring">, ... ]
function setActiveSpeakerButton(speakerKey) {
    speakerButtons.forEach((btn) => {
        // On each iteration, btn is one of those buttons, and btn.dataset.speaker is its speaker value.
        //If that value equals speakerKey(the speaker from the button you clicked), isActive is true for that button(and false for the others).
        // Iteration 1: btn is <button data-speaker="oaks">  -> btn.dataset.speaker is "oaks"
        // Iteration 2: btn is <button data-speaker="eyring"> -> btn.dataset.speaker is "eyring"
        const isActive = btn.dataset.speaker === speakerKey; // isActive is a boolean: true or false 
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-pressed", String(isActive)); // requires a string as its second argument, so String(isActive) turns true into "true" for example
    });
}

// "button[data-speaker]"	A selector string (CSS syntax) passed to document.querySelectorAll(...).
// By itself, button[data-speaker] is just text. Passed to querySelectorAll, it returns a NodeList of matching <button> elements, which you store in speakerButtons.
// btn.dataset.speaker	A property access on one button (btn) during a loop iteration.	That specific button’s attribute value as a string, e.g., "oaks" or "eyring".

// why include 'button' on  button[data-speaker]?
// In JS, querySelectorAll("button[data-speaker]") is mostly defensive: if you ever put data-speaker on a wrapper or label element later, adding button prevents your click/active-state loop from treating it like a clickable talk button.
// querySelector() returns only the first element that matches a specified CSS selector, whereas querySelectorAll() returns a static NodeList containing all matching elements

// speakerKey represents the speaker’s ID/key string (like "oaks", "eyring", or "christofferson"), so it matches the keys in GC_OCT_2026 object and the values of data-speaker in HTML
// dataset is a built-in DOM property that gives you JavaScript access to an element's data-* attributes.
// HTML: <button data-speaker="oaks" type="button">...</button>
// js: btn.dataset.speaker // "oaks"
// JS dataset drops data- and converts kebab-case to camelCase: data - speaker → dataset.speaker

// fetches the pre-saved .txt files from my gc-en-ko/ folder when I click a speaker button (like Oaks or Eyring).*


// for localStorage
const STORAGE_KEY = "gc_talks_2026_10";

function getSavedTalks() {
    const raw = localStorage.getItem(STORAGE_KEY); // 1. Gets the string (or null)
    return raw ? JSON.parse(raw) : {}; // 2. Parses it into an object (or returns {})
}

function saveTalk(speakerKey, rawText) {
    const talks = getSavedTalks(); // 1. Read existing talks object (e.g. { oaks: "..." })
    talks[speakerKey] = rawText;    // 2. Add or overwrite this one speaker's text 
    localStorage.setItem(STORAGE_KEY, JSON.stringify(talks));     // 3. Overwrite the drawer with ALL talks combined
}

async function loadSpeakerTalk(speakerKey) { //async before function tells JavaScript: "This function may pause to wait for something inside it." (and it always returns a Promise**)
    currentTalkKey = speakerKey; //1. Track state & button highlight first
    setActiveSpeakerButton(speakerKey); //setActiveSpeakerButton(currentTalkKey), would still work identically right there—using speakerKey is just a style preference that makes the data flow easier to follow.

    const savedTalks = getSavedTalks();  //2. Check localStorage before fetch
    if (savedTalks[speakerKey]) {
        const pairs = parseTalkText(savedTalks[speakerKey]);
        renderTalk(pairs);
        return;
    }

    const url = GC_OCT_2026[speakerKey];  //Only use GC_OCT_2026 as the fallback
    if (!url) {
        readerText.innerHTML = `<p class="ko">"${speakerKey}"에 대한 말씀 파일이 설정되어 있지 않습니다.</p>`;
        return; // stops the function immediately when no url exists.
    }

    readerText.innerHTML = `<p class="ko">불러오는 중...</p>`; // `<p class="en">Loading...</p>

    try {
        const response = await fetch(url);     // ***
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        const rawText = await response.text(); // ****
        const pairs = parseTalkText(rawText);
        renderTalk(pairs);
    } catch (err) {
        readerText.innerHTML = `<p class="ko">말씀을 불러올 수 없습니다 (${url}).</p>`; //`<p class="en">Could not load talk (${url}).</p>`;
        console.error(err);
    }
}

//1. Set currentTalkKey and setActiveSpeakerButton(speakerKey) first means the UI always knows which speaker I tapped, even if that speaker only exists in localStorage and isn't listed in GC_OCT_2026.
//2. Read getSavedTalks() next lets offline/imported talks render immediately and return early—no network request and no "불러오는 중..." flash.
//3. Look up url and run fetch(url) only when the speaker isn't in localStorage.

// * the loading process as a whole (ie, get the talk file and read its contents) takes 2 steps:
// ** a Promise is an object that represents a value that isn’t ready yet—essentially a receipt or placeholder for a result that will finish later (either succeeding with data or failing with an error).
// A Promise is a signpost or placeholder saying, "This result isn't here yet, keep an eye out—it will arrive soon (or fail trying)."
// The 3 states a promise can be in: pending, fulfilled, rejected

// url comes from const url = GC_OCT_2026[speakerKey];
// const response = await fetch(url);      // Step 1: request the file & get response headers/status (eg 200 OK or 404 Not Found)
// fetch(url) sends the request and resolves as soon as the server responds with headers (like 200 OK or 404 Not Found), before the full text has necessarily finished streaming in.
// const rawText = await response.text();  // Step 2: read the response body as a string
// response.text() finishes downloading and decoding the body into plain text—which is why it also returns a Promise that needs await.

// *** await fetch(url)
// await says: "Pause right on this line until fetch finishes its work, it waits by the Promise object until the Response object arrives, then it stores the Response object in const response."
// fetch(url) request a file from a server (or from my gc-en-ko/ folder via Live Server), returns a Promise object, ie Expect a Response object (headers, status, and an unread body stream) soon." It builds a Response object, and when the headers etc arrive, Promise object fulfills or is completed with the Response object as its (Promise's) value


//****  await response.text()
// await waits by the second Promise object while fulfillment is pending until the file finishes downloading and decoding.
// response.text() builds and returns a second Promise object: pending state: "Expect the actual rawText string soon" (the decoded string from the .txt file). (ie no value yet, it's in the pending state)
//Promise object fulfillment value: the actual rawText string

// Now rawText can be passed into parseTalkText(rawText).

speakerButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const speakerKey = btn.dataset.speaker;
        if (speakerKey) {
            loadSpeakerTalk(speakerKey);
        }
    });
});

// loadSpeakerTalk(currentTalkKey);

function openTalk() {
    closeNavMenu();
    talkSection.hidden = false;
    requestAnimationFrame(() => {
        talkSection.classList.add("is-open");
    });
    talkSection.scrollTop = 0;
}
// requestAnimationFrame(fn): "Run this synced to the display’s next update cycle"
// .scrollIntoView(): Normal page flow (no fixed overlay). It is a built-in DOM method that scrolls the page or nearest scrollable container so a specific element becomes visible.
// .scrollTop = 0; For fixed full-screen overlay (position: fixed; overflow-y: auto;) 
// In my reader, it saves the user from hunting down the.talk section after clicking a speaker button—or jumping back up to the buttons after hitting X.

function closeTalk() {
    // talkSection.hidden = true;  // can remove this because have visibility: hidden in css
    talkSection.classList.remove("is-open");
    speakerButtons.forEach((btn) => {
        btn.classList.remove("active"); // clears .active
        btn.setAttribute("aria-pressed", "false");
    });
    document.querySelector(".first-presidency")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

// The ? is the optional chaining operator. It safely checks whether document.querySelector(".first-presidency") exists before trying to call .scrollIntoView(...) on it.
// Without ? (.scrollIntoView(...)): If .first-presidency is ever renamed, removed, or not on that HTML page, JavaScript throws a TypeError: Cannot read properties of null (reading 'scrollIntoView'), which can stop the rest of your click handler from running.

closeTalkBtn?.addEventListener("click", closeTalk);
//optional chaining operator (?.)—it protects you in case closeTalkBtn is null (not found in the DOM).
// shorthand for if (closeTalkBtn) {
// closeTalkBtn.addEventListener("click", closeTalk); }


// NOTES FOR const STORAGE_KEY, getSavedTalks() and saveTalk(speakerKey, rawText):
// "gc_talks_2026_10" is the storage key(the label or drawer name) I made up for localStorage.
// localStorage is like a filing cabinet inside my browser.Every piece of data I save needs a unique label on the folder so JavaScript knows where to put it and where to find it later:
// Label(STORAGE_KEY): "gc_talks_2026_10"(short for General Conference talks, October 2026)
// Inside the folder: The actual JSON text of my imported talks(like { "oaks": "...", "eyring": "..." }).
// Because localStorage.setItem(key, value) and localStorage.getItem(key) both need that exact same label, storing "gc_talks_2026_10" once in a const STORAGE_KEY variable prevents typos.

//1. localStorage.getItem(STORAGE_KEY) hands back that one long JSON string (like '{"oaks":"...","eyring":"..."}'), or null if nothing is saved yet.
//2. JSON.parse(raw) turns it into a JavaScript object ({ oaks: "...", eyring: "..." }).
//3. getSavedTalks() returns that object (not the raw string)—which is why saveTalk can immediately do talks[speakerKey] = rawText.

//Because localStorage saves the talks as one long string , it's not possible to edit just one talk, so that's why the saveTalk function has those three steps, read, add/overwrite one talk, then overwrite everything, gc_talks_2026_10
//If I import oaks.txt and then eyring.txt, localStorage ends up holding one string representing { oaks: "...", eyring: "..." } under "gc_talks_2026_10".

// How talks get into "gc_talks_2026_10": Through saveTalk(speakerKey, rawText) when I import a .txt file in filePicker's onload handler.
// return raw ? JSON.parse(raw) : {};  returns a JavaScript object or {} if nothing is saved. JSON.parse(raw) turns the saved JSON string back into an object like { oaks: "...", eyring: "..." }. The ? is like the if and the : is like the else. ie: return JSON.parse(raw) if raw exists, else return {}
// this is shorthand for:
// if (raw) {
//     return JSON.parse(raw);
// } else {
//     return {};
// }


// talks[speakerKey] = rawText: in JavaScript objects, speakerKey acts as a property key (like "oaks"), not a numeric array index.

// What localStorage.setItem(...) saves: It saves the entire updated talks object (turned back into a JSON string with JSON.stringify(talks)) under STORAGE_KEY.

if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js");
}

// navigator is a built-in object that represents the browser.
// The if asks, "Does this browser support service workers?" If not, the lines are skipped and your site works as usual.
//    register("./sw.js") says, "Here's my worker file. Install it." That sets off your install listener.