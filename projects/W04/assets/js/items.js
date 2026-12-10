// Variables
const version = "16.23.1";
const container = document.getElementById("itemContainer");
const pagination = document.getElementById("pagination");
const searchInput = document.getElementById("searchInput");
const searchStatus = document.getElementById("searchStatus");
const filterContainer = document.getElementById("filterContainer");
const sortSelect = document.getElementById("sortSelect");
const itemTools = document.getElementById("itemTools");
const detailModal = document.getElementById("detailModal");
const detailTitle = document.getElementById("detailTitle");
const detailBody = document.getElementById("detailBody");
const perPage = 24;
const itemsById = {};
let allItems = [];
let items = [];
let currentPage = 1;
let currentTag = "All";
let categories = [
  { label: "All", tag: "All" },
  { label: "Attack Damage", tag: "Damage" },
  { label: "Ability Power", tag: "SpellDamage" },
  { label: "Attack Speed", tag: "AttackSpeed" },
  { label: "Critical Strike", tag: "CriticalStrike" },
  { label: "Armor", tag: "Armor" },
  { label: "Magic Resist", tag: "SpellBlock" },
  { label: "Health", tag: "Health" },
  { label: "Mana", tag: "Mana" },
  { label: "Ability Haste", tag: "AbilityHaste" },
  { label: "Boots", tag: "Boots" },
  { label: "Consumables", tag: "Consumable" },
];
const sorters = {
  name: (a, b) => a.name.localeCompare(b.name),
  nameDesc: (a, b) => b.name.localeCompare(a.name),
  low: (a, b) => a.gold.total - b.gold.total || a.name.localeCompare(b.name),
  high: (a, b) => b.gold.total - a.gold.total || a.name.localeCompare(b.name),
};
// Description
const allowedTags = [
  "br",
  "li",
  "ul",
  "maintext",
  "stats",
  "attention",
  "passive",
  "active",
  "rules",
  "flavortext",
  "physicaldamage",
  "magicdamage",
  "truedamage",
  "healing",
  "scalead",
  "scaleap",
];
const coinIcon =
  '<svg class="coin" width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="7" fill="currentColor"/><circle class="coin-ring" cx="8" cy="8" r="3.5"/></svg>';

// Functions
function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getImageUrl(item) {
  return `https://ddragon.leagueoflegends.com/cdn/${version}/img/item/${item.image.full}`;
}

function getCostHtml(value) {
  return value > 0 ? coinIcon + value : "Free";
}

function isShopItem(item) {
  return (
    item.name &&
    item.gold &&
    item.gold.purchasable &&
    item.maps &&
    item.maps["11"] &&
    item.inStore !== false &&
    !item.hideFromAll &&
    !item.requiredChampion
  );
}

function getTotalPages() {
  return Math.ceil(items.length / perPage);
}

function getCategoryCount(tag) {
  if (tag === "All") {
    return allItems.length;
  }

  return allItems.filter((item) => (item.tags || []).includes(tag)).length;
}

// Sanitizing
function copyNodes(source, target) {
  source.childNodes.forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      target.appendChild(document.createTextNode(node.textContent));
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      const tag = node.tagName.toLowerCase();

      if (allowedTags.includes(tag)) {
        const element = document.createElement(tag);

        copyNodes(node, element);
        target.appendChild(element);
      } else if (tag !== "script" && tag !== "style") {
        copyNodes(node, target);
      }
    }
  });
}

function cleanDescription(html) {
  const doc = new DOMParser().parseFromString(
    `<body>${html}</body>`,
    "text/html",
  );
  const fragment = document.createDocumentFragment();

  copyNodes(doc.body, fragment);
  return fragment;
}

function displayMessage(message) {
  container.innerHTML = `<div class="col-12 text-center"><p class="search-message">${message}</p></div>`;
  pagination.innerHTML = "";
}

function displayNoResults() {
  const term = searchInput.value.trim();

  if (term === "") {
    displayMessage("No items found in this category.");
    return;
  }

  container.innerHTML = `
    <div class="col-12 text-center search-empty">
      <p class="search-message">No item matches "<span class="search-term fw-bold" id="searchTermText"></span>".</p>
      <p class="search-message-note">Try another name or choose a different category.</p>
    </div>
  `;

  // Output
  document.getElementById("searchTermText").textContent = term;
}

