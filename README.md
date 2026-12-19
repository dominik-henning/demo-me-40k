# Warhammer 40.000 Demo Giver

Eine App, mit der zwei Spieler ohne Regelkenntnis ein erstes Spiel Warhammer 40.000 (11. Edition) mit 1000 oder 2000 Punkten bestreiten können. Die App kennt die Regeln und führt beide Schritt für Schritt durch die Partie, statt dass sie sich vorher stundenlang einlesen müssen.

## Inhalt

- **[rules/core-rules-11th-extract.md](rules/core-rules-11th-extract.md)** – Die Grundregeln der 11. Edition als strukturierte Referenz für einen KI-Agenten: alle Phasen, Abläufe, Kennzahlen, Stratagems und Fähigkeiten mit Original-Regelnummern, in eigenen Worten zusammengefasst.
- **[design/](design/)** – Drei Designkonzepte als HTML-Mockups (Feldhandbuch, Kommandotisch, Würfelpfad).
- **[demo/index.html](demo/index.html)** – Klickbare Demo von Konzept 2 „Kommandotisch“ als Spielbegleiter: Die Spieler bewegen, messen und würfeln selbst, die App kennt keine Einheiten. Sie führt durch eine Vorbereitungsphase (Schlachtfeld, Armeen festlegen mit Reservelimit, Aufstellen, Scouts) und alle Phasen über fünf Runden, fragt den wartenden Spieler zum richtigen Zeitpunkt nach Reaktionen (Fire Overwatch, Rapid Ingress, Smokescreen, Heroic Intervention, Counteroffensive), regelt die Nahkampfreihenfolge mit Fights First und verwaltet Kommandopunkte, Stratagem-Grenzen, Missionsziele und Siegpunkte. Entscheidungshilfen mit Ja/Nein-Fragen: Deckung inkl. Plunging Fire, Sichtlinie (Hidden, Obscuring, Solid, Lone Operative), Schussart (Nahdistanz, Sturm, indirekt), Zurückweichen, Gelände, Transporter, Reserven/Aircraft, halbe Stärke, Schaden verteilen und Missionsziele. Dazu ein durchsuchbares Regelverzeichnis mit allen Waffen- und Einheitenfähigkeiten sowie Hinweise zu Overrun Fight, Actions, Aircraft und Reserven nach Runde 3.

- **[app/](app/)** – Die eigentliche App „Kommandotisch“ (React + TypeScript + Vite, Capacitor für Android/iOS): alles aus der Demo plus gespeicherter Spielstand, Rückgängig, Bildschirm bleibt an eine Schnittstelle für Missionen und die Wahl von Fraktion und Kontingenten mit deren Stratagems (bisher Adeptus Custodes und Chaos Knights). Web-Version über GitHub Pages, Android-Testversion als APK aus GitHub Actions. Details in [app/README.md](app/README.md).

## Noch offen

Die Core Rules enthalten **keine** Missionen, Punktekosten oder Spielfeldgrößen (die Grenzen für den Armeeaufbau stehen im Extrakt, Abschnitt 25). Für ein Demospiel mit 1000/2000 Punkten braucht die App zusätzlich:

- Missionsdaten (Missionsdeck bzw. Combat Patrol Companion),
- Datenblätter und Punkte der verwendeten Armeen (App bzw. Munitorum Field Manual).

## Rechtlicher Hinweis

Inoffizielles Fanprojekt, nicht mit Games Workshop verbunden. Warhammer 40,000 und zugehörige Namen sind Marken von Games Workshop Ltd. Der Regelextrakt ist eine eigene Zusammenfassung; das Original-PDF wird bewusst nicht mitgeliefert und ist kostenlos bei Warhammer Community erhältlich.
