import { useState } from 'react';
import { HELP_NAMES, HELP_TREES } from '../content/helpers';
import type { HelpId } from '../game/types';

/** Knöpfe für die Entscheidungshilfen eines Schritts und die geöffnete Hilfe. */
export function HelpPanel({ ids }: { ids: HelpId[] }) {
  const [open, setOpen] = useState<{ id: HelpId; path: string[] } | null>(null);
  const tree = open ? HELP_TREES[open.id] : null;
  const last = open && tree ? tree.n[open.path[open.path.length - 1]] : null;

  return (
    <>
      <div className="helps">
        <span>Hilfen:</span>
        {ids.map((id) => (
          <button key={id} className={open?.id === id ? 'on' : ''} aria-pressed={open?.id === id}
            onClick={() => setOpen(open?.id === id ? null : { id, path: ['s'] })}>
            {HELP_NAMES[id]}
          </button>
        ))}
      </div>
      {open && tree && last && (
        <div className="cov">
          <h3 className="covh">{tree.t}</h3>
          {open.path.slice(0, -1).map((nid, i) => {
            const nd = tree.n[nid];
            const chosen = nd.o?.find((o) => o[1] === open.path[i + 1]);
            return <p className="done" key={nid + i}>{nd.q} <b>{chosen?.[0]}</b></p>;
          })}
          {last.q ? (
            <>
              <div className="q">{last.q}</div>
              <div className="acts">
                {last.o?.map(([label, to]) => (
                  <button key={to} className="btn pc" onClick={() => setOpen({ ...open, path: [...open.path, to] })}>{label}</button>
                ))}
              </div>
            </>
          ) : (
            <div className="verdict"><span>{last.r}</span></div>
          )}
          {tree.foot && <p className="ref">{tree.foot}</p>}
          <div className="acts">
            {open.path.length > 1 && <button className="btn" onClick={() => setOpen({ ...open, path: open.path.slice(0, -1) })}>Zurück</button>}
            {last.r && <button className="btn" onClick={() => setOpen({ ...open, path: ['s'] })}>Nochmal von vorn</button>}
            <button className="btn" onClick={() => setOpen(null)}>Schließen</button>
          </div>
          <span className="ref">Regeln {tree.ref}</span>
        </div>
      )}
    </>
  );
}
