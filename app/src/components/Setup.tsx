import { useState } from 'react';
import { MISSIONS } from '../missions';
import { PHASE_NAME } from '../game/engine';
import type { GameState, Points, Side } from '../game/types';

interface Props {
  saved: GameState | null;
  onResume: () => void;
  onStart: (o: { pts: Points; first: Side; missionId: string }) => void;
}

export function Setup({ saved, onResume, onStart }: Props) {
  const [pts, setPts] = useState<Points>(1000);
  const [first, setFirst] = useState<Side | null>(null);
  const [missionId, setMissionId] = useState(MISSIONS[0].id);

  return (
    <div className="overlay" role="dialog" aria-label="Spiel vorbereiten">
      <div className="in">
        <h1>Kommandotisch – euer erstes Spiel</h1>
        <p>Legt das Tablet quer zwischen euch. Die obere Hälfte gehört Rot und ist zu Rot gedreht, die untere gehört Türkis. Ihr bewegt, messt und würfelt selbst. Die App sagt in jeder Phase, was als Nächstes kommt, und fragt euch, wenn ihr reagieren dürft.</p>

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
          <div className="opt">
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
          <h3>Wer beginnt?</h3>
          <p className="small">Würfelt jeder einen W6 und tippt den Gewinner an. Er hat in jeder Runde den ersten Zug.</p>
          <div className="opt" style={{ marginTop: 10 }}>
            <button className={first === 'red' ? 'on' : ''} aria-pressed={first === 'red'} onClick={() => setFirst('red')}><b className="tred">Rot</b><span>beginnt</span></button>
            <button className={first === 'teal' ? 'on' : ''} aria-pressed={first === 'teal'} onClick={() => setFirst('teal')}><b className="tteal">Türkis</b><span>beginnt</span></button>
          </div>
        </div>

        <button className="go" disabled={!first} onClick={() => first && onStart({ pts, first, missionId })}>
          {saved && !saved.over ? 'Neue Partie beginnen' : 'Weiter zur Vorbereitung'}
        </button>
        <p className="small">Inoffizielle Fan-App, nicht mit Games Workshop verbunden. Regeln in eigenen Worten nach den Core Rules der 11. Edition – im Zweifel gilt das Regelbuch.</p>
      </div>
    </div>
  );
}
