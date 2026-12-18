import type { ReactNode } from 'react';
import type { GameState, Side } from '../game/types';
import { other } from '../game/types';
import { getMission, scoringAt } from '../missions';
import type { ScoringRule } from '../missions/types';
import { CoverHelper } from '../components/CoverHelper';

export interface StepProps {
  game: GameState;
  side: Side;
  onCount: (key: 'moved' | 'shot') => void;
}

const NAME: Record<Side, string> = { teal: 'Türkis', red: 'Rot' };

function MissionBox({ rules, title }: { rules: ScoringRule[]; title: string }) {
  if (!rules.length) return null;
  return (
    <div className="note">
      <b>{title}</b>
      <ul>{rules.map((r) => <li key={r.id}>{r.text}</li>)}</ul>
      <span className="ref">Tragt die Punkte links bei „Siegpunkte“ ein.</span>
    </div>
  );
}

function Counter({ label, value, onAdd }: { label: string; value: number; onAdd: () => void }) {
  return (
    <div className="cnt">
      {label}: <b>{value}</b>
      <button className="btn" onClick={onAdd}>+1 Einheit fertig</button>
    </div>
  );
}

const firstThenOther = (g: GameState, side: Side) =>
  side === g.turn ? 'Du zuerst, dann der Gegner' : 'Erst der Spieler am Zug, dann du';

