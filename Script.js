// Récupération des éléments du DOM
const form = document.getElementById("calcForm");
const nb1 = document.getElementById("nb1");
const nb2 = document.getElementById("nb2");

const somme = document.getElementById("somme");
const difference = document.getElementById("difference");
const produit = document.getElementById("produit");
const quotient = document.getElementById("quotient");
const message = document.getElementById("message");

// Gestion de l'événement submit
form.addEventListener("submit", function (e) {
    e.preventDefault(); // Empêche le rechargement de la page

    const val1 = parseFloat(nb1.value);
    const val2 = parseFloat(nb2.value);

    // Vérification des champs
    if (isNaN(val1) || isNaN(val2)) {
        message.textContent = "Veuillez saisir deux nombres valides.";
        return;
    }

    // Calculs
    somme.textContent = val1 + val2;
    difference.textContent = val1 - val2;
    produit.textContent = val1 * val2;

    // Gestion division par zéro
    if (val2 === 0) {
        quotient.textContent = "-";
        message.textContent = "Erreur : division par zéro impossible.";
    } else {
        quotient.textContent = (val1 / val2).toFixed(2);
        message.textContent = "";
    }
});