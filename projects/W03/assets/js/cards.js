// Data
var dishes = [
  { name: "Adobong Baboy", img: "adobongBaboy.jpg", type: "Pork", info: "Pork braised in soy sauce, vinegar, garlic and bay leaves until tender and glossy." },
  { name: "Arroz Caldo", img: "arrozCaldo.jpg", type: "Chicken", info: "A warm rice porridge cooked with chicken and ginger, often topped with toasted garlic and a boiled egg." },
  { name: "Bicol Express", img: "bicolExpress.jpg", type: "Pork", info: "Pork simmered in coconut milk with chili peppers and shrimp paste, a spicy favorite from the Bicol region." },
  { name: "Kaldereta", img: "kaldereta.jpg", type: "Beef", info: "A rich beef stew in tomato sauce with potatoes, carrots and bell peppers." },
  { name: "Kare-Kare", img: "karekare.jpg", type: "Beef", info: "Beef stewed in a thick peanut sauce with vegetables, usually eaten with bagoong." },
  { name: "Lechon Kawali", img: "lechonKawali.jpg", type: "Pork", info: "Pork belly boiled until tender, then deep-fried until the skin turns crisp and crackly." },
  { name: "Lumpia", img: "lumpia.jpg", type: "Pork", info: "Crisp fried rolls with a savory filling, served with a sweet or sour dipping sauce." },
  { name: "Pinakbet", img: "pinakbet.jpg", type: "Vegetable", info: "A vegetable stew of squash, eggplant, okra and string beans, flavored with bagoong." },
  { name: "Sinigang na Baboy", img: "sinigang.jpg", type: "Pork", info: "Pork in a sour tamarind broth with vegetables such as radish, taro and water spinach." },
  { name: "Sisig", img: "sisig.jpg", type: "Pork", info: "Chopped grilled pork served sizzling, seasoned with calamansi, onion and chili." },
  { name: "Tinolang Manok", img: "tinola.jpg", type: "Chicken", info: "A light chicken soup with ginger, green papaya and chili leaves." },
  { name: "Sinigang na Hipon", img: "sinigang2.jpg", type: "Seafood", info: "Shrimp in a sour tamarind broth with vegetables." },
  { name: "Laing", img: "laing.jpg", type: "Vegetable", info: "Taro leaves simmered in coconut milk with chili, a classic from the Bicol region." },
  { name: "Ginataang Alimango", img: "ginataangAlimango.jpg", type: "Seafood", info: "Crab cooked in creamy coconut milk with ginger and vegetables." },
  { name: "Lechon Paksiw", img: "lechongPaksiw.jpg", type: "Pork", info: "Leftover roast pork simmered in vinegar and a sweet liver-based sauce." },
  { name: "Beef Bulalo", img: "beefBulalo.jpg", type: "Beef", info: "A slow-cooked soup of beef shank and bone marrow with corn and cabbage." },
];

// Variables
var container = document.getElementById("cardContainer");
var filters = document.getElementById("filters");
var searchInput = document.getElementById("dishSearch");
var dishStatus = document.getElementById("dishStatus");
var emptyState = document.getElementById("emptyState");
var emptyMessage = document.getElementById("emptyMessage");
var resetButton = document.getElementById("resetFilters");
var modalElement = document.getElementById("dishModal");
var modal = new bootstrap.Modal(modalElement);
var modalImage = document.getElementById("dishModalImg");
var modalTitle = document.getElementById("dishModalTitle");
var modalType = document.getElementById("dishModalType");
var modalInfo = document.getElementById("dishModalInfo");
var modalCount = document.getElementById("dishModalCount");
var prevButton = document.getElementById("prevDish");
var nextButton = document.getElementById("nextDish");
var currentType = "All";
var visibleDishes = [];
var currentIndex = 0;
var lastTrigger = null;

// Functions
function countDishes(type) {
  var total = 0;

  dishes.forEach(function (dish) {
    if (type === "All" || dish.type === type) {
      total++;
    }
  });

  return total;
}

