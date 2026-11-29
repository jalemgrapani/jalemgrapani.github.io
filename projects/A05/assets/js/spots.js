// Variables
var grids = document.querySelectorAll(".spot-grid");
var spotTotal = document.getElementById("spotTotal");
var spotModalElement = document.getElementById("spotModal");
var spotModal = new bootstrap.Modal(spotModalElement);
var modalImg = document.getElementById("spotModalImg");
var modalBadge = document.getElementById("spotModalBadge");
var modalCategory = document.getElementById("spotModalCategory");
var modalPlace = document.getElementById("spotModalPlace");
var modalTitle = document.getElementById("spotModalTitle");
var modalText = document.getElementById("spotModalText");
var modalTip = document.getElementById("spotModalTip");
var modalCount = document.getElementById("spotModalCount");
var prevSpot = document.getElementById("prevSpot");
var nextSpot = document.getElementById("nextSpot");
var modalList = [];
var modalPosition = 0;

// Functions
function getSpots(category) {
  return spots.filter(function (spot) {
    return spot.category === category;
  });
}

function displayGrid(grid) {
  var category = grid.dataset.category;
  var items = getSpots(category);
  var counter = document.getElementById(grid.dataset.count);
  var hasFeature = items.length % 4 === 3;
  var content = "";

  items.forEach(function (spot, position) {
    var itemClass = "spot-item";

    if (hasFeature && position === 0) {
      itemClass += " spot-feature";
    }

    content +=
      `
            <li class="` +
      itemClass +
      `">
                <button class="spot-card" type="button" data-category="` +
      category +
      `" data-position="` +
      position +
      `">
                    <img src="` +
      spot.image +
      `" class="spot-img" alt="" loading="lazy" onerror="this.classList.add('d-none')">
                    <span class="spot-badge">` +
      spot.badge +
      `</span>
                    <span class="spot-open" aria-hidden="true"><i class="fa-solid fa-arrow-up-right-from-square"></i></span>
                    <span class="spot-info">
                        <span class="spot-place">` +
      spot.place +
      `</span>
                        <span class="spot-title">` +
      spot.name +
      `</span>
                        <span class="spot-summary">` +
      spot.text +
      `</span>
                    </span>
                </button>
            </li>
        `;
  });

  grid.innerHTML = content;
  counter.textContent = items.length + " spots";
}

function fillModal() {
  var spot = modalList[modalPosition];

  modalImg.classList.remove("d-none");
  modalImg.src = spot.image;
  modalBadge.textContent = spot.badge;
  modalCategory.textContent = spot.category;
  modalPlace.textContent = spot.place;
  modalTitle.textContent = spot.name;
  modalText.textContent = spot.text;
  modalTip.textContent = spot.tip;
  modalCount.textContent = modalPosition + 1 + " of " + modalList.length;
}

function showModal(category, position) {
  modalList = getSpots(category);
  modalPosition = position;
  fillModal();
  spotModal.show();
}

function stepModal(direction) {
  modalPosition =
    (modalPosition + direction + modalList.length) % modalList.length;
  fillModal();
}

function openCard(event) {
  var card = event.target.closest(".spot-card");

  if (card) {
    showModal(card.dataset.category, Number(card.dataset.position));
  }
}

function handleKeys(event) {
  if (event.key === "ArrowLeft") {
    stepModal(-1);
  } else if (event.key === "ArrowRight") {
    stepModal(1);
  }
}

// Events
grids.forEach(function (grid) {
  grid.addEventListener("click", openCard);
});

prevSpot.addEventListener("click", function () {
  stepModal(-1);
});

nextSpot.addEventListener("click", function () {
  stepModal(1);
});

spotModalElement.addEventListener("keydown", handleKeys);

// Start
spotTotal.textContent = spots.length;
grids.forEach(displayGrid);