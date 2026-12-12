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


// Interactieve voorbeelden bij Interaction of Color
const mixTabs = document.querySelectorAll('.mix-tab');
const mixStage = document.getElementById('mixStage');
const mixResult = document.getElementById('mixResult');
mixTabs.forEach((tab) => tab.addEventListener('click', () => {
  const light = tab.dataset.mix === 'light';
  mixStage.classList.toggle('pigment-mix', !light);
  mixStage.classList.toggle('light-mix', light);
  mixStage.querySelector('.mix-center').textContent = light ? 'WIT' : 'DONKER';
  mixResult.textContent = light
    ? 'Bij het mengen van rood, groen en blauw licht ontstaat wit licht.'
    : 'Bij het mengen van cyaan, magenta en geel pigment wordt het resultaat donkerder.';
  mixTabs.forEach((item) => { const active = item === tab; item.classList.toggle('active', active); item.setAttribute('aria-pressed', String(active)); });
}));

const dotRange = document.getElementById('dotRange');
const opticalDemo = document.getElementById('opticalDemo');
dotRange?.addEventListener('input', () => opticalDemo.style.setProperty('--dot-size', `${dotRange.value}px`));

const bezoldDemo = document.getElementById('bezoldDemo');
document.querySelectorAll('[data-bezold]').forEach((button) => button.addEventListener('click', () => {
  const blue = button.dataset.bezold === 'blue';
  bezoldDemo.classList.toggle('bezold-blue', blue);
  bezoldDemo.classList.toggle('bezold-cream', !blue);
  document.querySelectorAll('[data-bezold]').forEach((item) => { const active = item === button; item.classList.toggle('active', active); item.setAttribute('aria-pressed', String(active)); });
}));

const edgeDemo = document.getElementById('edgeDemo');
document.querySelectorAll('[data-edge]').forEach((button) => button.addEventListener('click', () => {
  const hard = button.dataset.edge === 'hard';
  edgeDemo.classList.toggle('hard-edge', hard);
  edgeDemo.classList.toggle('soft-edge', !hard);
  document.querySelectorAll('[data-edge]').forEach((item) => { const active = item === button; item.classList.toggle('active', active); item.setAttribute('aria-pressed', String(active)); });
}));

const quantityRange = document.getElementById('quantityRange');
const quantityBlue = document.getElementById('quantityBlue');
const quantityReadout = document.getElementById('quantityReadout');
quantityRange?.addEventListener('input', () => {
  const blue = Number(quantityRange.value);
  quantityBlue.style.width = `${blue}%`;
  quantityReadout.textContent = `${blue}% blauw · ${100-blue}% geel`;
});

const boundaryDemo = document.getElementById('boundaryDemo');
document.querySelectorAll('[data-boundary]').forEach((button) => button.addEventListener('click', () => {
  const contrast = button.dataset.boundary === 'contrast';
  boundaryDemo.classList.toggle('boundary-contrast', contrast);
  boundaryDemo.classList.toggle('boundary-equal', !contrast);
  document.querySelectorAll('[data-boundary]').forEach((item) => { const active = item === button; item.classList.toggle('active', active); item.setAttribute('aria-pressed', String(active)); });
}));
