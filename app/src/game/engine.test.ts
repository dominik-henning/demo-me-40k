import { test } from 'node:test';
import assert from 'node:assert/strict';
import { activeSide, canUse, currentStep, isBusy, newGame, reduce, sessionReduce, usableOpts } from './engine';
import { armyError, chosenDetachments, FACTIONS } from '../factions';
import { STRAT_KEYS } from './stratagems';
import { armyReference, counterOptions, factionNotes, factionOptions, factionStrats, powerOptions, reactionCues, refreshHint, roundCpSides, ruleCues, ruleOptions } from './engine';
import { withArmies } from '../storage';
import type { GameState, Side, StratKey } from './types';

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

/* ---------- Fraktionen ---------- */
test('Shield Hosts sind nicht miteinander kombinierbar, mit anderen Kontingenten schon', () => {
  const hosts = FACTIONS[0].detachments.filter((d) => d.unique === 'Shield Host').map((d) => d.id);
  assert.equal(hosts.length, 6);
  for (const a of hosts) for (const b of hosts) if (a !== b) assert.match(armyError(custodes(a, b), 2000), /Shield Host/);
  assert.equal(armyError(custodes('solar-watch', 'lions', 'moritoi'), 2000), '');
});

const custodes = (...detachments: string[]) => ({ faction: 'adeptus-custodes', detachments });
const vsCustodes = (...d: string[]) => newGame({ pts: 2000, first: 'teal', missionId: 'freies-spiel', armies: { red: custodes(...d) } });
const key = (s: GameState, side: Side, name: string): StratKey => factionStrats(s, side).find((f) => f.name === name)!.key;
const rich = (s: GameState) => reduce(s, { type: 'adjust', side: 'red', key: 'cp', delta: 10 });

test('Fraktionsdaten: Schlüssel eindeutig, jeder Schritt existiert, jedes Stratagem wird irgendwo angeboten', () => {
  const known = ['pre-armies', 'end-turn', 'cmd-shock', 'cmd-abilities', 'mv-move', 'mv-react', 'sh-smoke', 'sh-shoot', 'ch-start', 'ch-charge', 'ch-heroic', 'ft-pile', 'ft-fight', 'ft-cons'];
  const keys = FACTIONS.flatMap((f) => f.detachments.flatMap((d) => d.stratagems.map((s) => s.key)));
  assert.equal(new Set(keys).size, keys.length);
  for (const f of FACTIONS) for (const d of f.detachments) {
    for (const st of d.stratagems) for (const id of st.steps ?? []) assert.ok(known.includes(id), `${st.name}: ${id}`);
    for (const r of [...(f.rules ?? []), ...(d.rules ?? []), ...(f.powers ? [f.powers.base, ...f.powers.list] : [])]) for (const id of Object.keys(r.at)) assert.ok(known.includes(id), `${r.title}: ${id}`);
    const offered = new Set<string>();
    for (const first of ['teal', 'red'] as Side[]) {
      let s = newGame({ pts: 2000, first, missionId: 'freies-spiel', armies: { red: { faction: f.id, detachments: [d.id] } } });
      for (let guard = 0; guard < 400 && s.round < 2; guard++) {
        s = { ...s, sides: { ...s.sides, red: { ...s.sides.red, cp: 10 } } };
        for (const k of factionOptions(s, 'red')) offered.add(k);
        for (const k of currentStep(s)?.ask ?? []) offered.add(k);
        if (s.phase === 'fight' && s.turn === 'teal') for (const k of counterOptions(s, 'red')) offered.add(k);
        s = advance(s);
      }
    }
    for (const st of d.stratagems) assert.ok(offered.has(st.key), `${d.name}: ${st.name} wird nie angeboten`);
  }
});

