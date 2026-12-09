import type { Mission, ScoringRule, ScoringTiming } from './types';

/**
 * Hier werden Missionen registriert. Neue Mission: Objekt nach dem Muster unten anlegen
 * und in MISSIONS eintragen. Format siehe ./types.ts und ./README.md.
 */
const freePlay: Mission = {
  id: 'freies-spiel',
  name: 'Freies Spiel',
  summary: 'Ihr spielt eine Mission eurer Wahl (z. B. aus dem Missionsdeck) und tragt Siegpunkte selbst ein.',
  battleRounds: 5,
  scoring: [],
};

const practice: Mission = {
  id: 'uebungsmission',
  name: 'Übungsmission (Beispiel)',
  summary: 'Selbst ausgedachte Beispielmission, die das Datenformat zeigt – keine offizielle Mission.',
  battleRounds: 5,
  example: true,
  battlefield: 'Spielfeld etwa 44" × 60". Fünf Missionsziele: eines in der Mitte, je eines in jeder Spielfeldhälfte, und je eines 6" vor jeder Aufstellungszone.',
  deployment: 'Jeder Spieler stellt in einem 12" tiefen Streifen an seiner langen Spielfeldkante auf. Abwechselnd je eine Einheit, beginnend mit dem Spieler, der nicht den ersten Zug hat.',
  objectives: 'Liegt ein Ziel in einer Geländefläche, ist die ganze Fläche das Ziel; sonst ein 40-mm-Marker.',
  scoring: [
    { id: 'hold', timing: 'endOfCommandPhase', who: 'activePlayer', fromRound: 2, text: 'Je 1 Siegpunkt pro Missionsziel, das du kontrollierst (höchstens 3).' },
    { id: 'centre', timing: 'endOfTurn', who: 'activePlayer', fromRound: 2, text: '1 Siegpunkt, wenn du das mittlere Missionsziel kontrollierst.' },
    { id: 'final', timing: 'endOfBattle', who: 'bothPlayers', text: '2 Siegpunkte für jeden Spieler, der am Ende mehr Missionsziele kontrolliert als der Gegner.' },
  ],
  rules: [{ title: 'Kein Sudden Death', text: 'Wird eine Armee vollständig zerstört, spielt der andere Spieler seine Züge bis Runde 5 weiter und wertet normal.' }],
};

export const MISSIONS: Mission[] = [freePlay, practice];

export const getMission = (id: string): Mission => MISSIONS.find((m) => m.id === id) ?? freePlay;

export function scoringAt(m: Mission, timing: ScoringTiming, round: number): ScoringRule[] {
  return m.scoring.filter((r) => r.timing === timing && round >= (r.fromRound ?? 1) && round <= (r.toRound ?? Infinity));
}
