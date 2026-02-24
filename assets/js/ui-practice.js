import { loadPracticeBank, loadPracticeCatalog } from './data-loader.js';
import { appendRecentActivity } from './storage.js';

async function init() {
  const catalog = await loadPracticeCatalog();
  const cards = document.getElementById('practice-cards');
  const preview = document.getElementById('practice-preview');

  cards.innerHTML = catalog.tools.map((tool) => `
    <article class="practice-card">
      <h3>${tool.name}</h3>
      <p>${tool.description}</p>
      <button data-tool="${tool.id}" data-bank="${tool.sampleBank}">Open</button>
    </article>`).join('');

  cards.querySelectorAll('button[data-tool]').forEach((button) => {
    button.addEventListener('click', async () => {
      const bank = await loadPracticeBank(button.dataset.bank);
      appendRecentActivity({ type: 'Practice launch', label: button.dataset.tool });
      preview.innerHTML = `<h3>${button.dataset.tool}</h3>
        <p>Loaded sample data: ${bank.questions.length} questions</p>
        <p class="small">Placeholder launcher screen. Practice outcomes are separate from official mastery.</p>`;
    });
  });
}

init();
