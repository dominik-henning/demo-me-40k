# Missionen

Die Core Rules lassen Spielfeld, Aufstellung, Missionsziele und Siegpunkte offen. Das liefert eine **Mission**. Die App zeigt die Wertungen einer Mission jeweils zum richtigen Zeitpunkt an; die Spieler tragen die Siegpunkte selbst ein.

## Neue Mission anlegen

1. In `index.ts` ein Objekt vom Typ `Mission` (siehe `types.ts`) anlegen.
2. In die Liste `MISSIONS` eintragen. Es erscheint automatisch auf dem Startbildschirm.

```ts
const meineMission: Mission = {
  id: 'meine-mission',            // eindeutig, nur Kleinbuchstaben und Bindestriche
  name: 'Meine Mission',
  summary: 'Ein Satz für den Startbildschirm.',
  battleRounds: 5,
  battlefield: 'Spielfeld, Gelände, Lage der Missionsziele …',   // optional, erscheint in der Vorbereitung
  deployment: 'Aufstellungszonen und Reihenfolge …',             // optional
  objectives: 'Was als Missionsziel zählt …',                     // optional
  scoring: [
    { id: 'halten', timing: 'endOfCommandPhase', who: 'activePlayer', fromRound: 2, text: '…' },
  ],
  rules: [{ title: 'Sonderregel', text: '…' }],                   // optional, erscheint vor dem ersten Zug
};
```

## Zeitpunkte (`timing`)

| Wert | Wann die App die Wertung anzeigt |
|---|---|
| `endOfCommandPhase` | im Schritt „Kommandofähigkeiten“ des aktiven Spielers |
| `endOfTurn` | im Schritt „Zug abschließen“ |
| `endOfBattleRound` | im Schritt „Zug abschließen“ des zweiten Spielers der Runde |
| `endOfBattle` | auf dem Spielende-Bildschirm, bevor der Sieger feststeht |

`fromRound` und `toRound` begrenzen die Runden, `who` sagt, ob nur der Spieler am Zug (`activePlayer`) oder beide (`bothPlayers`) werten.

Bitte keine Texte aus offiziellen Missionskarten wörtlich übernehmen, wenn das Repository öffentlich ist – lieber in eigenen Worten zusammenfassen.