function showFilters() {
  var types = ["All"];
  var content = "";

  dishes.forEach(function (dish) {
    if (types.indexOf(dish.type) === -1) {
      types.push(dish.type);
    }
  });

  types.forEach(function (type) {
    var total = countDishes(type);
    var label = total === 1 ? " dish" : " dishes";

    content +=
      `
            <button type="button" class="filter-tab" data-type="` +
      type +
      `" aria-pressed="` +
      (type === currentType) +
      `" aria-label="` +
      type +
      `, ` +
      total +
      label +
      `">
                <span class="filter-name">` +
      type +
      `</span>
                <span class="count">` +
      total +
      `</span>
            </button>
        `;
  });

  filters.innerHTML = content;
}

// Keeps the pressed state in sync with the chosen category
function updateFilters() {
  filters.querySelectorAll(".filter-tab").forEach(function (button) {
    button.setAttribute("aria-pressed", button.dataset.type === currentType);
  });
}

function getVisibleDishes() {
  var term = searchInput.value.trim().toLowerCase();

  return dishes.filter(function (dish) {
    var matchesType = currentType === "All" || dish.type === currentType;
    var matchesName = dish.name.toLowerCase().includes(term);

    return matchesType && matchesName;
  });
}

function showStatus() {
  var category = currentType === "All" ? "" : currentType.toLowerCase() + " ";
  var label = visibleDishes.length === 1 ? "dish" : "dishes";

  dishStatus.textContent =
    "Showing " + visibleDishes.length + " " + category + label;
}

function showEmpty() {
  var term = searchInput.value.trim();

  container.innerHTML = "";
  emptyState.classList.remove("d-none");

  // textContent keeps typed text from running as HTML
  if (term === "") {
    emptyMessage.textContent = "No dishes in this category.";
  } else {
    emptyMessage.textContent = 'No dish matches "' + term + '".';
  }
}

function showDishes() {
  var content = "";

  visibleDishes = getVisibleDishes();
  showStatus();

  if (visibleDishes.length === 0) {
    showEmpty();
    return;
  }

  emptyState.classList.add("d-none");

  visibleDishes.forEach(function (dish, index) {
    content +=
      `
                <li>
                    <button type="button" class="dish" data-index="` +
      index +
      `">
                        <span class="dish-photo">
                            <img src="assets/img/` +
      dish.img +
      `" alt="` +
      dish.name +
      `" loading="lazy">
                            <span class="dish-zoom" aria-hidden="true"><i class="bi bi-arrows-angle-expand"></i></span>
                        </span>
                        <span class="dish-name">` +
      dish.name +
      `</span>
                        <span class="dish-type">` +
      dish.type +
      `</span>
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
  var dish = visibleDishes[currentIndex];

  modalTitle.textContent = dish.name;
  modalType.textContent = dish.type;
  modalInfo.textContent = dish.info;
  modalCount.textContent = currentIndex + 1 + " of " + visibleDishes.length;
  modalImage.alt = dish.name;

  // Opening: wait for the photo, so the popup does not appear empty
  if (!modalElement.classList.contains("show")) {
    modalImage.removeAttribute("src");
  }

  modalImage.onload = showModal;
  modalImage.onerror = showModal;
  modalImage.src = "assets/img/" + dish.img;
}

function moveDish(step) {
  var total = visibleDishes.length;

  currentIndex = (currentIndex + step + total) % total;
  showCurrentDish();
}

// Events
filters.addEventListener("click", function (event) {
  var tab = event.target.closest(".filter-tab");

  if (tab) {
    currentType = tab.dataset.type;
    updateFilters();
    showDishes();
  }
});

searchInput.addEventListener("input", showDishes);

resetButton.addEventListener("click", function () {
  currentType = "All";
  searchInput.value = "";
  updateFilters();
  showDishes();
  searchInput.focus();
});

container.addEventListener("click", function (event) {
  var dish = event.target.closest(".dish");

  if (dish) {
    lastTrigger = dish;
    currentIndex = Number(dish.dataset.index);
    showCurrentDish();
  }
});

prevButton.addEventListener("click", function () {
  moveDish(-1);
});

nextButton.addEventListener("click", function () {
  moveDish(1);
});

// Arrow keys browse the dishes while the popup is open
modalElement.addEventListener("keydown", function (event) {
  if (event.key === "ArrowLeft") {
    moveDish(-1);
  } else if (event.key === "ArrowRight") {
    moveDish(1);
  }
});

// Put focus back on the photo that was opened
modalElement.addEventListener("hidden.bs.modal", function () {
  if (lastTrigger && document.body.contains(lastTrigger)) {
    lastTrigger.focus();
  }
});

// Start
showFilters();
showDishes();