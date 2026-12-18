import { chosenDetachments, factionStrat, NO_ARMY, type ArmyChoice } from '../factions';
import type { FactionStratagem, FactionStratKey } from '../factions/types';
import { isFactionKey, strat } from './stratagems';
import { getMission } from '../missions';
import {
  BATTLE_PHASES, other, SIDES,
  type Action, type GameState, type Phase, type Points, type Side, type SideState, type StepDef, type StratKey,
} from './types';

export const PHASE_NAME: Record<Phase, string> = {
  pre: 'Vorbereitung', command: 'Kommando', movement: 'Bewegung', shooting: 'Schießen',
  charge: 'Angriff', fight: 'Nahkampf', end: 'Zugende',
};

const freshSide = (a: ArmyChoice = NO_ARMY): SideState => ({ cp: 0, vp: 0, obj: 0, used: {}, braveUsed: false, faction: a.faction, detachments: [...a.detachments], moved: 0, shot: 0 });

export function newGame(opts: { pts: Points; first: Side; missionId: string; armies?: Partial<Record<Side, ArmyChoice>> }): GameState {
  const m = getMission(opts.missionId);
  return {
    v: 1, pts: opts.pts, missionId: m.id, battleRounds: m.battleRounds, first: opts.first,
    round: 1, turn: opts.first, ti: 0, phase: 'pre', step: 0,
    sides: { teal: freshSide(opts.armies?.teal), red: freshSide(opts.armies?.red) },
    fight: null, log: 'Vorbereitung der Schlacht.', flash: {}, over: false,
  };
}

/* ---------- Stratagems der Kontingente ---------- */
export const factionStrats = (s: GameState, side: Side): FactionStratagem[] =>
  chosenDetachments(s.sides[side]).flatMap((d) => d.stratagems)
    // Dasselbe Stratagem kann in zwei Kontingenten stehen, zählt aber nur einmal.
    .filter((x, i, all) => all.findIndex((y) => y.name === x.name) === i);

/** Passt das Stratagem zu Phase und Zug? Leerer String = ja. */
function timing(s: GameState, side: Side, f: FactionStratagem): string {
  const t = s.phase === 'pre' || s.phase === 'end' ? undefined : f.at[s.phase];
  if (!t) return 'nicht in dieser Phase';
  if (t === 'own' && side !== s.turn) return 'nur im eigenen Zug';
  if (t === 'opp' && side === s.turn) return 'nur im Zug des Gegners';
  return '';
}

/** Was die App dem Spieler im aktuellen Schritt von sich aus zeigt (auch wenn gerade CP fehlen). */
export function factionOptions(s: GameState, side: Side): FactionStratKey[] {
  const id = currentStep(s)?.id;
  if (!id) return [];
  return factionStrats(s, side).filter((f) => !timing(s, side, f) && (f.steps ? f.steps.includes(id) : true)).map((f) => f.key);
}

/** Mögliche Reaktionen von `side` mitten in der Aktion des anderen Spielers. */
export const reactionCues = (s: GameState, side: Side): FactionStratagem[] =>
  factionOptions(s, side).filter((k) => !canUse(s, side, k)).map((k) => factionStrat(k)!).filter((f) => f.react);

/** Fraktions-Stratagems von `side`, die zu einer Reaktionsfrage gehören. */
const askFor = (s: GameState, side: Side, step: string): StratKey[] =>
  factionStrats(s, side).filter((f) => f.steps?.includes(step)).map((f) => f.key);

/** Womit `side` antworten darf, nachdem ein Gegner zugeschlagen hat (15.12 und Kontingente). */
export const counterOptions = (s: GameState, side: Side): StratKey[] =>
  (['counter', ...factionStrats(s, side).filter((f) => f.afterEnemyFought).map((f) => f.key)] as StratKey[])
    .filter((k) => !canUse(s, side, k));

