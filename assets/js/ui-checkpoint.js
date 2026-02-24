import { getRouteParams } from './app-router.js';
import { loadCheckpoint } from './data-loader.js';
import { scoreCheckpoint } from './checkpoint-engine.js';
import { appendRecentActivity } from './storage.js';

function renderQuestion(question) {
  const options = question.options.map((opt) => `
    <label>
      <input type="radio" name="${question.id}" value="${opt.id}" required />
      ${opt.id.toUpperCase()}. ${opt.text}
    </label><br/>`).join('');

  return `<fieldset class="meta-card">
    <legend><strong>${question.prompt}</strong></legend>
    <p class="small">Objective: ${question.objectiveId}</p>
    ${options}
  </fieldset>`;
}

function renderResult(result) {
  const feedback = result.questionResults.map((item) => `
    <li>${item.questionId} (${item.objectiveId}): ${item.isCorrect ? '✅' : `❌ Correct: ${item.correctOption.toUpperCase()}`}</li>
  `).join('');

  return `
    <h3>Result: ${result.scorePercent}% (${result.passed ? 'Pass' : 'Needs more review'})</h3>
    <p>Objective-level feedback</p>
    <ul>${feedback}</ul>`;
}

async function init() {
  const { world, zone } = getRouteParams();
  const checkpoint = await loadCheckpoint(world, zone);

  const meta = document.getElementById('checkpoint-meta');
  meta.innerHTML = `<h2>${checkpoint.title}</h2><p>${checkpoint.description}</p><p>Pass mark: ${checkpoint.passPercent}%</p>`;

  const form = document.getElementById('checkpoint-form');
  form.innerHTML = checkpoint.questions.map(renderQuestion).join('') + '<button type="submit">Submit checkpoint</button>';

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const answers = {};
    checkpoint.questions.forEach((q) => {
      answers[q.id] = formData.get(q.id);
    });

    const result = scoreCheckpoint(checkpoint, answers);
    appendRecentActivity({ type: 'Checkpoint attempt', label: `${checkpoint.title} (${result.scorePercent}%)` });
    document.getElementById('checkpoint-result').innerHTML = renderResult(result);
  });
}

init();
