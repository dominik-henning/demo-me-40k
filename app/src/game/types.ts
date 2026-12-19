import type { FactionStratKey } from '../factions/types';

export type Side = 'teal' | 'red';
export const SIDES: Side[] = ['teal', 'red'];
export const other = (s: Side): Side => (s === 'teal' ? 'red' : 'teal');

export type Phase = 'pre' | 'command' | 'movement' | 'shooting' | 'charge' | 'fight' | 'end';
export const BATTLE_PHASES: Exclude<Phase, 'pre'>[] = ['command', 'movement', 'shooting', 'charge', 'fight', 'end'];

export type CoreStratKey =
  | 'reroll' | 'epic' | 'brave' | 'expl' | 'crush'
  | 'ingress' | 'overwatch' | 'smoke' | 'heroic' | 'counter';
export type StratKey = CoreStratKey | FactionStratKey;

export type HelpId =
  | 'halfstr' | 'fallback' | 'terrain' | 'disembark' | 'reserve'
  | 'shoottype' | 'sight' | 'alloc' | 'objective';

export type Points = 1000 | 2000;

export interface SideState {
  cp: number;
  vp: number;
  obj: number;
  /** Stratagems, die dieser Spieler in der laufenden Phase schon eingesetzt hat (Regel 15.01). */
  used: Partial<Record<StratKey, true>>;
  /** Insane Bravery ist nur einmal pro Schlacht erlaubt (15.04). */
  braveUsed: boolean;
  /** Fraktion ('' = nur allgemeine Stratagems) und ihre Kontingente */
  faction: string;
  detachments: string[];
  /** Aktive Armeefähigkeiten (z. B. Harbingers of Dread): id → Runde der Wahl */
  powers: Record<string, number>;
  /** Zusatz-CP zu Beginn der Runde: letzte Runde, in der nachgefragt und geantwortet wurde; off = nicht mehr fragen */
  roundCp: { round: number; off: boolean };
  moved: number;
  shot: number;
}

export interface FightState {
  picker: Side;
  stage: 'ff' | 'rest';
  ffDone: Partial<Record<Side, true>>;
  done: Partial<Record<Side, true>>;
  /** Spieler, dem gerade Counteroffensive angeboten wird. */
  counter: Side | null;
}

export interface GameState {
  v: 1;
  pts: Points;
  missionId: string;
  battleRounds: number;
  first: Side;
  round: number;
  turn: Side;
  /** 0 = Zug des ersten Spielers, 1 = Zug des zweiten Spielers in dieser Runde */
  ti: 0 | 1;
  phase: Phase;
  step: number;
  sides: Record<Side, SideState>;
  fight: FightState | null;
  log: string;
  flash: Partial<Record<Side, string>>;
  over: boolean;
}

export interface StepDef {
  id: string;
  who: 'act' | 'opp' | 'both';
  title: string;
  ref: string;
  /** Reaktionsfrage an den wartenden Spieler mit diesen Stratagems */
  ask?: StratKey[];
  fight?: true;
  /** Beginn der Schlachtrunde: Armeefähigkeiten wählen */
  round?: true;
  strat?: StratKey[];
  help?: HelpId[];
}

export type Action =
  | { type: 'next' }
  | { type: 'adjust'; side: Side; key: 'cp' | 'vp' | 'obj'; delta: number }
  | { type: 'count'; side: Side; key: 'moved' | 'shot' }
  | { type: 'roundCp'; side: Side; yes: boolean }
  | { type: 'strat'; side: Side; k: StratKey; extra?: number }
  | { type: 'power'; side: Side; id: string }
  | { type: 'fight'; side: Side; act: 'hit' | 'none' | 'co' | 'nco'; k?: StratKey };
