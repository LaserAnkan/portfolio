const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach((question) => {

    question.addEventListener("click", () => {

        /* aria-controls pekar på svarets id, säkrare än nextElementSibling om HTML:en ändras */
        const answer = document.getElementById(question.getAttribute("aria-controls"));

        const isExpanded = question.getAttribute("aria-expanded") === "true";

        question.setAttribute("aria-expanded", !isExpanded);

        answer.hidden = isExpanded;

    });

});
