const favorites = JSON.parse(localStorage.getItem("favorites")) || [];

async function getCharacters() {
  const response = await fetch("https://api.disneyapi.dev/character");
  const data = await response.json();

  const characters = data.data;
  const charactersContainer = document.getElementById("characters-container");
  const favoritesContainer = document.querySelector(".favorites-container");
  const favoritesSection = document.getElementById("favorites-section");

  if (favorites.length === 0) {
    favoritesSection.style.display = "none";
  } else {
    favoritesSection.style.display = "block";
  }

  for (const character of characters) {
    charactersContainer.innerHTML += `
  <div class="card">
    <h3>${character.name}</h3>
    <img src="${character.imageUrl}" alt="${character.name}">
    <button onclick="addToFavorites(${character._id})">Add to Favorites</button>
    </div>
    `;

    if (favorites.includes(character._id)) {
      favoritesContainer.innerHTML += `
    <div class="card">
    <h3>${character.name}</h3>
    <img src="${character.imageUrl}" alt="${character.name}">
    <button onclick="removeFromFavorites(${character._id})">Remove from Favorites</button>
    </div>
    `;
    }
  }
}

function addToFavorites(characterId) {
  favorites.push(characterId);
  localStorage.setItem("favorites", JSON.stringify(favorites));
  console.log(favorites);
}

function removeFromFavorites(characterId) {
  const index = favorites.indexOf(characterId);

  if (index !== -1) {
    favorites.splice(index, 1);
  }
  localStorage.setItem("favorites", JSON.stringify(favorites));
  location.reload();
}

getCharacters();
