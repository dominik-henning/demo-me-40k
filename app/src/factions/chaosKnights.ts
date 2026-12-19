import type { BattlePhase, Detachment, Faction, FactionStratagem, RuleNote, Turn } from './types';

/**
 * Chaos Knights, 11. Edition: Armeeregeln, Kontingente und Stratagems in eigenen Worten.
 * Stand: Wahapedia inkl. Errata, abgerufen Dezember 2026 (inoffiziell).
 * Nicht enthalten: Enhancements, Datenblätter, Crusade und Boarding Actions.
 */
const SHOT_OR_FIGHT: Partial<Record<BattlePhase, Turn>> = { shooting: 'opp', fight: 'any' };
const ANY: Partial<Record<BattlePhase, Turn>> = { command: 'any', movement: 'any', shooting: 'any', charge: 'any', fight: 'any' };
const PHASE_END = ['cmd-abilities', 'mv-move', 'sh-shoot', 'ch-charge', 'ft-cons'];
const ATTACKS = ['sh-shoot', 'ft-fight'];
const MORTALS = ['mv-move', 'sh-shoot', 'ch-charge', 'ft-fight'];

type Def = Omit<FactionStratagem, 'key'>;
const det = (id: string, name: string, dp: number, rules: RuleNote[], defs: Def[], allPowers?: true): Detachment => ({
  id, name, dp, rules, allPowers,
  stratagems: defs.map((d) => ({ ...d, key: `f:ck:${id}:${d.name.toLowerCase().replace(/[^a-z]+/g, '-')}` })),
});

const SURGE = 'Malefic Surge';

