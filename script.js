
// Selecteer alle kleurkaarten
const colorCards = document.querySelectorAll(".color-card");

// Voeg een klikinteractie toe aan iedere kaart
colorCards.forEach((card) => {

  card.addEventListener("click", () => {

    // Wissel de actieve status aan of uit
    card.classList.toggle("active");

  });

});
