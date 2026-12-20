import type { ArmyRules, BattlePhase, Detachment, Faction, FactionStratagem, Turn } from './types';

/**
 * Adeptus Custodes, 11. Edition: Armeeregeln, Kontingente und Stratagems in eigenen Worten.
 * Stand: Wahapedia, abgerufen Dezember 2026 (inoffiziell). Boarding Actions sind nicht enthalten.
 */
const ANY: Partial<Record<BattlePhase, Turn>> = { command: 'any', movement: 'any', shooting: 'any', charge: 'any', fight: 'any' };
const SHOT_OR_FIGHT: Partial<Record<BattlePhase, Turn>> = { shooting: 'opp', fight: 'any' };
/** Letzter Schritt jeder Phase, in dem noch gehandelt wird */
const PHASE_END = ['cmd-abilities', 'mv-move', 'sh-shoot', 'ch-charge', 'ft-cons'];

type Def = Omit<FactionStratagem, 'key'>;
const det = (id: string, name: string, dp: number, unique: string | undefined, defs: Def[]): Detachment => ({
  id, name, dp, unique, ...(BOOST[id] && { boost: BOOST[id] }),
  stratagems: defs.map((d) => ({ ...d, key: `f:ac:${id}:${d.name.toLowerCase().replace(/[^a-z]+/g, '-')}` })),
});

// In mehreren Kontingenten enthalten
const auramite: Def = { name: 'In Auramite Clad', cp: 1, at: SHOT_OR_FIGHT, steps: ['sh-shoot', 'ft-fight'], react: 'wenn du eine Custodes-Einheit als Ziel wählst', text: 'Wenn ein Gegner eine deiner Custodes-Einheiten (nicht CUSTODIAN WARDENS) als Ziel wählt: Die AP seiner Attacken gegen sie ist um 1 schlechter, bis er fertig ist.' };
const focus: Def = { name: 'Superhuman Focus', cp: 1, at: ANY, steps: PHASE_END, text: 'Am Ende einer Phase: Eine Custodes-Einheit, die nicht bereit (readied) ist, wird wieder bereit und kann erneut ein Ka’tah nutzen. Pro Einheit nur einmal je Runde.' };
const swift: Def = { name: 'Swift as the Eagle', cp: 1, at: { movement: 'opp' }, steps: ['mv-move'], react: 'wenn eine deiner Einheiten ihre Bewegung ≤ 8" von einem TRUSTED SENTINEL beendet', text: 'Wenn ein Gegner seine Bewegung ≤ 8" von deiner TRUSTED-SENTINEL-Einheit beendet (sie ist nicht im Nahkampf): Sie bewegt sich sofort normal, bis zu W3+3".' };

const HOST = 'Shield Host';

