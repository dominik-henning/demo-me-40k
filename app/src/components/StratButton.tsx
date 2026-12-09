import { canUse } from '../game/engine';
import { STRATAGEMS } from '../game/stratagems';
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
  const s = STRATAGEMS[k];
  return (
    <button className={`btn ${primary ? 'pc' : ''}`} disabled={!!why} onClick={() => onUse(k)}>
      {s.name} · {s.cp} CP<small>{why || s.text}</small>
    </button>
  );
}
