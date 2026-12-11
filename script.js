// PORTRAIT ---> start the swipeable room centred
// Same query as the CSS stage; other layouts overflow slightly (labels) and must not be scrolled.
const isPortrait = window.matchMedia("(max-aspect-ratio: 1 / 1)").matches;
const root = document.scrollingElement;
const swipeHint = document.getElementById("swipe_hint");
if (isPortrait) {
    root.scrollTo({ left: (root.scrollWidth - root.clientWidth) / 2, behavior: "instant" });
}

// PAGE START ---> VIDEO END
const video = document.getElementById("intro_video");
const monster = document.getElementById("monster");
const flower = document.getElementById("flower");
const wdate = document.getElementById("word_date");
video.addEventListener("ended", () => {
    video.style.display = "none";
    monster.style.display = "block";
    flower.style.display = "block";
    wdate.style.display = "flex";
    // PRELOAD images not needed until user interaction (light toggle, page windows)
    ["bg_room_dark", "bg_small", "bg_large"].forEach((name) => {
        new Image().src = `./img/${name}.webp`;
    });
    // SWIPE HINT until the first scroll (portrait stage only)
    if (isPortrait) {
        swipeHint.classList.add("show");
        window.addEventListener("scroll", () => swipeHint.classList.remove("show"), { once: true });
    }
});
// MONSTER direction (pointer events cover both mouse and touch)
const monsterLeft = document.querySelector(".lf-ver");
const monsterRight = document.querySelector(".rt-ver");
function faceMonster(e) {
    const rect = monster.getBoundingClientRect();
    if (e.clientX > rect.left + rect.width / 2) {
        monsterLeft.style.display = "none";
        monsterRight.style.display = "flex";
    } else {
        monsterLeft.style.display = "flex";
        monsterRight.style.display = "none";
    }
}
document.addEventListener("pointermove", faceMonster);
document.addEventListener("pointerdown", faceMonster);

// TOUCH LABELS ---> touch screens have no hover, so labels show while <body> has `show-labels`
const isTouch = window.matchMedia("(hover: none)").matches;
const guide = document.getElementById("guide");
function setupTouchLabels() {
    // each tap on the guide (?) shows / hides every label
    guide.addEventListener("click", () => document.body.classList.toggle("show-labels"));
}
if (isTouch) setupTouchLabels();
// PAGE WINDOWS ---> one panel at a time, tracked in a single place
const about = document.getElementById("page_about");
const contact = document.getElementById("page_contact");
const project = document.getElementById("page_project");
const phone = document.getElementById("phone");
const laptop = document.getElementById("laptop");
let openPanel = null;
let opener = null;
function showPanel(panel, trigger) {
    if (openPanel) return;
    openPanel = panel;
    opener = trigger;
    panel.style.display = "flex";
    // always start at the top: reset scroll after showing (a hidden element can't be scrolled)
    panel.querySelectorAll(".about-container, .contact-container, .projects")
        .forEach((box) => box.scrollTo({ top: 0, left: 0, behavior: "instant" }));
    phone.disabled = laptop.disabled = true;
    monster.setAttribute("aria-disabled", "true");
    panel.querySelector(".page-close").focus({ preventScroll: true });
}
function hidePanel() {
    if (!openPanel) return;
    openPanel.style.display = "none";
    openPanel = null;
    phone.disabled = laptop.disabled = false;
    monster.removeAttribute("aria-disabled");
    opener.focus({ preventScroll: true });   // back to the object that opened the panel
}
monster.addEventListener("click", () => showPanel(about, monster));     // MONSTER ---> ABOUT
monster.addEventListener("keydown", (e) => {                            // monster is a div: act like a button
    if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        showPanel(about, monster);
    }
});
phone.addEventListener("click", () => showPanel(contact, phone));      // PHONE ---> CONTACT
laptop.addEventListener("click", () => showPanel(project, laptop));    // LAPTOP ---> PROJECT
document.querySelectorAll(".page-close").forEach((btn) => btn.addEventListener("click", hidePanel));
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") hidePanel();
});

// CALENDAR
const date = document.getElementById("date");
date.textContent = new Date().getDate();
video.addEventListener("play", () => {
    date.style.opacity = "0.6";
}, { once: true });
// LIGHT ---> dark room colours live in CSS under body.dark
const light = document.getElementById("light");
light.addEventListener("click", () => {
    const dark = document.body.classList.toggle("dark");
    light.setAttribute("aria-pressed", String(!dark));   // pressed = light on
});