export const CHAOS_KNIGHTS: Faction = {
  id: 'chaos-knights',
  name: 'Chaos Knights',
  rules: [
    { title: 'Dreadblades', at: { 'pre-armies': 'any' }, text: 'Besteht eine Armee nur aus CHAOS-Modellen, darf sie 1 TITANIC Chaos Knight oder bis zu 3 WAR DOGS als Verbündete aufnehmen. Diese dürfen nicht WARLORD sein und keine Enhancements tragen.' },
    { title: 'Super-heavy Walker', at: { 'mv-move': 'own' }, text: 'Deine Knights laufen durch gegnerische Modelle (nicht TITANIC) und durch Gelände bis 4" Höhe. Du darfst ihnen vorher zusätzlich MOBILE geben. Dann würfelst du nach der Bewegung einen W6: Bei 1 erleidet die Einheit W3 tödliche Wunden.' },
  ],
  roundStart: 'Hat dein WARLORD die Fähigkeit Strategic Commander, bekommst du jetzt 1 zusätzlichen CP.',
  powers: {
    title: 'Harbingers of Dread',
    rounds: [1, 2, 4],
    intro: 'Wähle eine neue Dread-Fähigkeit. Oder würfle stattdessen zwei W6 und nimm beide Ergebnisse; doppelte und schon aktive Zahlen würfelst du neu. Gewähltes gilt bis zum Ende der Schlacht.',
    base: { title: 'Deathly Terror', at: { 'cmd-shock': 'opp' }, text: 'Gegner ≤ 9" um deine Knights haben einen um 1 schlechteren Ld-Wert.', foe: 'Deine Einheiten ≤ 9" um einen Chaos Knight haben einen um 1 schlechteren Ld-Wert.' },
    list: [
      { id: 'despair', title: 'Despair', at: { 'cmd-abilities': 'own' }, text: 'Wähle einen Gegner ≤ 12" um deinen Knight-CHARACTER: Er macht einen Battle-shock-Test.' },
      { id: 'doom', title: 'Doom', at: { 'sh-shoot': 'own', 'ft-fight': 'any' }, text: '+1 auf Verwunden gegen geschockte Einheiten.' },
      { id: 'darkness', title: 'Darkness', at: { 'sh-shoot': 'opp' }, text: 'Deine Knights haben Stealth: gegen Beschuss immer Deckung.', foe: 'Die Chaos Knights haben Stealth, also gegen Beschuss immer Deckung – auch gegen [IGNORES COVER].' },
      { id: 'dismay', title: 'Dismay', at: { 'cmd-shock': 'opp' }, text: 'Gegner ≤ 9", die unter Startstärke sind, müssen einen Battle-shock-Test machen.', foe: 'Teste auch jede deiner Einheiten ≤ 9" um einen Chaos Knight, die unter Startstärke ist.' },
      { id: 'delirium', title: 'Delirium', at: { 'cmd-shock': 'opp', 'cmd-abilities': 'own' }, text: 'Gegner ≤ 9", die einen Battle-shock-Test nicht schaffen, erleiden W3 tödliche Wunden.', foe: 'Schafft deine Einheit ≤ 9" um einen Chaos Knight den Test nicht, erleidet sie W3 tödliche Wunden.' },
      { id: 'dominion', title: 'Dominion', at: { 'cmd-shock': 'opp', 'cmd-abilities': 'own' }, text: 'Deine Auren reichen 3" weiter, auch Despair, Dismay und Delirium.', foe: 'Die Auren der Chaos Knights reichen 3" weiter (Dismay und Delirium also 12").' },
    ],
  },
  detachments: [
    det('traitoris', 'Traitoris Lance', 2, [], [
      { name: 'Pterrorshades', cp: 1, at: ANY, steps: ['cmd-shock', 'cmd-abilities', 'ft-fight'], react: 'wenn deine Einheit einen Battle-shock-Test nicht schafft', text: 'Wenn ein Gegner ≤ 12" um deine Knight-Einheit einen Battle-shock-Test nicht schafft: 6W6, jede 4+ ist eine tödliche Wunde für ihn. Ein Modell deiner Einheit heilt 1 Lebenspunkt. Nur einmal je Runde.' },
      { name: 'Conquerors Without Mercy', cp: 1, at: { fight: 'any' }, steps: ['ft-pile', 'ft-fight'], text: 'Für einen Knight, der diesen Zug angegriffen und noch nicht gekämpft hat: Die AP seiner Nahkampfwaffen ist um 1 besser. Zerstört er eine Einheit, macht danach jeder Gegner ≤ 6" einen Battle-shock-Test.' },
      { name: 'Disdain for the Weak', cp: 1, at: { fight: 'any' }, steps: ['ft-fight'], react: 'wenn du einen Knight als Ziel wählst', text: 'Wenn ein Gegner deine Knight-Einheit als Ziel wählt: Feel No Pain 6+ bis Phasenende, gegen Attacken geschockter Modelle 5+.' },
      { name: 'A Long Leash', cp: 1, at: { command: 'own' }, steps: ['cmd-abilities'], text: 'Für einen ABHORRENT und bis zu zwei WAR-DOG-Einheiten: Die WAR DOGS gelten bis zu deiner nächsten Kommandophase als in Reichweite seiner Auren.' },
      { name: 'Imperious Advance', cp: 1, at: { movement: 'own', charge: 'own' }, steps: ['mv-move', 'ch-charge'], text: 'Für bis zu zwei WAR-DOG-Einheiten oder einen TITANIC Knight: Sie bewegen sich diese Phase durch alle Modelle und jedes Gelände. Desperate Escape gelingt automatisch. Super-heavy Walker gilt dabei nicht.' },
      { name: 'Storm of Darkness', cp: 1, at: SHOT_OR_FIGHT, steps: ATTACKS, react: 'wenn du einen Knight als Ziel wählst', text: 'Wenn ein Gegner deine Knight-Einheit als Ziel wählt: Sie hat Stealth, und Nahkampfattacken gegen sie haben -1 auf Treffer.' },
    ], true),
    det('infernal', 'Infernal Lance', 3, [
      { title: SURGE, at: { 'cmd-abilities': 'own' }, text: 'Deine Knight-Einheiten dürfen je einen Ld-Test machen; misslingt er, erleiden sie W3 tödliche Wunden. Danach sind sie so oder so „Empowered“ und dürfen bis zu deiner nächsten Kommandophase eine der drei Fähigkeiten nutzen.' },
      { title: `${SURGE}: Unholy Hunger`, at: { 'mv-move': 'own' }, text: 'Eine Empowered-Einheit darf ihren Bonus jetzt einlösen: +3" Bewegung.' },
      { title: `${SURGE}: Diabolic Power`, at: { 'sh-shoot': 'own', 'ft-fight': 'any' }, text: 'Eine Empowered-Einheit, die schießt oder kämpft, darf ihren Bonus einlösen: [LETHAL HITS] oder [SUSTAINED HITS 1].' },
      { title: `${SURGE}: Unnatural Fortitude`, at: { 'sh-shoot': 'opp', 'ft-fight': 'any' }, text: 'Wird eine Empowered-Einheit als Ziel gewählt, darf sie ihren Bonus einlösen: Rettungswurf 5+ (unverwundbar) oder Feel No Pain 6+.', foe: 'Frag nach, wenn du einen Knight als Ziel wählst: Ist er Empowered, darf er 5+ unverwundbar oder Feel No Pain 6+ wählen.' },
    ], [
      { name: 'Profane Symbiosis', cp: 1, at: ANY, steps: PHASE_END, text: 'Am Ende einer Phase: Eine Knight-Einheit, die nicht Empowered ist, macht einen Malefic Surge. Pro Einheit nur einmal je Runde.' },
      { name: 'Hellforged Construction', cp: 1, at: { fight: 'any' }, steps: ['ft-fight'], react: 'wenn du einen Knight als Ziel wählst', text: 'Wenn ein Gegner deine Knight-Einheit als Ziel wählt: Die AP seiner Attacken gegen sie ist um 1 schlechter, bis er fertig ist.' },
      { name: 'Corrupting Taint', cp: 1, at: { command: 'own' }, steps: ['cmd-abilities'], text: 'Nachdem ein Knight-CHARACTER einen Malefic Surge gemacht hat: Ein Missionsziel in seiner Reichweite, das du kontrollierst, bleibt deins, bis der Gegner dort am Ende einer Phase mehr Kontrolle hat.' },
      { name: 'Unleash Balefire', cp: 1, at: { shooting: 'own' }, text: 'Für eine Knight-Einheit, die noch nicht geschossen hat: Danach macht ein getroffener Gegner einen Battle-shock-Test. Misslingt er, hat dieser bis zum Ende seines nächsten Zugs -2" Bewegung und -2 auf Angriffswürfe.' },
      { name: 'Warp Vision', cp: 1, at: { shooting: 'own' }, text: 'Für eine Knight-Einheit, die noch nicht geschossen hat: Ihre Fernkampfwaffen haben diese Phase [IGNORES COVER].' },
      { name: 'Diabolic Bulwark', cp: 1, at: { shooting: 'opp' }, steps: ['sh-shoot'], react: 'wenn du einen Knight als Ziel wählst', text: 'Wenn ein Gegner deine Knight-Einheit als Ziel wählt: Sie hat bis Phasenende einen unverwundbaren Rettungswurf von 4+.' },
    ]),
    det('lords', 'Lords of Dread', 2, [
      { title: 'Tyrannical Court', at: { 'cmd-abilities': 'any', 'end-turn': 'any' }, text: 'Deine Knight-CHARACTER haben +2 OC.' },
    ], [
      { name: 'Spiteful Demise', cp: 1, at: ANY, steps: MORTALS, react: 'wenn du einen Knight-CHARACTER zerstörst', text: 'Wenn dein Knight-CHARACTER zerstört wird: Sein Deadly Demise löst schon bei 4+ statt bei 6 aus.' },
      { name: 'Runes of Disdain', cp: 2, at: SHOT_OR_FIGHT, steps: ATTACKS, react: 'wenn du einen Knight-CHARACTER als Ziel wählst', text: 'Wenn ein Gegner deinen Knight-CHARACTER als Ziel wählt: -1 Schaden für Attacken gegen ihn bis Phasenende.' },
      { name: 'Titanic Duel', cp: 1, at: { shooting: 'own', fight: 'any' }, steps: ATTACKS, text: 'Für einen Knight-CHARACTER, der noch nicht geschossen bzw. gekämpft hat: Wähle ein gegnerisches MONSTER oder VEHICLE. Gegen dieses Ziel wiederholt er Treffer- und Wundwürfe von 1. Ist es TITANIC, darf er stattdessen alle Treffer- und Wundwürfe wiederholen.' },
      { name: 'Trophy Hunter', cp: 1, at: { fight: 'any' }, steps: ['ft-cons'], text: 'Bevor dein Knight-CHARACTER konsolidiert: Er rückt bis zu 3" weiter, wenn er dabei im Nahkampf endet.' },
      { name: 'Claimed for the Dark Gods', cp: 1, freeIf: 'WARLORD ist auf dem Spielfeld', at: { command: 'own' }, steps: ['cmd-shock'], text: 'Zu Beginn deiner Kommandophase, für einen Knight-CHARACTER an einem Missionsziel, das du kontrollierst: Es bleibt mit Kontrollwert 5 deins, bis der Gegner dort am Ende einer Phase mehr hat.' },
      { name: 'Crushed Like Vermin', cp: 1, at: { movement: 'own' }, steps: ['mv-move'], text: 'Nach der normalen Bewegung eines Knight-CHARACTER: Wähle einen Gegner (nicht MONSTER/VEHICLE), über den er gelaufen ist. 6W6, jede 4+ ist eine tödliche Wunde. Stirbt ein Modell, macht er einen Battle-shock-Test.' },
    ]),
    det('houndpack', 'Houndpack Lance', 2, [
      { title: 'Houndpack Lance', at: { 'pre-armies': 'any' }, text: 'Deine Armee braucht mindestens drei WAR-DOG-Einheiten; sie sind BATTLELINE. Drei davon wählst du aus: Sie werden CHARACTER und haben Strategic Commander.' },
      { title: 'Marked Prey', at: { 'cmd-abilities': 'own' }, text: 'Markiere einen Gegner bis zum Zugende. Attacken deiner WAR DOGS gegen ihn haben [LETHAL HITS] oder [SUSTAINED HITS 1].' },
      { title: 'Marked Prey', at: { 'sh-shoot': 'own', 'ft-fight': 'own' }, text: 'Gegen den markierten Gegner haben deine WAR DOGS [LETHAL HITS] oder [SUSTAINED HITS 1].' },
    ], [
      { name: 'Vox-Howl', cp: 2, at: { shooting: 'any', fight: 'any' }, steps: ['sh-shoot', 'ft-pile'], react: 'bevor diese Phase richtig losgeht', text: 'Zu Beginn der Schuss- oder Nahkampfphase, für eine deiner Einheiten: Jeder Gegner ≤ 6" macht einen Battle-shock-Test. Deine geschockten WAR DOGS ≤ 6" machen einen Ld-Test; gelingt er, sind sie nicht mehr geschockt. Nur einmal je Zug.' },
      { name: 'Hungry for Combat', cp: 1, at: { fight: 'any' }, steps: ['ft-pile'], text: 'Zu Beginn der Nahkampfphase, für zwei oder mehr WAR-DOG-Einheiten im Nahkampf mit demselben Gegner: Sie dürfen nur ihn angreifen, und unmodifizierte Trefferwürfe von 5+ sind kritisch.' },
      { name: 'Cunning Hunter', cp: 1, at: { movement: 'own' }, steps: ['mv-move'], text: 'Nachdem eine WAR-DOG-Einheit zurückgewichen ist: Sie darf diesen Zug trotzdem schießen und angreifen.' },
      { name: 'Animalistic Rage', cp: 1, at: SHOT_OR_FIGHT, steps: ATTACKS, react: 'wenn du einen WAR DOG zerstörst, der diese Phase noch nicht dran war', text: 'Wenn deine WAR-DOG-Einheit zerstört wird und diese Phase noch nicht attackiert hat: Vor Deadly Demise schießt oder kämpft sie noch einmal, nur gegen die Einheit, die sie zerstört hat.' },
      { name: 'Harrying Hounds', cp: 1, at: { movement: 'opp' }, steps: ['mv-move'], react: 'wenn eine deiner Einheiten ihre Bewegung ≤ 8" von einem WAR DOG beendet', text: 'Wenn ein Gegner seine Bewegung ≤ 8" von deiner WAR-DOG-Einheit beendet: Sie bewegt sich sofort normal, bis zu 6".' },
      { name: 'Encircling Pack', cp: 1, at: { fight: 'opp' }, steps: ['ft-cons'], text: 'Am Ende der gegnerischen Nahkampfphase, für eine WAR-DOG-Einheit, die komplett ≤ 12" von Spielfeldrändern steht und nicht im Nahkampf ist: Sie geht zurück in die strategische Reserve.' },
    ]),
    det('helhunt', 'Helhunt Lance', 2, [
      { title: 'Masters of the Pack', at: { 'cmd-abilities': 'own' }, text: 'Wirkt eine Aura deines TITANIC Knight auf WAR DOGS, gilt sie auch für ihn selbst, solange WAR DOGS in ihrer Reichweite sind.' },
    ], [
      { name: 'Feral Arrogance', cp: 1, at: ANY, steps: MORTALS, react: 'wenn ein Knight eine tödliche Wunde erleidet', text: 'Wenn deine Knight-Einheit eine tödliche Wunde erleidet: Feel No Pain 5+ gegen tödliche Wunden bis Phasenende.' },
      { name: 'Merciless Fusillade', cp: 1, at: { shooting: 'own', fight: 'any' }, steps: ['sh-shoot', 'ft-pile'], text: 'Zu Beginn deiner Schussphase oder der Nahkampfphase, für einen TITANIC Knight und bis zu zwei WAR-DOG-Einheiten: Wähle für jede ein Ziel. Ihre Attacken gegen dieses Ziel haben [SUSTAINED HITS 1].' },
      { name: 'Beasthide Manifestation', cp: 1, at: SHOT_OR_FIGHT, steps: ATTACKS, react: 'wenn du einen Knight als Ziel wählst', text: 'Wenn ein Gegner deine Knight-Einheit als Ziel wählt: Die AP seiner Attacken gegen sie ist um 1 schlechter, bis er fertig ist.' },
      { name: 'Flush the Quarry', cp: 1, at: { movement: 'own' }, steps: ['mv-move'], text: 'Zu Beginn deiner Bewegungsphase, für einen TITANIC Knight: Bis zu drei WAR-DOG-Einheiten ≤ 9" um ihn bekommen MOBILE.' },
      { name: 'Contemptuous Volleys', cp: 1, at: { movement: 'own' }, steps: ['mv-move'], text: 'Nachdem eine Knight-Einheit zurückgewichen ist: Sie darf diesen Zug trotzdem schießen und angreifen.' },
      { name: 'Goaded Beast', cp: 1, at: { shooting: 'opp' }, steps: ['sh-shoot'], react: 'nachdem dein Beschuss einen Knight verwundet hat', text: 'Nachdem ein Gegner geschossen und deine Knight-Einheit dabei Lebenspunkte verloren hat: Sie macht einen Surge Move bis W6" auf den nächsten Gegner zu.' },
    ]),
    det('bastions', 'Bastions of Tyranny', 1, [
      { title: 'Annihilate the Unworthy', at: { 'sh-shoot': 'own', 'ft-fight': 'any' }, text: 'Dein KNIGHT TYRANT hat +1 auf Treffer gegen Einheiten unter Startstärke.' },
    ], [
      { name: 'Rune-Cursed Stronghold', cp: 1, at: ANY, steps: MORTALS, react: 'wenn ein KNIGHT TYRANT eine tödliche Wunde erleidet', text: 'Wenn dein KNIGHT TYRANT eine tödliche Wunde erleidet: Feel No Pain 5+ gegen tödliche Wunden.' },
      { name: 'Pitiless Focus', cp: 1, at: { movement: 'own' }, steps: ['mv-move'], text: 'Wenn dein KNIGHT TYRANT zurückweicht: Er darf diesen Zug trotzdem schießen.' },
      { name: 'Intimidating Reminder', cp: 1, at: { shooting: 'own' }, text: 'Nachdem dein KNIGHT TYRANT geschossen hat: Ein getroffener Gegner hat bis zu deiner nächsten Kommandophase -1 auf Treffer.' },
    ]),
    det('warpack', 'Hunting Warpack', 1, [
      { title: 'Scenting Fear', at: { 'sh-shoot': 'own' }, text: 'Deine WAR DOGS dürfen einen sichtbaren Gegner ≤ 24" wittern: Seine Detection Range steigt um 3", versteckte Modelle sind also von weiter weg zu sehen.' },
    ], [
      { name: 'Insensate Bloodthirst', cp: 1, at: { fight: 'any' }, steps: ['ft-fight'], react: 'wenn du einen WAR DOG als Ziel wählst', text: 'Wenn ein Gegner deine WAR-DOG-Einheit als Ziel wählt: Sie hat Feel No Pain 5+.' },
      { name: 'Leash of the Masters', cp: 1, at: { shooting: 'own' }, text: 'Nachdem eine WAR-DOG-Einheit geschossen hat: Sie darf trotzdem noch eine Action beginnen.' },
      { name: 'Stalking Focus', cp: 1, at: { shooting: 'opp' }, steps: ['sh-shoot'], react: 'wenn du einen WAR DOG an einem Missionsziel als Ziel wählst', text: 'Wenn ein Gegner deine WAR-DOG-Einheit in Reichweite eines Missionsziels als Ziel wählt: Die AP seiner Fernkampfattacken gegen sie ist um 1 schlechter, bis er fertig ist.' },
    ]),
    det('iconoclast', 'Iconoclast Fiefdom', 1, [
      { title: 'Wretched Thralls', at: { 'pre-armies': 'any' }, text: 'Du darfst DAMNED-Einheiten für bis zu 500 Punkte aufnehmen.' },
      { title: 'Wretched Thralls', at: { 'cmd-shock': 'own' }, text: 'Deine DAMNED-Einheiten dürfen Ld-Tests wiederholen.' },
    ], [
      { name: 'Avenge the Masters!', cp: 1, at: ANY, steps: MORTALS, react: 'wenn du einen Knight zerstörst', text: 'Wenn ein Gegner deine Knight-Einheit zerstört: Er ist bis zum Ende der Schlacht markiert. Attacken deiner DAMNED gegen ihn haben [LETHAL HITS].' },
      { name: 'Dark Sacrifice', cp: 1, at: { command: 'own' }, steps: ['cmd-abilities'], text: 'Für eine DAMNED-Einheit (nicht ACCURSED CULTISTS) ≤ 9" um einen Knight: Wirf W3+3. Sie erleidet so viele tödliche Wunden, der Knight heilt so viele Lebenspunkte.' },
      { name: 'Coursing Thralls', cp: 1, at: { shooting: 'own' }, text: 'Zu Beginn deiner Schussphase, für eine DAMNED-Einheit: Ein sichtbarer Gegner ≤ 12" wird gejagt. Seine Detection Range steigt um 6".' },
    ]),
  ],
};
