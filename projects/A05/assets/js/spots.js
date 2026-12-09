// Variables
const grids = document.querySelectorAll(".spot-grid");
const spotTotal = document.getElementById("spotTotal");
const spotModalElement = document.getElementById("spotModal");
const spotModal = new bootstrap.Modal(spotModalElement);
const modalImg = document.getElementById("spotModalImg");
const modalBadge = document.getElementById("spotModalBadge");
const modalCategory = document.getElementById("spotModalCategory");
const modalPlace = document.getElementById("spotModalPlace");
const modalTitle = document.getElementById("spotModalTitle");
const modalText = document.getElementById("spotModalText");
const modalTip = document.getElementById("spotModalTip");
const modalCount = document.getElementById("spotModalCount");
const prevSpot = document.getElementById("prevSpot");
const nextSpot = document.getElementById("nextSpot");
let modalList = [];
let modalPosition = 0;

// Functions
function getSpots(category) {
  return spots.filter((spot) => spot.category === category);
}

function hideImage(event) {
  event.target.classList.add("d-none");
}

function displayGrid(grid) {
  const { category, count } = grid.dataset;
  const items = getSpots(category);
  const hasFeature = items.length % 4 === 3;
  let content = "";

  items.forEach((spot, position) => {
    const itemClass = hasFeature && position === 0 ? "spot-item spot-feature" : "spot-item";

    content += `
      <li class="${itemClass}">
        <button class="spot-card position-relative d-block w-100 h-100 p-0 overflow-hidden border-0 rounded-4 text-white text-start" type="button" data-category="${category}" data-position="${position}">
          <img src="${spot.image}" class="spot-img position-absolute top-0 start-0 w-100 h-100 object-fit-cover" alt="" loading="lazy">
          <span class="spot-badge position-absolute top-0 start-0 m-3 bg-white rounded-pill fw-semibold">${spot.badge}</span>
          <span class="spot-open position-absolute d-flex align-items-center justify-content-center rounded-circle" aria-hidden="true"><i class="fa-solid fa-arrow-up-right-from-square"></i></span>
          <span class="spot-info position-absolute bottom-0 start-0 end-0">
            <span class="spot-place d-block fw-semibold">${spot.place}</span>
            <span class="spot-title d-block fw-semibold">${spot.name}</span>
            <span class="spot-summary">${spot.text}</span>
          </span>
        </button>
      </li>
    `;
  });

  grid.innerHTML = content;
  document.getElementById(count).textContent = `${items.length} spots`;
}

function fillModal() {
  const spot = modalList[modalPosition];

  modalImg.classList.remove("d-none");
  modalImg.src = spot.image;
  modalBadge.textContent = spot.badge;
  modalCategory.textContent = spot.category;
  modalPlace.textContent = spot.place;
  modalTitle.textContent = spot.name;
  modalText.textContent = spot.text;
  modalTip.textContent = spot.tip;
  modalCount.textContent = `${modalPosition + 1} of ${modalList.length}`;
}

function showModal(category, position) {
  modalList = getSpots(category);
  modalPosition = position;
  fillModal();
  spotModal.show();
}

function stepModal(direction) {
  modalPosition = (modalPosition + direction + modalList.length) % modalList.length;
  fillModal();
}

function openCard(event) {
  const card = event.target.closest(".spot-card");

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
grids.forEach((grid) => {
  grid.addEventListener("click", openCard);
  grid.addEventListener("error", hideImage, true);
});

modalImg.addEventListener("error", hideImage);
prevSpot.addEventListener("click", () => stepModal(-1));
nextSpot.addEventListener("click", () => stepModal(1));
spotModalElement.addEventListener("keydown", handleKeys);

// Start
spotTotal.textContent = spots.length;
grids.forEach(displayGrid);