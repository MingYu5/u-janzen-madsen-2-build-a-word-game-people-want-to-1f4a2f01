// Boots Skeleton Chain: wires the buttons and keyboard, runs the per-word timer,
// and stages a screenshot scene when the page opens with ?shot=start|play|end.
import { SkeletonChainGame, SECONDS_PER_WORD } from './game.js';
import { renderAll } from './render.js';
import { stageShot } from './shots.js';

const game = new SkeletonChainGame();
const input = document.getElementById('guess-input');
let timerId = null;

function refresh() {
  renderAll(game);
  if (game.screen === 'play') input.focus();
}

function startTimer() {
  stopTimer();
  timerId = window.setInterval(() => {
    game.tick(1);
    refresh();
    if (game.screen !== 'play') stopTimer();
  }, 1000);
}

function stopTimer() {
  if (timerId !== null) {
    window.clearInterval(timerId);
    timerId = null;
  }
}

function startGame() {
  game.start(Date.now() % 2147483647);
  input.value = '';
  refresh();
  startTimer();
}

document.getElementById('start-button').addEventListener('click', startGame);
document.getElementById('again-button').addEventListener('click', startGame);
document.getElementById('how-button').addEventListener('click', () => {
  document.getElementById('how-panel').hidden = false;
  document.getElementById('how-button').hidden = true;
});
document.getElementById('how-close').addEventListener('click', () => {
  document.getElementById('how-panel').hidden = true;
  document.getElementById('how-button').hidden = false;
});

document.getElementById('guess-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const value = input.value;
  const result = game.submitGuess(value);
  if (result !== null && result.ok) input.value = '';
  if (result !== null && result.correct) input.value = '';
  refresh();
  if (game.screen !== 'play') stopTimer();
});

document.getElementById('hint-button').addEventListener('click', () => {
  game.useHint();
  refresh();
});

input.addEventListener('input', () => {
  input.value = input.value.toUpperCase().replace(/[^A-Z]/g, '');
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && game.screen === 'title') startGame();
  if (event.key === 'Enter' && game.screen === 'over') startGame();
});

// A screenshot scene (?shot=start|play|end) stages the real game with a fixed
// seed and no ticking timer, so the frame is stable.
const shot = new URLSearchParams(window.location.search).get('shot');
if (shot !== null) {
  const staged = stageShot(shot);
  Object.assign(game, staged);
  game.timeLeft = shot === 'play' ? 21 : SECONDS_PER_WORD;
  refresh();
} else {
  refresh();
}
