# Warhammer 40.000 – 11. Edition: Grundregeln als Agenten-Referenz

> **Quelle:** *Warhammer 40,000 Core Rules*, 11. Edition, kostenloser Download von Warhammer Community (Juni 2026, 88 Seiten). Abgeglichen mit Errata und FAQ über [Wahapedia](https://wahapedia.ru/wh40k11ed/the-rules/core-rules/) (inoffiziell), Stand 18.12.2026; geänderte Stellen sind mit *(Errata)* markiert.
> **Was diese Datei ist:** eine strukturierte Zusammenfassung **in eigenen Worten** – kein Abdruck des Originaltexts. Alle Zahlen, Abläufe und Regelnummern sind übernommen, damit ein KI-Agent Spieler korrekt anleiten kann. Bei Zweifeln gilt immer das Original-PDF bzw. die Warhammer-40.000-App.
> **Rechte:** Warhammer 40,000 und alle zugehörigen Begriffe sind Marken von Games Workshop Ltd. Dieses Projekt ist inoffiziell und nicht mit Games Workshop verbunden.

---

## 0. Hinweise für den Agenten

- **Regelnummern** (z. B. `05.02`) entsprechen der Nummerierung im Original. Verweise immer mit Nummer, damit Spieler im Regelbuch nachschlagen können.
- **Englische Fachbegriffe** stehen in `CODE` oder GROSSBUCHSTABEN (Keywords), weil Datenblätter und App sie so verwenden. Erkläre sie auf Deutsch, nenne aber den Originalbegriff.
- **Keywords** stehen in GROSSBUCHSTABEN (`INFANTRY`, `VEHICLE` …), **Waffenfähigkeiten** in eckigen Klammern (`[BLAST]`, `[LETHAL HITS]` …).
- **Nicht in den Core Rules enthalten** (muss aus Missionsdeck, Combat Patrol Companion bzw. App kommen): Punktekosten, Spielfeldgröße, Missionen, Aufstellungszonen, Siegpunkte, Ablauf vor der Schlacht (Grenzen für den Armeeaufbau stehen in Abschnitt 25; Schritte wie *Declare Battle Formations*, *Resolve Pre-battle Abilities*, *Begin the Battle* werden nur namentlich erwähnt). Erfinde diese Werte nicht, sondern lade sie aus separaten Datenquellen.
- **Erweiterte Definitionen** (in der App, im PDF grün mit ► markiert): u. a. *Rules Sequencing*, *Re-rolls*, *Roll Off*, *Modifying Dice Rolls*, *Within/Wholly Within*, *Random Characteristics*, *Modifying Damage*, *Regaining Lost Wounds*. Sie stehen nicht vollständig im PDF.

### Empfohlene Lernreihenfolge für eine Demo

1. Würfel & Messen (01.04–01.05) → 2. Datenblatt lesen (02) → 3. Bewegen & Kohärenz (03, 09) → 4. Schießen + Angriffssequenz (04, 05, 10) → 5. Nahkampf: Charge & Fight (11, 12) → 6. Command Phase, CP, Battle-shock (08, 01.07) → 7. Gelände & Deckung (13) → 8. Missionsziele (14) → 9. Stratagems (15) → 10. Fortgeschrittenes nur bei Bedarf (17–24).

---

## Spielüberblick (Einleitung)

- Zwei Spieler führen je eine Armee aus Einheiten (Units) von Modellen.
- Gespielt wird eine **Mission** (meist per Missionsdeck gezogen). Sie legt Armeegröße, Spielfeld, Gelände, Aufstellung, Sonderregeln und Siegbedingungen fest.
- Eine Schlacht dauert **normalerweise 5 Battle Rounds**. Jede Runde hat einen Zug pro Spieler, jeder Zug **5 Phasen**.

---

# TEIL A – BASIC RULES

## 01 Core Concepts

| Nr. | Begriff | Inhalt |
|---|---|---|
| 01.01 | Armies | Jeder Spieler kontrolliert alle Modelle seiner Armee. „Controlling player“ = Spieler, dem die betroffenen Modelle gehören. |
| 01.02 | Units and Models | Eine Einheit besteht aus 1+ Modellen, die gemeinsam bewegen und kämpfen. Die **Base gehört zum Modell**. *Friendly* = eigene, *enemy* = gegnerische. Ohne Angabe betrifft eine Regel beide Seiten. Wirkt etwas auf eine Einheit, wirkt es auf jedes Modell darin. |
| 01.03 | Active / Opposing Player | Immer ist genau einer aktiv. Im eigenen Zug ist man aktiv – **Ausnahme:** Wer eine Einheit bewegt, schießen oder kämpfen lässt, ist für diese Aktion aktiver Spieler (relevant z. B. im Fight Phase des Gegners). Außerhalb der Züge (Start/Ende der Runde) gilt der Spieler mit dem ersten Zug als aktiv. |
| 01.04 | Measuring | Maßeinheit **Zoll (")**. Messen ist jederzeit erlaubt. Gemessen wird vom/zum **nächstgelegenen Punkt der Base**. |
| 01.05 | Dice | W6 = „D6“. `X+` = Ergebnis X oder höher. `1-3` = Bereich. `2D6` = zwei Würfel addieren. **D3 = D6 halbiert, aufgerundet.** `D6+1` usw. = Würfel + Wert. |
| 01.06 | Leadership Roll | 2D6 würfeln. Erfolg, wenn Ergebnis **≥ dem Ld-Wert** von mindestens einem Modell der Einheit (praktisch: der beste Ld-Wert zählt). |
| 01.07 | Battle-shock Roll | = Leadership Roll. Misslungen → Einheit ist **battle-shocked**: OC aller Modelle wird `-`; der Besitzer darf sie **nicht mit Stratagems** belegen; sie darf **keine Action** starten, laufende Actions schlagen fehl. |

## 02 Datasheets (Datenblätter)

**Modellprofil (02.02):**

| Wert | Bedeutung |
|---|---|
| M (Move) | Bewegungsweite in Zoll. `-` = kann aufgestellt, aber nie bewegt werden. |
| T (Toughness) | Widerstand gegen Verwundung. |
| Sv (Save) | Rüstungswurf, z. B. 3+. |
| InSv (Invulnerable Save) | Rettungswurf, den AP nicht verschlechtert. Nur manche Modelle. |
| W (Wounds) | Lebenspunkte. Bei 0 oder weniger ist das Modell zerstört. |
| Ld (Leadership) | Wert für Leadership/Battle-shock, z. B. 7+. |
| OC (Objective Control) | Stärke beim Halten von Missionszielen. `-` = kann keine Ziele kontrollieren. |

**Waffenprofil (02.04):** Range (Reichweite; `Melee` = Nahkampfwaffe), A (Attacken = Anzahl Würfel), BS (Ballistic Skill, Fernkampf-Trefferwert) bzw. WS (Weapon Skill, Nahkampf-Trefferwert), S (Strength), AP (Armour Penetration, Modifikator auf Rettungswurf, z. B. -1), D (Damage).

**Weitere Bestandteile:** 02.01 Name · 02.03 Abilities · 02.05 Keywords (Faction Keywords nur für Armeeaufbau relevant; Singular/Plural gleichwertig) · 02.06 Unit Composition (Modellanzahl, Standardausrüstung, ggf. welche Einheiten ein Leader anführen kann bzw. was in einen TRANSPORT darf) · 02.07 Wargear Options (Ausrüstungsalternativen).

**Beispiel aus dem Buch (Ork Boyz):** 1 Boss Nob + 9 Boyz; M 6", T 5, Sv 5+, W 1 (Nob 2), Ld 7+, OC 2; Keywords INFANTRY, BATTLELINE, MOB, EXPLOSIVES, BOYZ; Fraktion ORKS.

## 03 Moving (Grundprinzipien)

**03.01 Moving Units** – Jede Bewegungsart (Move Type) definiert: wer berechtigt ist, maximale Distanz bzw. Aufstelldistanz, Bedingungen (*Before / While / After Moving*).
- Modelle einzeln bewegen, in **geraden Linien und/oder Drehungen**, beliebig oft.
- Standardmäßig: durch **eigene** Modelle ja, durch **gegnerische nein**; nur durch Lücken, in die die Base passt; nie über den Spielfeldrand.
- **Gerade Linie:** horizontal; gleicher Basepunkt am Start und Ende messen; Strecken summieren sich; Summe ≤ Maximaldistanz.
- **Drehen** um die Basemitte kostet **keine** Bewegung.
- **Ende der Bewegung prüfen:** Einheit in Kohärenz; kein Modell steht auf einem anderen Modell oder halb in einer Wand/Decke; alle *After Moving*-Bedingungen erfüllt. Sonst: **alles zurück an die Startposition**, die Bewegung findet nicht statt (die Einheit gilt dann als nicht ausgewählt und kann später erneut gewählt werden).

**Alle Move Types (Übersicht):** Advance 09.06 · Charge 11.04 · Consolidation 12.08 · Disembark 18.04 · Emergency Disembark 18.05 · Fall-back 09.07 · Ingress 20.04 · Normal 09.05 · Pile-in 12.03 · Scout 24.32 · Surge 21.02 · Remain Stationary 09.04.

**03.02 Set Up** – Beim Aufstellen muss die Einheit in Kohärenz und **unengaged** sein und alle Zusatzbedingungen erfüllen. Geht das nicht für alle Modelle, kommt die Einheit zurück an ihren Ursprung (Reserve, Transporter).

**03.03 Coherency** – Bei Einheiten mit 2+ Modellen muss **jedes** Modell:
- innerhalb **2" horizontal und 5" vertikal** von **mindestens einem** anderen Modell der Einheit stehen **und**
- innerhalb **9" horizontal und 5" vertikal** von **allen** anderen Modellen der Einheit stehen.

*Kohärenz wiederherstellen:* Im **End of Turn**-Schritt jedes Zuges entfernt der Besitzer so lange Modelle aus inkohärenten Einheiten, bis sie wieder kohärent sind. Diese Modelle gelten als zerstört, lösen aber keine „wenn zerstört“-Regeln aus.

**03.04 Engagement** – Engagement Range = **2" horizontal und 5" vertikal**. Stehen gegnerische Modelle darin, sind sie (und ihre Einheiten) **engaged**. Eine Einheit ohne engagte Modelle ist **unengaged**.

## 04 Making Attacks

Ablauf bei jedem Schießen/Kämpfen: **1. Select Weapons → 2. Select Targets → 3. Resolve Attacks.**

**04.01 Waffen wählen**
- Schießen: pro Modell **eine oder mehrere** Fernkampfwaffen.
- Kämpfen: pro Modell **genau eine** Nahkampfwaffe (Ausnahme `[EXTRA ATTACKS]`).
- Ohne passende Waffe keine Attacken. `[CLOSE-QUARTERS]`-Waffen können die Waffenwahl einschränken (24.07).

**04.02 Ziele wählen** (pro Waffe, verschiedene Ziele erlaubt)
- Schießen: genau **1 gegnerische Einheit**, die **sichtbar** (06.01), **in Reichweite** und **unengaged** ist (Ausnahmen: 10.06, 17.03).
- Kämpfen: 1+ gegnerische Einheiten, die mit dem Modell **engaged** sind; höchstens so viele Ziele wie A der Waffe. Bei mehreren Zielen werden die Attacken vorher aufgeteilt (mind. 1 pro Ziel).
- Wer für eine Fernkampfwaffe kein Ziel wählt (oder wählen kann), schießt mit ihr nicht.

**04.03 Angriffe abwickeln**
1. Eine anvisierte Gegnereinheit wählen.
2. Attack Dice sammeln: Würfel = A einer Waffe. **Identische Attacken** (gleiche BS/WS, S, AP, D und gleiche Fähigkeiten) werden zusammen gewürfelt.
3. Angriffssequenz (05) für diese Würfel durchführen.
4. Weitere Waffen gegen dieselbe Einheit → zurück zu 2; Waffen gegen andere Einheiten → zurück zu 1; sonst Ende.

## 05 Attack Sequence (Kernmechanik)

Pro Schritt alle Würfel gleichzeitig werfen.

**05.01 Hit Roll** – 1 W6 pro Attacke (erste zutreffende Zeile gilt):

| Wurf | Ergebnis |
|---|---|
| unmodifizierte 1 | Fehlschlag |
| unmodifizierte 6 | **Critical Hit** (zählt auch als Treffer) |
| ≥ BS/WS | Treffer |
| sonst | Fehlschlag |

**05.02 Wound Roll** – 1 W6 pro Treffer:

| Wurf | Ergebnis |
|---|---|
| unmodifizierte 1 | Fehlschlag |
| unmodifizierte 6 | **Critical Wound** (zählt auch als Verwundung) |
| ≥ benötigter Wert (Tabelle) | Verwundung |
| sonst | Fehlschlag |

| Strength (S) vs. Toughness (T) | benötigt |
|---|---|
| S ≥ 2 × T | **2+** |
| S > T | **3+** |
| S = T | **4+** |
| S < T | **5+** |
| S ≤ ½ × T | **6+** |

**05.03 Save Rolls** (der Verteidiger handelt)
1. **Gruppen bilden:** je eine Gruppe pro CHARACTER-Modell; alle übrigen Modelle mit gleichem W, Sv und InSv bilden je eine Gruppe.
2. **Reihenfolge festlegen:** Eine Nicht-CHARACTER-Gruppe mit einem bereits verwundeten Modell kommt **zuerst**. CHARACTER-Gruppen kommen **nie vor** Nicht-CHARACTER-Gruppen. Verwundete CHARACTER-Gruppen vor unverwundeten.
3. Für jede erfolgreiche Verwundung 1 W6 als Rettungswurf.

**05.04 Inflict Damage** – Rettungswürfe **vom niedrigsten zum höchsten** abarbeiten, bis alles erledigt oder die Einheit vernichtet ist (überschüssige Attacken verfallen):
1. Modell in der aktuellen Gruppe wählen – wenn möglich eines, das schon Wunden verloren hat. Ist eine Gruppe ganz vernichtet, wird die nächste zur aktuellen.
2. Wurf prüfen:

| Wurf | Ergebnis |
|---|---|
| unmodifizierte 1 | Schaden geht durch |
| ≥ InSv (falls vorhanden; AP gilt **nicht**) | abgewehrt |
| (Wurf + AP) ≥ Sv | abgewehrt |
| sonst | Schaden geht durch |

3. Schaden: Modell verliert Wunden = D. Bei 0 oder weniger zerstört.

*Beispiel:* AP -1 macht aus einer 3 eine 2 → gegen Sv 2+ abgewehrt, gegen Sv 3+ nicht.

## 06 Other Concepts

**06.01 Visibility** – Sichtlinie = gedachte gerade Linie, **1 mm breit**, von irgendeinem Teil des Beobachters zu irgendeinem Teil des Ziels. Modelle der eigenen und der Zieleinheit werden ignoriert.
- Modell **visible**: irgendein Teil sichtbar. **Fully visible**: jeder dem Beobachter zugewandte Teil sichtbar.
- Einheit **visible**: mind. ein Modell sichtbar. **Fully visible**: jedes Modell vollständig sichtbar (durch eigene Modelle der Einheit darf man „hindurchsehen“).
- Gelände ergänzt Sichtregeln (13.07).

**06.02 Mortal Wounds** – Pro Mortal Wound: Modell wählen in dieser Priorität: (1) verwundetes Nicht-CHARACTER-Modell, (2) irgendein Nicht-CHARACTER-Modell, (3) verwundetes CHARACTER-Modell, (4) irgendein CHARACTER-Modell. Es verliert **1 Wunde** (kein Rettungswurf). Bei gemischtem Schaden zuerst normalen Schaden, dann Mortal Wounds abwickeln.

**06.03 Hazard Roll** – 1 W6 pro Wurf: Bei **1–2** misslungen → Einheit erleidet **1 Mortal Wound**, bzw. **3**, wenn jedes Modell der Einheit MONSTER/VEHICLE ist. Mehrere Hazard Rolls gleichzeitig würfeln.

---

# TEIL B – THE BATTLE ROUND

## 07 Ablauf einer Battle Round

1. **Start of Battle Round** (07.01) – Auslöser „zu Beginn der Runde“.
2. **Player Turns** (07.02) – Beide Spieler je ein Zug; die Mission bestimmt, wer **immer** zuerst ist.
3. **End of Battle Round** (07.03) – erst Nicht-Missionsregeln, dann Missionswertungen. Die Mission bestimmt die Rundenzahl.

**Ein Zug hat 7 Teile:** Start of Turn → **Command → Movement → Shooting → Charge → Fight** → End of Turn (erst sonstige Regeln, dann Missionswertung; hier auch Kohärenzprüfung 03.03).

## 08 Command Phase

1. Start of Command Phase (08.01)
2. **Gain Core CP** (08.02): **Beide** Spieler erhalten je **1 CP**.
3. **Battle-shock** (08.03): Der aktive Spieler würfelt Battle-shock für jede eigene Einheit, die **bereits battle-shocked** ist **oder** auf/unter **halber Stärke** steht. Gelingt der Wurf einer bereits schockierten Einheit, endet der Schock.
4. Command Abilities (08.04): sonstige Command-Phase-Regeln.
5. End of Command Phase (08.05): erst sonstige Regeln, dann Missionswertung.

**Halbe Stärke (Appendix):**

| | Einheit mit Startstärke 1 (ein Modell) | Startstärke 2+ |
|---|---|---|
| unter Startstärke | Restwunden < W | Modelle < Startstärke |
| auf halber Stärke | Restwunden = ½ W | Modelle = ½ Startstärke |
| unter halber Stärke | Restwunden < ½ W | Modelle < ½ Startstärke |

Startstärke = Modellanzahl zu Beginn der 1. Battle Round (bei angeschlossenen Einheiten zusammen gezählt). Ist W bzw. die Startstärke ungerade, kann die Einheit nie *genau* auf halber Stärke sein, wohl aber darunter.

## 09 Movement Phase

1. Start (09.01) · 2. **Move Units** (09.02) · 3. End (09.03)

**Move Units:** Der aktive Spieler wählt nacheinander **jede** eigene Einheit (auf dem Feld, in Reserve oder eingestiegen) und eine erlaubte Bewegungsart. Am Ende muss **jede** Einheit gewählt worden sein – notfalls zum Stehenbleiben.

| Move Type | Max. Distanz | Erlaubt wenn | Besonderheiten |
|---|---|---|---|
| **Remain Stationary** 09.04 | – | immer | Löst keine „Start/Ende einer Bewegung“-Regeln aus. |
| **Normal Move** 09.05 | M | auf dem Feld, unengaged | Muss unengaged enden. |
| **Advance** 09.06 | M + D6 (vorher würfeln) | auf dem Feld, unengaged | Muss unengaged enden. Bis Zugende **kein Charge, keine Action**; Schießen nur per Assault Shooting. |
| **Fall-back** 09.07 | M | engaged | Modus wählen: *Ordered Retreat* (nur wenn nicht battle-shocked) oder *Desperate Escape* (Hazard Roll pro Modell; darf durch Gegner hindurch; danach Battle-shock-Test, falls nicht schon schockiert). Muss unengaged enden. Bis Zugende **kein Schießen, kein Charge, keine Action**. |
| Disembark 18.04 | – | siehe Transports | |
| Ingress 20.04 | – | siehe Strategic Reserves | |

## 10 Shooting Phase

1. Start (10.01) · 2. **Shoot** (10.02) · 3. End (10.03)

Berechtigt ist jede Einheit auf dem Feld, die diese Phase noch nicht geschossen hat. Nacheinander Einheit wählen → Schießart wählen → abwickeln (04). **Nach jeder Schießart: bis Phasenende keine Action starten.**

| Shooting Type | Erlaubt wenn | Besonderheiten |
|---|---|---|
| **Normal** 10.04 | unengaged, **kein** Advance | Standard. |
| **Assault** 10.05 | unengaged, **hat** Advance gemacht, hat `[ASSAULT]`-Waffen | Nur `[ASSAULT]`-Waffen. |
| **Close-quarters** 10.06 | engaged, kein Advance, hat `[CLOSE-QUARTERS]`-Waffen **oder** ist MONSTER/VEHICLE | Darf engagte Gegner beschießen. MONSTER/VEHICLE: -1 auf Treffer, außer `[CLOSE-QUARTERS]`-Waffe gegen engagten Gegner; `[BLAST]` nie gegen engagte Einheit. Andere Modelle: nur `[CLOSE-QUARTERS]`-Waffen und nur gegen engagte Gegner. |
| **Indirect** 10.07 | unengaged, kein Advance, hat `[INDIRECT FIRE]`-Waffen | Diese Waffen dürfen nicht sichtbare Ziele beschießen. Ziel hat **immer Deckung**, **keine Treffer-Rerolls**, Treffer erst bei **unmodifiziert 6** (1–5 scheitern). Besser (**4+**, d. h. 1–3 scheitern), wenn die Einheit diesen Zug **stillstand** und das Ziel für mind. eine eigene Einheit sichtbar ist. Andere Waffen der Einheit schießen normal. |

## 11 Charge Phase

1. Start (11.01) · 2. **Charge** (11.02) · 3. End (11.03)

**Ablauf pro Einheit:**
1. **Declare Charge** – erlaubt, wenn auf dem Feld **und** innerhalb **12"** eines Gegners, **nicht engaged**, **kein Advance/Fall-back** in diesem Zug (und keine Action gestartet, 16.01).
2. **Charge Roll** – **2D6** = maximale Charge-Distanz.
3. **Attempt Charge** – wenn möglich und gewollt: Charge Move. Sonst fehlgeschlagen (Einheit bleibt stehen).

**Charge Move (11.04):**
- *Vorher:* 1+ Gegnereinheiten als **Charge Targets** wählen, die innerhalb 12" **und** innerhalb der gewürfelten Distanz sind.
- *Während:* Jedes Modell endet **näher** an einem Ziel; wer **innerhalb 1"** eines Ziels enden kann, muss; wer **engaged** enden kann, muss.
- *Danach:* Einheit muss mit **allen** Zielen engaged sein und darf mit **keiner anderen** Gegnereinheit engaged sein. Bis Zugende hat jedes Modell **Fights First** (24.13).
- Ohne Modifikatoren reicht eine 2 (Doppel-1) nie, da man vor dem Charge mehr als 2" entfernt ist.

## 12 Fight Phase (beide Spieler handeln)

1. Start (12.01) · 2. **Pile In** (12.02) · 3. **Fight** (12.04) · 4. **Consolidate** (12.07) · 5. End (12.09)

Kämpfen ist **Pflicht** für jede berechtigte Einheit; Pile-in und Consolidation sind freiwillig.

**Pile-in Move (12.03)** – max. **3"**. Berechtigt: engaged **oder** hat diesen Zug gechargt **oder** wurde für einen Overrun Fight gewählt. Zuerst der Spieler am Zug, dann der Gegner; je Einheit max. 1×.
- Ziele: wenn engaged, alle engagten Gegner; sonst 1+ Gegner innerhalb **5"**.
- Modelle in **Basekontakt** mit Gegnern bleiben stehen. Bewegte Modelle enden näher am nächsten Ziel, wenn möglich engaged.
- Danach: Einheit muss engaged sein; wer vorher engaged war, bleibt es mit derselben Einheit.

**Fight (12.04)** – berechtigt, wer noch nicht gekämpft hat und engaged ist / zu Beginn des Schritts engaged war / diesen Zug gechargt hat.
1. **Fights First zuerst:** Beginnend beim Spieler am Zug wählen die Spieler abwechselnd je eine eigene Fights-First-Einheit. Hat einer keine mehr, wählt der andere weiter.
2. **Restliche Kämpfe:** abwechselnd, beginnend bei dem Spieler, der den Wechsel zu diesem Schritt ausgelöst hat. Werden dabei neue Fights-First-Einheiten berechtigt, zurück zu Schritt 1.
3. Wer nur Einheiten hat, die mehr als 5" von allen Gegnern entfernt sind, darf **passen** (Appendix). Passen beide nacheinander, endet der Schritt.

| Fight Type | Erlaubt wenn | Effekt |
|---|---|---|
| **Normal Fight** 12.05 | engaged | Nahkampfangriffe (04). |
| **Overrun Fight** 12.06 | unengaged, oder zu Beginn des Fight-Schritts unengaged und erst später engaged | Zusätzlicher Pile-in Move, dann kämpfen. Dadurch neu engagte Gegner werden ebenfalls kampfberechtigt. |

**Consolidation Move (12.08)** – max. **3"**, für jede Einheit, die diese Phase kampfberechtigt war. Zuerst Spieler am Zug, dann Gegner. Modus ist **Pflicht** in dieser Reihenfolge:
1. **Ongoing** – wenn engaged: alle engagten Gegner wählen; Modelle in Basekontakt bleiben; andere näher an den nächsten Gegner, wenn möglich engaged; Engagements bleiben bestehen. *(Errata)* Engagte Gegner, die diese Phase noch nicht gekämpft haben, **muss** der Gegner danach nacheinander kämpfen lassen.
2. **Engaging** – sonst, wenn Gegner innerhalb 3": einen/mehrere wählen; Einheit muss danach mit allen engaged sein. Haben diese Gegner diese Phase noch nicht gekämpft, **muss** der Gegner sie nun nacheinander kämpfen lassen.
3. **Objective** – sonst, wenn ein Missionsziel innerhalb 3": Modelle enden in Reichweite des Ziels (oder zumindest näher dran); Einheit muss danach in Reichweite **und unengaged** sein.

---

# TEIL C – BATTLEFIELDS AND TACTICS

## 13 Terrain

**13.01 Placing Terrain** – Jede Geländefläche (**Terrain Area**) entsteht durch (a) eine klar begrenzte Unterlage (Base/Matte) mit Gelände darauf, (b) ein einzelnes Geländestück oder (c) mehrere Stücke, die gemeinsam eine Fläche umreißen. Die Mission kann Lage und Größe vorgeben; sonst einigen sich die Spieler.

**Kategorien (13.02–13.05):**

| Kategorie | Beispiele | Wirkung |
|---|---|---|
| **Exposed** 13.03 | Krater, Stacheldraht, Trümmer | frei begehbar, kaum Schutz |
| **Light** 13.04 | Barrikaden, niedrige Mauern, Statuen | kann Deckung geben, bremst nicht |
| **Dense** 13.05 | Gebäude, Ruinen, Container, Wälder | blockiert Bewegung großer Modelle und Sicht (Solid) |

Tipp aus dem Buch: Zu wenig Dense Terrain bevorzugt Schussarmeen. Großen Modellen genug Platz lassen.

**13.06 Terrain and Movement**
- Exposed/Light: alle Modelle horizontal und vertikal hindurch.
- Dense: INFANTRY/BEASTS/SWARM/MOBILE horizontal hindurch; INFANTRY/BEASTS/SWARM auch vertikal. Andere Modelle nur horizontal durch Abschnitte **≤ 2"** Höhe; höhere Abschnitte müssen sie hoch- und runterklettern (nicht durch Decken/Böden) und dürfen nicht oben stehen bleiben.
- **Vertikal bewegen:** innerhalb ½" horizontal am Gelände bleiben; Auf- und Abstieg zählen zur Bewegungsdistanz.
- **Oben stehen** (nicht Bodenniveau) dürfen nur INFANTRY/BEASTS/SWARM/FLY/MONSTER, und nur stabil ohne überstehende Base.
- Wegen *Solid*: Kein Modell darf eine Bewegung so beenden, dass ein Teil durch einen geschlossenen Bereich eines Dense-Geländes ragt, der **≤ 3"** über dem Boden liegt (auch nicht durch Türen/Fenster).

**13.07–13.11 Terrain and Visibility**

| Regel | Inhalt |
|---|---|
| **Benefit of Cover** 13.08 | Gilt gegen eine Fernkampfattacke, wenn **jedes** Modell der Zieleinheit (a) INFANTRY/BEASTS/SWARM und innerhalb einer Terrain Area ist **oder** (b) wegen dazwischenliegendem Gelände bzw. einer Obscuring-Fläche nicht *fully visible* ist. Effekt: **BS der Attacke um 1 schlechter** (z. B. 3+ → 4+). |
| **Hidden** 13.09 | Modell ist versteckt, wenn es INFANTRY/BEASTS/SWARM ist, in einer Terrain Area mit **Light- oder Dense-Gelände** steht *(Errata)* und seine Einheit **diesen und letzten Zug nicht geschossen** hat. Dann nur sichtbar für Gegner innerhalb der **Detection Range (Standard 15")**. |
| **Obscuring** 13.10 | Terrain Areas mit Light- oder Dense-Gelände sind obscuring. Kreuzt **jede** Sichtlinie zwischen zwei Modellen eine solche Fläche (außer Flächen, in denen eines der Modelle steht), sehen sie sich nicht. |
| **Solid** 13.11 | Dense-Gelände: Keine Sichtlinie durch geschlossene Öffnungen (Fenster, Türen, Lücken) **bis 3"** über dem Boden. Höhere Öffnungen normal. |
| **Gone to Ground** 13.11.01 | Ist ein verstecktes Modell wegen dazwischenliegendem **Dense**-Gelände nicht *fully visible* (und hat seine Einheit diesen und letzten Zug nicht geschossen), sinkt seine Detection Range um **3"** (Standard also 12"). |

## 14 Objectives (Missionsziele)

- **14.01 Terrain Objectives** – Die Mission legt Zielpunkte fest. Liegt ein Punkt in einer Terrain Area, **ist diese Fläche das Missionsziel**. Gemessen wird zum nächsten Teil davon. Ein Modell ist **in Reichweite**, wenn es **innerhalb der Terrain Area** steht.
- *Ziel ohne Geländefläche (Appendix):* flacher runder Marker **40 mm**; in Reichweite innerhalb **3" horizontal / 5" vertikal**; man darf darüber laufen und darauf stehen.
- **14.02 Level of Control** – Zu Spielbeginn kontrolliert niemand etwas. Am **Ende jeder Phase und jedes Zuges** summiert jeder Spieler die **OC** seiner Modelle in Reichweite. Höhere Summe kontrolliert; bei Gleichstand niemand (außer das Ziel ist *secured*). Eigene Einheiten mit OC ≥ 1 in Reichweite eines kontrollierten Ziels „controlling that objective“.
- **14.03 Secured Objectives** – Durch bestimmte Regeln gesicherte Ziele bleiben unter Kontrolle, auch ohne eigene Einheiten in Reichweite, bis der Gegner am Ende einer Phase eine **höhere** Kontrollsumme hat.

## 15 Stratagems

**15.01 Nutzung:** Jedes Stratagem nennt CP-Kosten, WHEN, TARGET, EFFECT, ggf. RESTRICTIONS.
- Dasselbe Stratagem **max. 1× pro Phase** pro Spieler.
- Dieselbe Einheit **max. 1 Stratagem pro Phase** (falls nicht anders angegeben).
- Ablauf: Ziel wählen → CP abziehen (optionale Zusatzteile wie „+1CP“ nur gegen Aufpreis) → Effekt.
- Battle-shocked Einheiten dürfen nicht Ziel eigener Stratagems sein.

**Core Stratagems (alle Spieler):**

| Nr. | Name | CP | Wann | Effekt (Kurzform) |
|---|---|---|---|---|
| 15.02 | Command Re-roll | 1 | jede Phase, direkt nach einem eigenen Advance-, Charge-, Damage-, Hazard-, Hit-, Save- oder Wound-Roll oder Wurf auf Attackenanzahl | Wurf wiederholen; bei mehreren Würfeln einen davon – **Charge Roll immer komplett**. |
| 15.03 | Epic Challenge | 1 | Fight Phase, nachdem eine eigene CHARACTER-Einheit zum Kampf gewählt wurde | Ein CHARACTER-Modell erhält für seine Nahkampfwaffen `[PRECISION]` bis Phasenende. |
| 15.04 | Insane Bravery | 1 | eigene Command Phase, Battle-shock-Schritt, direkt vor einem Battle-shock-Wurf | Wurf gelingt automatisch. **Nur 1× pro Schlacht.** Nicht für bereits battle-shocked Einheiten (FAQ zu 15). |
| 15.05 | Explosives | 1 | eigene Shooting Phase | Ziel: unengagte EXPLOSIVES/GRENADES-Einheit ohne Advance, die schießen darf. Ein Modell wählt eine unengagte, sichtbare Gegnereinheit innerhalb **8"**: **6 W6**, jede **4+** = 1 Mortal Wound. |
| 15.06 | Crushing Impact | 1 | eigene Charge Phase, nachdem eine MONSTER/VEHICLE-Einheit ihren Charge Move beendet | Ein engagter Gegner + ein engagtes eigenes Modell: W6 in Höhe der **T** dieses Modells; jede **1** = 1 Mortal Wound für die eigene Einheit, jede **5+** = 1 Mortal Wound für den Gegner (max. 6 pro Einheit). |
| 15.07 | Rapid Ingress | 1 | Ende der gegnerischen Movement Phase | Eigene Einheit in Strategic Reserves (nicht AIRCRAFT) macht einen Ingress Move. **Nicht in Runde 1.** |
| 15.08 | Fire Overwatch | 1 | Ende der gegnerischen Movement Phase | Unengagte eigene Einheit (nicht TITANIC) schießt per **Snap Shooting**. |
| 15.09 | *Snap Shooting* (Schießart) | – | – | Nur **ein** sichtbares, berechtigtes Ziel innerhalb **24"**; Treffer **nur bei unmodifizierter 6**, und diese sind **keine Critical Hits**; keine Treffer-Rerolls; danach keine Action bis Phasenende. |
| 15.10 | Smokescreen | 1 | Beginn der gegnerischen Shooting Phase | Eigene SMOKE-Einheit – und Einheiten, die durch sie nicht fully visible sind – haben bis Phasenende Deckung. |
| 15.11 | Heroic Intervention | 1 (+1) | Ende der gegnerischen Charge Phase | Unengagte eigene Einheit innerhalb 12" eines Gegners (VEHICLE nur, wenn CHARACTER/WALKER) führt einen Charge durch. Modus *Leap to Defend*: nur Gegner, die diese Phase gechargt haben. Modus *Into the Fray* (**+1 CP**): Charge Roll max. 6; jede Gegnereinheit innerhalb 6" (und innerhalb der Distanz) wählbar. |
| 15.12 | Counteroffensive | 2 | gegnerische Fight Phase, Fight-Schritt, nachdem ein Gegner seine Attacken abgewickelt hat | Eigene kampfberechtigte Einheit erhält Fights First und muss als **nächste** eigene Einheit kämpfen. |

## 16 Actions

**16.01** – Actions stammen aus Missionen/anderen Publikationen. Jede nennt STARTS, UNITS, USE LIMIT, COMPLETES, EFFECT.
- **Nicht berechtigt** zum Start: nicht auf dem Feld · AIRCRAFT/FORTIFICATION · battle-shocked · OC 0 oder `-` · engaged (außer TITANIC) · Advance oder Fall-back diesen Zug · hat diesen Zug schon eine Action gestartet · hat diese Phase geschossen.
- Nach dem Start bis Zugende: **nicht schießen** (außer TITANIC), **nicht chargen**.
- Bewegt sich die Einheit (außer Pile-in/Consolidation) oder verlässt das Feld, wird die Action nicht abgeschlossen.

---

# TEIL D – ADVANCED RULES

## 17 Monsters and Vehicles

- **17.01** – Bei Normal/Advance Move dürfen MONSTER/VEHICLE-Modelle durch eigene und gegnerische Modelle bewegen (nur nicht durch **gegnerische** MONSTER/VEHICLE) *(Errata)*.
- **17.02 Frame** – Modelle mit Keyword FRAME (oft ohne Base): Messen vom nächsten Punkt des **Modells** selbst; ohne Base um die Mittelachse drehen.
- **17.03** – Engagte gegnerische MONSTER/VEHICLE dürfen in der eigenen Shooting Phase beschossen werden, mit **-1 auf Treffer** (außer `[CLOSE-QUARTERS]`-Waffen einer Einheit, die selbst mit dem Ziel engaged ist). `[BLAST]` darf nie engagte Einheiten treffen. Die eigene Einheit braucht dafür trotzdem eine passende Schießart.

## 18 Transports

- **18.01 Capacity** – Datenblatt nennt Art und Anzahl zulässiger Passagiere; mehrere Einheiten möglich. Im Schritt *Declare Battle Formations* dürfen Einheiten eingestiegen starten.
- **18.02 Embarking** (ab Runde 1) – nach Normal/Advance/Fall-back, wenn **jedes** Modell innerhalb **3"** des Transporters ist, die Einheit nicht in diesem Zug aufgestellt wurde, laut Datenblatt erlaubt ist und Platz reicht. Eingestiegene Einheiten sind **nicht auf dem Spielfeld**.
- **18.03** – Aussteigen in der eigenen Movement Phase per Disembark Move. Wird der Transporter zerstört, steigen alle per Emergency Disembark aus, **bevor** er entfernt wird.

**Disembark Move (18.04)** – nur, wenn der Transporter auf dem Feld steht, man nicht diese Phase eingestiegen ist und der Transporter diese Phase kein Advance/Fall-back gemacht hat. Aufstellen **vollständig innerhalb** der Distanz zum Transporter. Modus (Pflicht, in dieser Reihenfolge):

| Modus | Wann | Distanz | Folgen |
|---|---|---|---|
| **Rapid** | Transporter hat diese Phase Normal oder Ingress Move gemacht | 3" | Bis Zugende kein Charge. Nach Ingress gelten dieselben Aufstellregeln wie für den Transporter. |
| **Tactical** | Transporter stand still bzw. hat sich noch nicht bewegt (und Aufstellen möglich) | 3" | Danach direkt Normal oder Advance Move. |
| **Combat** | sonst | 6" | Hazard Roll pro Modell; darf mit Gegnern aufgestellt werden, mit denen der Transporter engaged ist; danach **battle-shocked** und kein Charge bis Zugende. |

**Emergency Disembark (18.05)** – 6", Hazard Roll pro Modell, so nah wie möglich am Transporter; wer nicht aufgestellt werden kann, ist zerstört; danach battle-shocked, kein Charge bis Zugende. *Hinweis:* Wahapedia führt dazu zwei abweichende Errata („wenn möglich innerhalb 3"“ und „so nah wie möglich“); im Zweifel gilt die App.

**Assault Disembark (18.06)** – Aufstellen vollständig innerhalb 3". Nur, wenn man nicht diese Phase eingestiegen ist und der Transporter diese Phase kein Advance/Fall-back gemacht hat.

**Shock Disembark (18.07)** – Aufstellen vollständig innerhalb 3". Nur, wenn man nicht diese Phase eingestiegen ist (Bewegung des Transporters egal). Danach kein Charge bis Zugende.

## 19 Attached Units

- **19.01** – Einheiten mit **Leader** (24.22) oder **Support** (24.34) dürfen sich im Schritt *Muster Armies* einer erlaubten **Bodyguard-Einheit** anschließen (Liste in der App). Ergebnis: **eine Einheit** für alle Regeln. Pro Bodyguard max. 1 Leader + 1 Support.
- **19.02** – Angriffe nutzen die **höchste T der Bodyguard-Modelle** (sind keine mehr übrig, die höchste T der Leader/Support-Modelle). „Wenn zerstört“-Regeln lösen erst aus, wenn das letzte ursprüngliche Modell fällt.
- **19.03** – Die Einheit hat alle Keywords aller Teile; einzelne Modelle übernehmen aber keine fremden Keywords.
- **19.04** – Fähigkeiten eines bestimmten Modells gelten nur für dieses. Einheitenfähigkeiten gelten für alle, bis ihre Quelle (Leader-, Bodyguard-Einheit oder Ausrüstungsträger) vollständig zerstört ist – bei Zerstörung durch eine Attacke noch bis zum Ende der Attacken dieser Einheit.
- Zur Erinnerung: In der Rettungswurf-Reihenfolge (05.03) kommen CHARACTER zuletzt dran; Ausnahme `[PRECISION]`.

## 20 Strategic Reserves

- **20.01** – Im Schritt *Declare Battle Formations* Einheiten (keine FORTIFICATIONS) in Reserve stellen. **Max. 50 % des Punktelimits** (inkl. darin transportierter Einheiten).
- **20.02 Repositioned Units** – Einheiten, die während des Spiels in Reserve zurückversetzt werden; in der Movement Phase auch nach eigener Bewegung möglich; Advance/Fall-back/Disembark aus diesem Zug zählt weiter; laufende Effekte mit Dauer bleiben bestehen.
- **20.03** – Ankunft per Ingress Move, **ab Runde 2**.
- **Ingress Move (20.04)** – vollständig innerhalb **6"** eines oder mehrerer Spielfeldränder, **mehr als 8"** horizontal von allen Gegnern. **Vor Runde 3** nicht in der gegnerischen Aufstellungszone. Danach bis zum Beginn der nächsten Charge Phase keine andere Bewegung.
- **Am Ende von Runde 3** sind alle Reserveeinheiten ohne Ingress Move zerstört (Ausnahmen: Einheiten in Transportern, die schon angekommen sind; Repositioned Units).

## 21 Flying and Surging

**Surge Move (21.02)** – Distanz laut auslösender Regel. Nur wenn nicht battle-shocked, unengaged und diese Phase noch nicht bewegt. Ziel ist die **nächste** Gegnereinheit: möglichst engaged enden, sonst so nah wie möglich. Danach mit keiner anderen Gegnereinheit engaged; keine weitere Bewegung in dieser Phase.

**Flying (21.03)** – Einheiten mit FLY dürfen vor Normal/Advance/Fall-back/Charge erklären, „in die Luft zu gehen“: **-2"** Maximaldistanz (außer **Hover** 24.17), vertikale Strecke zählt nicht, Bewegung durch alle Modelle (auch Gegner, MONSTER/VEHICLE) und durch alle Geländekategorien.

## 22 Other Rules and Abilities

- **22.01 Aura** – Fähigkeiten mit Reichweite, markiert „Aura“. Das Modell selbst ist immer in Reichweite. Dieselbe Aura wirkt nur einmal pro Einheit, verschiedene Auren addieren sich.
- **22.02 Faction Abilities** (Army Rules) – gelten nur, wenn die gewählte Armeefraktion zu einem Faction Keyword der Einheit passt.
- **22.03 Psychic** – mit „Psychic“ markiert; dadurch verlorene Wunden gelten als psychischer Angriff.
- **22.04 Wargear Abilities** – gelten für die Einheit bzw. bis der Träger zerstört ist.
- **22.05 Plunging Fire** – Fernkampf gegen eine sichtbare Einheit mit mind. einem Modell auf Bodenniveau: **BS +1 besser**, wenn der Schütze auf einem Geländeteil **≥ 3"** Höhe steht **oder** TOWERING ist und das Ziel innerhalb **12"** ist.

## 23 Aircraft

- Müssen in Strategic Reserves starten; dürfen **nur Ingress Moves** machen; kehren am **Ende des gegnerischen Zugs** in die Reserve zurück.
- Andere Modelle dürfen durch AIRCRAFT hindurch bewegen. Bei Pile-in/Consolidation/Surge ignorieren Nicht-FLY-Einheiten AIRCRAFT bei der Zielwahl. Nur mit AIRCRAFT engaged zu sein verhindert keinen Normal/Advance Move.
- Plunging Fire gilt nicht für/gegen AIRCRAFT.
- AIRCRAFT chargen nicht und greifen im Nahkampf nur FLY-Einheiten an. Nur FLY-Einheiten dürfen AIRCRAFT chargen und im Nahkampf angreifen.

---

# TEIL E – CORE ABILITIES (24)

**24.01** – Waffenfähigkeiten stehen in `[ ]`. Folgt ein Keyword (z. B. `[LETHAL HITS: VEHICLE]`), gilt die Fähigkeit nur gegen Einheiten mit diesem Keyword.
**24.02 Duplikate** – Dieselbe Fähigkeit mehrfach stapelt nicht, auch nicht mit anderer Zahl oder anderem Keyword (z. B. `[SUSTAINED HITS 1]` vs. `2`, `[ANTI-VEHICLE 4+]` vs. `[ANTI-INFANTRY 2+]`). Der Besitzer wählt eine aus (bei Waffen jeweils beim Waffenwählen). Sonderfall **Scouts**: die niedrigste Zahl, die nicht alle Modelle teilen.

### Waffenfähigkeiten

| Nr. | Fähigkeit | Wirkung |
|---|---|---|
| 24.03 | `[ANTI-X Y+]` | Gegen Keyword X ist eine unmodifizierte Wundwurf-**Y+** ein Critical Wound. |
| 24.04 | `[ASSAULT]` | Erlaubt Assault Shooting nach Advance (10.05). |
| 24.05 | `[BLAST]` / `[BLAST X]` | +1 (bzw. +X) Attackenwürfel pro volle 5 Modelle der Zieleinheit. Nie gegen engagte Einheiten. *Bsp.:* BLAST 2, A3, 12 Modelle → 7 Würfel. |
| 24.06 | `[CLEAVE X]` (neu) | Nahkampf: Wenn alle Attacken der Waffe auf **ein** Ziel gehen, +X Würfel pro volle 5 Modelle des Ziels. *Bsp.:* CLEAVE 1, A3, 16 Modelle → 6 Würfel. |
| 24.07 | `[CLOSE-QUARTERS]` | Erlaubt Close-quarters Shooting (10.06). Bei anderen Schießarten wählt jedes Nicht-MONSTER/VEHICLE-Modell **entweder** seine Close-quarters-Waffen **oder** seine anderen Fernkampfwaffen. |
| 24.10 | `[DEVASTATING WOUNDS]` | Critical Wound → Sequenz endet, Ziel erleidet Mortal Wounds = D (nach normalem Schaden). Diese können **max. 1 Modell pro Critical Wound** töten, Überschuss verfällt. |
| 24.11 | `[EXTRA ATTACKS]` | Wird zusätzlich zu einer anderen Nahkampfwaffe eingesetzt. |
| 24.15 | `[HAZARDOUS]` | Nach den Attacken je gewählter Waffe ein Hazard Roll (06.03). |
| 24.16 | `[HEAVY]` | Eigene Shooting Phase: +1 auf Treffer, wenn Einheit unengaged, nicht diesen Zug aufgestellt und **kein Modell mehr als 3"** bewegt. |
| 24.18 | `[IGNORES COVER]` | Ziel erhält keine Deckung. *(Errata)* **Wirkungslos gegen Einheiten mit Stealth.** |
| 24.19 | `[INDIRECT FIRE]` | Erlaubt Indirect Shooting (10.07). |
| 24.21 | `[LANCE]` | +1 auf Wundwurf, wenn die Einheit diesen Zug gechargt hat. |
| 24.23 | `[LETHAL HITS]` | Critical Hit **darf** automatisch verwunden (kein Wundwurf → dann aber auch kein Critical Wound möglich). |
| 24.25 | `[MELTA X]` | Ziel in halber Reichweite → +X auf D. |
| 24.26 | `[ONE SHOT]` | Einmal pro Schlacht. |
| 24.27 | `[PISTOL]` | Identisch mit `[CLOSE-QUARTERS]` (älterer Begriff). |
| 24.28 | `[PRECISION]` | Ist ein CHARACTER der Zieleinheit sichtbar, darf der Angreifer dessen Gruppe zur aktuellen Zuteilungsgruppe machen. |
| 24.29 | `[PSYCHIC]` | Modifikatoren auf BS/WS und Trefferwurf dürfen ignoriert werden; gilt als psychischer Angriff. |
| 24.30 | `[RAPID FIRE X]` | Ziel in halber Reichweite → +X Attackenwürfel. |
| 24.36 | `[SUSTAINED HITS X]` | Critical Hit → X zusätzliche Treffer. |
| 24.37 | `[TORRENT]` | Trifft automatisch. |
| 24.38 | `[TWIN-LINKED]` | Wundwurf darf wiederholt werden. |

### Einheitenfähigkeiten

| Nr. | Fähigkeit | Wirkung |
|---|---|---|
| 24.08 | Deadly Demise X | Stirbt ein Modell: (nach Emergency Disembark) W6, bei **6** erleidet jede Einheit innerhalb **6"** X Mortal Wounds (zufälliges X je Einheit neu würfeln). |
| 24.09 | Deep Strike | Beim Ingress Move überall aufstellbar, **> 8"** von allen Gegnern – auch in der gegnerischen Zone (wenn alle Modelle die Fähigkeit haben). |
| 24.12 | Feel No Pain X+ | Pro verlorener Wunde W6; bei X+ wird sie nicht verloren. |
| 24.13 | Fights First | Hat jedes Modell sie, ist die Einheit eine Fights-First-Einheit (12.04). Charge gibt sie automatisch bis Zugende. |
| 24.14 | Firing Deck X | Transporter schießt: bis zu X eingestiegene Modelle (deren Einheit noch nicht geschossen hat) leihen je eine Fernkampfwaffe (kein ONE SHOT); diese Einheiten dürfen dann diesen Zug nicht mehr schießen. |
| 24.17 | Hover | Kein -2" beim Fliegen. |
| 24.20 | Infiltrators | Beim Aufstellen überall **> 8"** von gegnerischer Zone und allen Gegnern. |
| 24.22 | Leader | siehe 19. |
| 24.24 | Lone Operative (X") | Solange nicht angeschlossen: nur für Gegner innerhalb **12"** (bzw. X") sichtbar und nur von dort mit INDIRECT FIRE beschießbar. |
| 24.31 / 24.32 | Scouts X" / Scout Move | Im Schritt *Resolve Pre-battle Abilities*: aus Reserve vollständig in eigener Zone aufstellen **oder** Scout Move bis X" (Start vollständig in eigener Zone; danach **> 8"** von allen Gegnern) – auch mit DEDICATED TRANSPORT, wenn alle Insassen Scouts haben. Danach kein Einsteigen möglich (FAQ). |
| 24.33 | Stealth | Gegen Fernkampf immer Deckung, auch gegen `[IGNORES COVER]` *(Errata zu 24.18)*. |
| 24.34 | Support | siehe 19. |
| 24.35 | Super-heavy Walker | Bei Normal/Advance/Fall-back durch Modelle (nicht TITANIC) und Gelände **≤ 4"** Höhe; optional MOBILE bis Bewegungsende, danach W6 – bei **1** erleidet die Einheit **D3 Mortal Wounds** *(Errata)*. |
| 24.39 | Damaged X | Solange das Modell X oder weniger Restwunden hat: **-1 auf Trefferwürfe** seiner Attacken. |

---

## 25 Muster Armies (Grenzen für den Armeeaufbau)

| Spielgröße | Punkte | Detachment Points | Enhancements | Max. gleiche Einheiten |
|---|---|---|---|---|
| Incursion | 1000 | 2 | 2 | 2 |
| Strike Force | 2000 | 3 | 4 | 3 |

- BATTLELINE und DEDICATED TRANSPORT: doppeltes Einheitenlimit. EPIC HEROES: je 1.
- Incursion darf alternativ ein einzelnes Detachment mit 3 DP nehmen.
- Pro Einheit (auch angeschlossen) höchstens 1 Enhancement; normalerweise nur für CHARACTER, nie für EPIC HEROES, jedes nur einmal pro Armee.
- Ein CHARACTER-Modell wird WARLORD.

---

# TEIL F – APPENDIX & FAQ

- **Destroyed** – Einheit ist zerstört, wenn alle Modelle zerstört sind. „Wenn zerstört“-Regeln zuerst, dann Modell entfernen; bei Attacken erst nach Abschluss aller Attacken der angreifenden Einheit. Zerstörte Modelle können nichts mehr tun und nicht mehr gewählt werden.
- **Adding a New Unit** – Startstärke wird beim Hinzufügen festgelegt.
- **Different Move Characteristics** – Unterschiedliche M innerhalb einer Einheit: jedes Modell bewegt bis zu seinem eigenen Wert; alle anderen Bedingungen gelten weiter.
- **Eligible but unable to fight** – siehe 12.04 (Passen bei > 5" Abstand).
- **Mixed Keywords** – Einheit hat alle Keywords ihrer Modelle, Modelle nur ihre eigenen.
- **Revived** – Zurückgeholte Modelle: höchstens bis zur Startstärke, mit Ausrüstung und vollen Wunden, in Kohärenz zu Modellen, die die Phase schon auf dem Feld begonnen haben; engaged nur mit Gegnern, die schon mit der Einheit engaged sind.
- **FAQ:**
  - Eine Einheit ohne Fernkampfwaffen gilt trotzdem als schießberechtigt (wichtig z. B. für Actions).
  - `[BLAST]` darf nie engagte Einheiten treffen (weder bei Close-quarters Shooting noch beim Beschuss engagter MONSTER/VEHICLE).
  - Overrun Fight nur, wenn die Einheit auch kampfberechtigt ist.
  - Nach einem Scout Move darf man nicht in einen Transporter einsteigen.

---

## Kurzreferenz – alle Kennzahlen auf einen Blick

| Wert | Zahl |
|---|---|
| Kohärenz | 2" zu einem / 9" zu allen, je 5" vertikal |
| Engagement Range | 2" horizontal / 5" vertikal |
| Advance | M + D6 |
| Charge-Reichweite (Deklaration) | 12" |
| Charge Roll | 2D6 |
| Pile-in / Consolidation | je 3" |
| Pile-in-Ziele, wenn unengaged | innerhalb 5" |
| Engaging / Objective Consolidation | Gegner bzw. Ziel innerhalb 3" |
| Core CP | +1 pro Command Phase, für **beide** Spieler |
| Battle-shock / Leadership | 2D6 ≥ Ld |
| Hazard Roll | scheitert bei 1–2 → 1 MW (3 MW bei MONSTER/VEHICLE) |
| Deckung | BS um 1 schlechter |
| Plunging Fire | BS um 1 besser (≥ 3" Höhe oder TOWERING ≤ 12") |
| Hidden – Detection Range | 15" (Gone to Ground: 12") |
| Solid – Sichtblockade | Öffnungen bis 3" über Boden |
| Dense-Gelände für Nicht-Infanterie | horizontal nur bis 2" Höhe |
| Indirect Fire | trifft nur auf 6 (auf 4+, wenn stillgestanden und Ziel von Verbündeten gesehen); Ziel hat Deckung |
| Snap Shooting | nur 6 trifft, Ziel ≤ 24" |
| Transport einsteigen | alle Modelle ≤ 3" |
| Disembark | Rapid/Tactical/Assault/Shock 3", Combat 6", Emergency 6" |
| Reserve-Limit | 50 % des Punktelimits |
| Ingress | ab Runde 2; ≤ 6" vom Rand, > 8" von Gegnern; vor Runde 3 nicht in Gegnerzone; Ende Runde 3 = zerstört |
| Deep Strike / Infiltrators / Scout-Ende | > 8" von Gegnern |
| Objective Marker (ohne Gelände) | 40 mm, Reichweite 3" / 5" vertikal |
| Deadly Demise | bei 6, Radius 6" |
| Lone Operative | 12" Sichtbarkeit |