test('Kontingente: Detachment Points begrenzen die Auswahl', () => {
  assert.equal(armyError({ faction: '', detachments: [] }, 1000), '');
  assert.notEqual(armyError(custodes(), 1000), '');
  assert.equal(armyError(custodes('lions', 'moritoi'), 1000), '');
  assert.notEqual(armyError(custodes('lions', 'moritoi', 'solar-watch'), 1000), '');
  assert.equal(armyError(custodes('lions', 'moritoi', 'solar-watch'), 2000), '');
  assert.equal(armyError(custodes('guardians'), 1000), '', 'einzelnes 3-DP-Kontingent ist auch bei 1000 Punkten erlaubt');
  assert.notEqual(armyError(custodes('guardians', 'lions'), 2000), '');
  assert.equal(chosenDetachments(custodes('lions')).length, 1);
});

test('Ohne Fraktion gibt es nur allgemeine Stratagems, nicht gewählte Kontingente sind gesperrt', () => {
  const plain = start();
  assert.equal(factionStrats(plain, 'red').length, 0);
  assert.equal(STRAT_KEYS.length, 10);
  const s = rich(toPhase(vsCustodes('lions'), 'shooting'));
  const aur = key(vsCustodes('emperors-chosen'), 'red', 'In Auramite Clad');
  assert.equal(canUse(s, 'red', aur), 'Kontingent nicht gewählt');
});

test('Custodes-Stratagems gelten nur in ihrer Phase und im richtigen Zug', () => {
  let s = rich(toPhase(vsCustodes('emperors-chosen', 'grav-assault'), 'shooting'));
  while (currentStep(s)!.id !== 'sh-shoot') s = next(s);
  const aur = key(s, 'red', 'In Auramite Clad');
  const tip = key(s, 'red', 'Advanced Stabilisers');
  assert.equal(canUse(s, 'red', aur), '');
  assert.deepEqual(reactionCues(s, 'red').map((f) => f.name), ['In Auramite Clad']);
  assert.equal(canUse(s, 'red', tip), 'nur im eigenen Zug');
  const cp = s.sides.red.cp;
  s = reduce(s, { type: 'strat', side: 'red', k: aur });
  assert.equal(s.sides.red.cp, cp - 1);
  assert.equal(canUse(s, 'red', aur), 'diese Phase schon genutzt');
  s = toPhase(s, 'charge');
  assert.equal(canUse(s, 'red', aur), 'nicht in dieser Phase');
});

test('Gravimetric Grenade wird vor den Angriffen gefragt, Selfless Service danach', () => {
  let s = rich(toPhase(vsCustodes('solar-watch'), 'charge'));
  assert.equal(currentStep(s)!.id, 'ch-start');
  assert.equal(activeSide(s), 'red');
  s = reduce(s, { type: 'strat', side: 'red', k: key(s, 'red', 'Gravimetric Grenade') });
  assert.equal(currentStep(s)!.id, 'ch-charge');
  s = next(rich(toPhase(vsCustodes('emissaries'), 'charge')));
  assert.equal(currentStep(s)!.id, 'ch-heroic');
  assert.ok(usableOpts(s, currentStep(s)!).includes(key(s, 'red', 'Selfless Service')));
  assert.equal(currentStep(toPhase(start(), 'charge'))!.id, 'ch-charge', 'ohne Kontingent keine Zusatzfrage');
});

test('Indomitable Guardians: auch mit 1 CP darf nach einem Schlag geantwortet werden', () => {
  let s = toPhase(vsCustodes('shadowkeepers'), 'fight');
  s = { ...s, sides: { ...s.sides, red: { ...s.sides.red, cp: 1 } } };
  s = next(s);
  s = reduce(s, { type: 'fight', side: 'teal', act: 'hit' });
  assert.equal(s.fight!.counter, 'red');
  const k = key(s, 'red', 'Indomitable Guardians');
  assert.deepEqual(counterOptions(s, 'red'), [k]);
  s = reduce(s, { type: 'fight', side: 'red', act: 'co', k });
  assert.equal(s.sides.red.cp, 0);
  assert.equal(s.fight!.picker, 'red');
  assert.equal(s.fight!.counter, null);
});

test('Alte Spielstände ohne Fraktion bleiben spielbar', () => {
  const old = JSON.parse(JSON.stringify(toPhase(start(), 'shooting')));
  for (const k of ['teal', 'red']) { delete old.sides[k].faction; delete old.sides[k].detachments; }
  let s = withArmies(old);
  let guard = 2000;
  while (!s.over && guard--) s = advance(s);
  assert.ok(s.over);
});

