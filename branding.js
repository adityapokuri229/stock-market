// Puts the name and logo from config.js on the page.
document.addEventListener("DOMContentLoaded", () => {
    const { name, logo } = window.GAME_CONFIG;
    document.title = document.title.replace("Stock Market Game", name);
    document.querySelectorAll("[data-game-name]").forEach(el => { el.textContent = name; });
    document.querySelectorAll("[data-game-logo]").forEach(el => { el.src = logo; });
});
