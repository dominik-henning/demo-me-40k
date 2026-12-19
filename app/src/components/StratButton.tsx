import { canUse } from '../game/engine';
import { strat } from '../game/stratagems';
import type { GameState, Side, StratKey } from '../game/types';

interface Props {
  game: GameState;
  side: Side;
  k: StratKey;
  primary?: boolean;
  onUse: (k: StratKey, extra?: number) => void;
}

export function StratButton({ game, side, k, primary, onUse }: Props) {
  const why = canUse(game, side, k);
  const s = strat(k);
  const short = !why && game.sides[side].cp < s.cp ? 'zu wenig CP' : '';
  return (
    <>
      <button className={`btn ${primary ? 'pc' : ''}`} disabled={!!why || !!short} onClick={() => onUse(k)}>
        {s.name} · {s.cp} CP<small>{why || short || s.text}</small>
      </button>
      {s.freeIf && !why && (
        <button className="btn" onClick={() => onUse(k, -s.cp)}>{s.name} · 0 CP<small>Nur wenn gilt: {s.freeIf}</small></button>
      )}
    </>
  );
}
