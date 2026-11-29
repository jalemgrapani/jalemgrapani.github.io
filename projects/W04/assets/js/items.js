// Variables
var version = "16.23.1";
var container = document.getElementById("itemContainer");
var pagination = document.getElementById("pagination");
var searchInput = document.getElementById("searchInput");
var searchStatus = document.getElementById("searchStatus");
var filterContainer = document.getElementById("filterContainer");
var sortSelect = document.getElementById("sortSelect");
var itemTools = document.getElementById("itemTools");
var detailModal = document.getElementById("detailModal");
var detailTitle = document.getElementById("detailTitle");
var detailBody = document.getElementById("detailBody");
var itemsById = {};
var allItems = [];
var items = [];
var currentPage = 1;
var currentTag = "All";
var perPage = 24;
var categories = [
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
// Icon shapes for the filter buttons (24x24, stroke only)
var categoryIcons = {
  All: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
  Damage: '<path d="M14.5 5.5L19 5l-.5 4.5-9 9-4-4 9-9z"/><path d="M4 20l3-3"/>',
  SpellDamage: '<path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z"/>',
  AttackSpeed: '<path d="M13 3L5 13h6l-1 8 8-10h-6z"/>',
  CriticalStrike: '<circle cx="12" cy="12" r="7"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/>',
  Armor: '<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/>',
  SpellBlock: '<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/><path d="M12 9l2 3-2 3-2-3z"/>',
  Health: '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
  Mana: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
  AbilityHaste: '<circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/>',
  Boots: '<path d="M7 4h5v6l7 3.5V19H5V4h2z"/>',
  Consumable: '<path d="M10 3h4M11 3v5l-5 9a2 2 0 0 0 2 3h8a2 2 0 0 0 2-3l-5-9V3"/>',
};
var sorters = {
  name: (a, b) => a.name.localeCompare(b.name),
  low: (a, b) => a.gold.total - b.gold.total || a.name.localeCompare(b.name),
  high: (a, b) => b.gold.total - a.gold.total || a.name.localeCompare(b.name),
};
// Description tags from the API that are kept, everything else is unwrapped
var allowedTags = [
  "br", "li", "ul", "maintext", "stats", "attention", "passive", "active",
  "rules", "flavortext", "physicaldamage", "magicdamage", "truedamage",
  "healing", "scalead", "scaleap",
];
var coinIcon =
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
  return (
    "https://ddragon.leagueoflegends.com/cdn/" +
    version +
    "/img/item/" +
    item.image.full
  );
}

function getCostHtml(value) {
  return value > 0 ? coinIcon + value : "Free";
}

function isShopItem(item) {
  return Boolean(
    item.name &&
      item.gold &&
      item.gold.purchasable &&
      item.maps &&
      item.maps["11"] &&
      item.inStore !== false &&
      !item.hideFromAll &&
      !item.requiredChampion,
  );
}

function getTotalPages() {
  return Math.ceil(items.length / perPage);
}

function getFilterIcon(tag) {
  return (
    '<span class="filter-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    (categoryIcons[tag] || categoryIcons.All) +
    "</svg></span>"
  );
}

function getCategoryCount(tag) {
  if (tag === "All") {
    return allItems.length;
  }

  return allItems.filter((item) => (item.tags || []).includes(tag)).length;
}

// Keeps only allowed tags and drops every attribute
function copyNodes(source, target) {
  source.childNodes.forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      target.appendChild(document.createTextNode(node.textContent));
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      var tag = node.tagName.toLowerCase();

      if (allowedTags.includes(tag)) {
        var element = document.createElement(tag);

        copyNodes(node, element);
        target.appendChild(element);
      } else if (tag !== "script" && tag !== "style") {
        copyNodes(node, target);
      }
    }
  });
}

function cleanDescription(html) {
  var doc = new DOMParser().parseFromString(
    "<body>" + html + "</body>",
    "text/html",
  );
  var fragment = document.createDocumentFragment();

  copyNodes(doc.body, fragment);
  return fragment;
}

function displayMessage(message) {
  container.innerHTML =
    '<div class="col-12"><p class="items-message">' + message + "</p></div>";
  pagination.innerHTML = "";
}

function displayNoResults() {
  var term = searchInput.value.trim();

  if (term === "") {
    displayMessage("No items found in this category.");
    return;
  }

  container.innerHTML =
    '<div class="col-12 search-empty">' +
    '<p class="search-message">No item matches "<span class="search-term" id="searchTermText"></span>".</p>' +
    '<p class="search-message-note">Try another name or choose a different category.</p>' +
    "</div>";

  // textContent keeps typed text from running as HTML
  document.getElementById("searchTermText").textContent = term;
}

function displayStatus() {
  searchStatus.textContent =
    "Showing " + items.length + (items.length === 1 ? " item" : " items");
}

function displayFilters() {
  filterContainer.innerHTML = categories
    .map((category) => {
      var isActive = category.tag === currentTag;

      return `<button type="button" class="filter-button${isActive ? " active" : ""}" data-tag="${category.tag}" aria-pressed="${isActive}">${getFilterIcon(category.tag)}<span class="filter-label">${category.label}</span><span class="filter-count">${getCategoryCount(category.tag)}</span></button>`;
    })
    .join("");
}

