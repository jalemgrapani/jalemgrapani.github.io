// Variables
var version = "16.23.1";
var params = new URLSearchParams(window.location.search);
var championId = params.get("championName");
var championImage = document.getElementById("championImage");
var championTitle = document.getElementById("championTitle");
var championName = document.getElementById("championName");
var championRole = document.getElementById("championRole");
var championDescription = document.getElementById("championDescription");
var abilityList = document.getElementById("abilityList");
var ratingList = document.getElementById("ratingList");
var statList = document.getElementById("statList");
var ratings = [
  { label: "Attack", key: "attack" },
  { label: "Defense", key: "defense" },
  { label: "Magic", key: "magic" },
  { label: "Difficulty", key: "difficulty" },
];
var baseStats = [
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

// The API sometimes returns <br> and other tags inside text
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
  var splashUrl =
    "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/" +
    champion.id +
    "_0.jpg";
  var tileUrl =
    "https://ddragon.leagueoflegends.com/cdn/img/champion/tiles/" +
    champion.id +
    "_0.jpg";

  document.title = champion.name + " | League of Legends";
  // Sets the role colour (--type), same as your original page
  if (champion.tags[0]) {
    document.body.classList.add(champion.tags[0].toLowerCase() + "-bg");
  }
  championImage.alt = "";
  championImage.src = splashUrl;

  // Fallback
  championImage.addEventListener("error", () => {
    if (championImage.src !== tileUrl) {
      championImage.src = tileUrl;
    }
  });

  championTitle.textContent = champion.title;
  championName.textContent = champion.name;
  championRole.innerHTML = champion.tags
    .map((tag) => `<span class="attribute-box">${escapeHtml(tag)}</span>`)
    .join("");
}

function displayLore(champion) {
  var paragraphs = cleanText(champion.lore)
    .split(/\n+/)
    .filter((text) => text.trim() !== "");

  championDescription.innerHTML = paragraphs
    .map((text) => `<p>${escapeHtml(text)}</p>`)
    .join("");
}

function createAbility(key, name, description, imageUrl) {
  return `
    <article class="ability">
      <div class="ability-frame">
        <img src="${imageUrl}" alt="" width="56" height="56" loading="lazy">
        <span class="ability-key">${key}</span>
      </div>
      <div>
        <h3 class="ability-name">${escapeHtml(name)}</h3>
        <p class="ability-text">${escapeHtml(cleanText(description))}</p>
      </div>
    </article>
  `;
}

function displayAbilities(champion) {
  var base = "https://ddragon.leagueoflegends.com/cdn/" + version + "/img/";
  var keys = ["Q", "W", "E", "R"];
  var content = createAbility(
    "P",
    champion.passive.name,
    champion.passive.description,
    base + "passive/" + champion.passive.image.full,
  );

  champion.spells.forEach((spell, index) => {
    content += createAbility(
      keys[index],
      spell.name,
      spell.description,
      base + "spell/" + spell.image.full,
    );
  });

  abilityList.innerHTML = content;
}

function displayRatings(champion) {
  ratingList.innerHTML = ratings
    .map((rating) => {
      var value = champion.info[rating.key];

      return `
        <div class="rating">
          <span class="rating-label">${rating.label}</span>
          <span class="rating-bar" role="img" aria-label="${rating.label} ${value} out of 10"><span class="rating-fill" style="width: ${value * 10}%"></span></span>
          <span class="rating-value">${value}</span>
        </div>
      `;
    })
    .join("");
}

function displayStats(champion) {
  statList.innerHTML = baseStats
    .map((stat) => {
      var value = champion.stats[stat.key];
      var text = value > 0 ? Math.round(value * 10) / 10 : "None";

      return `<div class="stat-row"><dt>${stat.label}</dt><dd>${text}</dd></div>`;
    })
    .join("");
}

async function getChampion() {
  if (!championId) {
    displayError("No champion was selected. Go back and pick one.");
    return;
  }

  try {
    var response = await fetch(
      "https://ddragon.leagueoflegends.com/cdn/" +
        version +
        "/data/en_US/champion/" +
        encodeURIComponent(championId) +
        ".json",
    );

    if (!response.ok) {
      throw new Error("Request failed");
    }

    var data = await response.json();
    var champion = Object.values(data.data)[0];

    displayHero(champion);
    displayLore(champion);
    displayAbilities(champion);
    displayRatings(champion);
    displayStats(champion);
  } catch (error) {
    console.error(error.message);
    displayError("Could not load this champion. Check your connection and refresh the page.");
  }
}

// Start
getChampion();