import { renderNotes, updateSquares } from './board';
import { Box, id } from './lib';
import { isPlaying } from './state';
import { addNote, addUserInput, getKeyFromPosition, getPositionKeyAtDom, isEmptySquare, removeAllNotes, removingAllRelatedNotes, setDuplicates, setHighlight, } from './utils';
export const boardMouseEvent = (state) => {
    const { squaresElement: board } = state;
    board.addEventListener('pointerdown', pointerdown(state));
    board.addEventListener('pointermove', pointermove(state));
    board.addEventListener('pointerup', pointerup(state));
    return state;
};
export const isReadonly = (state) => (key) => state.readonlySquares.get(key) !== '0' && !!state.readonlySquares.get(key);
const pointerdown = (state) => (e) => {
    const key = getKeyFromEvent(state)(e);
    if (!key)
        return state;
    selectSquareByMPosition(state)(e)(key);
    setHighlight(state)(key);
    updateSquares(state);
    return state;
};
export const stopDragging = (state) => {
    state.sourceElement = undefined;
    state.isDragging = false;
    state.sourceValue = undefined;
};
const pointermove = (state) => (e) => {
    if (!isPlaying(state.gameState))
        return;
    if (state.isDragging) {
        moveDraggingElement(state)(getCoordinate(e));
    }
    const key = getKeyFromEvent(state)(e);
    if (!key)
        return;
    if (state.isHold) {
        state.isHold = false;
        state.targetKey = key;
        if (state.selectedSquares)
            state.selectedSquares = [...new Set([...state.selectedSquares, key])];
    }
};
const pointerup = (state) => (e) => {
    if (state.isDragging) {
        if (!state.sourceElement?.firstChild)
            return;
        state.sourceElement.style.zIndex = 'unset';
        const p = state.sourceElement.firstChild;
        p.style.transform = 'unset';
        p.style.position = 'unset';
        p.classList.remove('dragging');
        const key = getKeyFromEvent(state)(e);
        if (!key)
            return state;
        if (!state.sourceKey)
            return;
        const value = state.squares.get(state.sourceKey);
        if (!value)
            return;
        if (isReadonly(state)) {
            state.selectedSquares = [...new Set([key])];
            state.isDragging = false;
            renderBoard(state);
        }
        if (state.isNote) {
            if (state.squares.get(key) !== '0') {
                // if the square has any value. return
                state.selectedSquares = state.selectedSquares.filter(k => key === k);
                state.isDragging = false;
                return state;
            }
            addNote(state)(key)(value);
            selectSquareByMPosition(state)(e)(key);
            setHighlight(state)(key);
        }
        else {
            state.selectedSquares = [];
            removeAllNotes(state)(key);
            removingAllRelatedNotes(state)(key)(value);
            addUserInput(state)(key)(value);
            selectSquareByMPosition(state)(e)(key);
            setHighlight(state)(key);
        }
        renderBoard(state);
        state.isDragging = false;
    }
    return state;
};
const moveDraggingElement = (state) => ([x, y]) => {
    const square = state.sourceElement;
    const p = square.firstChild;
    if (!p)
        return;
    square.style.zIndex = '10000';
    const sq = square.getBoundingClientRect();
    p.classList.add('dragging');
    p.style.position = 'absolute';
    p.style.zIndex = '10000';
    p.style.display = 'flex';
    p.style.alignItems = 'center';
    p.style.justifyContent = 'center';
    p.style.boxSizing = 'border-box';
    p.style.width = `${sq.width * 0.8}px`;
    p.style.height = `${sq.height * 0.8}px`;
    p.style.borderRadius = '5px';
    p.style.transform = 'none';
    const r = p.getBoundingClientRect();
    const dx = x - (r.left + r.width / 2);
    const dy = y - (r.top + r.height / 2);
    p.style.transform = `translate(${dx}px, ${dy}px)`;
};
const getKeyFromEvent = (state) => (e) => {
    const [x, y] = getCoordinate(e);
    const position = getPositionKeyAtDom(state.bounds())([x, y]);
    return getKeyFromPosition(position);
};
const getCoordinate = (e) => {
    if ('touches' in e) {
        const touch = e.touches[0];
        return [touch.clientX, touch.clientY];
    }
    return [e.clientX, e.clientY];
};
/**
 * This function selects a square. Ctrl
 * @param state returns state
 * @returns
 */
export const selectSquareByMPosition = (state) => (e) => (key) => {
    if (isEmptySquare(state)(key)) {
        if (e.ctrlKey) {
            state.selectedSquares = [...new Set(state.selectedSquares), key];
            state.selectedSquares = state.selectedSquares.filter(k => state.readonlySquares.get(k) && state.readonlySquares.get(k) === '0');
            state.isHold = false;
        }
        else {
            state.selectedSquares = [...new Set([key])];
            state.isHold = true;
        }
    }
    else {
        state.selectedSquares = [...state.selectedSquares, ...new Set([key])];
        state.isHold = true;
        state.sourceElement = state.board.querySelector(`[data-key="${key}"]`) ?? undefined;
        state.sourceKey = key;
        state.isDragging = true;
    }
};
const renderBoard = (state) => Box(state).map(setDuplicates).map(renderNotes).map(updateSquares).fold(id);
//# sourceMappingURL=boardMouseEvents.js.map