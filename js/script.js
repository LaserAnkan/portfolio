/* McDonalds logiken */
const hamburger = document.querySelector("#menu-toggle");
const navMenu = document.querySelector(".nav-container nav");
const viktorLink = document.querySelector("#viktor-link");
const links = navMenu.querySelectorAll("a");
const main = document.querySelector("main");

/* En funktion för att öppna/stänga, så aria-attributen alltid följer med.
   isOpen är en boolean (true/false) */
function setMenuOpen(isOpen) {
    navMenu.classList.toggle("active", isOpen);
    hamburger.setAttribute("aria-expanded", isOpen);
    hamburger.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
}

function isMenuOpen() {
    return navMenu.classList.contains("active");
}

/* först skapa eventlistner för click. sedan göra andra parametern till arrow funktion */
hamburger.addEventListener("click", (event) => {

    /* stoppar klicket från att bubbla upp till main-lyssnaren nedan */
    event.stopPropagation();
    setMenuOpen(!isMenuOpen());

    /* Flytta fokus till första länken så tangentbordsanvändare hamnar i menyn */
    if (isMenuOpen()) {
        links[0].focus();
    }
});

/* vilken länk jag än trycker på ska stänga sidebar */
links.forEach((link) => {
    link.addEventListener("click",() => {

        setMenuOpen(false);
    });
});

/* Viktor href ligger utanför navMenu får hämta separat... */
viktorLink.addEventListener("click", () => {
    setMenuOpen(false);
});

/* När vi klickar i main vill vi menu stängs. */
main.addEventListener("click", () => {
    setMenuOpen(false);
});

/* Escape stänger menyn och lämnar tillbaka fokus till hamburgaren (tangentbordsstöd) */
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isMenuOpen()) {
        setMenuOpen(false);
        hamburger.focus();
    }
});

/* Om fönstret blir brett igen ska sidomenyn inte ligga kvar öppen */
window.matchMedia("(min-width: 769px)").addEventListener("change", (event) => {
    if (event.matches) {
        setMenuOpen(false);
    }
});


/* DYNAMISK NAVIGERING: markerar länken till den sektion man just nu tittar på.
   IntersectionObserver säger till när en sektion kommer in i mitten av skärmen */
const sections = document.querySelectorAll("main section[id]");

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        links.forEach((link) => {
            const isCurrent = link.getAttribute("href") === `#${entry.target.id}`;
            /* aria-current berättar även för skärmläsare var man är */
            if (isCurrent) {
                link.setAttribute("aria-current", "true");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    });
}, { rootMargin: "-45% 0px -50% 0px" });

sections.forEach((section) => sectionObserver.observe(section));


/* Årtalet i footern uppdateras automatiskt */
document.querySelector("#year").textContent = new Date().getFullYear();
