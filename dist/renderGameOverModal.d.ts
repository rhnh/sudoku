import type { State } from './state';
import type { Squares } from './types';
export declare const isFulled: (squares: Squares) => boolean;
export declare const hasGameOver: (state: State) => boolean;
export declare const renderGameOver: (state: State) => State;
export declare const content: (state: State) => State;
export declare const event: (state: State) => State;
