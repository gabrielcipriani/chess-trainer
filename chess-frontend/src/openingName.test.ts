import { it, expect, describe } from 'vitest';
import { getFen } from './fen.ts';
import type { GameHistory, GameState } from './types.ts';
import { boardState } from './boardState.ts';
import { gameReducer } from './gameReducer.ts';
import { getOpeningName } from './openingName.ts';

const initialGameState: GameState = {
  board: boardState,
  turn: 'w',
  lastMove: null,
  halfmoveClock: 0,
  fullmoveNumber: 1,
  san: null,
};

describe('openings by fen', () => {
  function playE4E5(): GameHistory {
    let gameHistory: GameHistory = {
      history: [initialGameState],
      currentIndex: 0,
      direction: 'fwd',
    };
    gameHistory = gameReducer(gameHistory, {
      type: 'MOVE',
      from: { row: 6, col: 4 },
      to: { row: 4, col: 4 },
    });
    gameHistory = gameReducer(gameHistory, {
      type: 'MOVE',
      from: { row: 1, col: 4 },
      to: { row: 3, col: 4 },
    });
    return gameHistory;
  }

  it('returns opening name when in a named position', () => {
    let gameHistory = playE4E5();
    gameHistory = gameReducer(gameHistory, {
      type: 'MOVE',
      from: { row: 7, col: 6 },
      to: { row: 5, col: 5 },
    });
    const history = gameHistory.history;
    const openingsByFen = {
      [getFen(history[1])]: { eco: 'A00', name: 'Opening after e4' },
      [getFen(history[2])]: { eco: 'A00', name: 'Opening after e5' },
      [getFen(history[3])]: { eco: 'A00', name: 'Opening after Nf3' },
    };
    expect(getOpeningName(history, 3, openingsByFen)).toBe('Opening after Nf3');
  });

  it('falls back to the last named position past theory', () => {
    const { history } = playE4E5();
    const openingsByFen = {
      [getFen(history[1])]: { eco: 'A00', name: 'Opening after e4' },
      [getFen(history[2])]: null,
    };
    expect(getOpeningName(history, 2, openingsByFen)).toBe('Opening after e4');
  });

  it('returns null when no position on the line is named', () => {
    const { history } = playE4E5();
    const openingsByFen = { [getFen(history[2])]: null };
    expect(getOpeningName(history, 2, openingsByFen)).toBeNull();
  });

  it('ignores positions after the current index', () => {
    const { history } = playE4E5();
    const openingsByFen = {
      [getFen(history[1])]: { eco: 'A00', name: 'Opening after e4' },
      [getFen(history[2])]: { eco: 'A00', name: 'Opening after e5' },
    };
    expect(getOpeningName(history, 1, openingsByFen)).toBe('Opening after e4');
  });
});
