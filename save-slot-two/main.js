import { games } from "./games.mjs";

function toggleMenu() {
    siteNav.classList.toggle("open");
}

function gameCardTemplate(game) {
    return `
        <article class="game-card">
            <h3>${game.title}</h3>
            <p class="game-meta">Ages ${game.ageBracket} | ${game.decade} | ${game.rating} | ${game.playStyle}</p>
            <p class="dad-tip"><strong>Dad Tip:</strong> ${game.dadTip}</p>
        </article>
    `;
}

function renderGames(gameList) {
    if (gameList.length === 0) {
        gameGrid.innerHTML = `<p class="empty-message">No games match those filters. Try another age bracket or play style.</p>`;
    } else {
        gameGrid.innerHTML = gameList.map(gameCardTemplate).join("");
    }
}

function filterGames() {
    const selectedAge = ageFilter.value;
    const selectedStyle = styleFilter.value;

    // checks both dropdowns
    const filtered = games.filter((game) => {
        const matchesAge = selectedAge === "all" || game.ageBracket === selectedAge;
        const matchesStyle = selectedStyle === "all" || game.playStyle === selectedStyle;
        return matchesAge && matchesStyle;
    });

    renderGames(filtered);
}

function resetFilters() {
    ageFilter.value = "all";
    styleFilter.value = "all";
    renderGames(games);
}

const menuBtn = document.querySelector("#menu-btn");
const siteNav = document.querySelector("#site-nav");
const ageFilter = document.querySelector("#age-filter");
const styleFilter = document.querySelector("#style-filter");
const resetBtn = document.querySelector("#reset-btn");
const gameGrid = document.querySelector("#game-grid");

menuBtn.addEventListener("click", toggleMenu);
ageFilter.addEventListener("change", filterGames);
styleFilter.addEventListener("change", filterGames);
resetBtn.addEventListener("click", resetFilters);

// load all games right away
renderGames(games);