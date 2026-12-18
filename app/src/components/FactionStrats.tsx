import { getFaction } from '../factions';
import { factionOptions, reactionCues } from '../game/engine';
import { other, type GameState, type Side, type StratKey } from '../game/types';
import { StratButton } from './StratButton';

/** Stratagems der gewählten Kontingente, die im aktuellen Schritt in Frage kommen. */
export function FactionStrats({ game, side, onUse }: { game: GameState; side: Side; onUse: (k: StratKey) => void }) {
  const opts = factionOptions(game, side);
  if (!opts.length) return null;
  return (
    <div className="fstrat">
      <h4>{getFaction(game.sides[side].faction)?.name}: jetzt möglich</h4>
      <div className="acts">{opts.map((k) => <StratButton key={k} game={game} side={side} k={k} onUse={onUse} />)}</div>
    </div>
  );
}

/** Hinweis an den handelnden Spieler: Hier darf der Gegner dazwischengehen. */
export function ReactionCue({ game, side }: { game: GameState; side: Side }) {
  const cues = reactionCues(game, other(side));
  if (!cues.length) return null;
  return (
    <div className="note">
      <b>Der Gegner darf dazwischen reagieren. Fragt kurz nach:</b>
      <ul>{cues.map((c) => <li key={c.name}>{c.name}: {c.react}</li>)}</ul>
    </div>
  );
}
