// Variables
const version = "16.23.1";
const params = new URLSearchParams(window.location.search);
const championId = params.get("championName");
const championImage = document.getElementById("championImage");
const championTitle = document.getElementById("championTitle");
const championName = document.getElementById("championName");
const championRole = document.getElementById("championRole");
const championDescription = document.getElementById("championDescription");
const abilityList = document.getElementById("abilityList");
const ratingList = document.getElementById("ratingList");
const statList = document.getElementById("statList");
const ratings = [
  { label: "Attack", key: "attack" },
  { label: "Defense", key: "defense" },
  { label: "Magic", key: "magic" },
  { label: "Difficulty", key: "difficulty" },
];
const baseStats = [
  { label: "Health", key: "hp" },
  { label: "Mana", key: "mp" },
  { label: "Armor", key: "armor" },
  { label: "Magic Resist", key: "spellblock" },
  { label: "Attack Damage", key: "attackdamage" },
  { label: "Move Speed", key: "movespeed" },
  { label: "Attack Range", key: "attackrange" },
];

// Functions
function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Sanitizing
function cleanText(text) {
  return String(text || "")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .trim();
}

function displayError(message) {
  championTitle.textContent = "";
  championName.textContent = "Champion not found";
  championRole.innerHTML = "";
  championDescription.innerHTML = '<p class="mb-0"></p>';
  championDescription.firstChild.textContent = message;
  abilityList.innerHTML = "";
  ratingList.innerHTML = "";
  statList.innerHTML = "";
}

function displayHero(champion) {
  const splashUrl = `https://ddragon.leagueoflegends.com/cdn/img/champion/splash/${champion.id}_0.jpg`;
  const tileUrl = `https://ddragon.leagueoflegends.com/cdn/img/champion/tiles/${champion.id}_0.jpg`;

  document.title = `${champion.name} | League of Legends`;

  // Role
  if (champion.tags[0]) {
    document.body.classList.add(`${champion.tags[0].toLowerCase()}-bg`);
  }

  championImage.src = splashUrl;

  // Images
  championImage.addEventListener("error", () => {
    if (championImage.src !== tileUrl) {
      championImage.src = tileUrl;
    }
  });

  championTitle.textContent = champion.title;
  championName.textContent = champion.name;
  championRole.innerHTML = champion.tags
    .map(
      (tag) =>
        `<span class="attribute-box rounded-5 fw-bold">${escapeHtml(tag)}</span>`,
    )
    .join("");
}

function displayLore(champion) {
  const paragraphs = cleanText(champion.lore)
    .split(/\n+/)
    .filter((text) => text.trim() !== "");

  championDescription.innerHTML = paragraphs
    .map((text) => `<p>${escapeHtml(text)}</p>`)
    .join("");
}

function createAbility(key, name, description, imageUrl) {
  return `
    <article class="ability d-flex align-items-start">
      <div class="ability-frame position-relative flex-shrink-0">
        <img class="d-block" src="${imageUrl}" alt="" width="56" height="56" loading="lazy">
        <span class="ability-key position-absolute fw-bold text-center">${key}</span>
      </div>
      <div>
        <h3 class="ability-name mb-1 fw-semibold">${escapeHtml(name)}</h3>
        <p class="ability-text mb-0">${escapeHtml(cleanText(description))}</p>
      </div>
    </article>
  `;
}

function displayAbilities(champion) {
  const base = `https://ddragon.leagueoflegends.com/cdn/${version}/img/`;
  const keys = ["Q", "W", "E", "R"];
  let content = createAbility(
    "P",
    champion.passive.name,
    champion.passive.description,
    `${base}passive/${champion.passive.image.full}`,
  );

  champion.spells.forEach((spell, index) => {
    content += createAbility(
      keys[index],
      spell.name,
      spell.description,
      `${base}spell/${spell.image.full}`,
    );
  });

  abilityList.innerHTML = content;
}

function displayRatings(champion) {
  ratingList.innerHTML = ratings
    .map((rating) => {
      const value = champion.info[rating.key];

      return `
        <div class="rating d-grid align-items-center">
          <span class="rating-label fw-semibold">${rating.label}</span>
          <span class="rating-bar d-block overflow-hidden rounded-4" role="img" aria-label="${rating.label} ${value} out of 10"><span class="rating-fill d-block h-100 rounded-4" style="width: ${value * 10}%"></span></span>
          <span class="rating-value fw-bold text-end">${value}</span>
        </div>
      `;
    })
    .join("");
}

function displayStats(champion) {
  statList.innerHTML = baseStats
    .map((stat) => {
      const value = champion.stats[stat.key];
      const text = value > 0 ? Math.round(value * 10) / 10 : "None";

      return `<div class="stat-row d-flex justify-content-between gap-3"><dt>${stat.label}</dt><dd>${text}</dd></div>`;
    })
    .join("");
}

async function getChampion() {
  if (!championId) {
    displayError("No champion was selected. Go back and pick one.");
    return;
  }

  try {
    const response = await fetch(
      `https://ddragon.leagueoflegends.com/cdn/${version}/data/en_US/champion/${encodeURIComponent(championId)}.json`,
    );

    if (!response.ok) {
      throw new Error("Request failed");
    }

    const data = await response.json();
    const champion = Object.values(data.data)[0];

    displayHero(champion);
    displayLore(champion);
    displayAbilities(champion);
    displayRatings(champion);
    displayStats(champion);
  } catch (error) {
    console.error(error.message);
    displayError(
      "Could not load this champion. Check your connection and refresh the page.",
    );
  }
}

// Start
getChampion();