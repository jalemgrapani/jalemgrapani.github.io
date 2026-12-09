// Data
const watches = [
    {
        id: "1710690",
        img: "watch2.1.png",
        model: "1710690",
        title: "Tommy Hilfiger 1710690 Men's Ionic Plated Black Steel & Black Silicone Watch",
        oldPrice: null,
        price: 14700,
        summary: "A men's quartz multifunction watch with a round black dial and an ionic plated black steel case, on a soft black silicone strap.",
        highlights: ["5 bar water resistant", "Mineral glass", "Quartz multifunction"],
        specs: [
            ["Gender", "Men"],
            ["Case color", "Ionic plated black steel"],
            ["Strap color", "Black"],
            ["Dial color", "Black"],
            ["Case material", "Ionic plated black steel"],
            ["Strap material", "Silicone"],
            ["Movement", "Quartz multifunction"],
            ["Glass", "Mineral glass"],
            ["Case form", "Round"],
            ["Water resistance", "5 bar"]
        ],
        gallery: [
            { img: "watch1.1.png", caption: "Front view" },
            { img: "watch3.1.png", caption: "Top view" },
            { img: "watch.png", caption: "Angle one" },
            { img: "watchhh.png", caption: "Angle two" }
        ]
    },
    {
        id: "1710701",
        img: "tommy1.png",
        model: "1710701",
        title: "Tommy Hilfiger 1710701 Men's Ionic Plated Gold Zinc Alloy Watch",
        oldPrice: 14200,
        price: 11400,
        summary: "A men's Tommy Hilfiger watch with an ionic plated gold zinc alloy case.",
        highlights: ["Ionic plated gold", "Zinc alloy"],
        specs: [["Brand", "Tommy Hilfiger"], ["Model", "1710701"], ["Gender", "Men"], ["Case material", "Ionic plated gold zinc alloy"]],
        gallery: []
    },
    {
        id: "1710682",
        img: "tommy2.png",
        model: "1710682",
        title: "Tommy Hilfiger 1710682 Men's Stainless Steel and dark Dial Watch",
        oldPrice: 14200,
        price: 11400,
        summary: "A men's Tommy Hilfiger watch in stainless steel with a dark dial.",
        highlights: ["Stainless steel", "Dark dial"],
        specs: [["Brand", "Tommy Hilfiger"], ["Model", "1710682"], ["Gender", "Men"], ["Case material", "Stainless steel"], ["Dial color", "Dark"]],
        gallery: []
    },
    {
        id: "1710702",
        img: "tommy3.png",
        model: "1710702",
        title: "Tommy Hilfiger 1710702 Men's Ionic Plated Gold Zinc Alloy Watch",
        oldPrice: 12500,
        price: 9400,
        summary: "A men's Tommy Hilfiger watch with an ionic plated gold zinc alloy case.",
        highlights: ["Ionic plated gold", "Zinc alloy"],
        specs: [["Brand", "Tommy Hilfiger"], ["Model", "1710702"], ["Gender", "Men"], ["Case material", "Ionic plated gold zinc alloy"]],
        gallery: []
    },
    {
        id: "1710686",
        img: "tommy4.png",
        model: "1710686",
        title: "Tommy Hilfiger 1710686 Men's Stainless Steel and Green Dial Watch",
        oldPrice: 14200,
        price: 11400,
        summary: "A men's Tommy Hilfiger watch in stainless steel with a green dial.",
        highlights: ["Stainless steel", "Green dial"],
        specs: [["Brand", "Tommy Hilfiger"], ["Model", "1710686"], ["Gender", "Men"], ["Case material", "Stainless steel"], ["Dial color", "Green"]],
        gallery: []
    },
    {
        id: "1792192",
        img: "tommy5.png",
        model: "1792192",
        title: "Tommy Hilfiger 1792192 Men's Two Tone Stainless Steel Watch",
        oldPrice: 10900,
        price: 8700,
        summary: "A men's two tone Tommy Hilfiger watch in stainless steel.",
        highlights: ["Two tone", "Stainless steel"],
        specs: [["Brand", "Tommy Hilfiger"], ["Model", "1792192"], ["Gender", "Men"], ["Finish", "Two tone"], ["Case material", "Stainless steel"]],
        gallery: []
    },
    {
        id: "1710700",
        img: "tommy6.png",
        model: "1710700",
        title: "Tommy Hilfiger 1710700 Men's Two Tone Zinc Alloy Watch",
        oldPrice: 14200,
        price: 11400,
        summary: "A men's two tone Tommy Hilfiger watch with a zinc alloy case.",
        highlights: ["Two tone", "Zinc alloy"],
        specs: [["Brand", "Tommy Hilfiger"], ["Model", "1710700"], ["Gender", "Men"], ["Finish", "Two tone"], ["Case material", "Zinc alloy"]],
        gallery: []
    }
];

