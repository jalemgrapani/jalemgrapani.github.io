// Data
const dishes = [
  {
    name: "Adobong Baboy",
    img: "adobongBaboy.jpg",
    type: "Pork",
    info: "Pork braised in soy sauce, vinegar, garlic and bay leaves until tender and glossy.",
  },
  {
    name: "Arroz Caldo",
    img: "arrozCaldo.jpg",
    type: "Chicken",
    info: "A warm rice porridge cooked with chicken and ginger, often topped with toasted garlic and a boiled egg.",
  },
  {
    name: "Bicol Express",
    img: "bicolExpress.jpg",
    type: "Pork",
    info: "Pork simmered in coconut milk with chili peppers and shrimp paste, a spicy favorite from the Bicol region.",
  },
  {
    name: "Kaldereta",
    img: "kaldereta.jpg",
    type: "Beef",
    info: "A rich beef stew in tomato sauce with potatoes, carrots and bell peppers.",
  },
  {
    name: "Kare-Kare",
    img: "karekare.jpg",
    type: "Beef",
    info: "Beef stewed in a thick peanut sauce with vegetables, usually eaten with bagoong.",
  },
  {
    name: "Lechon Kawali",
    img: "lechonKawali.jpg",
    type: "Pork",
    info: "Pork belly boiled until tender, then deep-fried until the skin turns crisp and crackly.",
  },
  {
    name: "Lumpia",
    img: "lumpia.jpg",
    type: "Pork",
    info: "Crisp fried rolls with a savory filling, served with a sweet or sour dipping sauce.",
  },
  {
    name: "Pinakbet",
    img: "pinakbet.jpg",
    type: "Vegetable",
    info: "A vegetable stew of squash, eggplant, okra and string beans, flavored with bagoong.",
  },
  {
    name: "Sinigang na Baboy",
    img: "sinigang.jpg",
    type: "Pork",
    info: "Pork in a sour tamarind broth with vegetables such as radish, taro and water spinach.",
  },
  {
    name: "Sisig",
    img: "sisig.jpg",
    type: "Pork",
    info: "Chopped grilled pork served sizzling, seasoned with calamansi, onion and chili.",
  },
  {
    name: "Tinolang Manok",
    img: "tinola.jpg",
    type: "Chicken",
    info: "A light chicken soup with ginger, green papaya and chili leaves.",
  },
  {
    name: "Sinigang na Hipon",
    img: "sinigang2.jpg",
    type: "Seafood",
    info: "Shrimp in a sour tamarind broth with vegetables.",
  },
  {
    name: "Laing",
    img: "laing.jpg",
    type: "Vegetable",
    info: "Taro leaves simmered in coconut milk with chili, a classic from the Bicol region.",
  },
  {
    name: "Ginataang Alimango",
    img: "ginataangAlimango.jpg",
    type: "Seafood",
    info: "Crab cooked in creamy coconut milk with ginger and vegetables.",
  },
  {
    name: "Lechon Paksiw",
    img: "lechongPaksiw.jpg",
    type: "Pork",
    info: "Leftover roast pork simmered in vinegar and a sweet liver-based sauce.",
  },
  {
    name: "Beef Bulalo",
    img: "beefBulalo.jpg",
    type: "Beef",
    info: "A slow-cooked soup of beef shank and bone marrow with corn and cabbage.",
  },
];

// Variables
const container = document.getElementById("cardContainer");
const filters = document.getElementById("filters");
const searchInput = document.getElementById("dishSearch");
const dishStatus = document.getElementById("dishStatus");
const emptyState = document.getElementById("emptyState");
const emptyMessage = document.getElementById("emptyMessage");
const resetButton = document.getElementById("resetFilters");
const modalElement = document.getElementById("dishModal");
const modal = new bootstrap.Modal(modalElement);
const modalImage = document.getElementById("dishModalImg");
const modalTitle = document.getElementById("dishModalTitle");
const modalType = document.getElementById("dishModalType");
const modalInfo = document.getElementById("dishModalInfo");
const modalCount = document.getElementById("dishModalCount");
const prevButton = document.getElementById("prevDish");
const nextButton = document.getElementById("nextDish");
let currentType = "All";
let visibleDishes = [];
let currentIndex = 0;
let lastTrigger = null;

// Functions
function countDishes(type) {
  if (type === "All") {
    return dishes.length;
  }

  return dishes.filter((dish) => dish.type === type).length;
}

