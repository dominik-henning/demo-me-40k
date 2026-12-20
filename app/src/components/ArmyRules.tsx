import { getFaction } from '../factions';
import { refreshHint, roundCpSides, ruleCues, ruleOptions } from '../game/engine';
import { other, type Action, type GameState, type Side } from '../game/types';

const NAME: Record<Side, string> = { teal: 'Türkis', red: 'Rot' };

/** Frage nach dem Zusatz-CP des Warlords, für alle Fraktionen gleich. Bleibt stehen, bis sie beantwortet ist. */
export function RoundCp({ game, sides, dispatch }: { game: GameState; sides: Side[]; dispatch: (a: Action) => void }) {
  return (
    <>
      {roundCpSides(game).filter((x) => sides.includes(x)).map((x) => {
        const q = getFaction(game.sides[x].faction)?.roundCp;
        return q && (
          <div className="arule" key={x}>
            <h4>{NAME[x]}: {q.name}?</h4>
            <p>{q.question}</p>
            <div className="acts">
              <button className="btn pri" onClick={() => dispatch({ type: 'roundCp', side: x, yes: true })}>Ja, +1 CP</button>
              <button className="btn" onClick={() => dispatch({ type: 'roundCp', side: x, yes: false })}>Nein, nicht mehr fragen</button>
            </div>
          </div>
        );
      })}
    </>
  );
}

/** Armeeregeln (z. B. Ka’tah), an die im aktuellen Schritt zu denken ist. Steht bewusst ganz oben in der Karte. */
export function ArmyRules({ game, side, dispatch }: { game: GameState; side: Side; dispatch: (a: Action) => void }) {
  const timed = getFaction(game.sides[side].faction)?.army?.timed;
  const foe = other(side);
  const foeTimed = getFaction(game.sides[foe].faction)?.army?.timed;
  const opts = ruleOptions(game, side);
  const cues = ruleCues(game, foe);
  const refresh = refreshHint(game, side);
  return (
    <>
      <RoundCp game={game} sides={[side, foe]} dispatch={dispatch} />
      {timed && refresh && <div className="arule"><h4>{timed.title}: wieder bereit</h4><p>{refresh}</p></div>}
      {timed && opts.length > 0 && (
        <div className="arule">
          <h4>{timed.title}: jetzt möglich <small>je bereite Einheit eins, 0 CP</small></h4>
          {opts.map(({ rule, boost }) => (
            <p key={rule.id}>
              <b>{rule.name}</b> {rule.text}
              {boost && <span className="boost"><b>{boost.from}:</b> {boost.text}</span>}
            </p>
          ))}
        </div>
      )}
      {foeTimed && cues.length > 0 && (
        <div className="note">
          <b>Wartet kurz: {NAME[foe]} darf jetzt {foeTimed.title} ansagen.</b>
          <ul>{cues.map(({ rule, boost }) => <li key={rule.id}>{rule.name}: {rule.cue}{boost && `. ${boost.from}: ${boost.text}`}</li>)}</ul>
        </div>
      )}
    </>
  );
}
