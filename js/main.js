import { decorations, growths, state, spend } from './game-state.js';
import { buyOrSelect } from './customize.js';

const $ = (id) => document.getElementById(id);
const message = $('message');
let focusIndex = 0;

function render() {
  $('coin-count').textContent = state.coins;
  $('growth-label').textContent = `${['새싹별', '반짝별', '별자리의 별'][state.level - 1]} · 성장 ${state.level}단계`;
  $('growth-progress').textContent = `${state.level} / 3`;
  $('progress-fill').style.width = `${state.level / 3 * 100}%`;
  $('benefit-text').textContent = growths[state.level - 1].benefit;
  const star = $('star-character'); star.className = `star-character level-${state.level}`;
  $('decoration').className = `decoration ${state.decoration}`;
  const next = growths[state.level - 1]; const growButton = $('grow-button');
  growButton.disabled = state.level === 3;
  growButton.textContent = state.level === 3 ? '최대 성장 완료' : `성장하기 · ${next.cost} 코인`;
  $('decoration-list').innerHTML = decorations.map((item, index) => {
    const owned = state.owned.includes(item.id);
    return `<button class="decoration-option ${state.decoration === item.id ? 'selected' : ''}" type="button" data-id="${item.id}" role="radio" aria-checked="${state.decoration === item.id}" tabindex="${index === focusIndex ? '0' : '-1'}"><strong>${item.icon}</strong>${item.name}<br>${owned ? '적용하기' : `${item.cost} 코인`}</button>`;
  }).join('');
  document.querySelectorAll('.decoration-option').forEach((button) => button.addEventListener('click', () => { const result = buyOrSelect(button.dataset.id); message.textContent = result.text; render(); }));
}

$('grow-button').addEventListener('click', () => {
  const next = growths[state.level - 1];
  if (state.level === 3) return;
  if (!spend(next.cost)) { message.textContent = '코인이 부족해요.'; return; }
  state.level += 1; message.textContent = '별이 한 단계 성장했어요!'; render();
});
document.addEventListener('keydown', (event) => {
  if (!['ArrowLeft', 'ArrowRight', 'Enter'].includes(event.key)) return;
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); focusIndex = (focusIndex + (event.key === 'ArrowLeft' ? -1 : 1) + decorations.length) % decorations.length; render(); document.querySelectorAll('.decoration-option')[focusIndex].focus(); }
  if (event.key === 'Enter' && document.activeElement.classList.contains('decoration-option')) document.activeElement.click();
});
render();
