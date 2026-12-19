import type { Phase } from '../game/types';

export type FactionStratKey = `f:${string}`;
export type BattlePhase = Exclude<Phase, 'pre' | 'end'>;
/** own = eigener Zug, opp = Zug des Gegners, any = beide */
export type Turn = 'own' | 'opp' | 'any';

export interface FactionStratagem {
  /** Eindeutig über alle Fraktionen, Form "f:<fraktion>:<kontingent>:<name>" */
  key: FactionStratKey;
  name: string;
  cp: number;
  /** In welcher Phase und in wessen Zug es eingesetzt werden darf. */
  at: Partial<Record<BattlePhase, Turn>>;
  /** Auslöser und Wirkung in eigenen Worten. */
  text: string;
  /** Schritte, in denen die App es von sich aus anbietet. Ohne Angabe: in jedem Schritt der Phase. */
  steps?: string[];
  /** Reaktion mitten in der Aktion des Gegners: Kurzform des Auslösers als Hinweis für den Spieler am Zug. */
  react?: string;
  /** Wird wie Counteroffensive angeboten, nachdem ein Gegner zugeschlagen hat. */
  afterEnemyFought?: true;
  /** Unter dieser Bedingung kostet es 0 CP; die App bietet dann beides an. */
  freeIf?: string;
}

/** Erinnerung an eine Armee- oder Kontingentregel. */
export interface RuleNote {
  title: string;
  /** Schritt-id → in wessen Zug erinnert wird (aus Sicht des Besitzers) */
  at: Record<string, Turn>;
  text: string;
  /** Fassung für den Gegner, wenn die Regel ihn betrifft */
  foe?: string;
}

/** Armeefähigkeiten, die zu Beginn bestimmter Runden dazukommen (z. B. Harbingers of Dread). */
export interface Powers {
  title: string;
  rounds: number[];
  intro: string;
  /** Von Anfang an aktiv */
  base: RuleNote;
  /** Reihenfolge = Nummer auf dem W6 */
  list: (RuleNote & { id: string })[];
}

export interface Detachment {
  id: string;
  name: string;
  /** Detachment Points (25.03) */
  dp: number;
  /** Merkmal „Unique: …“: höchstens ein Kontingent mit demselben Merkmal pro Armee */
  unique?: string;
  rules?: RuleNote[];
  /** Alle Powers der Fraktion sind ab Runde 1 aktiv (Paragons of Terror). */
  allPowers?: true;
  stratagems: FactionStratagem[];
}

export interface Faction {
  id: string;
  name: string;
  rules?: RuleNote[];
  /** Hinweis zu Beginn jeder Schlachtrunde */
  roundStart?: string;
  powers?: Powers;
  detachments: Detachment[];
}
