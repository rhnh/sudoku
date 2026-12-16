import type { Buttons, Digit, GameState, Key, LevelButtons, Memo, Notes, Overlay, PlayModeButtons, Squares, Theme, Value } from './types';
export interface DraggingElement {
    isDragging: boolean;
    sourceValue: Value;
    sourceKey: Key;
    targetValue: Value;
    targetKey: Key;
    sourceElement: HTMLElement;
    isHold: boolean;
}
type PlayButtons = Buttons<PlayModeButtons>;
type Levels = Buttons<LevelButtons>;
type Digits = Buttons<Digit>;
export interface AllButtons {
    playButtons: PlayButtons;
    levelButtons: Levels;
    digits: Digits;
}
export interface SquareElement extends HTMLParagraphElement {
    key: Key;
    value: Value;
}
export interface SudokuPanelElements {
    panel: HTMLElement;
    idleModeSection: HTMLElement;
    playModeSection: HTMLElement;
    digitElement: HTMLElement;
    timerElement: HTMLElement;
    customizationElement: HTMLElement;
}
export interface SudokuBoardElements {
    board: HTMLElement;
    grid: HTMLElement;
    squaresElement: HTMLElement;
}
export interface SudokuBaseElements extends SudokuBoardElements, SudokuPanelElements {
    root: HTMLElement;
    container: HTMLElement;
    maxWidth?: number;
    bounds: Memo<DOMRectReadOnly>;
}
export interface HeadlessState {
    squares: Squares;
    highlightedSquares: Squares;
    readonlySquares: Readonly<Squares>;
    solutions: Readonly<Squares>;
    duplicates: Squares;
    notes: Notes;
    selectedSquares: Key[];
    currentLevel: number;
    currentTheme: Theme | string;
    themes: readonly Theme[];
    gameState: GameState;
    isZenMode: boolean;
    isNote: boolean;
    isNoteVisible: boolean;
    seconds: number;
    lastMoves: Key[];
    isMuted: boolean;
    isModalOn: boolean;
    hasShownGameOverModal: boolean;
    keyListenerBound: boolean;
    overlay?: Overlay;
    observer?: ResizeObserver;
}
export interface State extends SudokuBaseElements, Partial<DraggingElement>, HeadlessState, AllButtons {
    updateBoard: (state: State) => State;
    hardRerender: (state: State) => State;
    updateBounds(state: State): void;
}
export declare const isIdle: (gameState: GameState) => gameState is "idle";
export declare const isPaused: (gameState: GameState) => gameState is "pause";
export declare const isPlaying: (gameState: GameState) => gameState is "play";
export declare const isOvered: (gameState: GameState) => gameState is "over";
export declare const isZenMode: (isZenMode: boolean) => boolean;
export type RootedState = HeadlessState & {
    root: HTMLElement;
};
export {};
