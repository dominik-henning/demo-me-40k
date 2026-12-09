import { test } from 'node:test';
import assert from 'node:assert/strict';
import { activeSide, canUse, currentStep, isBusy, newGame, reduce, sessionReduce, usableOpts } from './engine';
import type { GameState, Side } from './types';

const start = (first: Side = 'teal') => newGame({ pts: 1000, first, missionId: 'freies-spiel' });
const next = (s: GameState) => reduce(s, { type: 'next' });
function toPhase(s: GameState, phase: GameState['phase'], guard = 200): GameState {
  while (s.phase !== phase && guard--) s = advance(s);
  return s;
}
/** Klickt sich wie ein Spieler durch: lehnt Reaktionen ab, beendet Nahkämpfe. */
function advance(s: GameState): GameState {
  const st = currentStep(s)!;
  if (st.fight && s.fight) {
    const F = s.fight;
    if (F.counter) return reduce(s, { type: 'fight', side: F.counter, act: 'nco' });
    if (!(F.done.teal && F.done.red)) return reduce(s, { type: 'fight', side: F.picker, act: 'none' });
  }
  return next(s);
}

test('Spiel beginnt mit der Vorbereitung, danach Kommandophase mit 1 CP für beide', () => {
  let s = start();
  assert.equal(s.phase, 'pre');
  for (let i = 0; i < 4; i++) s = next(s);
  assert.equal(s.phase, 'command');
  assert.equal(s.round, 1);
  assert.equal(s.sides.teal.cp, 1);
  assert.equal(s.sides.red.cp, 1);
});

test('Komplette Schlacht über 5 Runden endet, jede Kommandophase gibt beiden 1 CP', () => {
  let s = start('red');
  let guard = 2000;
  while (!s.over && guard--) s = advance(s);
  assert.ok(s.over);
  assert.equal(s.round, 5);
  assert.equal(s.sides.teal.cp, 10);
  assert.equal(s.sides.red.cp, 10);
});

test('Fire Overwatch wird am Ende der gegnerischen Bewegungsphase dem wartenden Spieler angeboten', () => {
  let s = toPhase(start('teal'), 'movement');
  assert.equal(currentStep(s)!.id, 'mv-move');
  s = next(s);
  const st = currentStep(s)!;
  assert.equal(st.id, 'mv-react');
  assert.deepEqual(usableOpts(s, st), ['overwatch']); // Runde 1: kein Rapid Ingress
  assert.ok(isBusy(s));
  s = reduce(s, { type: 'strat', side: 'red', k: 'overwatch' });
  assert.equal(s.sides.red.cp, 0);
  assert.equal(s.phase, 'shooting'); // keine Option mehr -> weiter
  assert.ok(s.flash.red?.includes('Fire Overwatch'));
});

test('Ohne CP wird die Reaktionsfrage übersprungen', () => {
  let s = toPhase(start('teal'), 'movement');
  s = reduce(s, { type: 'adjust', side: 'red', key: 'cp', delta: -5 });
  s = next(s);
  assert.equal(s.phase, 'shooting');
  assert.equal(currentStep(s)!.id, 'sh-shoot');
});

test('Stratagem-Grenzen: eigener/gegnerischer Zug, 1x pro Phase, Insane Bravery 1x pro Schlacht', () => {
  let s = toPhase(start('teal'), 'command');
  s = reduce(s, { type: 'adjust', side: 'teal', key: 'cp', delta: 5 });
  assert.equal(canUse(s, 'red', 'brave'), 'nur im eigenen Zug');
  s = reduce(s, { type: 'strat', side: 'teal', k: 'brave' });
  assert.equal(canUse(s, 'teal', 'brave'), 'diese Phase schon genutzt');
  s = reduce(s, { type: 'strat', side: 'teal', k: 'reroll' });
  const again = reduce(s, { type: 'strat', side: 'teal', k: 'reroll' });
  assert.equal(again, s, 'zweiter Re-roll in derselben Phase wird abgelehnt');
  while (s.turn === 'teal') s = advance(s); // Zug von Rot
  while (s.turn === 'red') s = advance(s); // Runde 2, wieder Türkis
  assert.equal(s.round, 2);
  assert.equal(s.turn, 'teal');
  assert.equal(canUse(s, 'teal', 'brave'), 'nur einmal pro Schlacht');
});

test('Nahkampf: Fights First, Wechsel, Counteroffensive für den wartenden Spieler', () => {
  let s = toPhase(start('teal'), 'fight');
  s = reduce(s, { type: 'adjust', side: 'red', key: 'cp', delta: 3 });
  s = next(s); // Heranrücken -> Zuschlagen
  assert.equal(currentStep(s)!.id, 'ft-fight');
  assert.equal(s.fight!.picker, 'teal');
  s = reduce(s, { type: 'fight', side: 'teal', act: 'hit' });
  assert.equal(s.fight!.counter, 'red');
  assert.equal(reduce(s, { type: 'next' }), s, 'Weiter ist gesperrt, solange gefragt wird');
  s = reduce(s, { type: 'fight', side: 'red', act: 'co' });
  assert.equal(s.fight!.picker, 'red');
  assert.equal(s.sides.red.cp, 2);
  s = reduce(s, { type: 'fight', side: 'red', act: 'none' }); // Rot: keine FF mehr
  assert.equal(s.fight!.picker, 'teal');
  s = reduce(s, { type: 'fight', side: 'teal', act: 'none' }); // beide FF fertig -> übrige Kämpfe
  assert.equal(s.fight!.stage, 'rest');
  assert.equal(s.fight!.picker, 'teal');
  s = reduce(s, { type: 'fight', side: 'teal', act: 'none' });
  s = reduce(s, { type: 'fight', side: 'red', act: 'none' });
  assert.ok(!isBusy(s));
  s = next(s);
  assert.equal(currentStep(s)!.id, 'ft-cons');
});

test('Rückgängig stellt den vorherigen Zustand wieder her', () => {
  let sess = { present: start(), past: [] as GameState[] };
  sess = sessionReduce(sess, { type: 'next' });
  sess = sessionReduce(sess, { type: 'adjust', side: 'teal', key: 'vp', delta: 3 });
  assert.equal(sess.present.sides.teal.vp, 3);
  sess = sessionReduce(sess, { type: 'undo' });
  assert.equal(sess.present.sides.teal.vp, 0);
  sess = sessionReduce(sess, { type: 'undo' });
  assert.equal(sess.present.step, 0);
  assert.equal(sessionReduce(sess, { type: 'undo' }), sess);
});

test('Missionen legen die Rundenzahl fest', () => {
  const s = newGame({ pts: 2000, first: 'red', missionId: 'uebungsmission' });
  assert.equal(s.battleRounds, 5);
  assert.equal(newGame({ pts: 1000, first: 'red', missionId: 'gibt-es-nicht' }).missionId, 'freies-spiel');
});

test('Die Ansicht gehört dem Spieler, der gerade handeln muss', () => {
  let s = start('teal');
  assert.equal(activeSide(s), 'teal');
  s = toPhase(s, 'movement');
  assert.equal(activeSide(s), 'teal');
  s = next(s);
  assert.equal(currentStep(s)!.id, 'mv-react');
  assert.equal(activeSide(s), 'red');
  s = toPhase(s, 'fight');
  while (!currentStep(s)!.fight) s = next(s);
  assert.equal(activeSide(s), 'teal');
  s = reduce(s, { type: 'fight', side: 'teal', act: 'hit' });
  assert.equal(activeSide(s), s.fight!.counter ?? s.fight!.picker);
});
