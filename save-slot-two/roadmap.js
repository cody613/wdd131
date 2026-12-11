import { games } from "./games.mjs";

function toggleMenu() {
    siteNav.classList.toggle("open");
}

function populateSelect() {
    games.forEach((game) => {
        const option = document.createElement("option");
        option.value = game.id;
        option.textContent = `${game.title} (Ages ${game.ageBracket})`;
        gameSelect.appendChild(option);
    });
}

function roadmapItemTemplate(game) {
    return `
        <li class="roadmap-item">
            <div class="roadmap-item-info">
                <strong>${game.title}</strong>
                <span>Ages ${game.ageBracket} | ${game.rating} | ${game.playStyle}</span>
            </div>
            <button type="button" class="remove-btn" data-id="${game.id}">Remove</button>
        </li>
    `;
}

function renderRoadmap() {
    totalCount.textContent = savedGames.length;

    if (savedGames.length === 0) {
        roadmapList.innerHTML = `<li class="empty-message">Your roadmap is empty. Pick a game above to get started.</li>`;
    } else {
        roadmapList.innerHTML = savedGames.map(roadmapItemTemplate).join("");
    }
}

function addGame() {
    const selectedId = Number(gameSelect.value);

    if (!selectedId) {
        statusMessage.textContent = "Please select a game first.";
        return;
    }

    const foundGame = games.find((game) => game.id === selectedId);
    // doesn't add the same game twice
    if (savedGames.includes(foundGame)) {
        statusMessage.textContent = "That game is already on your roadmap.";
    } else {
        savedGames.push(foundGame);
        statusMessage.textContent = `Added "${foundGame.title}" to your roadmap.`;
        renderRoadmap();
    }
}

function removeGame(event) {
    if (event.target.classList.contains("remove-btn")) {
        const idToRemove = Number(event.target.getAttribute("data-id"));
        savedGames = savedGames.filter((game) => game.id !== idToRemove);
        statusMessage.textContent = "";
        renderRoadmap();
    }
}

let savedGames = [];

const menuBtn = document.querySelector("#menu-btn");
const siteNav = document.querySelector("#site-nav");
const gameSelect = document.querySelector("#game-select");
const addBtn = document.querySelector("#add-btn");
const totalCount = document.querySelector("#total-count");
const statusMessage = document.querySelector("#status-message");
const roadmapList = document.querySelector("#roadmap-list");

menuBtn.addEventListener("click", toggleMenu);
addBtn.addEventListener("click", addGame);
roadmapList.addEventListener("click", removeGame);

// fills dropdown and shows empty state on load
populateSelect();
renderRoadmap();