const menu = document.getElementById("menu");
const nav = document.getElementById("nav");

menu.addEventListener("click", () => {
    nav.classList.toggle("active");

    menu.innerHTML = nav.classList.contains("active")
        ? '<i class="fas fa-times"></i>'
        : '<i class="fas fa-bars"></i>';
});

document.querySelectorAll("#nav a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("active");
        menu.innerHTML = '<i class="fas fa-bars"></i>';
    });
});

document.getElementById("year").textContent =
    new Date().getFullYear();

// Light and Dark Theme Toggle

const themeToggle = document.getElementById("themeToggle");
const root = document.documentElement;

let savedTheme = localStorage.getItem("portfolio-theme") || "dark";

function updateTheme(theme) {
    root.classList.toggle("light-theme", theme === "light");

    themeToggle.innerHTML = theme === "light"
        ? '<i class="fas fa-moon"></i>'
        : '<i class="fas fa-sun"></i>';

    themeToggle.setAttribute(
        "aria-label",
        theme === "light" ? "Switch to dark theme" : "Switch to light theme"
    );
}

updateTheme(savedTheme);

themeToggle.addEventListener("click", () => {
    const newTheme = root.classList.contains("light-theme")
        ? "dark"
        : "light";

    localStorage.setItem("portfolio-theme", newTheme);
    updateTheme(newTheme);
});