const vsKnights = (...detachments: string[]) => newGame({ pts: 2000, first: 'teal', missionId: 'freies-spiel', armies: { red: { faction: 'chaos-knights', detachments } } });
const titles = (s: GameState, side: Side) => { const n = factionNotes(s, side); return { own: n.own.map((r) => r.title), foe: n.foe.map((r) => r.title) }; };
const toStep = (s: GameState, id: string, guard = 300) => { while (currentStep(s)!.id !== id && guard--) s = advance(s); assert.equal(currentStep(s)!.id, id); return s; };

test('Harbingers of Dread: Wahl in Runde 1, 2 und 4, höchstens zwei, nie doppelt', () => {
  const pick = (s: GameState, id: string) => reduce(s, { type: 'power', side: 'red', id });
  let s = toPhase(vsKnights('lords'), 'command');
  assert.equal(currentStep(s)!.id, 'rd-opp');
  assert.equal(activeSide(s), 'red');
  s = pick(pick(s, 'doom'), 'despair');
  assert.equal(pick(s, 'dismay'), s, 'dritte Wahl gesperrt');
  s = pick(pick(s, 'despair'), 'dismay'); // umentschieden
  assert.deepEqual(s.sides.red.powers, { doom: 1, dismay: 1 });
  s = next(s);
  assert.equal(currentStep(s)!.id, 'cmd-shock');
  assert.equal(pick(s, 'doom'), s, 'nur zu Rundenbeginn');
  assert.deepEqual(titles(s, 'teal').foe, ['Deathly Terror', 'Dismay']);
  assert.ok(!titles(toStep(s, 'sh-shoot'), 'teal').foe.includes('Darkness'), 'nicht gewählt');
  const modes: string[] = ['pick'];
  for (let r = 2; r <= 5; r++) {
    while (s.round < r) s = advance(s);
    modes.push(powerOptions(s, 'red').mode);
    if (r === 2) { assert.equal(pick(s, 'doom'), s, 'schon aktiv'); s = pick(s, 'darkness'); }
  }
  assert.deepEqual(modes, ['pick', 'pick', 'show', 'pick', 'show']);
  assert.equal(s.sides.red.powers.darkness, 2);
});

test('Traitoris Lance: alle Dread-Fähigkeiten sofort aktiv', () => {
  const s = toPhase(vsKnights('traitoris'), 'command');
  assert.equal(powerOptions(s, 'red').mode, 'all');
  assert.ok(powerOptions(s, 'red').options.every((o) => o.on && o.locked));
  assert.deepEqual(titles(toStep(s, 'sh-shoot'), 'teal').foe, ['Darkness']);
});

test('Claimed for the Dark Gods geht mit Warlord für 0 CP, auch ohne CP', () => {
  let s = toPhase(vsKnights('lords'), 'end');
  s = toStep(s, 'cmd-shock');
  assert.equal(s.turn, 'red');
  s = { ...s, sides: { ...s.sides, red: { ...s.sides.red, cp: 0 } } };
  const k = key(s, 'red', 'Claimed for the Dark Gods');
  assert.equal(reduce(s, { type: 'strat', side: 'red', k }), s);
  s = reduce(s, { type: 'strat', side: 'red', k, extra: -1 });
  assert.equal(s.sides.red.cp, 0);
  assert.equal(canUse(s, 'red', k), 'diese Phase schon genutzt');
});

test('Ohne Chaos Knights gibt es keinen Rundenbeginn-Schritt und keine Armeeregeln', () => {
  const s = toPhase(start(), 'command');
  assert.equal(currentStep(s)!.id, 'cmd-shock');
  assert.deepEqual(titles(s, 'teal'), { own: [], foe: [] });
});

/* ---------- Armeeregeln (Ka’tah) ---------- */
/** Läuft Runde 1 durch und sammelt, in welchem Schritt und wessen Zug `side` welche Regel sieht. */
function ruleTrace(s: GameState, side: Side): Record<string, string[]> {
  const seen: Record<string, Set<string>> = {};
  for (let guard = 0; guard < 400 && s.round < 2; guard++) {
    for (const { rule } of ruleOptions(s, side)) (seen[rule.id] ??= new Set()).add(`${s.turn === side ? 'own' : 'opp'}:${currentStep(s)!.id}`);
    s = advance(s);
  }
  return Object.fromEntries(Object.entries(seen).map(([k, v]) => [k, [...v].sort()]));
}

