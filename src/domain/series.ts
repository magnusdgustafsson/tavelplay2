// Best-of-3 series: the same teams play up to three games, swapping ends
// after every game. Teams are identified by their colour (it follows the
// team when ends are swapped). A series ends when a team has 2 wins or after
// 3 games.
import type { Game, TeamColor } from './types';
import { gameScore, winnerOf } from './stats';

export const SERIES_GAMES = 3;
export const SERIES_WINS_NEEDED = 2;

export interface SeriesStatus {
  id: string;
  /** Games played in the series so far. */
  played: number;
  /** The two teams (by colour) as they lined up in game 1. */
  teams: [TeamColor, TeamColor];
  wins: Record<string, number>;
  done: boolean;
  /** Colour of the series winner, once decided. */
  winner: TeamColor | null;
}

export function seriesStatus(games: readonly Game[], id: string | null | undefined): SeriesStatus | null {
  if (!id) return null;
  const inSeries = games.filter((g) => g.series?.id === id);
  if (inSeries.length === 0) return null;
  const first = inSeries[0];
  const teams: [TeamColor, TeamColor] = [first.colors.left, first.colors.right];
  const wins: Record<string, number> = { [teams[0]]: 0, [teams[1]]: 0 };
  for (const g of inSeries) {
    const w = winnerOf(gameScore(g));
    if (w) wins[g.colors[w]] = (wins[g.colors[w]] ?? 0) + 1;
  }
  const winner = teams.find((c) => wins[c] >= SERIES_WINS_NEEDED) ?? null;
  const done = !!winner || inSeries.length >= SERIES_GAMES;
  return { id, played: inSeries.length, teams, wins, done, winner };
}

/** "BLACK 1 – 0 WHITE" */
export function seriesScoreText(st: SeriesStatus): string {
  const [a, b] = st.teams;
  return `${a.toUpperCase()} ${st.wins[a]} – ${st.wins[b]} ${b.toUpperCase()}`;
}
