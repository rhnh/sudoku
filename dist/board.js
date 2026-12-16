import { BOARD_SIZE } from './constants';
import { Box, id } from './lib';
import { hasGameOver, renderGameOver } from './renderGameOverModal';
import { isOvered, isPlaying } from './state';
import { getPositionFromBound, getPositionFromKey, getSquareNr, isEmptySquare } from './utils';
export function renderSquares(state) {
    const { squaresElement, squares } = state;
    if (!isPlaying(state.gameState))
        return state;
    squaresElement.replaceChildren();
    for (const [k, v] of squares) {
        const square = document.createElement('square');
        const position = getPositionFromKey(k);
        const pos = getPositionFromBound(state)(position);
        square.style.transform = `translate(${pos[0]}px, ${pos[1]}px)`;
        square.style.position = 'absolute';
        square.style.height = `${state.bounds().height / BOARD_SIZE}px`;
        square.style.width = `${state.bounds().width / BOARD_SIZE}px`;
        square.dataset.key = k;
        square.dataset.value = v;
        const p = document.createElement('p');
        p.style.gridArea = '2 / 2 / 3 / 3';
        if (v === '0')
            p.textContent = '';
        else
            p.textContent = v;
        if (state.readonlySquares.get(k) !== '0') {
            square.classList.add('readonly-squares');
            p.classList.add('readonly-square-p');
        }
        p.classList.add('square-p');
        square.appendChild(p);
        squaresElement.appendChild(square);
    }
    return state;
}
const getBoardSize = (state) => state.container.getBoundingClientRect().width;
export function updateSquares(state) {
    const { squaresElement, squares } = state;
    let i = 0;
    for (const [k, v] of squares) {
        const square = squaresElement.querySelector(`[data-key="${k}"]`);
        if (!square)
            continue; // shouldn't happen if renderSquares ran first
        const selected = new Set(state.selectedSquares);
        const position = getPositionFromKey(k);
        const pos = getPositionFromBound(state)(position);
        const boardSize = getBoardSize(state);
        const squareSize = boardSize / BOARD_SIZE;
        square.style.transform = `translate(${pos[0]}px, ${pos[1]}px)`;
        square.style.height = `${squareSize}px`;
        square.style.width = `${squareSize}px`;
        square.dataset.value = v;
        if (isOvered(state.gameState)) {
            square.classList.add('game-completed');
        }
        if (state.isNote) {
            square.classList.add('square-note--mode');
        }
        else {
            if (square.firstChild) {
                square.firstChild.textContent = v === '0' ? '' : v;
            }
            square.classList.remove('square-note--mode');
        }
        if (state.duplicates.get(k) && state.duplicates.get(k) !== '0') {
            square.classList.add('duplicates');
        }
        else {
            square.classList.remove('duplicates');
        }
        if (state.readonlySquares.get(k) !== '0' && state.readonlySquares.get(k)) {
            square.classList.add('readonly-squares');
            square.classList.remove('editable-squares');
        }
        else {
            square.classList.remove('readonly-squares');
            square.classList.add('editable-squares');
        }
        if (state.highlightedSquares.get(k)) {
            square.classList.add('highlighted');
        }
        else {
            square.classList.remove('highlighted');
        }
        square.classList.toggle('selected', selected.has(k));
        square.classList.toggle('highlighted', !!state.highlightedSquares.get(k));
        //just for the animation
        const row = Math.floor(i / 9);
        const col = i % 9;
        square.style.setProperty('--row', `${row}`);
        square.style.setProperty('--col', `${col}`);
        i++;
    }
    if (hasGameOver(state)) {
        state.board.classList.add('game-completed');
        if (!state.hasShownGameOverModal)
            return Box(state).map(renderGameOver).fold(id);
    }
    return state;
}
export const renderNotes = (state) => {
    const { notes, squaresElement, bounds } = state;
    const fontSize = `${bounds().width / BOARD_SIZE / 3}px`;
    if (!state.isNoteVisible) {
        squaresElement.querySelectorAll('.note').forEach(el => el.remove());
        return state;
    }
    console.log(state.isNoteVisible, ' isNoteVisible');
    // 1. clear everything rendered last time
    squaresElement.querySelectorAll('.note').forEach(el => el.remove());
    // 2. rebuild from the data
    for (const [key, values] of notes) {
        if (!isEmptySquare(state)(key))
            continue;
        const square = squaresElement.querySelector(`[data-key="${key}"]`);
        if (!square)
            continue;
        for (const value of values) {
            const [row, col] = getSquareNr(Number(value));
            const noteElm = document.createElement('span');
            noteElm.className = 'note';
            noteElm.textContent = value;
            noteElm.style.gridRow = `${4 - row}`; // 4-row brings the 1,2,3 to the bottom like most of numpads
            noteElm.style.gridColumn = `${col}`;
            noteElm.style.fontSize = fontSize;
            noteElm.style.display = 'flex';
            noteElm.style.alignItems = 'center';
            noteElm.style.justifyContent = 'center';
            noteElm.style.lineHeight = '1';
            square.appendChild(noteElm);
        }
    }
    return state;
};
//# sourceMappingURL=board.js.map