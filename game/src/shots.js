// The screenshot scenes behind ?shot=start|play|end. Each one plays the real
// rules forward from a fresh game with a fixed seed, so the frame is what a real
// game looks like and the same seed always gives the same frame.
import { SkeletonChainGame } from './game.js';

const SHOT_SEED = 20261204;

/** Stage `game` into the named scene and return it. */
export function stageShot(name) {
  const game = new SkeletonChainGame();
  if (name !== 'play' && name !== 'end') return game; // title screen

  game.start(SHOT_SEED);
  if (name === 'play') {
    // Solve two words, miss one guess on the third, and leave the player
    // mid-round with a guess on the board and the chain banner showing.
    solveCurrent(game);
    solveCurrent(game);
    const wrong = wrongGuessFor(game.word.w);
    game.submitGuess(wrong);
    game.timeLeft = 21;
    return game;
  }

  // End scene: play all ten rounds — solve most, miss a few — until the game ends.
  while (game.screen === 'play') {
    if (game.round % 3 === 0) {
      game.submitGuess(wrongGuessFor(game.word.w));
      if (game.screen !== 'play') break;
    }
    solveCurrent(game);
  }
  return game;
}

/** Solve the current word: the true answer, typed as a player would. */
function solveCurrent(game) {
  game.submitGuess(game.word.w);
}

/** A plausible wrong guess of the same length: swap the first two letters. */
function wrongGuessFor(word) {
  if (word.length < 2) return word;
  const letters = [...word];
  const first = letters[0];
  letters[0] = letters[1];
  letters[1] = first;
  return letters.join('');
}