function showFilters() {
  const types = ["All"];
  let content = "";

  dishes.forEach((dish) => {
    if (!types.includes(dish.type)) {
      types.push(dish.type);
    }
  });

  types.forEach((type) => {
    const total = countDishes(type);
    const label = total === 1 ? "dish" : "dishes";

    content += `
      <button type="button" class="filter-tab d-inline-flex align-items-baseline bg-transparent" data-type="${type}" aria-pressed="${type === currentType}" aria-label="${type}, ${total} ${label}">${type}</button>
    `;
  });

  filters.innerHTML = content;
}

function updateFilters() {
  filters.querySelectorAll(".filter-tab").forEach((button) => {
    button.setAttribute("aria-pressed", button.dataset.type === currentType);
  });
}

function getVisibleDishes() {
  const term = searchInput.value.trim().toLowerCase();

  return dishes.filter((dish) => {
    const matchesType = currentType === "All" || dish.type === currentType;
    const matchesName = dish.name.toLowerCase().includes(term);

    return matchesType && matchesName;
  });
}

function showStatus() {
  const category = currentType === "All" ? "" : `${currentType.toLowerCase()} `;
  const label = visibleDishes.length === 1 ? "dish" : "dishes";

  dishStatus.textContent = `Showing ${visibleDishes.length} ${category}${label}`;
}

function showEmpty() {
  const term = searchInput.value.trim();

  container.innerHTML = "";
  emptyState.classList.remove("d-none");

  if (term === "") {
    emptyMessage.textContent = "No dishes in this category.";
  } else {
    emptyMessage.textContent = `No dish matches "${term}".`;
  }
}

function showDishes() {
  let content = "";

  visibleDishes = getVisibleDishes();
  showStatus();

  if (visibleDishes.length === 0) {
    showEmpty();
    return;
  }

  emptyState.classList.add("d-none");

  visibleDishes.forEach((dish, index) => {
    content += `
      <li>
        <button type="button" class="dish d-flex flex-column align-items-start w-100 h-100 text-start text-reset border bg-body-tertiary" data-index="${index}">
          <span class="dish-photo position-relative w-100 overflow-hidden">
            <img src="assets/img/${dish.img}" class="d-block w-100 h-100 object-fit-cover" alt="${dish.name}" loading="lazy">
            <span class="dish-zoom position-absolute d-flex align-items-center justify-content-center rounded-circle" aria-hidden="true"><i class="bi bi-arrows-angle-expand"></i></span>
          </span>
          <span class="dish-name fs-5">${dish.name}</span>
          <span class="dish-type mx-2 border rounded-pill text-body-secondary fw-medium">${dish.type}</span>
        </button>
      </li>
    `;
  });

  container.innerHTML = content;
}

function showModal() {
  modal.show();
}

function showCurrentDish() {
  const dish = visibleDishes[currentIndex];

  modalTitle.textContent = dish.name;
  modalType.textContent = dish.type;
  modalInfo.textContent = dish.info;
  modalCount.textContent = `${currentIndex + 1} of ${visibleDishes.length}`;
  modalImage.alt = dish.name;

  if (!modalElement.classList.contains("show")) {
    modalImage.removeAttribute("src");
  }

  modalImage.onload = showModal;
  modalImage.onerror = showModal;
  modalImage.src = `assets/img/${dish.img}`;
}

function moveDish(step) {
  const total = visibleDishes.length;

  currentIndex = (currentIndex + step + total) % total;
  showCurrentDish();
}

// Events
filters.addEventListener("click", (event) => {
  const tab = event.target.closest(".filter-tab");

  if (tab) {
    currentType = tab.dataset.type;
    updateFilters();
    showDishes();
  }
});

searchInput.addEventListener("input", showDishes);

resetButton.addEventListener("click", () => {
  currentType = "All";
  searchInput.value = "";
  updateFilters();
  showDishes();
  searchInput.focus();
});

container.addEventListener("click", (event) => {
  const dish = event.target.closest(".dish");

  if (dish) {
    lastTrigger = dish;
    currentIndex = Number(dish.dataset.index);
    showCurrentDish();
  }
});

prevButton.addEventListener("click", () => {
  moveDish(-1);
});

nextButton.addEventListener("click", () => {
  moveDish(1);
});

// Keyboard
modalElement.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    moveDish(-1);
  } else if (event.key === "ArrowRight") {
    moveDish(1);
  }
});

// Focus
modalElement.addEventListener("hidden.bs.modal", () => {
  if (lastTrigger && document.body.contains(lastTrigger)) {
    lastTrigger.focus();
  }
});

// Start
showFilters();
showDishes();
