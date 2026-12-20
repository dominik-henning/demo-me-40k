# Fraktionen

Eine Fraktion bringt Armeeregeln, Kontingente (Detachments) und deren Stratagems mit. Die App kennt keine Einheiten und keine Datenblätter: Sie erinnert nur zum richtigen Zeitpunkt an Regeln und bietet Stratagems an.

## Quelle

- Regeln, Kontingente und Stratagems von **Wahapedia** nehmen: <https://wahapedia.ru/wh40k11ed/> → Fraktion wählen, Seite der Fraktion (11. Edition, inklusive Errata). Die Core Rules liegen schon in `rules/core-rules-11th-extract.md`.
- **In eigenen Worten** und auf Deutsch zusammenfassen, keine Texte wörtlich übernehmen (das Repository ist öffentlich). Namen von Regeln, Stratagems und Schlüsselwörtern (z. B. `[LETHAL HITS]`, `CHARACTER`) bleiben englisch.
- Oben in der Datei Stand und Quelle notieren, z. B. „Stand: Wahapedia inkl. Errata, abgerufen Januar 2027 (inoffiziell)“, und was fehlt (Enhancements, Datenblätter, Crusade, Boarding Actions).

## Neue Fraktion anlegen

1. **Datei anlegen:** `src/factions/<fraktion>.ts`, z. B. `necrons.ts`. Als Vorlage dient `adeptusCustodes.ts` (Armeeregeln mit Zeitpunkt, `boost`) oder `chaosKnights.ts` (Erinnerungen `rules`, `powers`). Die Datei exportiert ein `Faction`-Objekt (siehe `types.ts`).
2. **Eintragen:** in `index.ts` importieren und in die Liste `FACTIONS` aufnehmen. Danach erscheint die Fraktion automatisch in der Armeewahl.
3. **Doku anpassen:** die Liste „Bisher: …“ in `app/README.md` (Tabelle, Zeile `src/factions/`) und im Haupt-`README.md` ergänzen.
4. **Prüfen:** im Ordner `app/` `npm run typecheck` und `npm test`. Der Test „Fraktionsdaten“ prüft jede Fraktion automatisch: Schlüssel eindeutig, alle Schritt-ids gültig, jedes Stratagem wird irgendwann angeboten.

## Aufbau der Datei

| Feld | Inhalt |
|---|---|
| `id`, `name` | z. B. `'necrons'`, `'Necrons'`; id nur Kleinbuchstaben und Bindestriche |
| `rules` | Armeeregeln als Erinnerung (`RuleNote`): `title`, `at` (Schritt-id → `own`/`opp`/`any`), `text`; `foe` = Fassung für den Gegner, wenn die Regel ihn betrifft |
| `army` | Regeln mit festem Zeitpunkt (`timed`, wie die Ka’tah) und dauernde Regeln nur zum Nachschlagen (`passive`) |
| `powers` | Fähigkeiten, die in bestimmten Runden dazukommen (wie Harbingers of Dread) |
| `roundCp` | möglicher Zusatz-CP je Runde (Aquila Commander, Strategic Commander); die App fragt nach |
| `detachments` | Kontingente, siehe unten |

**Kontingent (`Detachment`):** `id`, `name`, `dp` (Detachment Points, 25.03), optional `unique` (z. B. `'Shield Host'`, schließt gleichartige aus), `rules`, `boost` und `stratagems`.

**Stratagem (`FactionStratagem`):**

- `key`: eindeutig, Form `f:<fraktion>:<kontingent>:<name>`. Die Hilfsfunktion `det(...)` in den Vorlagen baut ihn aus dem Namen; dafür ein eigenes Kürzel wählen (bisher `ac` für Custodes, `ck` für Chaos Knights).
- `cp`, `name`, `text` (Auslöser und Wirkung in eigenen Worten).
- `at`: Phase → wessen Zug (`own`, `opp`, `any`). Konstanten wie `ANY` und `SHOT_OR_FIGHT` aus den Vorlagen übernehmen.
- `steps`: Schritte, in denen die App es anbietet (ohne Angabe: jeder Schritt der Phase).
- `react`: Reaktion mitten im Zug des Gegners, Kurzform des Auslösers als Hinweis.
- `afterEnemyFought`: wird wie Counteroffensive nach einem gegnerischen Zuschlagen angeboten.
- `freeIf`: Bedingung, unter der es 0 CP kostet.

## Gültige Schritt-ids

| Phase | Schritte |
|---|---|
| Vorbereitung | `pre-armies` |
| Kommando | `cmd-shock`, `cmd-abilities` |
| Bewegung | `mv-move`, `mv-react` |
| Schuss | `sh-smoke`, `sh-shoot` |
| Angriff | `ch-start`, `ch-charge`, `ch-heroic` |
| Nahkampf | `ft-pile`, `ft-fight`, `ft-cons` |
| Zugende | `end-turn` |

Kommen neue Schritte in `src/game/engine.ts` dazu, auch die Liste `known` im Test in `src/game/engine.test.ts` ergänzen.
