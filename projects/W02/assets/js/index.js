// Variables
var navbar = document.getElementById("navbar");
var menu = document.getElementById("navbarNav");
var footerYear = document.getElementById("footerYear");
var navLinks = document.querySelectorAll(".navbar-nav .nav-link");
var navSections = [];

var canvas = document.getElementById("sakuraCanvas");
var ctx = canvas.getContext("2d");
var petals = [];
var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Functions
function setActiveLink() {
    var position = window.scrollY + 120;
    var current = -1;

    navSections.forEach(function(section, index) {
        if (section.offsetTop <= position) {
            current = index;
        }
    });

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
        lightness: 78 + Math.random() * 12
    };
}

function createPetals() {
    var count = Math.min(40, Math.floor(window.innerWidth / 30));

    petals = [];

    for (var i = 0; i < count; i++) {
        petals.push(createPetal(true));
    }
}

function drawPetal(petal) {
    var s = petal.size;

    ctx.save();
    ctx.translate(petal.x, petal.y);
    ctx.rotate(petal.rotation);
    ctx.scale(1, Math.cos(petal.flip)); // fake 3D flutter
    ctx.globalAlpha = petal.opacity;
    ctx.fillStyle = "hsl(345, 85%, " + petal.lightness + "%)";

    ctx.beginPath();
    ctx.moveTo(0, -s * 0.6);
    ctx.bezierCurveTo(s * 0.9, -s * 1.2, s * 1.1, s * 0.5, 0, s);
    ctx.bezierCurveTo(-s * 1.1, s * 0.5, -s * 0.9, -s * 1.2, 0, -s * 0.6);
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
        petals[index].x = Math.random() * canvas.width;
    }
}

function animatePetals() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    petals.forEach(function(petal, index) {
        updatePetal(petal, index);
        drawPetal(petals[index]);
    });

    requestAnimationFrame(animatePetals);
}

// Setup
footerYear.textContent = new Date().getFullYear();

navLinks.forEach(function(link) {
    var target = document.querySelector(link.getAttribute("href"));

    if (target) {
        navSections.push(target);
    }
});

// Events
window.addEventListener("scroll", updatePage);
window.addEventListener("resize", updatePage);

window.addEventListener("resize", function() {
    resizeCanvas();
    createPetals();
});

menu.addEventListener("show.bs.collapse", function() {
    navbar.classList.add("open");
});

menu.addEventListener("hidden.bs.collapse", function() {
    navbar.classList.remove("open");
});

navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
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