/* ---------- Schritte je Phase ---------- */
export function stepsFor(s: GameState): StepDef[] {
  const R = s.round;
  switch (s.phase) {
    case 'pre': return [
      { id: 'pre-field', who: 'both', title: 'Schlachtfeld', help: ['objective', 'terrain'], ref: '13.01–13.05, 14.01' },
      { id: 'pre-armies', who: 'both', title: 'Armeen festlegen', ref: '19, 18.01, 20.01, 23' },
      { id: 'pre-deploy', who: 'both', title: 'Aufstellen', ref: '24.20, Appendix' },
      { id: 'pre-scouts', who: 'both', title: 'Vor dem ersten Zug', ref: '24.31–24.32' },
    ];
    case 'command': return [
      { id: 'cmd-shock', who: 'act', title: 'Battle-shock-Tests', strat: ['brave', 'reroll'], help: ['halfstr'], ref: '08.03, 01.07' },
      { id: 'cmd-abilities', who: 'act', title: 'Kommandofähigkeiten', ref: '08.04, 08.05' },
    ];
    case 'movement': return [
      { id: 'mv-move', who: 'act', title: 'Einheiten bewegen', strat: ['reroll'], help: ['fallback', 'terrain', 'disembark', 'reserve'], ref: '09, 03.03, 18, 20.04' },
      { id: 'mv-react', who: 'opp', title: 'Willst du reagieren?', ask: R >= 2 ? ['overwatch', 'ingress'] : ['overwatch'], ref: '15.07, 15.08' },
    ];
    case 'shooting': return [
      { id: 'sh-smoke', who: 'opp', title: 'Rauchwand legen?', ask: ['smoke'], ref: '15.10' },
      { id: 'sh-shoot', who: 'act', title: 'Einheiten schießen', strat: ['expl', 'reroll'], help: ['shoottype', 'sight', 'alloc'], ref: '10, 04, 05, 13.08' },
    ];
    case 'charge': return [
      ...(askFor(s, other(s.turn), 'ch-start').length
        ? [{ id: 'ch-start', who: 'opp' as const, title: 'Vor den Angriffen reagieren?', ask: askFor(s, other(s.turn), 'ch-start'), ref: 'Kontingent' }] : []),
      { id: 'ch-charge', who: 'act', title: 'Angriffe', strat: ['reroll', 'crush'], help: ['terrain'], ref: '11, 15.06' },
      { id: 'ch-heroic', who: 'opp', title: 'Gegenangriff?', ask: ['heroic', ...askFor(s, other(s.turn), 'ch-heroic')], ref: '15.11' },
    ];
    case 'fight': return [
      { id: 'ft-pile', who: 'both', title: 'Heranrücken', ref: '12.02–12.03' },
      { id: 'ft-fight', who: 'both', title: 'Zuschlagen', fight: true, help: ['alloc'], ref: '12.04–12.06' },
      { id: 'ft-cons', who: 'both', title: 'Konsolidieren', ref: '12.07–12.08' },
    ];
    case 'end': return [
      { id: 'end-turn', who: 'act', title: 'Zug abschließen', help: ['objective'], ref: '07.02, 03.03, 16, 20.04, 23' },
    ];
  }
}

export const currentStep = (s: GameState): StepDef | undefined => stepsFor(s)[s.step];

export function stepSides(s: GameState, st: StepDef): Side[] {
  if (st.who === 'act') return [s.turn];
  if (st.who === 'opp') return [other(s.turn)];
  return [s.turn, other(s.turn)];
}

/** Leerer String = erlaubt, sonst der Grund, warum nicht. */
export function canUse(s: GameState, side: Side, k: StratKey): string {
  const sd = s.sides[side];
  const st = strat(k);
  if (s.phase === 'pre') return 'erst ab Runde 1';
  if (sd.used[k]) return 'diese Phase schon genutzt';
  if (k === 'brave' && sd.braveUsed) return 'nur einmal pro Schlacht';
  if (isFactionKey(k)) {
    const f = factionStrats(s, side).find((x) => x.key === k);
    const why = f ? timing(s, side, f) : 'Kontingent nicht gewählt';
    if (why) return why;
  }
  if (sd.cp < st.cp) return 'zu wenig CP';
  if (st.who === 'own' && side !== s.turn) return 'nur im eigenen Zug';
  if (st.who === 'opp' && side === s.turn) return 'nur im Zug des Gegners';
  return '';
}

export function usableOpts(s: GameState, st: StepDef): StratKey[] {
  return (st.ask ?? []).filter((k) => !canUse(s, other(s.turn), k));
}

export const fightOver = (s: GameState): boolean => !!s.fight && !!s.fight.done.teal && !!s.fight.done.red;

/** Wartet die App auf eine Eingabe, bevor es weitergehen darf? */
export function isBusy(s: GameState): boolean {
  const st = currentStep(s);
  if (!st || s.over) return true;
  if (st.ask) return true;
  if (st.fight) return !!s.fight?.counter || !fightOver(s);
  return false;
}

/** Wer gerade etwas tun muss – für diesen Spieler zeigt der Bildschirm seine Ansicht. */
export function activeSide(s: GameState): Side {
  const st = currentStep(s);
  if (!st) return s.turn;
  if (st.fight && s.fight && !fightOver(s)) return s.fight.counter ?? s.fight.picker;
  return stepSides(s, st)[0];
}

/* ---------- Ablauf (mutierend auf einer Kopie) ---------- */
function enterPhase(s: GameState, p: Phase) {
  s.phase = p; s.step = 0; s.flash = {};
  for (const k of SIDES) s.sides[k].used = {};
  if (p === 'command') {
    s.sides.teal.cp++; s.sides.red.cp++;
    s.sides[s.turn].moved = 0; s.sides[s.turn].shot = 0;
    s.log = 'Beide Spieler erhalten 1 CP.';
  }
  if (p === 'fight') s.fight = { picker: s.turn, stage: 'ff', ffDone: {}, done: {}, counter: null };
  else s.fight = null;
  skipEmpty(s);
}

