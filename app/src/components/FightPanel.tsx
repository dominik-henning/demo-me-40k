import type { ReactNode } from 'react';
import { counterOptions, fightOver } from '../game/engine';
import { strat } from '../game/stratagems';
import { other, type Action, type GameState, type Side } from '../game/types';
import { StratButton } from './StratButton';

const NAME: Record<Side, string> = { teal: 'Türkis', red: 'Rot' };

/** Nahkampfreihenfolge nach Regel 12.04 inkl. Counteroffensive (15.12). */
export function FightPanel({ game, side, dispatch }: { game: GameState; side: Side; dispatch: (a: Action) => void }) {
  const F = game.fight;
  if (!F) return null;
  if (fightOver(game)) return <p>Alle Einheiten haben gekämpft. Weiter mit Konsolidieren.</p>;
  const o = other(side);
  const fight = (act: 'hit' | 'none' | 'co' | 'nco') => dispatch({ type: 'fight', side, act });

  let body: ReactNode;
  if (F.counter === side) {
    body = (
      <div className="card ask">
        <h3>Dazwischengehen?</h3>
        <p>{NAME[o]} hat gerade zugeschlagen. Damit kämpft eine deiner Einheiten als Nächstes:</p>
        <div className="acts">
          {counterOptions(game, side).map((k) => (
            <button key={k} className="btn pc" onClick={() => dispatch({ type: 'fight', side, act: 'co', k })}>{strat(k).name} · {strat(k).cp} CP<small>{strat(k).text}</small></button>
          ))}
          <button className="btn pri" onClick={() => fight('nco')}>Nein</button>
        </div>
      </div>
    );
  } else if (F.counter) {
    body = <div className="wait">{NAME[F.counter]} überlegt, ob er dazwischengeht.</div>;
  } else if (F.picker !== side) {
    body = <div className="wait">{NAME[F.picker]} wählt gerade eine Einheit und schlägt zu.</div>;
  } else {
    body = (
      <div className="card ask">
        <h3>Du bist dran</h3>
        <p>Wähle eine deiner Einheiten{F.stage === 'ff' ? ' mit Fights First' : ''}, die im Nahkampf ist, und schlag zu: Nahkampfwaffe wählen, treffen (WS), verwunden, der Gegner rettet.</p>
        <div className="acts">
          <button className="btn pc" onClick={() => fight('hit')}>Einheit hat zugeschlagen</button>
          <button className="btn" onClick={() => fight('none')}>{F.stage === 'ff' ? 'Keine Fights-First-Einheit mehr' : 'Keine Einheit mehr'}</button>
        </div>
        <div className="acts"><StratButton game={game} side={side} k="epic" onUse={(k) => dispatch({ type: 'strat', side, k })} /></div>
      </div>
    );
  }
  return (
    <>
      <div className="seq">
        <span className={F.stage === 'ff' ? 'on' : 'ok'}>{F.stage === 'ff' ? '' : '✓ '}Fights First</span>
        <span className={F.stage === 'rest' ? 'on' : ''}>Übrige Kämpfe</span>
      </div>
      <p className="ref">
        {F.stage === 'ff'
          ? 'Zuerst kämpfen Einheiten mit Fights First – vor allem die, die diesen Zug angegriffen haben. Die Spieler wechseln sich ab, der Spieler am Zug beginnt.'
          : 'Jetzt kämpfen abwechselnd alle übrigen Einheiten, die im Nahkampf sind.'}
      </p>
      {body}
    </>
  );
}
