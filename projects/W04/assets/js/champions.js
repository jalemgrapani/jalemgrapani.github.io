// Variables
const version = "16.23.1";
const container = document.getElementById("championContainer");
const pagination = document.getElementById("pagination");
const searchInput = document.getElementById("searchInput");
const searchStatus = document.getElementById("searchStatus");
const filterContainer = document.getElementById("filterContainer");
const sortSelect = document.getElementById("sortSelect");
const perPage = 20;
const categories = [
  { label: "All", tag: "All" },
  { label: "Fighter", tag: "Fighter" },
  { label: "Mage", tag: "Mage" },
  { label: "Assassin", tag: "Assassin" },
  { label: "Tank", tag: "Tank" },
  { label: "Support", tag: "Support" },
  { label: "Marksman", tag: "Marksman" },
];
const sorters = {
  name: (a, b) => a.name.localeCompare(b.name),
  nameDesc: (a, b) => b.name.localeCompare(a.name),
};
let allChampions = [];
let champions = [];
let currentPage = 1;
let currentTag = "All";

// Functions
function getTotalPages() {
  return Math.ceil(champions.length / perPage);
}

function getCategoryCount(tag) {
  if (tag === "All") {
    return allChampions.length;
  }

  return allChampions.filter((champion) => champion.tags.includes(tag)).length;
}

// Images
function changeImage(image) {
  if (image.dataset.step === "0") {
    image.dataset.step = "1";
    image.src = image.dataset.splash;
  } else if (image.dataset.step === "1") {
    image.dataset.step = "2";
    image.src = image.dataset.icon;
  }
}

function displayNoResults() {
  const term = searchInput.value.trim();

  if (term === "") {
    container.innerHTML = `
      <div class="col-12 text-center search-empty">
        <p class="search-message">No champions found in this category.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="col-12 text-center search-empty">
      <p class="search-message">No champion matches "<span class="search-term fw-bold" id="searchTermText"></span>".</p>
      <p class="search-message-note">Try another name or choose a different category.</p>
    </div>
  `;

  // Output
  document.getElementById("searchTermText").textContent = term;
}

function displayStatus() {
  searchStatus.textContent = `Showing ${champions.length} ${champions.length === 1 ? "champion" : "champions"}`;
}

function displayFilters() {
  filterContainer.innerHTML = categories
    .map((category) => {
      const isActive = category.tag === currentTag;

      return `<button type="button" class="filter-button d-inline-flex align-items-center text-nowrap fw-semibold${isActive ? " active" : ""}" data-tag="${category.tag}" aria-pressed="${isActive}"><span>${category.label}</span><span class="filter-count rounded-5 fw-bold">${getCategoryCount(category.tag)}</span></button>`;
    })
    .join("");
}

function displayChampions() {
  if (champions.length === 0) {
    displayNoResults();
    return;
  }

  const start = (currentPage - 1) * perPage;
  const pageChampions = champions.slice(start, start + perPage);

  container.innerHTML = pageChampions
    .map((champion) => {
      const typeClass = champion.tags[0]
        ? `${champion.tags[0].toLowerCase()}-bg`
        : "";
      const roles = champion.tags.join(", ");
      const tileUrl = `https://ddragon.leagueoflegends.com/cdn/img/champion/tiles/${champion.id}_0.jpg`;
      const splashUrl = `https://ddragon.leagueoflegends.com/cdn/img/champion/splash/${champion.id}_0.jpg`;
      const iconUrl = `https://ddragon.leagueoflegends.com/cdn/${version}/img/champion/${champion.image.full}`;

      return `
        <div class="col-6 col-md-4 col-lg-3">
          <a href="view.html?championName=${champion.id}" class="d-flex h-100 text-decoration-none">
            <div class="card flex-fill my-3 rounded-4 text-center ${typeClass}">
              <div class="imgcontainer overflow-hidden">
                <img src="${tileUrl}" alt="${champion.name}" class="d-block w-100 h-100 object-fit-cover" data-step="0" data-splash="${splashUrl}" data-icon="${iconUrl}">
              </div>
              <div class="championname text-truncate fw-semibold">${champion.name}</div>
              <div class="championrole text-truncate fw-semibold mt-auto">${roles}</div>
            </div>
          </a>
        </div>
      `;
    })
    .join("");

  // Images
  container.querySelectorAll("img").forEach((image) => {
    image.addEventListener("error", () => {
      changeImage(image);
    });
  });
}

function displayPagination() {
  const totalPages = getTotalPages();
  const prevClass = currentPage === 1 ? " disabled" : "";
  const nextClass = currentPage === totalPages ? " disabled" : "";
  let content = "";

  // Results
  if (champions.length === 0) {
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

function applyFilters() {
  const term = searchInput.value.trim().toLowerCase();

  champions = allChampions.filter((champion) => {
    const matchesName = champion.name.toLowerCase().includes(term);
    const matchesTag =
      currentTag === "All" || champion.tags.includes(currentTag);

    return matchesName && matchesTag;
  });
  champions.sort(sorters[sortSelect.value]);
  currentPage = 1;

  displayChampions();
  displayPagination();
  displayStatus();
}

async function getChampions() {
  const response = await fetch(
    `https://ddragon.leagueoflegends.com/cdn/${version}/data/en_US/champion.json`,
  );
  const data = await response.json();

  allChampions = Object.values(data.data);
  displayFilters();
  applyFilters();
}

// Events
searchInput.addEventListener("input", () => {
  // Validation
  if (allChampions.length > 0) {
    applyFilters();
  }
});

sortSelect.addEventListener("change", () => {
  if (allChampions.length > 0) {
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

  displayChampions();
  displayPagination();
});

// Start
getChampions();