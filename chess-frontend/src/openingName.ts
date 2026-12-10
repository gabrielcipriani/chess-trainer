import { getFen } from './fen.ts';
import type { ExplorerOpening, GameState } from './types.ts';

export function getOpeningName(
  history: GameState[],
  currentIndex: number,
  openingsByFen: Record<string, ExplorerOpening | null>,
): string | null {
  for (let i = currentIndex; i >= 0; i -= 1) {
    const fen = getFen(history[i]);
    if (openingsByFen[fen]) {
      return openingsByFen[fen].name;
    }
  }
  return null;
}
