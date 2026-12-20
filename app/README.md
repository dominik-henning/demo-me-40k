# Kommandotisch – die App

Spielbegleiter für ein Demospiel Warhammer 40.000 (11. Edition). Die Spieler bewegen, messen und würfeln selbst; die App führt durch die Phasen, fragt zum richtigen Zeitpunkt nach Reaktionen und verwaltet Kommandopunkte, Stratagems und Siegpunkte.

Technik: React 19 + TypeScript + Vite, Capacitor 7 für Android und iOS.

## Entwickeln

```bash
cd app
npm install
npm run dev        # lokaler Server mit Hot Reload
npm test           # Tests der Spiellogik
npm run build      # Typprüfung + Produktions-Build nach dist/
```

## Aufbau

| Ordner | Inhalt |
|---|---|
| `src/game/` | Spiellogik ohne Oberfläche: Typen, Stratagems, Schritte je Phase, Reducer mit Rückgängig, Tests |
| `src/content/` | Texte: Schrittinhalte, Entscheidungshilfen, Regelverzeichnis |
| `src/factions/` | Fraktionen mit Kontingenten (Detachments) und ihren Stratagems, dazu Armeeregeln; neue Fraktion als Datei anlegen und in `index.ts` eintragen. Bisher: Adeptus Custodes und Chaos Knights (nach Wahapedia, Dezember 2026, in eigenen Worten) |
| `src/missions/` | Missionen und ihr Datenformat (siehe `src/missions/README.md`) |
| `src/components/` | Oberfläche: Startbildschirm, Spielerhälften, Leiste, Hilfen, Spielende |
| `assets/` | Quellbilder für App-Icon und Startbildschirm |

**Armeeregeln:** Regeln mit festem Zeitpunkt (bei den Custodes die Ka’tah) stehen als `army.timed` in der Fraktionsdatei, mit `at` (Phase und wessen Zug) und `steps` (Schritt) wie bei den Stratagems. Sie kosten keine CP und sind nicht auf einmal pro Phase begrenzt. Ein Kontingent kann über `boost` eine davon verstärken (Favoured Ka’tah). `army.passive` erscheint nur unter „Regeln nachschlagen“. Für `roundCp` (Aquila Commander, Strategic Commander) fragt die App zu Beginn jeder Schlachtrunde nach, denn sie kennt den Warlord nicht. Welche Einheit bereit ist, merken sich die Spieler mit Markern; die App verfolgt keine Einheiten.

**Bildschirm:** Das Tablet liegt quer zwischen beiden Spielern. Der ganze Bildschirm gehört dem Spieler, der gerade handeln muss (auch bei Reaktionen und im Nahkampf), und dreht sich beim Wechsel automatisch zum anderen Spieler. Der Wartende sieht am fernen Rand eine schmale, zu ihm gedrehte Leiste mit seinen Punkten und kann die Ansicht mit „Ansicht zu mir“ kurz zu sich holen, etwa für einen Command Re-roll. Der Knopf ⟲ in der Leiste schaltet das Drehen aus (auf dem Handy ist es standardmäßig aus).

Der Spielstand wird nach jedem Schritt im Gerät gespeichert (`localStorage`); der Bildschirm bleibt während der Partie an (Capacitor-Plugin Keep Awake bzw. Screen Wake Lock im Browser).

## Web (GitHub Pages)

Jeder Push auf `main`, der `app/` ändert, baut die App und veröffentlicht sie über `.github/workflows/pages.yml`. Einmalig nötig: **Settings → Pages → Source: GitHub Actions**.

## Android

- **Testversion ohne eigenes Setup:** Der Workflow „Android-Testversion (APK)“ baut bei jedem Push eine Debug-APK. Unter *Actions → letzter Lauf → Artifacts* herunterladen und auf dem Tablet installieren (Installation aus unbekannten Quellen erlauben).
- **Selbst bauen:** Android Studio installieren, dann
  ```bash
  npx cap add android      # nur beim ersten Mal
  npm run assets           # App-Icon und Startbildschirm
  npm run cap:android      # baut, synchronisiert und öffnet Android Studio
  ```
  Für den Play Store in Android Studio *Build → Generate Signed Bundle* wählen.

## iOS

Braucht einen Mac mit Xcode und einen Apple-Developer-Account.

```bash
npx cap add ios          # nur beim ersten Mal
npm run assets
npm run cap:ios          # öffnet Xcode; dort Team wählen, auf Gerät starten oder archivieren
```

## Vor einer Veröffentlichung im Store

- App-ID in `capacitor.config.ts` (`io.github.dominikhenning.kommandotisch`) prüfen – sie lässt sich nach dem ersten Store-Upload nicht mehr ändern.
- Name und Beschreibung ohne geschützte Marken wählen. Warhammer und Warhammer 40,000 sind Marken von Games Workshop; deren IP-Richtlinien für Fan-Projekte vorher lesen.
