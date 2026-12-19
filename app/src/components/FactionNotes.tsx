import { getFaction } from '../factions';
import type { RuleNote } from '../factions/types';
import { factionNotes, powerOptions } from '../game/engine';
import { other, type Action, type GameState, type Side } from '../game/types';

const List = ({ title, notes }: { title: string; notes: RuleNote[] }) => !notes.length ? null : (
  <div className="note">
    <b>{title}</b>
    <ul>{notes.map((n) => <li key={n.title}><b>{n.title}:</b> {n.text}</li>)}</ul>
  </div>
);

/** Armee- und Kontingentregeln, die in diesem Schritt zählen: eigene und die des Gegners, die mich betreffen. */
export function FactionNotes({ game, side }: { game: GameState; side: Side }) {
  const n = factionNotes(game, side);
  const name = (s: Side) => getFaction(game.sides[s].faction)?.name;
  return (
    <>
      <List title={`Deine Regeln (${name(side)})`} notes={n.own} />
      <List title={`Achtung, Gegner (${name(other(side))})`} notes={n.foe} />
    </>
  );
}

/** Rundenbeginn: zusätzliche CP und Wahl der Armeefähigkeiten (z. B. Harbingers of Dread). */
export function RoundStart({ game, side, dispatch }: { game: GameState; side: Side; dispatch: (a: Action) => void }) {
  const f = getFaction(game.sides[side].faction);
  if (!f) return null;
  const { mode, options } = powerOptions(game, side);
  const P = f.powers;
  return (
    <>
      {P && mode !== 'none' && (
        <>
          <h4>{P.title}</h4>
          <p>{mode === 'all' ? 'Durch dein Kontingent sind alle Fähigkeiten die ganze Schlacht aktiv.' : mode === 'pick' ? P.intro : 'In dieser Runde kommt keine neue Fähigkeit dazu.'}</p>
          <p className="ref">Immer aktiv: <b>{P.base.title}</b> – {P.base.text}</p>
          <div className="dets">
            {options.filter((o) => mode === 'pick' || o.on).map((o) => (
              <button
                key={o.id} className={`det pow ${o.on ? 'on' : ''} ${!o.on && o.locked ? 'off' : ''}`}
                aria-pressed={o.on} disabled={o.locked}
                onClick={() => dispatch({ type: 'power', side, id: o.id })}
              >
                <b>{o.nr}</b>
                <span>{o.title}{o.on && o.locked ? ' · aktiv' : ''}<small>{o.text}</small></span>
              </button>
            ))}
          </div>
        </>
      )}
      {f.roundStart && (
        <>
          <p>{f.roundStart}</p>
          <div className="acts"><button className="btn" onClick={() => dispatch({ type: 'adjust', side, key: 'cp', delta: 1 })}>+1 CP eintragen</button></div>
        </>
      )}
    </>
  );
}
