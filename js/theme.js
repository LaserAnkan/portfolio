/* MÖRKT / LJUST TEMA
   Själva färgerna ligger i variables.css. JS byter bara data-theme på <html>,
   då byts alla CSS-variabler på en gång. */

const themeToggle = document.querySelector("#theme-toggle");
const root = document.documentElement;

function applyTheme(theme) {
    root.dataset.theme = theme;

    const isDark = theme === "dark";
    themeToggle.setAttribute("aria-pressed", isDark);
    themeToggle.setAttribute("aria-label", "Dark theme");
    themeToggle.title = isDark ? "Switch to light theme" : "Switch to dark theme";

    /* Säger till andra skript (t.ex. vågformen) att färgerna har ändrats */
    document.dispatchEvent(new CustomEvent("themechange", { detail: { theme } }));
}

themeToggle.addEventListener("click", () => {
    const newTheme = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(newTheme);

    /* Sparar valet så det finns kvar nästa besök. try/catch för privat läge */
    try {
        localStorage.setItem("theme", newTheme);
    } catch (error) {
        /* Inget att göra, temat fungerar ändå just nu */
    }
});

/* Temat sattes redan i <head>, här synkar vi bara knappens aria-attribut */
applyTheme(root.dataset.theme || "dark");
