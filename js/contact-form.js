/* KONTAKTFORMULÄR MED VALIDERING
   Det finns ingen server, så formuläret skickar inget på riktigt.
   Poängen är att visa validering, felmeddelanden och tillgänglig återkoppling. */

const form = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

/* Ett objekt med en regel per fält. Varje regel är en funktion som
   returnerar ett felmeddelande (string) eller en tom sträng om allt är ok */
const rules = {
    name: (value) => value.length < 2 ? "Please enter your name (at least 2 characters)." : "",
    email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? "" : "Please enter a valid email address.",
    message: (value) => value.length < 10 ? "Your message needs at least 10 characters." : ""
};

/* Validerar ett fält, visar felet och returnerar true/false */
function validateField(field) {
    const errorMessage = rules[field.name](field.value.trim());
    const errorElement = document.getElementById(`${field.id}-error`);

    errorElement.textContent = errorMessage;
    /* aria-invalid gör att skärmläsare säger "ogiltig" och CSS ger röd ram */
    field.setAttribute("aria-invalid", errorMessage !== "");

    return errorMessage === "";
}

const fields = form.querySelectorAll("input, textarea");

/* Validera när man lämnar ett fält, inte medan man skriver (mindre störande) */
fields.forEach((field) => {
    field.addEventListener("blur", () => {
        if (field.value.trim() !== "") validateField(field);
    });

    /* Ta bort felet direkt när man rättat det */
    field.addEventListener("input", () => {
        if (field.getAttribute("aria-invalid") === "true") validateField(field);
    });
});

form.addEventListener("submit", (event) => {
    event.preventDefault(); /* stoppar sidan från att laddas om */
    formStatus.textContent = "";

    /* Kör alla fält och spara resultaten i en array av booleans */
    const results = Array.from(fields).map(validateField);
    const firstInvalid = Array.from(fields).find((field, index) => !results[index]);

    if (firstInvalid) {
        /* Fokus till första felet så man vet var man ska rätta */
        firstInvalid.focus();
        return;
    }

    const name = form.elements.name.value.trim();
    formStatus.textContent = `Thanks ${name}! Your message has been received (demo – nothing was actually sent).`;
    form.reset();
    fields.forEach((field) => field.removeAttribute("aria-invalid"));
});
