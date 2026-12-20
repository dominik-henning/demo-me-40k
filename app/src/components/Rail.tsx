import { currentStep, isBusy, PHASE_NAME, stepsFor } from '../game/engine';
import { BATTLE_PHASES, other, type GameState, type Phase, type Side } from '../game/types';

const PHASES: Phase[] = BATTLE_PHASES;
import { SIDE_NAME } from './Half';

interface Props {
  game: GameState;
  /** Wessen Ansicht gerade groß gezeigt wird. */
  view: Side;
  /** Dreht sich der Bildschirm beim Wechsel zum anderen Spieler? */
  flip: boolean;
  canUndo: boolean;
  onNext: () => void;
  onUndo: () => void;
  onRotate: () => void;
  onMenu: () => void;
}

function nextLabel(g: GameState, view: Side): string {
  const st = currentStep(g);
  const busy = isBusy(g);
  if (st?.ask) return view === other(g.turn) ? 'Erst antworten' : `Warte auf ${SIDE_NAME[other(g.turn)]}`;
  if (busy) return 'Nahkampf läuft';
  const last = g.step === stepsFor(g).length - 1;
  if (!last) return 'Weiter';
  if (g.phase === 'pre') return 'Schlacht beginnen';
  if (g.phase === 'end') {
    if (g.ti === 0) return `Zug an ${SIDE_NAME[other(g.turn)]}`;
    return g.round >= g.battleRounds ? 'Spiel auswerten' : `Runde ${g.round + 1} beginnen`;
  }
  return `Weiter: ${PHASE_NAME[BATTLE_PHASES[PHASES.indexOf(g.phase) + 1]]}`;
}

export function Rail({ game, view, flip, canUndo, onNext, onUndo, onRotate, onMenu }: Props) {
  const pre = game.phase === 'pre';
  const i = PHASES.indexOf(game.phase);
  return (
    <nav className="rail" aria-label="Rundenablauf">
      <div className="round">
        {pre ? <>Vorbereitung<b>Schritt {game.step + 1}/{stepsFor(game).length}</b></> : <>Runde<b>{game.round} / {game.battleRounds}</b></>}
      </div>
      <div className="phases">
        {BATTLE_PHASES.map((p, k) => (
          <div key={p} className={`ph ${k < i ? 'past' : k === i ? 'now' : ''}`} aria-current={k === i ? 'step' : undefined}><span>{PHASE_NAME[p]}</span></div>
        ))}
      </div>
      <div className="who" style={{ color: pre ? 'var(--brass)' : `var(--${game.turn})` }}>
        <em className="rnow">{pre ? `Vorbereitung ${game.step + 1}/${stepsFor(game).length}` : `Runde ${game.round}/${game.battleRounds} · ${PHASE_NAME[game.phase]}`} · </em>
        {pre ? 'Beide Spieler' : `${SIDE_NAME[game.turn]} am Zug`}
        <span>{game.log}</span>
      </div>
      <div className="tools">
        <button className="tool" onClick={onUndo} disabled={!canUndo} title="Rückgängig" aria-label="Rückgängig">↶</button>
        <button className={`tool rot ${flip ? 'on' : ''}`} onClick={onRotate} aria-pressed={flip} title="Beim Spielerwechsel drehen" aria-label="Beim Spielerwechsel drehen">⟲</button>
        <button className="tool" onClick={onMenu} title="Menü" aria-label="Menü">☰</button>
        <button className="next" onClick={onNext} disabled={isBusy(game)}>{nextLabel(game, view)}</button>
      </div>
    </nav>
  );
}
