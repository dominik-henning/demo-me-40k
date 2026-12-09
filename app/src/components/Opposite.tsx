import { currentStep } from '../game/engine';
import type { GameState, Side } from '../game/types';
import { SIDE_NAME } from './Half';

interface Props {
  game: GameState;
  /** Der Spieler, der gerade nicht die große Ansicht hat. */
  side: Side;
  /** Spieler, der gerade handeln muss. */
  active: Side;
  flip: boolean;
  onTake: () => void;
}

/** Schmale Leiste am fernen Rand, zum wartenden Spieler gedreht: Kurzinfo und „Ansicht zu mir holen“. */
export function Opposite({ game, side, active, flip, onTake }: Props) {
  const sd = game.sides[side];
  const st = currentStep(game);
  const mine = active === side;
  const what = st ? (st.ask ? 'Reaktion' : st.title) : '';
  const msg = game.over ? 'Spiel beendet' : mine ? `Du bist dran: ${what}` : `${SIDE_NAME[active]} ist dran: ${what}`;
  return (
    <aside className={`opp ${side} ${mine ? 'hot' : ''}`} aria-label={`Kurzinfo ${SIDE_NAME[side]}`}>
      <b className="oname">{SIDE_NAME[side]}</b>
      <span className="ost"><b>{sd.cp}</b> CP</span>
      <span className="ost"><b>{sd.obj}</b> Ziele</span>
      <span className="ost"><b>{sd.vp}</b> SP</span>
      <span className="omsg">{game.flash[side] || msg}</span>
      <button className="btn" onClick={onTake}>{flip ? 'Ansicht zu mir' : `Ansicht ${SIDE_NAME[side]}`}</button>
    </aside>
  );
}
