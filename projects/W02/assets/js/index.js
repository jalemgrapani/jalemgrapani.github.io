// Variables
const navbar = document.getElementById("navbar");
const menu = document.getElementById("navbarNav");
const footerYear = document.getElementById("footerYear");
const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
const navSections = [];

const canvas = document.getElementById("sakuraCanvas");
const ctx = canvas.getContext("2d");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let petals = [];

// Functions
function setActiveLink() {
  const position = window.scrollY + 120;
  let current = -1;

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

function updatePage() {
  setActiveLink();
  checkScroll();
}

// Sakura
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function createPetal(startAnywhere) {
  return {
    x: Math.random() * canvas.width,
    y: startAnywhere ? Math.random() * canvas.height : -20,
    size: 5 + Math.random() * 6,
    speedY: 0.6 + Math.random() * 1.2,
    drift: 0.3 + Math.random() * 0.6,
    swayRange: 20 + Math.random() * 30,
    swaySpeed: 0.01 + Math.random() * 0.02,
    swayAngle: Math.random() * Math.PI * 2,
    rotation: Math.random() * Math.PI * 2,
    rotationSpeed: (Math.random() - 0.5) * 0.04,
    flip: Math.random() * Math.PI * 2,
    opacity: 0.5 + Math.random() * 0.4,
    lightness: 78 + Math.random() * 12,
  };
}

function createPetals() {
  const count = Math.min(40, Math.floor(window.innerWidth / 30));

  petals = [];

  for (let i = 0; i < count; i++) {
    petals.push(createPetal(true));
  }
}

function drawPetal(petal) {
  const size = petal.size;

  ctx.save();
  ctx.translate(petal.x, petal.y);
  ctx.rotate(petal.rotation);
  // Flip
  ctx.scale(1, Math.cos(petal.flip));
  ctx.globalAlpha = petal.opacity;
  ctx.fillStyle = `hsl(345, 85%, ${petal.lightness}%)`;

  ctx.beginPath();
  ctx.moveTo(0, -size * 0.6);
  ctx.bezierCurveTo(size * 0.9, -size * 1.2, size * 1.1, size * 0.5, 0, size);
  ctx.bezierCurveTo(-size * 1.1, size * 0.5, -size * 0.9, -size * 1.2, 0, -size * 0.6);
  ctx.fill();

  ctx.restore();
}

function updatePetal(petal, index) {
  petal.swayAngle += petal.swaySpeed;
  petal.x += petal.drift + Math.sin(petal.swayAngle) * (petal.swayRange / 60);
  petal.y += petal.speedY;
  petal.rotation += petal.rotationSpeed;
  petal.flip += 0.03;

  if (petal.y > canvas.height + 20 || petal.x > canvas.width + 40) {
    petals[index] = createPetal(false);
  }
}

function animatePetals() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  petals.forEach((petal, index) => {
    updatePetal(petal, index);
    drawPetal(petals[index]);
  });

  requestAnimationFrame(animatePetals);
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
window.addEventListener("scroll", updatePage);

window.addEventListener("resize", () => {
  updatePage();
  resizeCanvas();
  createPetals();
});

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

// Start
updatePage();

if (!reduceMotion) {
  resizeCanvas();
  createPetals();
  animatePetals();
}