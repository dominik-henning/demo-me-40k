import { useState } from 'react';

interface Q { k: 'sl' | 'ig' | 'st' | 'a' | 'b'; q: string; h?: string; yes: 'cover' | 'no'; no?: 'no' }

/** Deckungsregel 13.08 mit Ignores Cover (24.18), Stealth (24.33), Smokescreen (15.10), Indirect Fire (10.07). */
const QUESTIONS: Q[] = [
  { k: 'sl', q: 'Hat das Ziel die Fähigkeit Stealth?', h: 'Stealth gibt immer Deckung, auch gegen [IGNORES COVER].', yes: 'cover' },
  { k: 'ig', q: 'Hat die Waffe die Fähigkeit [IGNORES COVER]?', yes: 'no' },
  { k: 'st', q: 'Liegt das Ziel in einer Rauchwand (Smokescreen) oder schießt du indirekt ([INDIRECT FIRE])?', yes: 'cover' },
  { k: 'a', q: 'Ist jedes Modell des Ziels INFANTRY, BEASTS oder SWARM und steht innerhalb einer Geländefläche?', h: 'Innerhalb heißt: auf der Base bzw. Fläche des Geländes. Ein einziges Modell außerhalb reicht, dann weiter zur nächsten Frage.', yes: 'cover' },
  { k: 'b', q: 'Und jedes Modell, auf das das nicht zutrifft: Ist es für den Schützen nicht vollständig sichtbar, weil Gelände oder eine verdeckende Geländefläche dazwischen liegt?', h: 'Vollständig sichtbar heißt: jeder Teil, der dem Schützen zugewandt ist, ist zu sehen. Schaut vom Schützen aus auf Augenhöhe der Modelle.', yes: 'cover', no: 'no' },
];

type Answers = Partial<Record<Q['k'], boolean>>;

function result(a: Answers): 'cover' | 'no' | null {
  for (const x of QUESTIONS) {
    const v = a[x.k];
    if (v === undefined) return null;
    if (v) return x.yes;
    if (x.no) return x.no;
  }
  return null;
}

export function CoverHelper() {
  const [open, setOpen] = useState(false);
  const [a, setA] = useState<Answers>({});
  const [bs, setBs] = useState(3);
  const [plunge, setPlunge] = useState(false);

  if (!open) {
    return (
      <button className="btn pc" onClick={() => { setA({}); setOpen(true); }}>
        Deckung prüfen<small>Bis zu 5 kurze Fragen pro Ziel, danach der fertige BS-Wert</small>
      </button>
    );
  }
  const res = result(a);
  const nextQ = QUESTIONS.find((x) => a[x.k] === undefined);
  const cover = res === 'cover';
  const mod = (cover ? 1 : 0) - (plunge ? 1 : 0);
  const final = bs + mod;

  return (
    <div className="cov">
      <h3 className="covh">Hat das Ziel Deckung?</h3>
      <p className="note small">Vorab: Kannst du das Ziel überhaupt sehen? Infanterie in leichtem oder dichtem Gelände, die diesen und den letzten Zug nicht geschossen hat, ist versteckt und nur bis 15" Entfernung sichtbar – bis 12", wenn dichtes Gelände sie teilweise verdeckt (13.09, 13.11.01).</p>
      {QUESTIONS.filter((x) => a[x.k] !== undefined).map((x) => (
        <p className="done" key={x.k}>{x.q} <b>{a[x.k] ? 'Ja' : 'Nein'}</b></p>
      ))}
      {!res && nextQ && (
        <>
          <div className="q">{nextQ.q}{nextQ.h && <small>{nextQ.h}</small>}</div>
          <div className="acts">
            <button className="btn pc" onClick={() => setA({ ...a, [nextQ.k]: true })}>Ja</button>
            <button className="btn" onClick={() => setA({ ...a, [nextQ.k]: false })}>Nein</button>
          </div>
        </>
      )}
      {res && (
        <>
          <div className="verdict"><b>{cover ? 'Deckung' : 'Keine Deckung'}</b><span>{cover ? 'Die BS jeder Attacke auf dieses Ziel wird um 1 schlechter.' : 'Der Schütze trifft mit seiner normalen BS.'}</span></div>
          <div className="q">BS der Waffe</div>
          <div className="chips">
            {[2, 3, 4, 5, 6].map((v) => (
              <button key={v} className={bs === v ? 'on' : ''} onClick={() => setBs(v)}>{v}+</button>
            ))}
          </div>
          <label className="tg">
            <input type="checkbox" checked={plunge} onChange={(e) => setPlunge(e.target.checked)} />
            <span>Schuss von oben (Plunging Fire): Der Schütze steht auf Gelände, das mindestens 3" hoch ist, oder ist TOWERING und das Ziel ist höchstens 12" entfernt. Mindestens ein Modell des Ziels steht auf Bodenniveau. BS 1 besser.</span>
          </label>
          <div className="verdict">
            <b>{final > 6 ? 'nur 6' : `${final}+`}</b>
            <span>
              {final > 6 ? 'Nur eine unmodifizierte 6 trifft – sie ist immer ein kritischer Treffer.' : 'trifft. Eine 1 verfehlt immer, eine 6 trifft immer.'}
              {mod === 0 && cover && ' Deckung und Schuss von oben heben sich auf.'}
            </span>
          </div>
          <div className="acts">
            <button className="btn" onClick={() => { setA({}); setPlunge(false); }}>Nächstes Ziel prüfen</button>
            <button className="btn" onClick={() => setOpen(false)}>Schließen</button>
          </div>
        </>
      )}
      <span className="ref">Regeln 13.08–13.10, 22.05, 24.18, 24.33</span>
    </div>
  );
}
