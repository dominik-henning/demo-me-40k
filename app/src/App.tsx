import { useEffect, useReducer, useState } from 'react';
import { newGame, sessionReduce, type Session } from './game/engine';
import type { Action, Points, Side } from './game/types';
import { loadRotate, loadSession, saveRotate, saveSession } from './storage';
import { useWakeLock } from './useWakeLock';
import { Half } from './components/Half';
import { Rail } from './components/Rail';
import { Setup } from './components/Setup';
import { GameOver } from './components/GameOver';

type Msg = { type: 'load'; session: Session } | Action | { type: 'undo' };

function appReduce(sess: Session | null, m: Msg): Session | null {
  if (m.type === 'load') return m.session;
  if (!sess) return sess;
  return sessionReduce(sess, m);
}

const NARROW = '(max-width: 820px)';
function useNarrow() {
  const [narrow, setNarrow] = useState(() => matchMedia(NARROW).matches);
  useEffect(() => {
    const mq = matchMedia(NARROW);
    const on = () => setNarrow(mq.matches);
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
  const narrow = useNarrow();
  const [rot, setRot] = useState(() => loadRotate(!matchMedia(NARROW).matches));

  useEffect(() => { if (sess) saveSession(sess); }, [sess]);
  useEffect(() => saveRotate(rot), [rot]);
  const playing = !!sess && !showSetup && !sess.present.over;
  useWakeLock(playing);

  const start = (o: { pts: Points; first: Side; missionId: string }) => {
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
  return (
    <>
      <div id="app" className={rot && !narrow ? 'rot' : ''}>
        <Half game={g} side="red" narrow={narrow} dispatch={act} />
        <Rail
          game={g}
          canUndo={sess.past.length > 0}
          onNext={() => dispatch({ type: 'next' })}
          onUndo={() => dispatch({ type: 'undo' })}
          onRotate={() => setRot(!rot)}
          onMenu={() => setMenu(true)}
        />
        <Half game={g} side="teal" narrow={narrow} dispatch={act} />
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
    </>
  );
}
