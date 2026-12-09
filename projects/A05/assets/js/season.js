// Variables
const months = document.querySelectorAll(".month");
const seasonNow = document.getElementById("seasonNow");

// Functions
function markCurrentMonth() {
  const number = new Date().getMonth();
  const month = months[number];

  month.classList.add("current");
  seasonNow.textContent = `Right now it is ${monthNames[number]}, which is in the ${month.dataset.season} period.`;
}

// Start
markCurrentMonth();