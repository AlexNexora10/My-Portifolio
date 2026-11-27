
"use strict";

/* =========================================
   1. DARK AND LIGHT MODE
========================================= */

const themeToggle = document.getElementById("themeToggle");

function updateThemeButton() {
    if (!themeToggle) return;

    const isLight = document.body.classList.contains("light-mode");

    themeToggle.textContent = isLight ? "🌙" : "☀️";

    themeToggle.setAttribute(
        "aria-label",
        isLight ? "Switch to dark mode" : "Switch to light mode"
    );
}

const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "light") {
    document.body.classList.add("light-mode");
}

updateThemeButton();

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("light-mode");

        const theme = document.body.classList.contains("light-mode")
            ? "light"
            : "dark";

        localStorage.setItem("portfolio-theme", theme);
        updateThemeButton();
    });
}


/* =========================================
   2. MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("active");

        menuToggle.textContent = isOpen ? "✕" : "☰";
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });

    document.addEventListener("click", event => {
        if (
            !navLinks.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            navLinks.classList.remove("active");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
        }
    });
}


/* =========================================
   3. TYPING ANIMATION
========================================= */

const typingElement = document.getElementById("typing");

const typingWords = [
    "Software Engineering Student",
    "Frontend Developer",
    "Web Development Learner",
    "Future Full-Stack Developer"
];

let wordIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeEffect() {
    if (!typingElement) return;

    const currentWord = typingWords[wordIndex];

    characterIndex += deleting ? -1 : 1;

    typingElement.textContent = currentWord.substring(0, characterIndex);

    let speed = deleting ? 50 : 100;

    if (!deleting && characterIndex === currentWord.length) {
        deleting = true;
        speed = 1500;
    } else if (deleting && characterIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % typingWords.length;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

if (typingElement) {
    typeEffect();
}


/* =========================================
   4. COPYRIGHT YEAR
========================================= */

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* =========================================
   5. CONTACT FORM AND COUNTER
========================================= */

const contactForm = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const charCount = document.getElementById("charCount");
const formStatus = document.getElementById("formStatus");

if (messageInput && charCount) {
    const updateCounter = () => {
        charCount.textContent = `${messageInput.value.length} / 1000 characters`;
    };

    messageInput.addEventListener("input", updateCounter);
    updateCounter();
}


/* =========================================
   6. CONTACT FORM VALIDATION
========================================= */

if (contactForm) {

    contactForm.addEventListener("submit", event => {
        event.preventDefault();

        if (!nameInput || !emailInput || !messageInput || !formStatus) {
            return;
        }

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const message = messageInput.value.trim();

        const showError = (text, input) => {
            formStatus.textContent = text;
            formStatus.style.color = "#ef4444";
            input.focus();
        };

        if (name.length < 3 || name.length > 50) {
            showError("Name must contain 3–50 characters.", nameInput);
            return;
        }

        if (!/^[\p{L}\s]+$/u.test(name)) {
            showError("Name can contain letters and spaces only.", nameInput);
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (email.length > 100 || !emailPattern.test(email)) {
            showError("Please enter a valid email address.", emailInput);
            return;
        }

        if (message.length < 10 || message.length > 1000) {
            showError("Message must contain 10–1000 characters.", messageInput);
            return;
        }

        const recipient = "YOUR_EMAIL@example.com";

        const subject = encodeURIComponent(`Portfolio Contact from ${name}`);

        const body = encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
        );

        formStatus.textContent = "Opening your email application...";
        formStatus.style.color = "var(--accent)";

        window.location.href =
            `mailto:${recipient}?subject=${subject}&body=${body}`;
    });
}