/** Reaktionsfragen, die niemand annehmen kann, werden übersprungen. */
function skipEmpty(s: GameState) {
  for (;;) {
    if (s.over) return;
    const st = currentStep(s);
    if (!st || !st.ask || usableOpts(s, st).length) return;
    s.step++;
    if (s.step >= stepsFor(s).length) { nextPhase(s); return; }
  }
}

function nextPhase(s: GameState) {
  if (s.phase === 'pre') { enterPhase(s, 'command'); return; }
  if (s.phase !== 'end') { enterPhase(s, BATTLE_PHASES[BATTLE_PHASES.indexOf(s.phase) + 1]); return; }
  if (s.ti === 0) { s.ti = 1; s.turn = other(s.first); enterPhase(s, 'command'); return; }
  if (s.round >= s.battleRounds) { s.over = true; s.log = 'Die Schlacht ist vorbei.'; return; }
  s.round++; s.ti = 0; s.turn = s.first; enterPhase(s, 'command');
}

function nextStep(s: GameState) {
  s.flash = {};
  s.step++;
  if (s.step >= stepsFor(s).length) nextPhase(s);
  else skipEmpty(s);
}

function useStrat(s: GameState, side: Side, k: StratKey, extra = 0): boolean {
  const sd = s.sides[side];
  const st = strat(k);
  const cost = st.cp + extra;
  if (canUse(s, side, k) || sd.cp < cost) return false;
  sd.cp -= cost; sd.used[k] = true;
  if (k === 'brave') sd.braveUsed = true;
  const name = st.name + (k === 'heroic' && extra ? ' „Into the Fray“' : '');
  s.log = `${side === 'teal' ? 'Türkis' : 'Rot'}: ${name} (${cost} CP)`;
  s.flash[side] = `${name} eingesetzt. ${st.text}${k === 'overwatch' ? ' Würfelt den Beschuss jetzt aus, dann geht es weiter.' : ''}`;
  return true;
}

function fightAct(s: GameState, side: Side, act: 'hit' | 'none' | 'co' | 'nco', k: StratKey = 'counter') {
  const F = s.fight;
  if (!F) return;
  const o = other(side);
  const oDone = () => (F.stage === 'ff' ? F.ffDone[o] : F.done[o]);
  if (act === 'hit') {
    if (F.picker !== side || F.counter) return;
    s.log = `${side === 'teal' ? 'Türkis' : 'Rot'} hat zugeschlagen.`;
    if (side === s.turn && counterOptions(s, o).length) F.counter = o;
    if (!oDone()) F.picker = o;
  } else if (act === 'none') {
    if (F.picker !== side || F.counter) return;
    if (F.stage === 'ff') {
      F.ffDone[side] = true;
      if (F.ffDone[o]) { F.stage = 'rest'; F.picker = side; } else F.picker = o;
    } else {
      F.done[side] = true;
      if (!F.done[o]) F.picker = o;
    }
  } else if (act === 'co') {
    if (F.counter !== side || !counterOptions(s, side).includes(k)) return;
    useStrat(s, side, k);
    F.counter = null; F.picker = side;
  } else if (F.counter === side) {
    F.counter = null;
  }
}

/** Reiner Reducer: gibt immer einen neuen Zustand zurück. */
export function reduce(prev: GameState, a: Action): GameState {
  const s: GameState = structuredClone(prev);
  switch (a.type) {
    case 'next':
      if (isBusy(s) && !currentStep(s)?.ask) return prev;
      nextStep(s);
      break;
    case 'adjust':
      s.sides[a.side][a.key] = Math.max(0, s.sides[a.side][a.key] + a.delta);
      break;
    case 'count':
      s.sides[a.side][a.key]++;
      break;
    case 'strat': {
      if (!useStrat(s, a.side, a.k, a.extra)) return prev;
      const st = currentStep(s);
      if (st?.ask && !usableOpts(s, st).length) {
        const f = s.flash[a.side];
        nextStep(s);
        if (f) s.flash[a.side] = f;
      }
      break;
    }
    case 'fight':
      fightAct(s, a.side, a.act, a.k);
      break;
  }
  return s;
}

/* ---------- Spielstand mit Rückgängig ---------- */
export interface Session { present: GameState; past: GameState[] }
const MAX_UNDO = 60;

export function sessionReduce(sess: Session, a: Action | { type: 'undo' }): Session {
  if (a.type === 'undo') {
    if (!sess.past.length) return sess;
    return { present: sess.past[sess.past.length - 1], past: sess.past.slice(0, -1) };
  }
  const next = reduce(sess.present, a);
  if (next === sess.present) return sess;
  return { present: next, past: [...sess.past, sess.present].slice(-MAX_UNDO) };
}
