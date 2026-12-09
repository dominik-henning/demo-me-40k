/**
 * Schnittstelle für Missionen.
 * Eine Mission beschreibt, was die Core Rules offen lassen: Spielfeld, Aufstellung,
 * Missionsziele und Siegpunktwertung. Die App zeigt Wertungen zum passenden Zeitpunkt an;
 * Siegpunkte tragen die Spieler selbst ein.
 */
export type ScoringTiming =
  | 'endOfCommandPhase' // Ende der Kommandophase (08.05)
  | 'endOfTurn' // Ende eines Spielerzugs (07.02)
  | 'endOfBattleRound' // Ende einer Runde, nach beiden Zügen (07.03)
  | 'endOfBattle'; // nach der letzten Runde

export interface ScoringRule {
  id: string;
  timing: ScoringTiming;
  /** activePlayer = nur der Spieler am Zug, bothPlayers = beide */
  who: 'activePlayer' | 'bothPlayers';
  /** erste Runde, ab der gewertet wird (Standard 1) */
  fromRound?: number;
  /** letzte Runde, in der gewertet wird (Standard: alle) */
  toRound?: number;
  /** kurzer Text, was gewertet wird, z. B. "1 Siegpunkt pro gehaltenem Missionsziel" */
  text: string;
}

export interface MissionRule {
  title: string;
  text: string;
}

export interface Mission {
  id: string;
  name: string;
  summary: string;
  /** Anzahl der Runden (Core Rules: normalerweise 5) */
  battleRounds: number;
  /** Optional: Hinweise für die Vorbereitung (Spielfeld, Gelände, Ziele, Aufstellung) */
  battlefield?: string;
  deployment?: string;
  objectives?: string;
  scoring: ScoringRule[];
  rules?: MissionRule[];
  /** true, wenn es sich um eine selbst ausgedachte Beispielmission handelt */
  example?: boolean;
}