test('Jedes Ka’tah erscheint genau im richtigen Schritt und beim richtigen Spieler', () => {
  for (const d of ['guardians', 'solar-watch']) {
    const s = vsCustodes(d);
    assert.deepEqual(ruleTrace(s, 'red'), {
      conservai: ['own:cmd-abilities'],
      calistus: ['own:mv-move'],
      salvus: ['own:sh-shoot'],
      dacatarai: ['opp:ft-pile', 'own:ft-pile'],
      kaptaris: ['opp:ft-pile', 'own:ft-pile'],
      rendax: ['opp:ft-fight', 'own:ft-fight'],
    });
    assert.deepEqual(ruleTrace(s, 'teal'), {}, 'der Gegner ohne Custodes sieht keine Ka’tah');
  }
});

test('Favoured Ka’tah: Zusatz nur beim passenden Shield Host', () => {
  const want: Record<string, string> = {
    aquilan: 'salvus', 'dread-host': 'dacatarai', 'emperors-chosen': 'rendax',
    emissaries: 'conservai', shadowkeepers: 'kaptaris', 'solar-watch': 'calistus',
  };
  for (const d of FACTIONS[0].detachments) {
    const boosted = new Set<string>();
    let s = vsCustodes(d.id);
    for (let guard = 0; guard < 400 && s.round < 2; guard++) {
      for (const o of ruleOptions(s, 'red')) if (o.boost) { assert.equal(o.boost.from, d.name); boosted.add(o.rule.id); }
      s = advance(s);
    }
    assert.deepEqual([...boosted], want[d.id] ? [want[d.id]] : [], d.name);
  }
});

test('Im Zug des Gegners weist die App den Spieler am Zug auf Dacatarai und Kaptaris hin', () => {
  let s = toPhase(vsCustodes('shadowkeepers'), 'fight');
  assert.equal(s.turn, 'teal');
  assert.deepEqual(ruleCues(s, 'red').map((o) => o.rule.id), ['dacatarai', 'kaptaris']);
  s = toPhase(advance(toPhase(s, 'end')), 'fight');
  assert.equal(s.turn, 'red');
  assert.deepEqual(ruleCues(s, 'red'), [], 'im eigenen Zug kein Hinweis an sich selbst');
});

test('Bereit-Erinnerung kommt nur zu Beginn der eigenen Kommandophase', () => {
  let s = toPhase(vsCustodes('lions'), 'command');
  assert.equal(refreshHint(s, 'red'), '', 'Zug des Gegners');
  while (s.turn === 'teal') s = advance(s);
  assert.equal(currentStep(s)!.id, 'cmd-shock');
  assert.match(refreshHint(s, 'red'), /bereit/);
  assert.equal(refreshHint(s, 'teal'), '');
  assert.equal(refreshHint(next(s), 'red'), '');
});

test('Aquila Commander: fragt je Runde, schreibt nur nach „Ja“ 1 CP gut, „Nein“ beendet die Fragen', () => {
  let s = toPhase(vsCustodes('lions'), 'command');
  assert.deepEqual(roundCpSides(s), ['red']);
  assert.equal(s.sides.red.cp, 1, 'kein automatischer CP');
  s = reduce(s, { type: 'roundCp', side: 'red', yes: true });
  assert.equal(s.sides.red.cp, 2);
  assert.equal(reduce(s, { type: 'roundCp', side: 'red', yes: true }), s, 'nur einmal je Runde');
  assert.equal(reduce(s, { type: 'roundCp', side: 'teal', yes: true }), s, 'nicht ohne Custodes');
  while (s.turn === 'teal') s = advance(s);
  assert.deepEqual(roundCpSides(s), [], 'nicht im zweiten Zug der Runde');
  while (s.round < 2) s = advance(s);
  assert.deepEqual(roundCpSides(s), ['red']);
  s = reduce(s, { type: 'roundCp', side: 'red', yes: false });
  while (s.round < 3) s = advance(s);
  assert.deepEqual(roundCpSides(s), []);
});

