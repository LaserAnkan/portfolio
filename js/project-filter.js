const filterButtons = document.querySelectorAll(".project-filters button");
const  articles = document.querySelectorAll(".project-card");
const filterStatus = document.querySelector("#filter-status");

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const filter = button.dataset.filter; /* kanppens data-filter hämtas till filter */
        let visibleCount = 0; /* number, räknar hur många kort som visas */

        articles.forEach((article) => {
            if (filter === "all" || article.classList.contains(filter)) { /* riktigt häftigt, har kortet en class som är samma som data-filter? */
                article.hidden = false;
                visibleCount++;
            } else {
                /* hidden istället för style.display, då döljs kortet även för skärmläsare */
                article.hidden = true;
            }
        });

        /* Bara den klickade knappen är "nedtryckt" */
        filterButtons.forEach((otherButton) => {
            otherButton.setAttribute("aria-pressed", otherButton === button);
        });

        /* aria-live-elementet läses upp av skärmläsare */
        filterStatus.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? "project" : "projects"}`;
    });
});
