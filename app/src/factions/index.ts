import type { Points } from '../game/types';
import { ADEPTUS_CUSTODES } from './adeptusCustodes';
import type { Detachment, Faction, FactionStratagem, FactionStratKey } from './types';

/** Neue Fraktion: Datei nach dem Muster von ./adeptusCustodes.ts anlegen und hier eintragen. */
export const FACTIONS: Faction[] = [ADEPTUS_CUSTODES];

/** Armeewahl eines Spielers. faction = '' heißt: nur allgemeine Stratagems. */
export interface ArmyChoice { faction: string; detachments: string[] }
export const NO_ARMY: ArmyChoice = { faction: '', detachments: [] };

export const getFaction = (id: string): Faction | undefined => FACTIONS.find((f) => f.id === id);

export const chosenDetachments = (a: ArmyChoice): Detachment[] =>
  getFaction(a.faction)?.detachments.filter((d) => a.detachments.includes(d.id)) ?? [];

const BY_KEY = new Map<FactionStratKey, FactionStratagem>(
  FACTIONS.flatMap((f) => f.detachments.flatMap((d) => d.stratagems.map((s) => [s.key, s] as const))),
);
export const factionStrat = (k: FactionStratKey): FactionStratagem | undefined => BY_KEY.get(k);

/** Detachment Points je Spielgröße (25.03). */
export const maxDp = (pts: Points): number => (pts === 1000 ? 2 : 3);
export const sumDp = (a: ArmyChoice): number => chosenDetachments(a).reduce((n, d) => n + d.dp, 0);

/** Leerer String = gültig. Bei 1000 Punkten darf ein einzelnes 3-DP-Kontingent gewählt werden (25.04). */
export function armyError(a: ArmyChoice, pts: Points): string {
  if (!getFaction(a.faction)) return '';
  const ds = chosenDetachments(a);
  if (!ds.length) return 'Wähle mindestens ein Kontingent.';
  const sum = sumDp(a);
  if (sum <= maxDp(pts) || (ds.length === 1 && ds[0].dp === 3)) return '';
  return `Zu viele Kontingente: ${sum} DP, erlaubt sind ${maxDp(pts)}.`;
}

/** Hinweis, wenn mehrere Kontingente dasselbe „Unique“-Merkmal tragen. */
export function uniqueHint(a: ArmyChoice): string {
  const seen = new Set<string>();
  for (const d of chosenDetachments(a)) {
    if (!d.unique) continue;
    if (seen.has(d.unique)) return `Mehrere Kontingente haben das Merkmal „Unique: ${d.unique}“. Prüft in der offiziellen App, ob ihr sie zusammen nehmen dürft.`;
    seen.add(d.unique);
  }
  return '';
}
