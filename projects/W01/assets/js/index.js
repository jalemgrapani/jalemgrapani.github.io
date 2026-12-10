// Variables
const navbar = document.getElementById("navbar");
const menu = document.getElementById("navbarNav");
const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
const navSections = [];
const footerYear = document.getElementById("footerYear");
const selectedColor = document.getElementById("selectedColor");
const colorImage = document.getElementById("colorImage");
const swatches = document.querySelectorAll(".swatch");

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
    const isCurrent = index === current;

    link.classList.toggle("active", isCurrent);

    if (isCurrent) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function checkScroll() {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
}

function selectColor(swatch) {
  swatches.forEach((item) => {
    const isSelected = item === swatch;

    item.classList.toggle("selected", isSelected);
    item.setAttribute("aria-pressed", isSelected);
  });

  colorImage.src = swatch.dataset.image;
  colorImage.alt = `Realme C33 in ${swatch.dataset.name}`;
  selectedColor.innerHTML = `You picked <strong>${swatch.dataset.name}</strong>. Select another color to compare.`;
}

// Setup
footerYear.textContent = new Date().getFullYear();

navLinks.forEach((link) => {
  const target = document.querySelector(link.getAttribute("href"));

  if (target) {
    navSections.push(target);
  }
});

// Events
window.addEventListener("scroll", () => {
  setActiveLink();
  checkScroll();
});

window.addEventListener("resize", setActiveLink);

menu.addEventListener("show.bs.collapse", () => {
  navbar.classList.add("open");
});

menu.addEventListener("hidden.bs.collapse", () => {
  navbar.classList.remove("open");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (menu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});

swatches.forEach((swatch) => {
  swatch.addEventListener("click", () => {
    selectColor(swatch);
  });
});

// Start
setActiveLink();
checkScroll();
