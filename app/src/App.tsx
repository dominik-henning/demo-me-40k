import { useEffect, useReducer, useState } from 'react';
import type { ArmyChoice } from './factions';
import { activeSide, newGame, sessionReduce, type Session } from './game/engine';
import { other, type Action, type Points, type Side } from './game/types';
import { loadRotate, loadSession, saveRotate, saveSession } from './storage';
import { useWakeLock } from './useWakeLock';
import { Half } from './components/Half';
import { Rail } from './components/Rail';
import { Opposite } from './components/Opposite';
import { Setup } from './components/Setup';
import { GameOver } from './components/GameOver';

type Msg = { type: 'load'; session: Session } | Action | { type: 'undo' };

function appReduce(sess: Session | null, m: Msg): Session | null {
  if (m.type === 'load') return m.session;
  if (!sess) return sess;
  return sessionReduce(sess, m);
}

/** Ab dieser Größe gilt das Gerät als Kommandotisch (Tablet quer zwischen beiden Spielern). Darunter: Handy-Ansicht. Muss zu styles.css passen. */
const WIDE = '(min-width: 821px) and (min-height: 520px)';
function useNarrow() {
  const [narrow, setNarrow] = useState(() => !matchMedia(WIDE).matches);
  useEffect(() => {
    const mq = matchMedia(WIDE);
    const on = () => setNarrow(!mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return narrow;
}

export function App() {
  const [saved] = useState(loadSession);
  const [sess, dispatch] = useReducer(appReduce, null);
  const [showSetup, setShowSetup] = useState(true);
  const [menu, setMenu] = useState(false);
  /** Hat der wartende Spieler die Ansicht zu sich geholt? Gilt nur für den Schritt, in dem er es getan hat. */
  const [peek, setPeek] = useState<string | null>(null);
  const narrow = useNarrow();
  const [rot, setRot] = useState(() => loadRotate(matchMedia(WIDE).matches));

  useEffect(() => { if (sess) saveSession(sess); }, [sess]);
  useEffect(() => saveRotate(rot), [rot]);
  const playing = !!sess && !showSetup && !sess.present.over;
  useWakeLock(playing);

  const start = (o: { pts: Points; first: Side; missionId: string; armies: Record<Side, ArmyChoice> }) => {
    dispatch({ type: 'load', session: { present: newGame(o), past: [] } });
    setShowSetup(false);
  };

  if (showSetup || !sess) {
    return (
      <Setup
        saved={sess?.present ?? saved?.present ?? null}
        onResume={() => { if (!sess && saved) dispatch({ type: 'load', session: saved }); setShowSetup(false); }}
        onStart={start}
      />
    );
  }

  const g = sess.present;
  const act = (a: Action) => dispatch(a);
  const auto = activeSide(g);
  const ctx = `${g.round}-${g.ti}-${g.phase}-${g.step}-${auto}`;
  const view: Side = peek === ctx ? other(auto) : auto;
  const flip = rot && !narrow;
  const swap = () => setPeek(peek === ctx ? null : ctx);
  return (
    <div id="stage" className={`${flip ? 'flip' : ''} ${flip && view === 'red' ? 'up' : ''}`}>
      <div id="app">
        <Opposite game={g} side={other(view)} active={auto} flip={flip} onTake={swap} />
        <Half key={view} game={g} side={view} dispatch={act} />
        <Rail
          game={g}
          view={view}
          flip={rot}
          canUndo={sess.past.length > 0}
          onNext={() => dispatch({ type: 'next' })}
          onUndo={() => dispatch({ type: 'undo' })}
          onRotate={() => setRot(!rot)}
          onMenu={() => setMenu(true)}
        />
      </div>
      {g.over && <GameOver game={g} dispatch={act} onUndo={() => dispatch({ type: 'undo' })} onNew={() => setShowSetup(true)} />}
      {menu && (
        <div className="overlay dim" role="dialog" aria-label="Menü" onClick={(e) => { if (e.target === e.currentTarget) setMenu(false); }}>
          <div className="in narrowin">
            <h2>Menü</h2>
            <p className="small">Die Partie wird nach jedem Schritt automatisch gespeichert.</p>
            <button className="btn" onClick={() => { setMenu(false); setShowSetup(true); }}>Partie beenden und neu beginnen</button>
            <button className="btn pri" onClick={() => setMenu(false)}>Weiterspielen</button>
          </div>
        </div>
      )}
    </div>
  );
}