function displayItems() {
  if (items.length === 0) {
    displayNoResults();
    return;
  }

  var start = (currentPage - 1) * perPage;
  var pageItems = items.slice(start, start + perPage);

  container.innerHTML = pageItems
    .map((item) => {
      return `
        <div class="col-6 col-md-4 col-lg-3">
          <button type="button" class="item-card" data-id="${item.id}" data-bs-toggle="modal" data-bs-target="#detailModal">
            <span class="item-frame"><img src="${getImageUrl(item)}" alt="" width="64" height="64" loading="lazy"></span>
            <span class="item-name">${escapeHtml(item.name)}</span>
            <span class="item-cost">${getCostHtml(item.gold.total)}</span>
          </button>
        </div>
      `;
    })
    .join("");
}

function displayPagination() {
  var totalPages = getTotalPages();
  var content = "";

  // No results, so no page buttons
  if (items.length === 0) {
    pagination.innerHTML = "";
    return;
  }

  content += `
    <li class="page-item${currentPage === 1 ? " disabled" : ""}">
      <button class="page-link btn btn-primary" data-page="prev">Previous</button>
    </li>
  `;

  for (var i = 1; i <= totalPages; i++) {
    content += `
      <li class="page-item${i === currentPage ? " active" : ""}">
        <button class="page-link btn btn-primary" data-page="${i}">${i}</button>
      </li>
    `;
  }

  content += `
    <li class="page-item${currentPage === totalPages ? " disabled" : ""}">
      <button class="page-link btn btn-primary" data-page="next">Next</button>
    </li>
  `;

  pagination.innerHTML = content;
}

function createBuildSection(title, ids) {
  var counts = {};
  var order = [];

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

  return (
    `<span class="detail-label">${title}</span><div class="build-list">` +
    order
      .map((id) => {
        var item = itemsById[id];
        var count = counts[id] > 1 ? `<span class="build-count">&times;${counts[id]}</span>` : "";

        return `<button type="button" class="build-link" data-id="${id}"><img src="${getImageUrl(item)}" alt="" width="32" height="32" loading="lazy"><span>${escapeHtml(item.name)}</span>${count}</button>`;
      })
      .join("") +
    "</div>"
  );
}

function displayItemDetail(id, moveFocus) {
  var item = itemsById[id];

  if (!item) {
    return;
  }

  var tags = categories
    .filter((category) => category.tag !== "All" && (item.tags || []).includes(category.tag))
    .slice(0, 4)
    .map((category) => `<span class="detail-tag">${category.label}</span>`)
    .join("");
  var hasRecipe = item.from && item.from.length > 0;
  var recipe = hasRecipe
    ? `<div class="cost"><dt>Recipe cost</dt><dd>${getCostHtml(item.gold.base)}</dd></div>`
    : "";
  var builds =
    createBuildSection("Builds from", item.from) +
    createBuildSection("Builds into", item.into);

  detailTitle.textContent = item.name;
  detailBody.innerHTML = `
    <div class="detail-top">
      <img class="detail-icon" src="${getImageUrl(item)}" alt="">
      <div>
        ${item.plaintext ? `<p class="detail-plain">${escapeHtml(item.plaintext)}</p>` : ""}
        <div class="detail-tags">${tags}</div>
      </div>
    </div>
    <dl class="cost-list">
      <div class="cost"><dt>Total cost</dt><dd>${getCostHtml(item.gold.total)}</dd></div>
      ${recipe}
      <div class="cost"><dt>Sell value</dt><dd>${getCostHtml(item.gold.sell)}</dd></div>
    </dl>
    <span class="detail-label">Details</span>
    <div class="item-description" id="itemDescription"></div>
    ${builds ? `<div class="builds">${builds}</div>` : ""}
  `;

  var description = document.getElementById("itemDescription");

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
  var term = searchInput.value.trim().toLowerCase();

  items = allItems.filter((item) => {
    var matchesName = item.name.toLowerCase().includes(term);
    var matchesTag = currentTag === "All" || (item.tags || []).includes(currentTag);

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
    var response = await fetch(
      "https://ddragon.leagueoflegends.com/cdn/" + version + "/data/en_US/item.json",
    );

    if (!response.ok) {
      throw new Error("Request failed");
    }

    var data = await response.json();

    Object.keys(data.data).forEach((id) => {
      data.data[id].id = id;
      itemsById[id] = data.data[id];
    });

    var everyItem = Object.values(data.data);

    allItems = everyItem.filter(isShopItem);

    // Fallback, in case the Summoner's Rift filter finds nothing
    if (allItems.length === 0) {
      allItems = everyItem.filter((item) => item.name && item.gold && item.gold.purchasable);
    }

    // Only show categories that have at least one item
    categories = categories.filter((category) => {
      return category.tag === "All" || allItems.some((item) => (item.tags || []).includes(category.tag));
    });

    displayFilters();
    applyFilters();
  } catch (error) {
    console.error(error.message);
    displayMessage("Could not load items. Check your connection and refresh the page.");
  }
}

// Events
searchInput.addEventListener("input", () => {
  // Wait until the item list has loaded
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
  var button = event.target.closest("button");

  if (!button) {
    return;
  }

  currentTag = button.dataset.tag;

  // Update in place, so keyboard focus stays on the clicked button
  filterContainer.querySelectorAll("button").forEach((item) => {
    var isActive = item === button;

    item.classList.toggle("active", isActive);
    item.setAttribute("aria-pressed", isActive);
  });

  applyFilters();
});

pagination.addEventListener("click", (event) => {
  var button = event.target.closest("button");

  if (!button) {
    return;
  }

  var page = button.dataset.page;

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

// Follow a build path inside the open popup
detailBody.addEventListener("click", (event) => {
  var link = event.target.closest(".build-link");

  if (link) {
    displayItemDetail(link.dataset.id, true);
  }
});

// Start
getItems();