function displayStatus() {
  searchStatus.textContent = `Showing ${items.length} ${items.length === 1 ? "item" : "items"}`;
}

function displayFilters() {
  filterContainer.innerHTML = categories
    .map((category) => {
      const isActive = category.tag === currentTag;

      return `<button type="button" class="filter-button d-inline-flex align-items-center text-nowrap fw-semibold${isActive ? " active" : ""}" data-tag="${category.tag}" aria-pressed="${isActive}"><span>${category.label}</span><span class="filter-count rounded-5 fw-bold">${getCategoryCount(category.tag)}</span></button>`;
    })
    .join("");
}

function displayItems() {
  if (items.length === 0) {
    displayNoResults();
    return;
  }

  const start = (currentPage - 1) * perPage;
  const pageItems = items.slice(start, start + perPage);

  container.innerHTML = pageItems
    .map((item) => {
      return `
        <div class="col-6 col-md-4 col-lg-3">
          <button type="button" class="item-card d-flex flex-column align-items-center w-100 h-100 rounded-4 text-center" data-id="${item.id}" data-bs-toggle="modal" data-bs-target="#detailModal">
            <span class="item-frame d-flex"><img src="${getImageUrl(item)}" alt="" width="64" height="64" loading="lazy"></span>
            <span class="item-name overflow-hidden fw-semibold">${escapeHtml(item.name)}</span>
            <span class="item-cost mt-auto">${getCostHtml(item.gold.total)}</span>
          </button>
        </div>
      `;
    })
    .join("");
}

function displayPagination() {
  const totalPages = getTotalPages();
  const prevClass = currentPage === 1 ? " disabled" : "";
  const nextClass = currentPage === totalPages ? " disabled" : "";
  let content = "";

  // Results
  if (items.length === 0) {
    pagination.innerHTML = "";
    return;
  }

  content += `
    <li class="page-item${prevClass}">
      <button class="page-link btn btn-primary" data-page="prev">Previous</button>
    </li>
  `;

  for (let i = 1; i <= totalPages; i++) {
    const activeClass = i === currentPage ? " active" : "";

    content += `
      <li class="page-item${activeClass}">
        <button class="page-link btn btn-primary" data-page="${i}">${i}</button>
      </li>
    `;
  }

  content += `
    <li class="page-item${nextClass}">
      <button class="page-link btn btn-primary" data-page="next">Next</button>
    </li>
  `;

  pagination.innerHTML = content;
}

function createBuildSection(title, ids) {
  const counts = {};
  const order = [];

  (ids || []).forEach((id) => {
    if (!itemsById[id] || !isShopItem(itemsById[id])) {
      return;
    }

    if (!counts[id]) {
      counts[id] = 0;
      order.push(id);
    }

    counts[id]++;
  });

  if (order.length === 0) {
    return "";
  }

  const links = order
    .map((id) => {
      const item = itemsById[id];
      const count =
        counts[id] > 1
          ? `<span class="build-count">&times;${counts[id]}</span>`
          : "";

      return `<button type="button" class="build-link d-inline-flex align-items-center fw-semibold text-start" data-id="${id}"><img src="${getImageUrl(item)}" alt="" width="32" height="32" loading="lazy"><span>${escapeHtml(item.name)}</span>${count}</button>`;
    })
    .join("");

  return `<span class="detail-label d-block">${title}</span><div class="d-flex flex-wrap gap-2 mb-3">${links}</div>`;
}

