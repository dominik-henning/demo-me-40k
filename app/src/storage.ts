import type { Session } from './game/engine';
import type { GameState } from './game/types';

const KEY = 'kommandotisch.session.v1';
const ROT_KEY = 'kommandotisch.rotate.v1';

/** Ältere Spielstände haben noch keine Armee bzw. keine Angabe zum Zusatz-CP. */
export function withArmies(g: GameState): GameState {
  const fix = (sd: GameState['sides']['teal']) => ({ ...sd, faction: sd.faction ?? '', detachments: sd.detachments ?? [], powers: sd.powers ?? {}, roundCp: sd.roundCp ?? { round: 0, off: false } });
  return { ...g, sides: { teal: fix(g.sides.teal), red: fix(g.sides.red) } };
}

/** Spielstand im Gerät speichern. localStorage funktioniert im Browser und in der Capacitor-WebView. */
export function loadSession(): Session | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const s = JSON.parse(raw) as Session;
    if (!s?.present || s.present.v !== 1 || !Array.isArray(s.past)) return null;
    return { present: withArmies(s.present), past: s.past.map(withArmies) };
  } catch {
    return null;
  }
}

export function saveSession(s: Session | null) {
  try {
    if (s) localStorage.setItem(KEY, JSON.stringify(s));
    else localStorage.removeItem(KEY);
  } catch {
    /* Speicher nicht verfügbar – Spiel läuft trotzdem weiter */
  }
}

export function loadRotate(defaultValue: boolean): boolean {
  try {
    const v = localStorage.getItem(ROT_KEY);
    return v === null ? defaultValue : v === '1';
  } catch {
    return defaultValue;
  }
}

export function saveRotate(v: boolean) {
  try { localStorage.setItem(ROT_KEY, v ? '1' : '0'); } catch { /* egal */ }
}
