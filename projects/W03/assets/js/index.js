// Variables
var navbar = document.getElementById("navbar");
var footerYear = document.getElementById("footerYear");
var body = document.getElementById("body");
var themeButton = document.getElementById("btnColor");
var menu = document.getElementById("navbarNavDropdown");
var heroCarousel = document.getElementById("heroCarousel");
var backToTop = document.getElementById("backToTop");
var navLinks = document.querySelectorAll(".navbar-nav .nav-link");
var navSections = [];
var lockTime = 0;
var savedMode = localStorage.getItem("colorMode");
var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// The hero slides turn by themselves and loop forever
new bootstrap.Carousel(heroCarousel, {
    ride: "carousel",
    interval: 4000,
    pause: false,
    wrap: true
});

// Functions
function setColorMode(mode) {
    body.setAttribute("data-bs-theme", mode);

    // The switch is on when dark mode is on
    if (mode === "dark") {
        themeButton.setAttribute("aria-checked", "true");
        themeButton.title = "Switch to light mode";
    } else {
        themeButton.setAttribute("aria-checked", "false");
        themeButton.title = "Switch to dark mode";
    }

    localStorage.setItem("colorMode", mode);
}

function checkScroll() {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
    backToTop.classList.toggle("d-none", window.scrollY <= 600);
}

function showActiveLink(current) {
    navLinks.forEach(function(link, index) {
        if (index === current) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        } else {
            link.classList.remove("active");
            link.removeAttribute("aria-current");
        }
    });
}

function setActiveLink() {
    var current = 0;
    var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

    if (Date.now() < lockTime) {
        return;
    }

    navSections.forEach(function(section, index) {
        if (section.getBoundingClientRect().top <= 120) {
            current = index;
        }
    });

    if (atBottom) {
        current = navSections.length - 1;
    }

    showActiveLink(current);
}

function updatePage() {
    setActiveLink();
    checkScroll();
}

function closeMenu() {
    if (menu.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
}

// Setup
footerYear.textContent = new Date().getFullYear();

navLinks.forEach(function(link) {
    navSections.push(document.querySelector(link.getAttribute("href")));
});

if (savedMode) {
    setColorMode(savedMode);
} else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    setColorMode("dark");
}

// Events
themeButton.addEventListener("click", function() {
    if (body.getAttribute("data-bs-theme") === "light") {
        setColorMode("dark");
    } else {
        setColorMode("light");
    }
});

backToTop.addEventListener("click", function() {
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
});

menu.addEventListener("show.bs.collapse", function() {
    navbar.classList.add("open");
});

menu.addEventListener("hidden.bs.collapse", function() {
    navbar.classList.remove("open");
});

// Escape or a tap outside the navbar closes the menu
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeMenu();
    }
});

document.addEventListener("click", function(event) {
    if (!navbar.contains(event.target)) {
        closeMenu();
    }
});

navLinks.forEach(function(link, index) {
    link.addEventListener("click", function() {
        closeMenu();

        lockTime = Date.now() + 800;
        showActiveLink(index);
        setTimeout(updatePage, 850);
    });
});

window.addEventListener("scroll", updatePage);
window.addEventListener("resize", updatePage);

// Start
updatePage();