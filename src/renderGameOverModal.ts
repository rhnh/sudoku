import { renderSquares, updateSquares } from './board';
import { Box, createElement, id } from './lib';
import { modal } from './modal';
import { render } from './render';
import type { State } from './state';
import type { Squares } from './types';
export const isFulled = (squares: Squares): boolean =>
  squares.size === 81 && Array.from(squares.values()).every(v => v !== '0');

export const hasGameOver = (state: State): boolean => {
  if (state.duplicates && state.duplicates.size > 0) return false;
  return isFulled(state.squares);
};

export const renderGameOver = (state: State): State => Box(state).map(content).map(event).fold(id);

export const content = (state: State): State => {
  const content = createElement({ tag: 'section', classname: 'content' });
  content.appendChild(main(state));
  return modal(state)(content)(2000);
};

export const event = (state: State): State => {
  const selector = '.sudoku-close';
  const closeBTN = state.board.querySelector<HTMLButtonElement>(selector);

  if (closeBTN) {
    closeBTN.addEventListener('click', () => {
      state.isModalOn = false;
      state.overlay = undefined;
      state.hardRerender(state);
    });
  }

  return state;
};

const main = (state: State): HTMLElement => {
  const m = createElement({ tag: 'section', classname: 'main' });
  const h1 = createElement({ tag: 'h1', classname: 'game-over-text' });

  h1.innerHTML = 'Game Over';

  const restart = createElement({ tag: 'button', classname: 'sudoku-btns restart-btn' });
  restart.innerHTML = 'Restart';
  restart.addEventListener('pointerdown', () => {
    state.squares = state.readonlySquares;
    state.notes = new Map();
    state.hasShownGameOverModal = false;
    state.hardRerender(state);
  });

  const newGame = createElement({ tag: 'button', classname: 'sudoku-btns new-game-btn' });
  newGame.innerHTML = 'New Game';
  newGame.addEventListener('pointerdown', () => {
    location.reload();
  });
  m.appendChild(h1);
  m.appendChild(restart);
  m.appendChild(newGame);
  return m;
};
