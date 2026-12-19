import { useState } from 'react';
import { REFERENCE } from '../content/reference';

export function Reference({ own }: { own: [title: string, ref: string, text: string][] }) {
  const [q, setQ] = useState('');
  const needle = q.trim().toLowerCase();
  const hits = [...own, ...REFERENCE].filter(([t, , x]) => !needle || `${t} ${x}`.toLowerCase().includes(needle));
  return (
    <div className="refs">
      <input type="search" value={q} onChange={(e) => setQ(e.target.value)}
        placeholder="Regel suchen, z. B. Blast oder Transporter" aria-label="Regeln durchsuchen" />
      {hits.map(([t, r, x]) => (
        <div className="ri" key={t}><b>{t}</b>{x} <small>({r})</small></div>
      ))}
      {!hits.length && <p className="ref">Nichts gefunden. Versucht einen anderen Begriff oder schaut im Regelbuch nach.</p>}
    </div>
  );
}
