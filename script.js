const toggle = document.getElementById('nav-toggle');
const menu = document.getElementById('nav-menu');

toggle.addEventListener('click', () => {
  menu.classList.toggle('is-open');
});

menu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => menu.classList.remove('is-open'));
});

const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  status.textContent = 'Grazie! Il tuo messaggio è stato registrato (demo: collega qui il tuo backend o un servizio email).';
  form.reset();
});

const lessonSearch = document.getElementById('lesson-search');
const normalize = (value) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

if (lessonSearch) {
  const card = lessonSearch.closest('.card');
  const groups = card.querySelectorAll('.lesson-list');
  const noResult = document.createElement('p');

  noResult.className = 'lesson-no-results';
  noResult.textContent = 'Nessuna lezione trovata con questo termine.';
  noResult.hidden = true;
  card.appendChild(noResult);

  lessonSearch.addEventListener('input', () => {
    const words = normalize(lessonSearch.value.trim().toLowerCase()).split(/\s+/).filter(Boolean);
    let total = 0;

    groups.forEach((list) => {
      let visible = 0;

      list.querySelectorAll('li').forEach((item) => {
        const text = normalize(item.textContent.toLowerCase());
        const match = words.length === 0 || words.every((word) => text.includes(word));
        item.hidden = !match;
        if (match) visible++;
      });

      total += visible;
      list.hidden = visible === 0;

      const heading = list.previousElementSibling;
      if (heading && heading.tagName === 'H4') heading.hidden = visible === 0;
    });

    noResult.hidden = total !== 0;
  });
}
