import { useState, type ReactNode } from 'react';
import { chosenDetachments, getFaction } from '../factions';
import { armyReference, canUse, currentStep, factionStrats, stepSides, stepsFor, usableOpts } from '../game/engine';
import { strat, STRAT_KEYS } from '../game/stratagems';
import { type Action, type GameState, type Side, type StratKey } from '../game/types';
import { STEP_BODY } from '../content/stepContent';
import { HelpPanel } from './HelpPanel';
import { Reference } from './Reference';
import { StratButton } from './StratButton';
import { FightPanel } from './FightPanel';
import { ArmyRules } from './ArmyRules';
import { FactionStrats, ReactionCue } from './FactionStrats';
import { FactionNotes, RoundStart } from './FactionNotes';

export const SIDE_NAME: Record<Side, string> = { teal: 'Türkis', red: 'Rot' };

interface Props {
  game: GameState;
  side: Side;
  dispatch: (a: Action) => void;
}

function Stat({ label, short, value, onDelta }: { label: string; short: string; value: number; onDelta: (d: number) => void }) {
  return (
    <div>
      <button className="dec" onClick={() => onDelta(-1)} aria-label={`${label} verringern`}>−</button>
      <span className="val"><b>{value}</b><span className="lbl"><span className="lbl-l">{label}</span><span className="lbl-s" aria-hidden="true">{short}</span></span></span>
      <button className="inc" onClick={() => onDelta(1)} aria-label={`${label} erhöhen`}>+</button>
    </div>
  );
}

