import { decorations, earn, getStageModifiers, growths, state, spend } from './game-state.js';
import { buyOrSelect } from './customize.js';
import { setTouchDirection, startMiniGame, stopMiniGame } from './minigame.js';
import { stageData } from './stageData.js';
import { isStageUnlocked, unlockStage } from './stageProgress.js';

const $ = (id) => document.getElementById(id);
const message = $('message');
let focusIndex = 0;
let currentScreen = 'home';
let selectedStage = stageData[0];

function showScreen(screen) {
  currentScreen = screen;
  ['home', 'stage', 'play', 'constellation'].forEach((name) => $(`${name}-screen`).classList.toggle('screen-hidden', name !== screen));
  document.querySelectorAll('.coin-count').forEach((coin) => { coin.textContent = state.coins; });
}

function renderStageList() {
  $('stage-list').innerHTML = stageData.map((stage) => {
    const unlocked = isStageUnlocked(stage.id);
    return `<article class="stage-card ${unlocked ? '' : 'locked'}"><p class="stage-number">${stage.label}</p><h2>${stage.title}</h2><p>${stage.description}</p><p class="guide">${stage.guide}</p>${unlocked ? `<button class="primary-button stage-start-button" type="button" data-stage-id="${stage.id}">도전 시작</button>` : '<span class="locked-label">🔒 스테이지 잠김</span>'}</article>`;
  }).join('');
  document.querySelectorAll('.stage-start-button').forEach((button) => button.addEventListener('click', () => {
    selectedStage = stageData.find((stage) => stage.id === Number(button.dataset.stageId));
    playStage();
  }));
}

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

function returnHome() { stopMiniGame(); $('result-dialog').classList.add('screen-hidden'); showScreen('home'); render(); }

function showConstellation() {
  stopMiniGame();
  $('result-dialog').classList.add('screen-hidden');
  $('constellation-reward').textContent = `${selectedStage.reward} 코인을 얻고 모든 도전을 마쳤어요.`;
  showScreen('constellation');
}

function updateTouchControls() {
  const usesDirections = selectedStage.type !== 'collection';
  const usesTouch = window.matchMedia('(pointer: coarse)').matches;
  $('touch-controls').classList.toggle('screen-hidden', !(usesDirections && usesTouch));
}

function showResult(success, nextStage) {
  const retryButton = $('retry-button');
  const nextButton = $('next-stage-button');
  const homeButton = $('result-home-button');
  $('result-kicker').textContent = success ? 'STAGE CLEAR' : 'TRY AGAIN';
  if (!success) {
    $('result-title').textContent = '다시 도전해요';
    $('result-text').textContent = '미션을 완료하지 못했어요.';
    retryButton.textContent = '다시 도전';
    retryButton.onclick = playStage;
    retryButton.classList.remove('screen-hidden');
    nextButton.classList.add('screen-hidden');
    homeButton.classList.remove('screen-hidden');
  } else if (nextStage) {
    $('result-title').textContent = '스테이지 클리어!';
    $('result-text').textContent = `${selectedStage.reward} 코인을 얻었습니다. ${nextStage.title} 스테이지가 열렸어요.`;
    retryButton.classList.add('screen-hidden');
    nextButton.textContent = '다음 스테이지';
    nextButton.onclick = () => { selectedStage = nextStage; playStage(); };
    nextButton.classList.remove('screen-hidden');
    homeButton.classList.remove('screen-hidden');
  } else {
    $('result-title').textContent = '모든 스테이지 클리어!';
    $('result-text').textContent = `${selectedStage.reward} 코인을 얻고 모든 도전을 마쳤어요.`;
    retryButton.classList.add('screen-hidden');
    nextButton.textContent = '처음으로';
    nextButton.onclick = returnHome;
    nextButton.classList.remove('screen-hidden');
    homeButton.classList.add('screen-hidden');
  }
  $('result-dialog').classList.remove('screen-hidden');
}

function playStage() {
  $('result-dialog').classList.add('screen-hidden');
  $('play-stage-label').textContent = selectedStage.label;
  $('play-stage-title').textContent = selectedStage.title;
  $('play-stage-guide').textContent = selectedStage.guide;
  updateTouchControls();
  showScreen('play');
  startMiniGame(selectedStage, (success) => {
    stopMiniGame();
    const nextStage = stageData.find((stage) => stage.id === selectedStage.id + 1);
    if (success) {
      earn(selectedStage.reward);
      if (nextStage) unlockStage(nextStage.id);
    }
    if (success && !nextStage) { showConstellation(); return; }
    showResult(success, nextStage);
  }, getStageModifiers(selectedStage));
}

$('grow-button').addEventListener('click', () => {
  const next = growths[state.level - 1];
  if (state.level === 3) return;
  if (!spend(next.cost)) { message.textContent = '코인이 부족해요.'; return; }
  state.level += 1; message.textContent = '별이 한 단계 성장했어요!'; render();
});
$('stage-select-button').addEventListener('click', () => { renderStageList(); showScreen('stage'); });
document.querySelectorAll('.back-home-button, #result-home-button').forEach((button) => button.addEventListener('click', returnHome));
$('constellation-home-button').addEventListener('click', returnHome);
document.querySelectorAll('[data-direction]').forEach((button) => {
  const direction = button.dataset.direction;
  button.addEventListener('pointerdown', (event) => { event.preventDefault(); setTouchDirection(direction, true); });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach((eventName) => {
    button.addEventListener(eventName, () => setTouchDirection(direction, false));
  });
});
document.addEventListener('keydown', (event) => {
  if (currentScreen !== 'home' || !['ArrowLeft', 'ArrowRight', 'Enter'].includes(event.key)) return;
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); focusIndex = (focusIndex + (event.key === 'ArrowLeft' ? -1 : 1) + decorations.length) % decorations.length; render(); document.querySelectorAll('.decoration-option')[focusIndex].focus(); }
  if (event.key === 'Enter' && document.activeElement.classList.contains('decoration-option')) document.activeElement.click();
});
render();
const debugStageId = Number(new URLSearchParams(window.location.search).get('stage'));
const debugStage = stageData.find((stage) => stage.id === debugStageId);
if (debugStage) { selectedStage = debugStage; playStage(); }
