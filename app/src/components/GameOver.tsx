import { getMission, scoringAt } from '../missions';
import type { Action, GameState, Side } from '../game/types';

interface Props {
  game: GameState;
  dispatch: (a: Action) => void;
  onUndo: () => void;
  onNew: () => void;
}

export function GameOver({ game, dispatch, onUndo, onNew }: Props) {
  const final = scoringAt(getMission(game.missionId), 'endOfBattle', game.round);
  const { teal, red } = game.sides;
  const verdict = teal.vp === red.vp ? 'Unentschieden' : teal.vp > red.vp ? 'Türkis gewinnt' : 'Rot gewinnt';
  const row = (side: Side, name: string) => (
    <div className="score">
      <span>{name}</span>
      <button className="btn" onClick={() => dispatch({ type: 'adjust', side, key: 'vp', delta: -1 })} aria-label={`Siegpunkte ${name} verringern`}>−</button>
      <b>{game.sides[side].vp}</b>
      <button className="btn" onClick={() => dispatch({ type: 'adjust', side, key: 'vp', delta: 1 })} aria-label={`Siegpunkte ${name} erhöhen`}>+</button>
    </div>
  );
  return (
    <div className="overlay" role="dialog" aria-label="Spielende">
      <div className="in">
        <h1>{verdict}</h1>
        <p>Die Schlacht ist nach {game.battleRounds} Runden vorbei.</p>
        {final.length > 0 && (
          <div className="note"><b>Schlusswertung der Mission – jetzt eintragen:</b><ul>{final.map((r) => <li key={r.id}>{r.text}</li>)}</ul></div>
        )}
        {row('teal', 'Türkis')}
        {row('red', 'Rot')}
        <div className="acts">
          <button className="go" onClick={onNew}>Neues Spiel</button>
          <button className="btn" onClick={onUndo}>Letzten Schritt zurücknehmen</button>
        </div>
      </div>
    </div>
  );
}