// Variables
const params = new URLSearchParams(window.location.search);
const current = watches.find(watch => watch.id === params.get("id"));
const productPage = document.getElementById("productPage");
const crumb = document.getElementById("crumb");
const toastButtons = document.querySelectorAll("[data-toast]");
let toast = null;
let toastTimer = null;

// Functions
function formatPrice(price) {
    return `₱${price.toLocaleString("en-US")}.00`;
}

function watchCard(watch) {
    const saving = watch.oldPrice ? watch.oldPrice - watch.price : 0;
    const percent = watch.oldPrice ? Math.round((saving / watch.oldPrice) * 100) : 0;

    return `
        <li>
            <a class="product-card" href="preview.html?id=${watch.id}">
                <div class="product-media">
                    ${saving ? `<span class="badge-sale">−${percent}%</span>` : ""}
                    <img src="../assets/img/${watch.img}" alt="" loading="lazy">
                </div>
                <div class="product-body">
                    <h3 class="product-name">${watch.title}</h3>
                    <p class="price-row">
                        <span class="price-now">${formatPrice(watch.price)}</span>
                        ${saving ? `<s class="price-was">${formatPrice(watch.oldPrice)}</s>` : ""}
                    </p>
                    ${saving ? `<p class="price-saving">You save ${formatPrice(saving)}</p>` : ""}
                    <span class="product-link">View details <i class="bi bi-arrow-right" aria-hidden="true"></i></span>
                </div>
            </a>
        </li>
    `;
}

function showToast(message) {
    if (!toast) {
        toast = document.createElement("div");
        toast.className = "toast-note";
        toast.setAttribute("role", "status");
        document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.classList.add("is-shown");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-shown"), 2400);
}

function showProduct() {
    const saving = current.oldPrice ? current.oldPrice - current.price : 0;
    const percent = current.oldPrice ? Math.round((saving / current.oldPrice) * 100) : 0;
    const image = document.getElementById("detailImage");

    document.title = `${current.model} | Tommy Hilfiger`;
    crumb.textContent = current.model;

    image.src = `../assets/img/${current.img}`;
    image.alt = current.title;

    document.getElementById("detailTitle").textContent = current.title;
    document.getElementById("detailPrice").textContent = formatPrice(current.price);
    document.getElementById("detailSummary").textContent = current.summary;

    if (saving) {
        const oldPrice = document.getElementById("detailOldPrice");
        const savingText = document.getElementById("detailSaving");

        oldPrice.textContent = formatPrice(current.oldPrice);
        oldPrice.hidden = false;
        savingText.textContent = `You save ${formatPrice(saving)} (${percent}% off)`;
        savingText.hidden = false;
    }

    document.getElementById("detailHighlights").innerHTML = current.highlights.map(item => `
        <li><i class="bi bi-check2" aria-hidden="true"></i> ${item}</li>
    `).join("");

    document.getElementById("specList").innerHTML = current.specs.map(([label, value]) => `
        <div class="spec-row"><dt>${label}</dt><dd>${value}</dd></div>
    `).join("");

    if (current.gallery.length) {
        document.getElementById("gallery").innerHTML = current.gallery.map(item => `
            <figure class="tile">
                <img src="../assets/img/${item.img}" alt="${current.model}, ${item.caption.toLowerCase()}" loading="lazy">
                <figcaption>${item.caption}</figcaption>
            </figure>
        `).join("");
    } else {
        document.getElementById("galleryBlock").hidden = true;
        document.getElementById("specGrid").classList.add("spec-grid-single");
    }

    document.getElementById("moreList").innerHTML = watches
        .filter(watch => watch.id !== current.id)
        .map(watchCard)
        .join("");

    document.getElementById("addButton").addEventListener("click", () => {
        showToast(`${current.model} added to cart (demo only)`);
    });
}

function showNotFound() {
    document.title = "Watch not found | Tommy Hilfiger";
    crumb.textContent = "Not found";

    productPage.innerHTML = `
        <section class="section wrap not-found">
            <h1 class="heading">We couldn't find that watch.</h1>
            <p class="lead-text mx-auto mt-3">It may have been removed. Browse the outlet to see every watch.</p>
            <div class="actions"><a href="outlet.html" class="btn-site btn-ink">Shop the outlet</a></div>
        </section>
    `;
}

// Display
if (current) {
    showProduct();
} else {
    showNotFound();
}

// Events
toastButtons.forEach(button => {
    button.addEventListener("click", () => showToast(button.dataset.toast));
});