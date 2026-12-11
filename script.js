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
    setTimeout(() => {
        video.style.display = `none`;
        monster.style.display = `block`;
        flower.style.display = `block`;
        wdate.style.display = `flex`;
    }, 0);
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
        monsterLeft.style.display = `none`;
        monsterRight.style.display = `flex`;
    } else {
        monsterLeft.style.display = `flex`;
        monsterRight.style.display = `none`;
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
const phone = document.getElementById("check_phone");
const laptop = document.getElementById("check_laptop");
let openPanel = null;
function showPanel(panel) {
    if (openPanel) return;
    openPanel = panel;
    panel.style.display = "flex";
    phone.disabled = laptop.disabled = true;
}
function hidePanel() {
    if (!openPanel) return;
    openPanel.style.display = "none";
    openPanel = null;
    phone.checked = laptop.checked = false;
    phone.disabled = laptop.disabled = false;
}
monster.addEventListener("click", () => showPanel(about));    // MONSTER ---> ABOUT
phone.addEventListener("change", () => showPanel(contact));   // PHONE ---> CONTACT
laptop.addEventListener("change", () => showPanel(project));  // LAPTOP ---> PROJECT
document.querySelectorAll(".page-close").forEach((btn) => btn.addEventListener("click", hidePanel));

// CALENDAR
const date = document.getElementById("date");
var curr = new Date();
date.innerText = curr.getDate();
video.addEventListener("play", () => {
    date.style.opacity = `0.6`;
}, { once: true });
// LIGHT
const light = document.getElementById("check_light");
const body = document.querySelector("body");
light.addEventListener("change", (e) => {
    if (e.target.checked) {
        body.style.backgroundImage = `url("./img/bg_room_dark.webp")`;
        date.style.color = `#716552`;
        flower.style.opacity = `0.5`;
    } else {
        body.style.backgroundImage = `url("./img/bg_room.webp")`;
        date.style.color = `#9e9280`;
        flower.style.opacity = `1`;
    }
});

// const title = document.getElementById("name-title");
// const intro = document.getElementById("intro");
// const lineRb = document.getElementById("line-r");
// const lineRs = document.getElementById("line-red");
// window.addEventListener("scroll", function () {
//     const scrollY = window.scrollY;
//     const ht = window.innerHeight;
//     if (scrollY < ht * 0.35) {
//         title.style.transform = `scale(1)`;
//         title.style.top = `35vh`;
//         title.style.position = `absolute`;
//         lineRb.style.transform = `scale(0.8) rotate(0)`;
//     } else {
//         title.style.transform = `scale(${Math.max(0.25, (1 - (scrollY - ht * 0.35) * 0.001))})`;
//         title.style.top = `5vh`;
//         title.style.position = `fixed`;
//         lineRb.style.transform = `scale(${Math.max(0.5, (0.8 - (scrollY - ht * 0.35) * 0.006))}) rotate(${-(scrollY - window.innerHeight * 0.35) * 0.4}deg)`;  
//     }
//     if (scrollY < ht * 1.2) {
//         intro.style.opacity = `0`;
//     } else if (scrollY < ht * 2.2) {
//         intro.style.opacity = `1`;
//         intro.style.height = `${(scrollY - ht * 1.2)}px`;
//     } else {
//         intro.style.opacity = `${Math.max(0, 1 - ((scrollY - ht * 2.2) / (ht * 2.2)) * 5)}`;
//         if (scrollY > ht * 3) intro.style.height = `0`;
//     }
//     if (scrollY < ht) {
//         lineRs.style.opacity = `0`;
//     } else if (scrollY < ht * 1.8) {
//         lineRs.style.opacity = `${(scrollY - ht) / (ht * 1.5)}`;
//     } else {
//         lineRs.style.opacity = `1`;
//     }
// });
// window.scrollBy({
//     top: windowH * 0.7,
//     left: 0,
//     behavior: "smooth",
// });