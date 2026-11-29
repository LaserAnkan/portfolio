/* SCROLL-ANIMATIONER
   Element med klassen .reveal tonas in när de kommer in i bild.
   Själva animationen görs i CSS, JS lägger bara till klassen .is-visible */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target); /* animera bara en gång */
        }
    });
}, { threshold: 0.15 });

revealElements.forEach((element) => revealObserver.observe(element));
