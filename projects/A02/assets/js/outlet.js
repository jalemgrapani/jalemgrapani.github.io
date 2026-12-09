// Data
const watches = [
    { id: "1710690", img: "watch2.1.png", title: "Tommy Hilfiger 1710690 Men's Ionic Plated Black Steel & Black Silicone Watch", oldPrice: null, price: 14700 },
    { id: "1710701", img: "tommy1.png", title: "Tommy Hilfiger 1710701 Men's Ionic Plated Gold Zinc Alloy Watch", oldPrice: 14200, price: 11400 },
    { id: "1710682", img: "tommy2.png", title: "Tommy Hilfiger 1710682 Men's Stainless Steel and dark Dial Watch", oldPrice: 14200, price: 11400 },
    { id: "1710702", img: "tommy3.png", title: "Tommy Hilfiger 1710702 Men's Ionic Plated Gold Zinc Alloy Watch", oldPrice: 12500, price: 9400 },
    { id: "1710686", img: "tommy4.png", title: "Tommy Hilfiger 1710686 Men's Stainless Steel and Green Dial Watch", oldPrice: 14200, price: 11400 },
    { id: "1792192", img: "tommy5.png", title: "Tommy Hilfiger 1792192 Men's Two Tone Stainless Steel Watch", oldPrice: 10900, price: 8700 },
    { id: "1710700", img: "tommy6.png", title: "Tommy Hilfiger 1710700 Men's Two Tone Zinc Alloy Watch", oldPrice: 14200, price: 11400 }
];

// Variables
const container = document.getElementById("outletList");
const count = document.getElementById("resultCount");
const buttons = document.querySelectorAll(".chip");
const sortButton = document.getElementById("sortButton");
const sortList = document.getElementById("sortList");
const sortValue = document.getElementById("sortValue");
const options = Array.from(document.querySelectorAll(".sort-option"));
let currentFilter = "all";
let currentSort = "saving";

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

function savingOf(watch) {
    return watch.oldPrice ? watch.oldPrice - watch.price : 0;
}

function filterWatches() {
    return watches.filter(watch => {
        if (currentFilter === "under") return watch.price < 10000;
        if (currentFilter === "over") return watch.price >= 10000;
        return true;
    });
}

function sortWatches(items) {
    items.sort((a, b) => {
        if (currentSort === "low") return a.price - b.price;
        if (currentSort === "high") return b.price - a.price;
        return savingOf(b) - savingOf(a);
    });
}

function showWatches() {
    const items = filterWatches();

    sortWatches(items);
    container.innerHTML = items.map(watchCard).join("");
    count.textContent = `Showing ${items.length} of ${watches.length} watches`;
}

// Sort dropdown
function openMenu() {
    const selected = options.find(option => option.getAttribute("aria-selected") === "true");

    sortList.classList.add("is-open");
    sortButton.setAttribute("aria-expanded", "true");
    selected.focus();
}

function closeMenu(returnFocus) {
    sortList.classList.remove("is-open");
    sortButton.setAttribute("aria-expanded", "false");

    if (returnFocus) sortButton.focus();
}

function chooseOption(option) {
    options.forEach(other => other.setAttribute("aria-selected", String(other === option)));
    currentSort = option.dataset.value;
    sortValue.textContent = option.textContent.trim();
    closeMenu(true);
    showWatches();
}

function moveFocus(step) {
    const index = options.indexOf(document.activeElement);
    const next = (index + step + options.length) % options.length;

    options[next].focus();
}

// Events
buttons.forEach(button => {
    button.addEventListener("click", () => {
        buttons.forEach(other => other.setAttribute("aria-pressed", "false"));
        button.setAttribute("aria-pressed", "true");
        currentFilter = button.dataset.filter;
        showWatches();
    });
});

sortButton.addEventListener("click", () => {
    if (sortList.classList.contains("is-open")) {
        closeMenu(false);
    } else {
        openMenu();
    }
});

sortButton.addEventListener("keydown", event => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        openMenu();
    }
});

options.forEach(option => {
    option.addEventListener("click", () => chooseOption(option));
});

sortList.addEventListener("keydown", event => {
    if (event.key === "ArrowDown") {
        event.preventDefault();
        moveFocus(1);
    } else if (event.key === "ArrowUp") {
        event.preventDefault();
        moveFocus(-1);
    } else if (event.key === "Home") {
        event.preventDefault();
        options[0].focus();
    } else if (event.key === "End") {
        event.preventDefault();
        options[options.length - 1].focus();
    } else if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        chooseOption(document.activeElement);
    } else if (event.key === "Escape") {
        closeMenu(true);
    } else if (event.key === "Tab") {
        closeMenu(false);
    }
});

document.addEventListener("click", event => {
    if (!event.target.closest(".sort")) closeMenu(false);
});

showWatches();