// Variables
const navbar = document.getElementById("navbar");
const menu = document.getElementById("menu");
const navLinks = document.querySelectorAll(".navbar .nav-link");
const backToTop = document.getElementById("backToTop");
const footerYear = document.getElementById("footerYear");
const navSections = [...navLinks].map((link) =>
  document.querySelector(link.getAttribute("href")),
);

// Functions
function setActiveLink() {
  const position = window.scrollY + 120;
  let current = 0;

  navSections.forEach((section, index) => {
    if (section.offsetTop <= position) {
      current = index;
    }
  });

  navLinks.forEach((link, index) => {
    link.classList.toggle("active", index === current);
  });
}

function checkScroll() {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
  backToTop.classList.toggle("show", window.scrollY > 400);
}

function closeMenu() {
  if (menu.classList.contains("show")) {
    bootstrap.Collapse.getOrCreateInstance(menu).hide();
  }
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function updatePage() {
  setActiveLink();
  checkScroll();
}

// Events
navLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

window.addEventListener("scroll", updatePage);
window.addEventListener("resize", setActiveLink);
backToTop.addEventListener("click", scrollToTop);

// Start
footerYear.textContent = new Date().getFullYear();
updatePage();