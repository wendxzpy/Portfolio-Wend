
/* =========================================
   TYPING ANIMATION
   Customize the words below
========================================= */

const typingWords = [
    "IT Student",
    "Programmer",
];

const typingElement = document.querySelector(".typing-text");

let wordIndex = 0;
let characterIndex = 0;
let deleting = false;

function typingAnimation() {

    const currentWord = typingWords[wordIndex];

    if (!deleting) {

        typingElement.textContent =
            currentWord.substring(0, characterIndex + 1);

        characterIndex++;

        if (characterIndex === currentWord.length) {
            deleting = true;

            setTimeout(typingAnimation, 1500);
            return;
        }

    } else {

        typingElement.textContent =
            currentWord.substring(0, characterIndex - 1);

        characterIndex--;

        if (characterIndex === 0) {
            deleting = false;

            wordIndex++;

            if (wordIndex >= typingWords.length) {
                wordIndex = 0;
            }
        }
    }

    const typingSpeed = deleting ? 50 : 100;

    setTimeout(typingAnimation, typingSpeed);
}

typingAnimation();


/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("open");

    if (navLinks.classList.contains("open")) {
        menuToggle.textContent = "✕";
    } else {
        menuToggle.textContent = "☰";
    }

});


/* Close menu after clicking a navigation link */

navItems.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");
        menuToggle.textContent = "☰";

    });

});


/* Close menu when clicking outside */

document.addEventListener("click", event => {

    const clickedInsideMenu = navLinks.contains(event.target);
    const clickedToggle = menuToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedToggle) {

        navLinks.classList.remove("open");
        menuToggle.textContent = "☰";

    }

});


/* =========================================
   ACTIVE NAVIGATION LINK
========================================= */

const sections = document.querySelectorAll("section[id]");

const sectionObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const currentSection = entry.target.id;

            navItems.forEach(link => {

                link.classList.remove("active");

                if (
                    link.getAttribute("href") ===
                    "#" + currentSection
                ) {
                    link.classList.add("active");
                }

            });

        }

    });

}, {
    threshold: 0.35
});


sections.forEach(section => {
    sectionObserver.observe(section);
});


/* =========================================
   SCROLL REVEAL ANIMATION
========================================= */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            revealObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});


revealElements.forEach(element => {
    revealObserver.observe(element);
});


/* =========================================
   AUTOMATIC FOOTER YEAR
========================================= */

const yearElement = document.getElementById("year");

yearElement.textContent = new Date().getFullYear();


/* =========================================
   BUTTON CLICK EFFECT
========================================= */

const buttons = document.querySelectorAll(
    ".btn, .project-btn, .contact-link"
);

buttons.forEach(button => {

    button.addEventListener("click", function () {

        this.style.transform = "scale(0.96)";

        setTimeout(() => {
            this.style.transform = "";
        }, 150);

    });

});
