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

/** Armeeregel mit festem Zeitpunkt, z. B. ein Ka’tah. Kostet keine CP und darf von mehreren Einheiten genutzt werden. */
export interface TimedRule {
  /** Eindeutig innerhalb der Fraktion */
  id: string;
  name: string;
  at: Partial<Record<BattlePhase, Turn>>;
  /** Schritte, in denen die App daran erinnert. */
  steps: string[];
  /** Auslöser und Wirkung in eigenen Worten. */
  text: string;
  /** Muss im Zug des Gegners angesagt werden: Kurzform als Hinweis für den Spieler am Zug. */
  cue?: string;
}

export interface ArmyRules {
  /** Regeln, die Einheiten zu einem bestimmten Zeitpunkt einsetzen. */
  timed: {
    title: string;
    /** Grundregel zum Nachschlagen */
    name: string;
    text: string;
    /** Erinnerung zu Beginn der eigenen Kommandophase */
    refresh: string;
    rules: TimedRule[];
  };
  /** Regeln, die dauernd gelten: nur zum Nachschlagen. */
  passive: { name: string; text: string }[];
  /** Möglicher Zusatz-CP zu Beginn jeder Schlachtrunde. Die App kennt die Armee nicht und fragt deshalb nach. */
  roundCp?: { name: string; question: string };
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
  /** Verstärkt eine Armeeregel mit Zeitpunkt (z. B. Favoured Ka’tah). rule = TimedRule.id */
  boost?: { rule: string; text: string };
}

export interface Faction {
  id: string;
  name: string;
  rules?: RuleNote[];
  /** Hinweis zu Beginn jeder Schlachtrunde */
  roundStart?: string;
  powers?: Powers;
  army?: ArmyRules;
  detachments: Detachment[];
}
