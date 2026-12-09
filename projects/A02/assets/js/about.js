// Data
const brands = [
    { img: "alpinaaa.png", name: "Alpina" },
    { img: "tommyy.png", name: "Tommy Hilfiger" },
    { img: "calvinn.png", name: "Calvin Klein" },
    { img: "coachh.png", name: "Coach" },
    { img: "tissottt.png", name: "Tissot" }
];

// Variables
const container = document.getElementById("brandList");

// Display
container.innerHTML = brands.map(brand => `
    <div class="brand-tile">
        <img src="../assets/img/${brand.img}" alt="" loading="lazy">
        <span>${brand.name}</span>
    </div>
`).join("");