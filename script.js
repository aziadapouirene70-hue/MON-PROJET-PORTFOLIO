const formulaire = document.getElementById("contactForm");
const confirmation = document.getElementById("confirmation");

formulaire.addEventListener("submit", function(event) {
    event.preventDefault();

    const nom = document.getElementById("nom").value;

    confirmation.textContent =
        "Merci " + nom + " ! Votre message a bien été pris en compte.";

    formulaire.reset();
});