// Ohne angegebene Dauer wirkt ein Ka’tah bis zum Ende der Phase (Grundregeln 01.02.02).
const ARMY: ArmyRules = {
  timed: {
    title: 'Ka’tah',
    name: 'Martial Ka’tah',
    text: 'Zu Beginn deiner Kommandophase werden alle deine Einheiten mit dieser Regel bereit (readied). Eine bereite Einheit kann ein Ka’tah nutzen und ist danach nicht mehr bereit, außer ihr Datenblatt sagt etwas anderes. Mehrere Einheiten dürfen dasselbe Ka’tah nutzen, es kostet keine CP. Einheiten ohne diese Regel können keine Ka’tah nutzen.',
    refresh: 'Alle deine Einheiten mit Martial Ka’tah sind wieder bereit. Leg neben jede einen Marker und nimm ihn weg, sobald sie ein Ka’tah nutzt. Tipp: Wer bereit bleibt, kann es noch im Nahkampf des Gegners nutzen.',
    rules: [
      { id: 'conservai', name: 'Conservai', at: { command: 'own' }, steps: ['cmd-abilities'], text: 'Bis Zugende darf die Einheit auch geschockt oder im Nahkampf eine Action starten. Sie darf danach trotzdem schießen.' },
      { id: 'calistus', name: 'Calistus', at: { movement: 'own' }, steps: ['mv-move'], text: 'Wenn du die Einheit zum Bewegen wählst: Sie läuft durch alle Modelle hindurch, auch bei Vorstoß und Zurückweichen.' },
      { id: 'salvus', name: 'Salvus', at: { shooting: 'own' }, steps: ['sh-shoot'], text: 'Wenn du die Einheit zum Schießen wählst: Sie darf Modifikatoren auf BS, Treffer- und Wundwurf ignorieren.' },
      { id: 'dacatarai', name: 'Dacatarai', at: { fight: 'any' }, steps: ['ft-pile'], cue: 'Trefferwürfe von 1 wiederholen', text: 'Vor dem Heranrücken: Im Nahkampf wiederholt die Einheit Trefferwürfe von 1, nicht gegen MONSTER/VEHICLE.' },
      { id: 'kaptaris', name: 'Kaptaris', at: { fight: 'any' }, steps: ['ft-pile'], cue: 'deine Attacken gegen die Einheit haben -1 auf Treffer', text: 'Vor dem Heranrücken: Nahkampfattacken gegen die Einheit haben -1 auf Treffer.' },
      { id: 'rendax', name: 'Rendax', at: { fight: 'any' }, steps: ['ft-fight'], text: 'Wenn du die Einheit zum Kämpfen wählst: [LETHAL HITS] im Nahkampf gegen MONSTER/VEHICLE.' },
    ],
  },
  passive: [
    { name: 'Aegis of the Emperor', text: 'Custodes-Einheiten mit dieser Regel haben Feel No Pain 5+ gegen tödliche Wunden.' },
    { name: 'Aquila Commander', text: 'Ist ein Modell mit dieser Regel dein WARLORD, bekommst du zu Beginn jeder Schlachtrunde 1 CP, solange es nicht zerstört ist. Auf Turnieren gilt meist: höchstens 1 zusätzlicher CP je Runde.' },
    { name: 'Daughters of the Abyss', text: 'Die Einheit hat Feel No Pain 3+ gegen psychische Attacken. Custodes-Einheiten ≤ 6" um sie haben dagegen Feel No Pain 5+ (Aura).' },
    { name: 'Anathema Psykana', text: 'Armeeaufbau: Diese Einheiten dürfen in eine Custodes-Armee, können aber nicht die Armeefraktion und nicht der WARLORD sein. Ausnahme: Mit Null Maiden Vigil darf ein CHARACTER von ihnen WARLORD sein.' },
  ],
};

/** Favoured Ka’tah der Shield Hosts */
const BOOST: Record<string, Detachment['boost']> = {
  aquilan: { rule: 'salvus', text: '+6" Reichweite für ihre Fernkampfwaffen.' },
  'dread-host': { rule: 'dacatarai', text: 'Gegner im Nahkampf mit ihr rücken beim Heranrücken und Konsolidieren 2" weniger weit.' },
  'emperors-chosen': { rule: 'rendax', text: 'Wähle ein gegnerisches MONSTER/VEHICLE im Nahkampf mit ihr und wirf W6: 1–2 = 1, 3–5 = W3, 6 = 3 tödliche Wunden.' },
  emissaries: { rule: 'conservai', text: 'Auch nach Vorstoß oder Zurückweichen darf sie eine Action starten.' },
  shadowkeepers: { rule: 'kaptaris', text: 'Ein Gegner im Nahkampf mit ihr macht sofort einen Battle-shock-Test mit -1. Jeder Gegner nur einmal je Phase.' },
  'solar-watch': { rule: 'calistus', text: '+2" auf ihre Bewegung (M).' },
};

