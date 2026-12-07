/* =========================================
   TYPING ANIMATION
========================================= */

const typingWords = [
    "IT Student",
    "Programmer"
];

const typingElement = document.querySelector(".typing-text");

let wordIndex = 0;
let characterIndex = 0;
let deleting = false;

function typingAnimation() {
    // Stop safely if the typing element is not on this page
    if (!typingElement || typingWords.length === 0) return;

    const currentWord = typingWords[wordIndex];

    if (!deleting) {
        typingElement.textContent = currentWord.substring(
            0,
            characterIndex + 1
        );

        characterIndex++;

        if (characterIndex === currentWord.length) {
            deleting = true;
            setTimeout(typingAnimation, 1500);
            return;
        }
    } else {
        typingElement.textContent = currentWord.substring(
            0,
            characterIndex - 1
        );

        characterIndex--;

        if (characterIndex === 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % typingWords.length;
        }
    }

    const typingSpeed = deleting ? 50 : 100;
    setTimeout(typingAnimation, typingSpeed);
}

if (typingElement) {
    typingAnimation();
}


/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");

function closeMobileMenu() {
    if (navLinks) {
        navLinks.classList.remove("open");
    }

    if (menuToggle) {
        menuToggle.textContent = "☰";
    }
}

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", (event) => {
        event.stopPropagation();

        navLinks.classList.toggle("open");

        menuToggle.textContent = navLinks.classList.contains("open")
            ? "✕"
            : "☰";
    });

    // Close menu after clicking a navigation link
    navItems.forEach((link) => {
        link.addEventListener("click", closeMobileMenu);
    });

    // Close menu when clicking outside
    document.addEventListener("click", (event) => {
        const clickedInsideMenu = navLinks.contains(event.target);
        const clickedToggle = menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) {
            closeMobileMenu();
        }
    });
}


/* =========================================
   ACTIVE NAVIGATION LINK
========================================= */

const sections = document.querySelectorAll("section[id]");

if ("IntersectionObserver" in window && sections.length > 0) {
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            const currentSection = entry.target.id;

            navItems.forEach((link) => {
                link.classList.remove("active");

                if (link.getAttribute("href") === `#${currentSection}`) {
                    link.classList.add("active");
                }
            });
        });
    }, {
        threshold: 0.35
    });

    sections.forEach((section) => {
        sectionObserver.observe(section);
    });
}


/* =========================================
   SCROLL REVEAL ANIMATION
========================================= */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach((element) => {
        revealObserver.observe(element);
    });
} else {
    // Show content if IntersectionObserver is unsupported
    revealElements.forEach((element) => {
        element.classList.add("show");
    });
}


/* =========================================
   AUTOMATIC FOOTER YEAR
========================================= */

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* =========================================
   BUTTON CLICK EFFECT
========================================= */

const buttons = document.querySelectorAll(
    ".btn, .project-btn, .contact-link"
);

buttons.forEach((button) => {
    button.addEventListener("click", function () {
        this.style.transform = "scale(0.96)";

        setTimeout(() => {
            this.style.transform = "";
        }, 150);
    });
});


/* =========================================
   LEAFLET CONTACT MAP
========================================= */

function initializeContactMap() {
    const mapElement = document.getElementById("contactMap");

    // Prevent errors on pages that do not contain the map
    if (!mapElement) return;

    // Check that Leaflet has loaded
    if (typeof L === "undefined") {
        console.error("Leaflet did not load. Check the Leaflet script in your HTML.");
        return;
    }

    const locations = [
        {
            name: "Manolo Fortich Plaza",
            coordinates: [8.37142, 124.85635],
            description: "Manolo Fortich, Bukidnon"
        },
        {
            name: "Manolo Fortich Municipal Hall",
            coordinates: [8.3717309, 124.8565153],
            description: "Tankulan, Manolo Fortich, Bukidnon"
        },
        {
            name: "Barangay Dicklum Barangay Hall",
            coordinates: [8.37254, 124.8493],
            description: "Dicklum, Manolo Fortich, Bukidnon"
        },
        {
            name: "Dicklum Elementary School",
            coordinates: [8.3736171, 124.8494461],
            description: "Dicklum, Manolo Fortich, Bukidnon"
        },
        {
            name: "Manolo Fortich National High School",
            coordinates: [8.3691279, 124.8627931],
            description: "Tankulan, Manolo Fortich, Bukidnon"
        },
        {
            name: "Jollibee Manolo Fortich",
            coordinates: [8.3673813, 124.8653005],
            description: "Sayre Highway, Manolo Fortich, Bukidnon"
        },
        {
            name: "Prince Hypermart Manolo Fortich",
            coordinates: [8.3672531, 124.8671525],
            description: "Sayre Highway, Manolo Fortich, Bukidnon"
        },
        {
            name: "Bangga Bagul, Barangay Granada",
            coordinates: [10.6657393, 123.0359748],
            description: "Barangay Granada, Bacolod City"
        },
        {
            name: "Zone 1, Dicklum",
            coordinates: [8.37254, 124.8493],
            description: "Manolo Fortich, Bukidnon"
        },
        {
            name: "Northern Bukidnon State College",
            coordinates: [8.36071, 124.86942],
            description: "Kihare, Tankulan, Manolo Fortich, Bukidnon"
        }
    ];

    const contactMap = L.map("contactMap");

    // OpenStreetMap tiles
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(contactMap);

    locations.forEach((location) => {
        L.marker(location.coordinates)
            .addTo(contactMap)
            .bindPopup(
                `<strong>${location.name}</strong><br>${location.description}`
            );
    });

    // Automatically adjust the map to show every listed location
    contactMap.fitBounds(locations.map((location) => location.coordinates), {
        padding: [40, 40]
    });

    // Fixes map sizing if the container is initially hidden or resized
    setTimeout(() => {
        contactMap.invalidateSize();
    }, 200);
}

initializeContactMap();