export const STEP_BODY: Record<string, (p: StepProps) => ReactNode> = {
  'pre-field': ({ game }) => {
    const m = getMission(game.missionId);
    return (
      <>
        <p>Eure Mission legt Spielfeldgröße, Gelände, Missionsziele und Aufstellungszonen fest. Stellt das Gelände so auf, wie sie es vorgibt, sonst einigt euch.</p>
        {m.battlefield && <p className="note"><b>{m.name}:</b> {m.battlefield}</p>}
        {m.objectives && <p className="note">{m.objectives}</p>}
        <div className="tbl">
          <span><b>Offen</b> – Krater, Stacheldraht, Trümmer: kaum Schutz</span><b />
          <span><b>Leicht</b> – Barrikaden, niedrige Mauern: kann Deckung geben</span><b />
          <span><b>Dicht</b> – Ruinen, Gebäude, Wälder: blockiert Sicht und große Modelle</span><b />
        </div>
        <p className="ref">Tipp: Zu wenig dichtes Gelände bevorzugt Armeen, die viel schießen. Lasst großen Modellen genug Platz.</p>
      </>
    );
  },
  'pre-armies': ({ game }) => (
    <ul>
      <li><b>Anführer anschließen:</b> Einheiten mit Leader oder Support an eine erlaubte Leibwache hängen (je höchstens einer). Danach gilt das als eine Einheit.</li>
      <li><b>Transporter:</b> Einheiten dürfen schon eingestiegen beginnen.</li>
      <li><b>Reserven:</b> höchstens die Hälfte eurer Punkte, also bis <b>{game.pts / 2} Punkte</b>, inklusive transportierter Einheiten. AIRCRAFT müssen in die Reserve.</li>
    </ul>
  ),
  'pre-deploy': ({ game }) => {
    const m = getMission(game.missionId);
    return (
      <>
        <p>Stellt eure Einheiten in euren Aufstellungszonen auf, wie die Mission es vorgibt.</p>
        {m.deployment && <p className="note">{m.deployment}</p>}
        <ul>
          <li><b>Infiltrators</b> dürfen überall stehen, mehr als 8" von der gegnerischen Zone und allen Gegnern.</li>
          <li>Merkt euch, wie viele Modelle jede Einheit jetzt hat: Das ist ihre Startstärke für „halbe Stärke“.</li>
        </ul>
      </>
    );
  },
  'pre-scouts': ({ game }) => {
    const m = getMission(game.missionId);
    return (
      <>
        <ul>
          <li><b>Scouts X":</b> Einheit aus der Reserve in der eigenen Zone aufstellen oder bis X" bewegen; danach mehr als 8" von allen Gegnern. Danach darf sie nicht in einen Transporter einsteigen.</li>
          <li>Andere Fähigkeiten „vor der Schlacht“ jetzt nutzen.</li>
        </ul>
        {m.rules?.map((r) => <p className="note" key={r.title}><b>{r.title}:</b> {r.text}</p>)}
        <p><b>{NAME[game.first]}</b> hat in jeder Runde den ersten Zug. Die Schlacht dauert {game.battleRounds} Runden.</p>
      </>
    );
  },
  'cmd-shock': () => (
    <>
      <p>Beide Spieler haben gerade <b>1 Kommandopunkt</b> bekommen.</p>
      <p>Teste jetzt jede deiner Einheiten, die <b>schon geschockt</b> ist oder <b>auf bzw. unter halber Stärke</b> steht: 2W6 würfeln, mindestens den Ld-Wert schaffen.</p>
      <ul>
        <li>Bestanden: Die Einheit ist (wieder) normal.</li>
        <li>Nicht bestanden: OC wird „–“, keine Stratagems auf sie, keine Actions.</li>
      </ul>
    </>
  ),
  'cmd-abilities': ({ game }) => {
    const m = getMission(game.missionId);
    return (
      <>
        <p>Nutze jetzt Fähigkeiten deiner Einheiten, die „in der Kommandophase“ wirken. Prüft danach, ob eure Mission am Ende der Kommandophase etwas wertet.</p>
        <MissionBox title="Missionswertung jetzt" rules={scoringAt(m, 'endOfCommandPhase', game.round)} />
      </>
    );
  },
  'mv-move': ({ game, side, onCount }) => {
    const R = game.round;
    return (
      <>
        <p>Wähle jede deiner Einheiten <b>einmal</b>:</p>
        <ul>
          <li><b>Normal:</b> bis zum M-Wert.</li>
          <li><b>Vorstoß (Advance):</b> M + W6. Danach kein Angriff, nur Sturmwaffen.</li>
          <li><b>Zurückweichen:</b> nur aus dem Nahkampf. Danach kein Schießen, kein Angriff.</li>
          <li><b>Stehen bleiben.</b></li>
        </ul>
        {R >= 2 && (
          <p className="note">
            Reserven dürfen jetzt ankommen: ≤ 6" vom Spielfeldrand, mehr als 8" von Gegnern{R < 3 && ', nicht in der gegnerischen Aufstellungszone'}.
            {R === 3 && <> <b>Letzte Chance:</b> Was am Ende dieser Runde noch in der Reserve ist, gilt als zerstört.</>}
          </p>
        )}
        <p className="ref">Nach jeder Bewegung: jedes Modell ≤ 2" zu einem und ≤ 9" zu allen Modellen seiner Einheit.</p>
        <Counter label="Einheiten bewegt" value={game.sides[side].moved} onAdd={() => onCount('moved')} />
      </>
    );
  },
  'mv-react': ({ game }) => (
    <p>Der Gegner hat seine Bewegungsphase beendet. Du darfst jetzt mit Feuerschutz auf eine seiner Einheiten schießen{game.round >= 2 && ' oder eine Einheit aus der Reserve holen'}.</p>
  ),
  'sh-smoke': () => <p>Gleich schießt der Gegner. Hast du eine Einheit mit dem Keyword SMOKE, kann sie jetzt Deckung schaffen.</p>,
  'sh-shoot': ({ game, side, onCount }) => (
    <>
      <p>Wähle eine Einheit, dann Ziele. Ziele müssen <b>sichtbar</b>, <b>in Reichweite</b> und <b>nicht im Nahkampf</b> sein.</p>
      <div className="seq"><span>Treffen</span><span>Verwunden</span><span>Retten</span><span>Schaden</span></div>
      <ul>
        <li><b>Treffen:</b> ≥ BS. Eine 1 verfehlt immer, eine 6 ist kritisch.</li>
        <li><b>Deckung</b> beim Ziel: BS 1 schlechter.</li>
        <li><b>Verwunden:</b> siehe Tabelle. Eine 6 ist kritisch.</li>
        <li><b>Retten:</b> Wurf + AP ≥ Sv oder ≥ unverwundbarer Rettungswurf. Eine 1 scheitert immer.</li>
      </ul>
      <div className="tbl">
        <span>Stärke mindestens doppelter Widerstand</span><b>2+</b>
        <span>Stärke größer</span><b>3+</b>
        <span>gleich</span><b>4+</b>
        <span>Stärke kleiner</span><b>5+</b>
        <span>Stärke höchstens halber Widerstand</span><b>6+</b>
      </div>
      <CoverHelper />
      <Counter label="Einheiten fertig" value={game.sides[side].shot} onAdd={() => onCount('shot')} />
    </>
  ),
  'ch-start': () => <p>Gleich sagt der Gegner seine Angriffe an. Du darfst jetzt noch reagieren.</p>,
  'ch-charge': () => (
    <>
      <p>Eine Einheit darf angreifen, wenn ein Gegner <b>≤ 12"</b> entfernt ist und sie diesen Zug <b>keinen Vorstoß</b> gemacht hat und <b>nicht zurückgewichen</b> ist.</p>
      <ul>
        <li>Erst <b>2W6</b> würfeln: so viele Zoll darf sie laufen. Dann Ziele wählen, die innerhalb dieser Distanz und ≤ 12" entfernt sind.</li>
        <li>Am Ende muss sie in <b>2"</b> Nahkampfreichweite aller Ziele stehen, sonst ist der Angriff gescheitert.</li>
        <li>Wer angegriffen hat, schlägt im Nahkampf zuerst zu.</li>
        <li>Gerade aus der Reserve angekommene Einheiten dürfen angreifen. AIRCRAFT greifen nicht an; nur Einheiten mit FLY dürfen AIRCRAFT angreifen.</li>
      </ul>
    </>
  ),
  'ch-heroic': () => <p>Die Angriffsphase des Gegners ist vorbei. Steht eine deiner Einheiten ≤ 12" von einem Gegner und ist nicht im Nahkampf, darf sie jetzt selbst angreifen.</p>,
  'ft-pile': ({ game, side }) => (
    <p>{firstThenOther(game, side)}: Jede Einheit im Nahkampf oder die angegriffen hat, darf bis zu <b>3"</b> näher an den nächsten Gegner (Pile-in). Modelle in Basekontakt bleiben stehen.</p>
  ),
  'ft-cons': ({ game, side }) => (
    <>
      <p>{firstThenOther(game, side)}: Jede Einheit, die kämpfen durfte, rückt bis zu <b>3"</b> nach:</p>
      <ul>
        <li>noch im Nahkampf: näher an den nächsten Gegner (Gegner im Nahkampf mit ihr, die noch nicht gekämpft haben, schlagen jetzt zu),</li>
        <li>sonst Gegner ≤ 3": in den Nahkampf mit ihm (er darf zurückschlagen, falls er noch nicht gekämpft hat),</li>
        <li>sonst Missionsziel ≤ 3": in dessen Reichweite, ohne in den Nahkampf zu geraten.</li>
      </ul>
    </>
  ),
  'end-turn': ({ game }) => {
    const m = getMission(game.missionId);
    return (
      <>
        <ul>
          <li><b>Kohärenz prüfen:</b> Einheiten, deren Modelle zu weit auseinander stehen, verlieren Modelle, bis es wieder passt. Diese gelten als zerstört, lösen aber keine „wenn zerstört“-Regeln aus.</li>
          <li><b>Actions:</b> Laufende Actions werden abgeschlossen, wenn die Mission es so vorgibt.</li>
          <li><b>AIRCRAFT von {NAME[other(game.turn)]}</b> auf dem Spielfeld kehren jetzt in die Reserve zurück.</li>
          <li><b>Mission werten:</b> Ziele und Siegpunkte links eintragen.</li>
        </ul>
        <MissionBox title="Missionswertung am Zugende" rules={scoringAt(m, 'endOfTurn', game.round)} />
        {game.ti === 1 && <MissionBox title="Missionswertung am Rundenende" rules={scoringAt(m, 'endOfBattleRound', game.round)} />}
        {game.round === 3 && game.ti === 1 && (
          <p className="note"><b>Ende von Runde 3:</b> Alle Einheiten, die noch in der Reserve sind, gelten jetzt als zerstört. Ausnahmen: Einheiten in Transportern, die schon angekommen sind, und Einheiten, die erst während des Spiels in die Reserve zurückversetzt wurden.</p>
        )}
      </>
    );
  },
};
