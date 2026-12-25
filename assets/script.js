const toggle = document.getElementById('menuToggle');
const nav = document.getElementById('mainNav');
toggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open'); toggle?.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();

const search = document.getElementById('courseSearch');
const filters = document.querySelectorAll('.filter');
const cards = [...document.querySelectorAll('.course-card')];
const noResults = document.getElementById('noResults');
let activeFilter = 'All';
function filterCourses() {
  const term = (search?.value || '').trim().toLowerCase();
  let visible = 0;
  cards.forEach(card => {
    const matchesCategory = activeFilter === 'All' || card.dataset.category === activeFilter;
    const matchesTerm = (card.dataset.search + ' ' + card.innerText).toLowerCase().includes(term);
    const show = matchesCategory && matchesTerm;
    card.hidden = !show; if (show) visible++;
  });
  noResults.hidden = visible !== 0;
}
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(item => item.classList.remove('active'));
  button.classList.add('active'); activeFilter = button.dataset.filter; filterCourses();
}));
search?.addEventListener('input', filterCourses);