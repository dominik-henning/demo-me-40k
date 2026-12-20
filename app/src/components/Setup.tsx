import { useState } from 'react';
import { armyError, NO_ARMY, type ArmyChoice } from '../factions';
import { MISSIONS } from '../missions';
import { PHASE_NAME } from '../game/engine';
import { ArmyPicker } from './ArmyPicker';
import type { GameState, Points, Side } from '../game/types';

interface Props {
  saved: GameState | null;
  onResume: () => void;
  onStart: (o: { pts: Points; first: Side; missionId: string; armies: Record<Side, ArmyChoice> }) => void;
}

export function Setup({ saved, onResume, onStart }: Props) {
  const [pts, setPts] = useState<Points>(1000);
  const [first, setFirst] = useState<Side | null>(null);
  const [missionId, setMissionId] = useState(MISSIONS[0].id);

  const [armies, setArmies] = useState<Record<Side, ArmyChoice>>({ red: NO_ARMY, teal: NO_ARMY });
  const armiesOk = !armyError(armies.red, pts) && !armyError(armies.teal, pts);

  return (
    <div className="overlay" role="dialog" aria-label="Spiel vorbereiten">
      <div className="in">
        <h1>Kommandotisch – euer erstes Spiel</h1>
        <p>
          <span className="only-narrow">Legt das Handy zwischen euch. Es zeigt immer die Ansicht des Spielers, der gerade handeln muss; oben könnt ihr jederzeit zur anderen Seite wechseln. </span>
          <span className="only-wide">Legt das Tablet quer zwischen euch. Der Bildschirm gehört dem Spieler, der gerade handeln muss, und dreht sich beim Wechsel zu ihm. </span>
          Ihr bewegt, messt und würfelt selbst. Die App sagt in jeder Phase, was als Nächstes kommt, und fragt euch, wenn ihr reagieren dürft.
        </p>

        {saved && !saved.over && (
          <div className="resume">
            <div>
              <b>Gespeicherte Partie</b>
              <span>{saved.phase === 'pre' ? 'Vorbereitung' : `Runde ${saved.round}, ${PHASE_NAME[saved.phase]}`} · Türkis {saved.sides.teal.vp} : {saved.sides.red.vp} Rot</span>
            </div>
            <button className="go" onClick={onResume}>Partie fortsetzen</button>
          </div>
        )}

        <div>
          <h3>Wie groß soll die Schlacht werden?</h3>
          <div className="opt two">
            {([1000, 2000] as Points[]).map((p) => (
              <button key={p} className={pts === p ? 'on' : ''} aria-pressed={pts === p} onClick={() => setPts(p)}>
                <b>{p} Punkte</b><span>{p === 1000 ? 'Empfohlen für die erste Partie' : 'Große Schlacht, mehr Einheiten'}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3>Welche Mission?</h3>
          <div className="opt">
            {MISSIONS.map((m) => (
              <button key={m.id} className={missionId === m.id ? 'on' : ''} aria-pressed={missionId === m.id} onClick={() => setMissionId(m.id)}>
                <b className="mname">{m.name}</b><span>{m.summary}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3>Welche Armeen spielt ihr?</h3>
          <p className="small">Mit Fraktion und Kontingenten zeigt die App neben den allgemeinen auch eure eigenen Stratagems an.</p>
          <div className="armies">
            <ArmyPicker label="Rot" tone="tred" pts={pts} value={armies.red} onChange={(a) => setArmies({ ...armies, red: a })} />
            <ArmyPicker label="Türkis" tone="tteal" pts={pts} value={armies.teal} onChange={(a) => setArmies({ ...armies, teal: a })} />
          </div>
        </div>

        <div>
          <h3>Wer beginnt?</h3>
          <p className="small">Würfelt jeder einen W6 und tippt den Gewinner an. Er hat in jeder Runde den ersten Zug.</p>
          <div className="opt two" style={{ marginTop: 10 }}>
            <button className={first === 'red' ? 'on' : ''} aria-pressed={first === 'red'} onClick={() => setFirst('red')}><b className="tred">Rot</b><span>beginnt</span></button>
            <button className={first === 'teal' ? 'on' : ''} aria-pressed={first === 'teal'} onClick={() => setFirst('teal')}><b className="tteal">Türkis</b><span>beginnt</span></button>
          </div>
        </div>

        <div className="gobar">
          <button className="go" disabled={!first || !armiesOk} onClick={() => first && onStart({ pts, first, missionId, armies })}>
            {saved && !saved.over ? 'Neue Partie beginnen' : 'Weiter zur Vorbereitung'}
          </button>
        </div>
        {!armiesOk && <p className="small warn">Prüft oben noch die Kontingente eurer Armeen.</p>}
        <p className="small">Inoffizielle Fan-App, nicht mit Games Workshop verbunden. Regeln in eigenen Worten nach den Core Rules der 11. Edition – im Zweifel gilt das Regelbuch.</p>
      </div>
    </div>
  );
}
