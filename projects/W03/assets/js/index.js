// Variables
const navbar = document.getElementById("navbar");
const footerYear = document.getElementById("footerYear");
const body = document.getElementById("body");
const themeButton = document.getElementById("btnColor");
const menu = document.getElementById("navbarNavDropdown");
const backToTop = document.getElementById("backToTop");
const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
const savedMode = localStorage.getItem("colorMode");
const navSections = Array.from(navLinks).map((link) => {
  return document.querySelector(link.getAttribute("href"));
});
let lockTime = 0;

// Functions
function setColorMode(mode) {
  const isDark = mode === "dark";

  body.setAttribute("data-bs-theme", mode);
  themeButton.setAttribute("aria-checked", isDark);
  themeButton.title = isDark ? "Switch to light mode" : "Switch to dark mode";

  localStorage.setItem("colorMode", mode);
}

function checkScroll() {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
  backToTop.classList.toggle("d-none", window.scrollY <= 600);
}

function showActiveLink(current) {
  navLinks.forEach((link, index) => {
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
  const atBottom =
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 2;
  let current = 0;

  if (Date.now() < lockTime) {
    return;
  }

  navSections.forEach((section, index) => {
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

if (savedMode) {
  setColorMode(savedMode);
} else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
  setColorMode("dark");
}

// Events
themeButton.addEventListener("click", () => {
  if (body.getAttribute("data-bs-theme") === "light") {
    setColorMode("dark");
  } else {
    setColorMode("light");
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0 });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

document.addEventListener("click", (event) => {
  if (!navbar.contains(event.target)) {
    closeMenu();
  }
});

navLinks.forEach((link, index) => {
  link.addEventListener("click", () => {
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
