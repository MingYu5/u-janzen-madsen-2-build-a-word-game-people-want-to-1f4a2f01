// Renders the game state into the page: the title screen with its how-to-play,
// the play screen (bones, feedback, timer, chain banner) and the end screen.
// The page's static skeleton lives in index.html; this file only fills it in.
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './game.js';

const $ = (id) => document.getElementById(id);

function boneDots(bones, max) {
  let out = '';
  for (let i = 0; i < max; i += 1) out += `<span class="bone ${i < bones ? 'bone-full' : 'bone-lost'}"></span>`;
  return out;
}

function tileHtml(tile) {
  if (tile.kind === 'bone') return `<span class="tile tile-bone">${tile.ch}</span>`;
  if (tile.kind === 'hint') return `<span class="tile tile-hint">${tile.ch}</span>`;
  return '<span class="tile tile-blank">&middot;</span>';
}

function markClass(mark) {
  return mark === 'green' ? 'mark-green' : mark === 'amber' ? 'mark-amber' : 'mark-grey';
}

export function renderAll(game) {
  $( 'screen-title').hidden = game.screen !== SCREEN_TITLE;
  $('screen-play').hidden = game.screen !== SCREEN_PLAY;
  $('screen-over').hidden = game.screen !== SCREEN_OVER;
  if (game.screen === SCREEN_PLAY) renderPlay(game);
  if (game.screen === SCREEN_OVER) renderOver(game);
}

function renderPlay(game) {
  $('hud-score').textContent = game.score;
  $('hud-round').textContent = `${game.round} / 10`;
  $('hud-streak').textContent = game.streak > 1 ? `x${game.streak}` : '—';
  $('hud-bones').innerHTML = boneDots(game.bones, 3);

  const chain = $('chain-banner');
  if (game.chainFrom === null) {
    chain.textContent = 'First word — any bones will do.';
    chain.className = 'chain chain-free';
  } else if (game.chainBroken) {
    chain.textContent = `No word starts with ${game.chainFrom} — chain broken, free pick!`;
    chain.className = 'chain chain-broken';
  } else {
    chain.textContent = `CHAIN: these bones start with ${game.chainFrom} — the last bone of ${game.solved[game.solved.length - 1].word}.`;
    chain.className = 'chain chain-on';
  }

  $('skeleton').innerHTML = game.skeletonTiles().map(tileHtml).join('');
  $('category').textContent = `Hint: ${game.word.c} · ${game.word.w.length} letters`;
  $('timer-fill').style.width = `${(game.timeLeft / 30) * 100}%`;
  $('timer-text').textContent = `${Math.ceil(game.timeLeft)}s`;
  $('timer-fill').className = `timer-fill${game.timeLeft <= 10 ? ' timer-low' : ''}`;

  const hint = $('hint-button');
  hint.textContent = `Reveal a vowel (−15) · ${game.hintsLeft} left`;
  hint.disabled = game.hintsLeft <= 0;

  const history = $('history');
  history.innerHTML = game.guesses.map(({ guess, marks }) =>
    `<div class="guess-row">${[...guess].map((ch, i) => `<span class="tile tile-small ${markClass(marks[i])}">${ch}</span>`).join('')}</div>`,
  ).join('');
  $('history-empty').hidden = game.guesses.length > 0;

  const message = $('message');
  message.textContent = game.message;
  message.className = `message message-${game.messageKind}`;
}

function renderOver(game) {
  const summary = game.summary();
  $('final-score').textContent = summary.score;
  $('final-reason').textContent = summary.reason;
  $('final-stats').textContent = `Solved ${summary.solved} of ${summary.rounds} words · best streak ${summary.bestStreak}`;
  const list = $('solved-list');
  list.innerHTML = game.solved.length === 0
    ? '<li>No words solved this time — the bones were stubborn.</li>'
    : game.solved.map(({ word, category, gained }) => `<li><strong>${word}</strong> <span>${category} · +${gained}</span></li>`).join('');
}