/** Ausklappbereich: auf großen Bildschirmen direkt in der Spalte, auf dem Handy als Blatt von unten. */
function Drawer({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  return (
    <div className="drawer" role="dialog" aria-label={title} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="sheet">
        <div className="sheeth">
          <h3>{title}</h3>
          <button className="btn" onClick={onClose}>Schließen</button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function Half({ game, side, dispatch }: Props) {
  const [strats, setStrats] = useState(false);
  const [refs, setRefs] = useState(false);
  const sd = game.sides[side];
  const faction = getFaction(sd.faction);
  const own = factionStrats(game, side);
  const act = side === game.turn;
  const pre = game.phase === 'pre';
  const st = currentStep(game);
  const mine = !!st && stepSides(game, st).includes(side);
  const use = (k: StratKey, extra?: number) => dispatch({ type: 'strat', side, k, extra });
  const stepKey = `${game.round}-${game.ti}-${game.phase}-${game.step}`;
  const steps = stepsFor(game);
  const usedNames = (Object.keys(sd.used) as StratKey[]).map((k) => strat(k).name);

  const stratRow = (k: StratKey) => {
    const s = strat(k);
    const why = canUse(game, side, k) || (sd.cp < s.cp ? 'zu wenig CP' : '');
    return (
      <button key={k} disabled={!!why} onClick={() => use(k)}>
        <b>{s.name}</b><i>{s.cp} CP</i>
        <small>{why ? `${why} · ` : ''}{s.text} ({s.ref})</small>
      </button>
    );
  };

  let right: ReactNode = null;
  if (st && mine) {
    const Body = STEP_BODY[st.id];
    let card: ReactNode;
    if (st.ask) {
      const opts = usableOpts(game, st);
      const title = st.title.charAt(0).toLowerCase() + st.title.slice(1);
      card = (
        <div className="card ask">
          <h3>{SIDE_NAME[side]}, {title}</h3>
          {Body && <Body game={game} side={side} onCount={() => undefined} />}
          <div className="acts">
            {opts.map((k) => (
              <span className="contents" key={k}>
                <StratButton game={game} side={side} k={k} primary onUse={use} />
                {k === 'heroic' && sd.cp >= 2 && (
                  <button className="btn pc" onClick={() => use('heroic', 1)}>
                    Heroic Intervention „Into the Fray“ · 2 CP<small>Angriffswurf höchstens 6, dafür jedes Ziel ≤ 6" wählbar</small>
                  </button>
                )}
              </span>
            ))}
          </div>
          <button className="btn pri" onClick={() => dispatch({ type: 'next' })}>Nein, weiter</button>
          <p className="ref">Regeln {opts.map((k) => strat(k).ref).join(', ')}</p>
        </div>
      );
    } else if (st.fight) {
      card = (
        <div className="card">
          <h3>Zuschlagen</h3>
          <ArmyRules game={game} side={side} dispatch={dispatch} />
          <ReactionCue game={game} side={side} />
          <FactionNotes game={game} side={side} />
          <FightPanel game={game} side={side} dispatch={dispatch} />
          <FactionStrats game={game} side={side} onUse={use} />
          <p className="ref">Steckt eine kampfberechtigte Einheit nicht (mehr) im Nahkampf – etwa weil ihr Gegner schon tot ist –, macht sie einen Overrun Fight: erst noch einmal bis 3" heranrücken, dann zuschlagen. Dadurch neu verwickelte Gegner dürfen in dieser Phase ebenfalls kämpfen. Wer nur Einheiten hat, die mehr als 5" von allen Gegnern entfernt sind, darf passen.</p>
          {st.help && <HelpPanel ids={st.help} />}
          <span className="ref">Regeln {st.ref}</span>
        </div>
      );
    } else if (st.round) {
      card = (
        <div className="card">
          <h3>Beginn von Runde {game.round}</h3>
          <RoundStart game={game} side={side} dispatch={dispatch} />
        </div>
      );
    } else {
      card = (
        <div className="card">
          <h3>{st.title}</h3>
          <ArmyRules game={game} side={side} dispatch={dispatch} />
          <ReactionCue game={game} side={side} />
          <FactionNotes game={game} side={side} />
          {Body && <Body game={game} side={side} onCount={(key) => dispatch({ type: 'count', side, key })} />}
          {st.strat && act && (
            <div className="acts">{st.strat.map((k) => <StratButton key={k} game={game} side={side} k={k} onUse={use} />)}</div>
          )}
          <FactionStrats game={game} side={side} onUse={use} />
          {st.help && (act || st.who === 'both') && <HelpPanel ids={st.help} />}
          <span className="ref">Regeln {st.ref}</span>
        </div>
      );
    }
    right = (
      <>
        <div className="seq">
          {steps.map((x, i) => (
            <span key={x.id} className={i === game.step ? 'on' : i < game.step ? 'ok' : ''}>
              {i < game.step ? '✓ ' : ''}{x.ask ? 'Reaktion' : x.title}
            </span>
          ))}
        </div>
        <div key={stepKey} className="contents">{card}</div>
      </>
    );
  } else if (st) {
    const waiting = stepSides(game, st)[0];
    right = (
      <>
        <div className="wait">
          {st.ask ? `${SIDE_NAME[waiting]} überlegt, ob er reagiert.` : `${SIDE_NAME[game.turn]} ist dran: ${st.title}.`}
          {!act && game.phase === 'movement' && <><br /><br />Wenn der Gegner fertig ist, fragt die App dich, ob du mit Feuerschutz schießen willst.</>}
          {!act && game.phase === 'charge' && <><br /><br />Danach fragt die App dich, ob du einen Gegenangriff startest.</>}
          {!act && game.phase === 'shooting' && <><br /><br />Musst du einen Rettungswurf wiederholen? Dafür gibt es den Command Re-roll.</>}
        </div>
        {!act && <div className="acts"><StratButton game={game} side={side} k="reroll" onUse={use} /></div>}
        {!st.ask && <FactionStrats game={game} side={side} onUse={use} />}
      </>
    );
  }

  return (
    <section className={`half ${side}`} aria-label={`Ansicht ${SIDE_NAME[side]}`}>
      <div className="col">
        <div className="plate">
          <h2>
            <span className="pname">{SIDE_NAME[side]}</span>
            <span className={`tag ${act && !pre ? 'on' : ''}`}>{pre ? 'Vorbereitung' : act ? 'am Zug' : 'Gegner am Zug'}</span>
            <span className="ptools">
              <button className={`chipbtn ${strats ? 'on' : ''}`} aria-expanded={strats} onClick={() => { setStrats(!strats); setRefs(false); }}>Stratagems</button>
              <button className={`chipbtn ${refs ? 'on' : ''}`} aria-expanded={refs} onClick={() => { setRefs(!refs); setStrats(false); }}>Regeln</button>
            </span>
          </h2>
          {faction && <p className="facl">{faction.name} · {chosenDetachments(sd).map((d) => d.name).join(', ')}</p>}
          <div className="res">
            <Stat label="Kommandopunkte" short="CP" value={sd.cp} onDelta={(d) => dispatch({ type: 'adjust', side, key: 'cp', delta: d })} />
            <Stat label="Ziele gehalten" short="Ziele" value={sd.obj} onDelta={(d) => dispatch({ type: 'adjust', side, key: 'obj', delta: d })} />
            <Stat label="Siegpunkte" short="SP" value={sd.vp} onDelta={(d) => dispatch({ type: 'adjust', side, key: 'vp', delta: d })} />
          </div>
          {strats && (
            <Drawer title={`Stratagems ${SIDE_NAME[side]} · ${sd.cp} CP`} onClose={() => setStrats(false)}>
              <div className="strat">
                {faction && <h4>{faction.name}</h4>}
                {own.map((f) => stratRow(f.key))}
                {faction && <h4>Allgemeine Stratagems</h4>}
                {STRAT_KEYS.map(stratRow)}
              </div>
            </Drawer>
          )}
          {refs && (
            <Drawer title="Regeln nachschlagen" onClose={() => setRefs(false)}>
              <Reference own={armyReference(game, side)} />
            </Drawer>
          )}
          {usedNames.length > 0 && <p className="usedl">Diese Phase genutzt: {usedNames.join(', ')}</p>}
        </div>
      </div>
      <div className="col">
        {game.flash[side] && <div className="note">{game.flash[side]}</div>}
        {right}
      </div>
    </section>
  );
}