test('Ohne Custodes erscheint nichts von den Armeeregeln', () => {
  let s = start();
  for (let guard = 0; guard < 400 && s.round < 2; guard++) {
    for (const side of ['teal', 'red'] as Side[]) {
      assert.equal(ruleOptions(s, side).length + ruleCues(s, side).length, 0);
      assert.equal(refreshHint(s, side), '');
      assert.deepEqual(armyReference(s, side), []);
    }
    assert.deepEqual(roundCpSides(s), []);
    s = advance(s);
  }
});

test('Verzeichnis: Armeeregeln für beide Spieler, Zusatz nur vom gewählten Kontingent', () => {
  const s = vsCustodes('aquilan');
  for (const side of ['teal', 'red'] as Side[]) {
    const ref = armyReference(s, side);
    assert.equal(ref.length, 11);
    assert.ok(ref.some(([t]) => t === 'Aegis of the Emperor'));
    assert.deepEqual(ref.filter(([, , x]) => x.includes('Mit Aquilan Shield')).map(([t]) => t), ['Ka’tah: Salvus']);
  }
});

test('Spielstände mit Custodes von vor den Armeeregeln bleiben spielbar', () => {
  const old = JSON.parse(JSON.stringify(toPhase(vsCustodes('emissaries'), 'command')));
  for (const k of ['teal', 'red']) delete old.sides[k].roundCp;
  let s = withArmies(old);
  assert.deepEqual(roundCpSides(s), ['red']);
  let guard = 2000;
  while (!s.over && guard--) s = advance(s);
  assert.ok(s.over);
});

test('Custodes gegen Chaos Knights: Rundenbeginn-Schritt und Armeeregeln stören sich nicht', () => {
  const armies = { teal: custodes('solar-watch'), red: { faction: 'chaos-knights', detachments: ['lords'] } };
  for (const first of ['teal', 'red'] as Side[]) {
    let s = toPhase(newGame({ pts: 2000, first, missionId: 'freies-spiel', armies }), 'command');
    assert.equal(currentStep(s)!.id, first === 'red' ? 'rd-act' : 'rd-opp');
    assert.equal(refreshHint(s, 'teal'), '', 'erst nach dem Rundenbeginn');
    s = next(s);
    assert.equal(currentStep(s)!.id, 'cmd-shock');
    assert.deepEqual([...roundCpSides(s)].sort(), ['red', 'teal']);
    while (s.turn !== 'teal') s = advance(s);
    assert.match(refreshHint(toStep(s, 'cmd-shock'), 'teal'), /bereit/);
    assert.deepEqual(Object.keys(ruleTrace(s, 'teal')).length, 6);
    assert.deepEqual(ruleTrace(s, 'red'), {});
  }
});

test('Strategic Commander: gleiche Frage wie beim Aquila Commander, schon im Rundenbeginn-Schritt', () => {
  let s = toPhase(vsKnights('lords'), 'command');
  assert.equal(currentStep(s)!.id, 'rd-opp');
  assert.deepEqual(roundCpSides(s), ['red']);
  const cp = s.sides.red.cp;
  assert.deepEqual(roundCpSides(next(s)), ['red'], 'bleibt bis zur Antwort stehen');
  s = reduce(s, { type: 'roundCp', side: 'red', yes: true });
  assert.equal(s.sides.red.cp, cp + 1);
  assert.equal(currentStep(s)!.id, 'rd-opp', 'Antwort verschiebt die Schritte nicht');
  assert.match(s.log, /Strategic Commander/);
  while (s.round < 2) s = advance(s);
  assert.deepEqual(roundCpSides(s), ['red']);
  s = reduce(s, { type: 'roundCp', side: 'red', yes: false });
  while (s.round < 3) s = advance(s);
  assert.deepEqual(roundCpSides(s), []);
  assert.equal(currentStep(s)!.round, true, 'Rundenbeginn bleibt für Harbingers of Dread');
});
