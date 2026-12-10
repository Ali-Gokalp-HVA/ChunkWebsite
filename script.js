const colorCards = document.querySelectorAll(".color-card");

function toggleCard(card) {
  const isOpen = card.classList.toggle("active");
  card.setAttribute("aria-expanded", String(isOpen));
}

colorCards.forEach((card) => {
  card.addEventListener("click", () => {
    toggleCard(card);
  });

  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggleCard(card);
    }
  });
});
