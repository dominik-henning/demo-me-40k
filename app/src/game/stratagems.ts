import { factionStrat } from '../factions';
import type { FactionStratKey } from '../factions/types';
import type { CoreStratKey, StratKey } from './types';

export interface Stratagem {
  name: string;
  cp: number;
  /** own = nur im eigenen Zug, opp = nur im Zug des Gegners, any = beides */
  who?: 'own' | 'opp' | 'any';
  ref: string;
  text: string;
  /** Bedingung, unter der es 0 CP kostet */
  freeIf?: string;
}

/** Core Stratagems der 11. Edition (Regel 15), in eigenen Worten. */
export const STRATAGEMS: Record<CoreStratKey, Stratagem> = {
  reroll: { name: 'Command Re-roll', cp: 1, who: 'any', ref: '15.02', text: 'Direkt nach einem eigenen Vorstoß-, Angriffs-, Schadens-, Hazard-, Treffer-, Rettungs- oder Wundwurf: einen Würfel neu werfen (Angriffswurf immer komplett).' },
  epic: { name: 'Epic Challenge', cp: 1, who: 'any', ref: '15.03', text: 'Wenn eine eigene CHARACTER-Einheit zum Kämpfen gewählt wurde: ihre Nahkampfwaffen bekommen [PRECISION].' },
  brave: { name: 'Insane Bravery', cp: 1, who: 'own', ref: '15.04', text: 'Vor einem Battle-shock-Test: Er gelingt automatisch. Nicht für Einheiten, die schon geschockt sind. Nur einmal pro Schlacht.' },
  expl: { name: 'Explosives', cp: 1, who: 'own', ref: '15.05', text: 'Eine EXPLOSIVES/GRENADES-Einheit ohne Vorstoß wirft auf einen Gegner ≤ 8". 6W6, jede 4+ ist eine tödliche Wunde.' },
  crush: { name: 'Crushing Impact', cp: 1, who: 'own', ref: '15.06', text: 'Nach dem Angriff eines MONSTER/VEHICLE: W6 in Höhe seiner T. Jede 1 = tödliche Wunde für dich, jede 5+ = für den Gegner (max. 6).' },
  ingress: { name: 'Rapid Ingress', cp: 1, who: 'opp', ref: '15.07', text: 'Eine deiner Einheiten aus der Reserve kommt jetzt an. Nicht in Runde 1.' },
  overwatch: { name: 'Fire Overwatch', cp: 1, who: 'opp', ref: '15.08', text: 'Eine deiner Einheiten (nicht im Nahkampf) schießt auf ein sichtbares Ziel ≤ 24". Sie trifft nur auf eine unmodifizierte 6 (kein kritischer Treffer), keine Wiederholungswürfe.' },
  smoke: { name: 'Smokescreen', cp: 1, who: 'opp', ref: '15.10', text: 'Eine SMOKE-Einheit und alles, was sie verdeckt, hat in dieser Schussphase Deckung.' },
  heroic: { name: 'Heroic Intervention', cp: 1, who: 'opp', ref: '15.11', text: 'Eine deiner Einheiten ≤ 12" vom Gegner, nicht im Nahkampf, greift an – nur gegen Einheiten, die gerade angegriffen haben.' },
  counter: { name: 'Counteroffensive', cp: 2, who: 'opp', ref: '15.12', text: 'Direkt nachdem eine gegnerische Einheit zugeschlagen hat: eine deiner Einheiten kämpft als Nächstes.' },
};

export const STRAT_KEYS = Object.keys(STRATAGEMS) as CoreStratKey[];

export const isFactionKey = (k: StratKey): k is FactionStratKey => k.startsWith('f:');

/** Allgemeines oder Fraktions-Stratagem nachschlagen. */
export function strat(k: StratKey): Stratagem {
  if (!isFactionKey(k)) return STRATAGEMS[k];
  const f = factionStrat(k);
  return f ? { name: f.name, cp: f.cp, ref: 'Kontingent', text: f.text, freeIf: f.freeIf } : { name: k, cp: 0, ref: '', text: '' };
}
