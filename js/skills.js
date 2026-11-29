/* KOMPETENSSTAPLAR (dynamisk grafik)
   Läser data-level från varje <li> i HTML:en och bygger en stapel med DOM-metoder.
   Staplarna animeras först när sektionen syns på skärmen. */

/* En klass som beskriver en kompetens. name = string, level = number (0-100) */
class Skill {
    constructor(name, level) {
        this.name = name;
        /* Math.min/max ser till att värdet alltid hamnar mellan 0 och 100 */
        this.level = Math.min(100, Math.max(0, level));
    }

    /* Omvandlar procent till en nivå i text */
    get levelName() {
        if (this.level >= 80) return "Advanced";
        if (this.level >= 60) return "Intermediate";
        return "Basic";
    }
}

/* Bygger HTML för en stapel och returnerar <li>-elementet */
function createSkillBar(listItem, skill) {
    listItem.textContent = ""; /* tömmer den gamla texten */

    const label = document.createElement("div");
    label.className = "skill-label";

    const name = document.createElement("span");
    name.textContent = skill.name;

    const value = document.createElement("span");
    value.className = "skill-value";
    value.textContent = `${skill.level}% · ${skill.levelName}`;

    label.append(name, value);

    /* Stapeln är bara visuell, siffran ovan är den tillgängliga texten */
    const track = document.createElement("div");
    track.className = "skill-track";
    track.setAttribute("aria-hidden", "true");

    const fill = document.createElement("div");
    fill.className = "skill-fill";
    fill.dataset.target = skill.level;

    track.append(fill);
    listItem.append(label, track);
}

/* Räknar ut medelvärdet för en kategori. reduce summerar hela arrayen */
function calculateAverage(skills) {
    const total = skills.reduce((sum, skill) => sum + skill.level, 0);
    return Math.round(total / skills.length);
}

const skillCategories = document.querySelectorAll(".skill-category");

skillCategories.forEach((category) => {
    const items = category.querySelectorAll(".skill-list li");

    /* Array av Skill-objekt skapad från HTML:en */
    const skills = Array.from(items).map((item) => {
        return new Skill(item.textContent.trim(), Number(item.dataset.level));
    });

    items.forEach((item, index) => createSkillBar(item, skills[index]));

    category.querySelector(".skill-average").textContent =
        `Average: ${calculateAverage(skills)}% across ${skills.length} skills`;
});

/* Fyller staplarna när de scrollas in i bild (bara en gång) */
const barObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.querySelectorAll(".skill-fill").forEach((fill, index) => {
            /* Liten fördröjning per stapel ger en "trappeffekt" */
            fill.style.transitionDelay = `${index * 80}ms`;
            fill.style.width = `${fill.dataset.target}%`;
        });

        observer.unobserve(entry.target);
    });
}, { threshold: 0.3 });

skillCategories.forEach((category) => barObserver.observe(category));
