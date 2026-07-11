/* ====== DARK,LIGHT MODE====== */
const themeBtn = document.getElementById("theme-btn");
// Load saved theme
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeBtn.textContent = "✹";
}
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
        themeBtn.textContent = "✹";
    } else {
        localStorage.setItem("theme", "light");
        themeBtn.textContent = "☾";
    }
});
/* ======TYPING EFFECT====== */
const title = document.querySelector(".hero-text h1");
const text = "Hello, I'm Ghazlan 👋";
let i = 0;
title.textContent = "";
function typing() {
    if (i < text.length) {
        title.textContent += text.charAt(i);
        i++;
        setTimeout(typing, 90);
    }
}
typing();
/* ======SCROLL ANIMATION====== */
const windows = document.querySelectorAll(".window");
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: .2
});
windows.forEach(window => {
    observer.observe(window);
});
/* ======PARALLAX HERO====== */
window.addEventListener("mousemove", (e) => {
    const hero = document.querySelector(".hero-image");
    const x = (window.innerWidth / 2 - e.clientX) / 35;
    const y = (window.innerHeight / 2 - e.clientY) / 35;
    hero.style.transform = `translate(${x}px, ${y}px)`;
});
/* ======BUTTON POP====== */
const buttons = document.querySelectorAll(".btn");
buttons.forEach(button => {
    button.addEventListener("mouseenter", () => {
        button.style.transform = "scale(1.08)";
    });
    button.addEventListener("mouseleave", () => {
        button.style.transform = "scale(1)";
    });
});