const navButtons = document.querySelectorAll('.nav-btn');
const sections = document.querySelectorAll('.game-section');

function showSection(game) {
  navButtons.forEach(btn => btn.classList.toggle('active', btn.dataset.game === game));
  sections.forEach(section => section.classList.toggle('active', section.id === game));
}

navButtons.forEach(button => {
  button.addEventListener('click', () => showSection(button.dataset.game));
});

showSection('home');