function displayItemDetail(id, moveFocus) {
  const item = itemsById[id];

  if (!item) {
    return;
  }

  const tags = categories
    .filter(
      (category) =>
        category.tag !== "All" && (item.tags || []).includes(category.tag),
    )
    .slice(0, 4)
    .map(
      (category) =>
        `<span class="detail-tag rounded-5 fw-bold">${category.label}</span>`,
    )
    .join("");
  const hasRecipe = item.from && item.from.length > 0;
  const recipe = hasRecipe
    ? `<div class="cost"><dt>Recipe cost</dt><dd>${getCostHtml(item.gold.base)}</dd></div>`
    : "";
  const builds =
    createBuildSection("Builds from", item.from) +
    createBuildSection("Builds into", item.into);

  detailTitle.textContent = item.name;
  detailBody.innerHTML = `
    <div class="detail-top d-flex align-items-start align-items-sm-center mb-4 pb-4">
      <img class="detail-icon flex-shrink-0" src="${getImageUrl(item)}" alt="">
      <div>
        ${item.plaintext ? `<p class="detail-plain fst-italic">${escapeHtml(item.plaintext)}</p>` : ""}
        <div class="detail-tags d-flex flex-wrap">${tags}</div>
      </div>
    </div>
    <dl class="cost-list d-grid mb-4">
      <div class="cost"><dt>Total cost</dt><dd>${getCostHtml(item.gold.total)}</dd></div>
      ${recipe}
      <div class="cost"><dt>Sell value</dt><dd>${getCostHtml(item.gold.sell)}</dd></div>
    </dl>
    <span class="detail-label d-block">Details</span>
    <div class="item-description" id="itemDescription"></div>
    ${builds ? `<div class="mt-4">${builds}</div>` : ""}
  `;

  const description = document.getElementById("itemDescription");

  description.appendChild(cleanDescription(item.description || ""));

  if (description.textContent.trim() === "") {
    description.textContent = item.plaintext || "No description available.";
  }

  if (moveFocus) {
    detailBody.scrollTop = 0;
    detailTitle.focus();
  }
}

function applyFilters() {
  const term = searchInput.value.trim().toLowerCase();

  items = allItems.filter((item) => {
    const matchesName = item.name.toLowerCase().includes(term);
    const matchesTag =
      currentTag === "All" || (item.tags || []).includes(currentTag);

    return matchesName && matchesTag;
  });
  items.sort(sorters[sortSelect.value]);
  currentPage = 1;

  displayItems();
  displayPagination();
  displayStatus();
}

async function getItems() {
  try {
    const response = await fetch(
      `https://ddragon.leagueoflegends.com/cdn/${version}/data/en_US/item.json`,
    );

    if (!response.ok) {
      throw new Error("Request failed");
    }

    const data = await response.json();

    Object.keys(data.data).forEach((id) => {
      data.data[id].id = id;
      itemsById[id] = data.data[id];
    });

    const everyItem = Object.values(data.data);

    allItems = everyItem.filter(isShopItem);

    // Data
    if (allItems.length === 0) {
      allItems = everyItem.filter(
        (item) => item.name && item.gold && item.gold.purchasable,
      );
    }

    // Filters
    categories = categories.filter((category) => {
      return (
        category.tag === "All" ||
        allItems.some((item) => (item.tags || []).includes(category.tag))
      );
    });

    displayFilters();
    applyFilters();
  } catch (error) {
    console.error(error.message);
    displayMessage(
      "Could not load items. Check your connection and refresh the page.",
    );
  }
}

// Events
searchInput.addEventListener("input", () => {
  // Validation
  if (allItems.length > 0) {
    applyFilters();
  }
});

sortSelect.addEventListener("change", () => {
  if (allItems.length > 0) {
    applyFilters();
  }
});

filterContainer.addEventListener("click", (event) => {
  const button = event.target.closest("button");

  if (!button) {
    return;
  }

  currentTag = button.dataset.tag;

  // Filters
  filterContainer.querySelectorAll("button").forEach((item) => {
    const isActive = item === button;

    item.classList.toggle("active", isActive);
    item.setAttribute("aria-pressed", isActive);
  });

  applyFilters();
});

pagination.addEventListener("click", (event) => {
  const button = event.target.closest("button");

  if (!button) {
    return;
  }

  const page = button.dataset.page;

  if (page === "prev") {
    if (currentPage > 1) {
      currentPage--;
    }
  } else if (page === "next") {
    if (currentPage < getTotalPages()) {
      currentPage++;
    }
  } else {
    currentPage = Number(page);
  }

  displayItems();
  displayPagination();
  itemTools.scrollIntoView();
});

detailModal.addEventListener("show.bs.modal", (event) => {
  displayItemDetail(event.relatedTarget.dataset.id, false);
});

// Popup
detailBody.addEventListener("click", (event) => {
  const link = event.target.closest(".build-link");

  if (link) {
    displayItemDetail(link.dataset.id, true);
  }
});

// Start
getItems();