export const ADEPTUS_CUSTODES: Faction = {
  id: 'adeptus-custodes',
  name: 'Adeptus Custodes',
  army: ARMY,
  roundCp: { name: 'Aquila Commander', question: 'Hat der WARLORD diese Regel und lebt er noch?' },
  detachments: [
    det('guardians', 'Guardians of the Throne', 3, undefined, [
      { name: 'Shield of Honour', cp: 1, at: { fight: 'any' }, steps: ['ft-pile'], text: 'Zu Beginn der Nahkampfphase, für eine Custodes-Einheit mit INFANTRY oder MOUNTED: Gegner im Nahkampf mit ihr, die nicht alle Attacken auf sie richten, haben -1 auf Treffer und -1 auf Verwunden.' },
      focus,
      auramite,
      { name: 'Prime Target', cp: 1, at: { shooting: 'own' }, text: 'Wenn eine Custodes-Einheit zum Schießen gewählt wird: Sie darf je einen Treffer-, einen Wund- und einen Schadenswurf wiederholen.' },
      { name: 'Unlimited Endurance', cp: 1, at: { movement: 'own' }, steps: ['mv-move'], text: 'Nach dem Vorstoß einer Custodes-Einheit: Ihre Fernkampfwaffen haben [ASSAULT], und sie darf diesen Zug trotzdem angreifen.' },
      swift,
    ]),
    det('aquilan', 'Aquilan Shield', 1, HOST, [
      { name: 'Manoeuvre and Fire', cp: 1, at: { movement: 'own' }, steps: ['mv-move'], text: 'Wenn eine Custodes-Einheit zurückweicht: Sie darf diesen Zug trotzdem schießen und angreifen.' },
      { name: 'Tip of the Talon', cp: 1, at: { shooting: 'own' }, text: 'Wenn eine Custodes-Einheit zum Schießen gewählt wird: +1 Stärke gegen Ziele ≤ 9".' },
      { name: 'Rapid Reactions', cp: 1, at: { movement: 'opp' }, steps: ['mv-move'], react: 'wenn eine deiner Einheiten vor Custodes-Infanterie zurückweicht', text: 'Wenn ein Gegner zurückgewichen ist: Eine Custodes-INFANTRY-Einheit, die zu Beginn der Phase mit ihm im Nahkampf war, schießt sofort – nur auf diesen Gegner.' },
    ]),
    det('dread-host', 'Dread Host', 1, HOST, [
      { name: 'Lightning Wrath', cp: 1, at: { fight: 'any' }, steps: ['ft-pile', 'ft-fight'], text: 'Wenn eine Custodes-Einheit zum Heranrücken (Pile-in) gewählt wird: Sie rückt bis zu W3+3" statt 3" heran.' },
      { name: 'Golden Light of the Moiraides', cp: 2, at: { movement: 'own' }, steps: ['mv-move'], text: 'Wenn eine Custodes-Einheit aus der Reserve ankommt: Bis zu deinem nächsten Zug haben Attacken gegen sie -1 auf Treffer, und Feuerschutz (Snap Shooting) darf sie nicht als Ziel wählen.' },
      { name: 'Preternatural Rapidity', cp: 1, at: { movement: 'own' }, steps: ['mv-move'], text: 'Nach dem Vorstoß einer Custodes-Einheit: Sie darf diesen Zug trotzdem angreifen.' },
    ]),
    det('emperors-chosen', "Emperor's Chosen", 1, HOST, [
      auramite,
      focus,
      { name: 'Impenetrable Bastion', cp: 1, at: { movement: 'own' }, steps: ['mv-move'], text: 'Am Ende deiner Bewegungsphase, für eine Custodes-Einheit (nicht MONSTER/VEHICLE): Ein Missionsziel, das sie kontrolliert, ist gesichert (secured).' },
    ]),
    det('emissaries', 'Emissaries Imperatus', 1, HOST, [
      { name: 'Bearers of His Light', cp: 1, at: { fight: 'any' }, steps: ['ft-fight'], text: 'Wenn eine Custodes-Einheit zum Kämpfen gewählt wird: Ihre Nahkampfattacken ignorieren Modifikatoren auf Treffer- und Wundwurf.' },
      { name: 'Slayers of Nightmares', cp: 1, at: { fight: 'any' }, steps: ['ft-fight'], text: 'Wenn eine Custodes-Einheit zum Kämpfen gewählt wird: +1 auf Verwunden im Nahkampf gegen Ziele, deren Widerstand höher ist als ihrer.' },
      { name: 'Selfless Service', cp: 1, at: { charge: 'opp' }, steps: ['ch-heroic'], text: 'Am Ende der gegnerischen Angriffsphase: Eine Custodes-Einheit ≤ 6" von einem Gegner und nicht im Nahkampf greift an, Wurf höchstens 6, jedes Ziel ≤ 6" wählbar. VEHICLE nur mit CHARACTER oder WALKER.' },
    ]),
    det('shadowkeepers', 'Shadowkeepers', 1, HOST, [
      { name: 'Grim Responsibility', cp: 1, at: { fight: 'any' }, steps: ['ft-fight'], text: 'Wenn eine Custodes-INFANTRY-Einheit zum Kämpfen gewählt wird: [LETHAL HITS] im Nahkampf gegen CHARACTER und MONSTER.' },
      { name: 'No Escape', cp: 2, at: { movement: 'opp' }, steps: ['mv-move'], react: 'wenn eine deiner Einheiten zurückweicht und ≤ 6" von Custodes-Infanterie steht', text: 'Wenn ein Gegner zurückgewichen ist: Eine Custodes-INFANTRY-Einheit ≤ 6" von ihm und nicht im Nahkampf greift sofort an – nur gegen Einheiten, die diese Phase zurückgewichen sind.' },
      { name: 'Indomitable Guardians', cp: 1, at: { fight: 'opp' }, steps: [], afterEnemyFought: true, text: 'Nachdem ein Gegner zugeschlagen hat: Eine kampfberechtigte Custodes-Einheit in Reichweite eines Missionsziels bekommt Fights First und kämpft als Nächstes.' },
    ]),
    det('solar-watch', 'Solar Watch', 1, HOST, [
      { name: 'Inexorable', cp: 1, at: { movement: 'own' }, steps: ['mv-move'], text: 'Wenn eine Custodes-Einheit zum Bewegen gewählt wird: Bis Zugende ignoriert sie Modifikatoren auf M, Vorstoß- und Angriffswurf.' },
      { name: "At Spear's Length", cp: 1, at: { movement: 'own' }, steps: ['mv-move'], text: 'Wenn eine Custodes-Einheit zurückweicht: Sie darf diesen Zug trotzdem schießen.' },
      { name: 'Gravimetric Grenade', cp: 1, at: { charge: 'opp' }, steps: ['ch-start'], text: 'Zu Beginn der gegnerischen Angriffsphase, für eine Custodes-Einheit, die nicht im Nahkampf ist: Ein sichtbarer Gegner ≤ 12" hat -1 auf seine Angriffswürfe.' },
    ]),
    det('companions', 'Honoured Companions', 1, undefined, [
      { name: "Emperor's Domain", cp: 1, at: { fight: 'any' }, steps: ['ft-cons'], text: 'Wenn eine TRUSTED-SENTINEL-Einheit konsolidiert: Sie darf den Modus „Missionsziel“ wählen, auch wenn sie die Voraussetzungen dafür nicht erfüllt.' },
      { name: 'Avenge the Fallen', cp: 1, at: { fight: 'any' }, steps: ['ft-fight'], text: 'Wenn eine TRUSTED-SENTINEL-Einheit unter Startstärke zum Kämpfen gewählt wird: +2 Attacken für ihre Nahkampfwaffen (nicht für CHARACTER-Modelle).' },
      swift,
    ]),
    det('auric-champions', 'Auric Champions', 1, undefined, [
      { name: 'Gilded Champion', cp: 1, at: ANY, text: 'Nachdem ein Custodes-CHARACTER eine Fähigkeit genutzt hat, die nur einmal pro Schlacht geht: Er darf sie ein weiteres Mal nutzen, aber nicht in dieser Phase. Pro Modell einmal je Schlacht.' },
      { name: 'Duty Unto Death', cp: 1, at: { fight: 'any' }, steps: ['ft-fight'], react: 'wenn du eine Custodes-Einheit als Ziel wählst', text: 'Wenn ein Gegner eine deiner Custodes-Einheiten als Ziel wählt: Für jedes zerstörte Modell, dessen Einheit noch nicht gekämpft hat, W6 (+1 für CHARACTER). Bei 3+ bleibt es stehen, bis die Einheit gekämpft hat oder die Phase endet.' },
    ]),
    det('lions', 'Lions of the Emperor', 1, undefined, [
      { name: 'Vigil Unending', cp: 2, at: SHOT_OR_FIGHT, steps: ['sh-shoot', 'ft-fight'], react: 'wenn du eine TERMINATOR-Einheit als Ziel wählst', text: 'Wenn ein Gegner eine deiner TERMINATOR-Einheiten als Ziel wählt: -1 Schaden für seine Attacken gegen sie, bis er fertig ist.' },
      { name: 'Unleash the Lions', cp: 1, at: { command: 'own' }, steps: ['cmd-abilities'], text: 'Eine TERMINATOR-Einheit mit 2+ Modellen teilt sich in Einheiten aus je einem Modell (Startstärke 1). Schon verbrauchte „Einmal pro Schlacht“-Fähigkeiten bleiben verbraucht.' },
      { name: 'Fury of the Emperor', cp: 1, at: { charge: 'own' }, steps: ['ch-charge'], text: 'Wenn eine TERMINATOR-Einheit, die diesen Zug aus der Reserve ankam, einen Angriff ansagt: +2 auf ihre Angriffswürfe.' },
    ]),
    det('moritoi', 'Might of the Moritoi', 1, undefined, [
      { name: 'Honoured Interred', cp: 1, at: { shooting: 'own', fight: 'any' }, steps: ['sh-shoot', 'ft-pile', 'ft-fight'], text: 'Für einen DREADNOUGHT: Custodes-Einheiten innerhalb 6" um ihn dürfen Trefferwürfe von 1 wiederholen (Aura).' },
      { name: 'Unceasing Onslaught', cp: 1, at: { movement: 'own' }, steps: ['mv-move'], text: 'Nach dem Vorstoß eines DREADNOUGHT: Seine Fernkampfwaffen haben [ASSAULT], und er darf diesen Zug trotzdem angreifen.' },
      { name: 'Unstoppable Momentum', cp: 1, at: { movement: 'own', charge: 'own' }, steps: ['mv-move', 'ch-charge'], text: 'Wenn ein DREADNOUGHT zum Bewegen gewählt wird oder einen Angriff ansagt: Er bekommt MOBILE und kommt horizontal durch dichtes Gelände.' },
    ]),
    det('grav-assault', 'Grav-Assault Force', 1, undefined, [
      { name: 'Victory Before Death', cp: 1, at: ANY, text: 'Wenn deine GRAV-ASSAULT-Einheit in Reichweite eines Missionsziels zerstört wird: Ein Ziel, das sie kontrolliert hat, ist gesichert – wenn kein Gegner (außer AIRCRAFT) in Reichweite ist.' },
      { name: 'Advanced Stabilisers', cp: 1, at: { shooting: 'own' }, text: 'Wenn eine GRAV-ASSAULT-Einheit zum Schießen gewählt wird: Ihre Fernkampfwaffen haben [ASSAULT].' },
      { name: 'Inevitable Annihilation', cp: 1, at: { shooting: 'own' }, text: 'Wenn eine GRAV-ASSAULT-Einheit zum Schießen gewählt wird: Sie ignoriert Modifikatoren auf BS und Trefferwurf.' },
    ]),
    det('null-maiden', 'Null Maiden Vigil', 1, undefined, [
      { name: 'Anathema Blademastery', cp: 1, at: { fight: 'any' }, steps: ['ft-fight'], text: 'Wenn ein VIGILATOR SQUAD zum Kämpfen gewählt wird: Wähle [SUSTAINED HITS 1] oder [LETHAL HITS] für seine Attacken.' },
      { name: 'Psy-Chaff Volley', cp: 1, at: { shooting: 'own' }, text: 'Nachdem ein PROSECUTOR SQUAD geschossen hat: Gegen eine getroffene Gegnereinheit ist die AP von Attacken bis Zugende um 1 besser.' },
      { name: 'Purgation Sweep', cp: 1, at: { shooting: 'own' }, text: 'Wenn ein WITCHSEEKER SQUAD zum Schießen gewählt wird: +1 Attacke für [TORRENT]-Waffen, +2 gegen PSYKER oder geschockte Ziele.' },
    ]),
  ],
};
