import { useState } from 'react';
import type { Game } from '../domain/types';
import { seriesScoreText, seriesStatus } from '../domain/series';
import { teamLabel } from '../domain/types';
import { decisiveGoalIndex, gameScore } from '../domain/stats';
import { personName, useStore } from '../state/store';
import { confirmDialog } from '../ui/dialogs';
import { TeamDot } from '../ui/common';

export function GoalTimeline({ game }: { game: Game }) {
  const players = useStore((s) => s.players);
  const goalkeepers = useStore((s) => s.goalkeepers);
  const decisive = decisiveGoalIndex(game);
  if (game.goals.length === 0) return <p className="empty">No goals scored in this game.</p>;
  const running = { left: 0, right: 0 };
  return (
    <div className="timeline">
      {game.goals.map((goal, i) => {
        running[goal.side]++;
        return (
          <div key={i} className={`timeline-item${i === decisive ? ' decisive' : ''}`}>
            <span className="timeline-score">
              {running.left}–{running.right}
            </span>
            <TeamDot color={game.colors[goal.side]} />
            <span>
              <strong>{personName(players, goalkeepers, goal.scorerId)}</strong>
              {i === decisive && ' ⚡'}
              {goal.assistId && <span className="muted"> (assist: {personName(players, goalkeepers, goal.assistId)})</span>}
            </span>
          </div>
        );
      })}
    </div>
  );
}

/** The "Final game" switch shows up from this many played games. */
const FINAL_AFTER_GAMES = 4;

export function Summary() {
  const games = useStore((s) => s.games);
  const { setScreen, goToTeamSelection, finishSession, rematchSwapFromSummary } = useStore.getState();
  const [finalGame, setFinalGame] = useState(false);
  const game = games[games.length - 1];
  if (!game) return null;
  const series = seriesStatus(games, game.series?.id);
  const inSeries = !!series && !series.done;
  const canFinal = games.length >= FINAL_AFTER_GAMES && !inSeries;
  const score = gameScore(game);

  return (
    <div className="screen">
      <h1 className="title">Game {games.length} Summary</h1>
      <div className="screen-body">
        <div className="final-score">
          {(['left', 'right'] as const).map((side, i) => (
            <div key={side} style={{ display: 'contents' }}>
              {i === 1 && <div className="score-sep">–</div>}
              <div className="score-team" data-team={game.colors[side]}>
                <div className="score-label">{teamLabel(game.colors[side])}</div>
                <div className="score-value">{score[side]}</div>
              </div>
            </div>
          ))}
        </div>
        {series && (
          <p className="series-banner">
            {series.done
              ? series.winner
                ? `${teamLabel(series.winner)} wins the series ${series.wins[series.winner]}–${series.wins[series.teams.find((c) => c !== series.winner)!]}`
                : `Series over: ${seriesScoreText(series)}`
              : `Best of 3: ${seriesScoreText(series)} · ${series.played === 2 ? 'Decider next' : `Game ${series.played + 1} next`}`}
          </p>
        )}
        <GoalTimeline game={game} />
      </div>
      <div className="footer">
        <button
          className="btn btn-secondary"
          onClick={async () => {
            if (await confirmDialog("You'll see today's final stats.", { title: 'Finish session?', confirmLabel: 'Finish' })) finishSession();
          }}
        >
          Finish Session
        </button>
        <button className="btn btn-secondary" onClick={() => setScreen('history')}>
          View/Edit Games
        </button>
        {inSeries ? (
          <button className="btn btn-secondary" onClick={() => goToTeamSelection()} title="Stop this series and draw new teams">
            End Series
          </button>
        ) : (
          !finalGame && (
            <button className="btn btn-secondary" onClick={rematchSwapFromSummary} title="Same teams, swapped ends">
              Rematch + Swap ⇄
            </button>
          )
        )}
        {canFinal && (
          <label className={`final-toggle${finalGame ? ' on' : ''}`}>
            <span>Final game</span>
            <input
              type="checkbox"
              className="switch"
              checked={finalGame}
              onChange={(e) => setFinalGame(e.target.checked)}
              aria-label="Make the next game the final game"
            />
            <strong>{finalGame ? 'YES' : 'NO'}</strong>
          </label>
        )}
        {inSeries ? (
          <button className="btn btn-primary" onClick={rematchSwapFromSummary} title="Same teams, swapped ends">
            {series!.played === 2 ? 'Decider ⇄' : `Game ${series!.played + 1} ⇄`}
          </button>
        ) : (
          <button className="btn btn-primary" onClick={() => goToTeamSelection(canFinal && finalGame)}>
            {finalGame ? 'Final Game' : series ? 'New Draw' : 'Next Game'}
          </button>
        )}
      </div>
    </div>
  );
}
