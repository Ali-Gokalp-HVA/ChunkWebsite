
const colorCards = document.querySelectorAll(".color-card");

colorCards.forEach((card) => {
  card.addEventListener("click", () => {
    card.classList.toggle("active");
  });
});
