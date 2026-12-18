import type { HelpId } from '../game/types';

/** Entscheidungshilfe: Fragen (q mit Antwortoptionen o) führen zu einer Antwort (r). Start ist immer Knoten "s". */
export interface HelpNode { q?: string; o?: [label: string, to: string][]; r?: string }
export interface HelpTree { t: string; ref: string; foot?: string; n: Record<string, HelpNode> }

export const HELP_TREES: Record<HelpId, HelpTree> = {
 halfstr:{t:'Ist meine Einheit auf halber Stärke?',ref:'08.03, Appendix',n:{
  s:{q:'Wie viele Modelle hatte die Einheit zu Beginn der Schlacht?',o:[['Eins','one'],['Mehrere','many']]},
  one:{r:'Halbe Stärke heißt: verbleibende Lebenspunkte höchstens halb so viele wie der W-Wert. Beispiel: W 6 → ab 3 oder weniger LP. Bei ungeradem W ist die Einheit nie genau halb, aber darunter schon.'},
  many:{r:'Halbe Stärke heißt: höchstens halb so viele Modelle wie zu Beginn. Beispiel: 10 Boyz → ab 5 oder weniger. Angeschlossene Anführer zählen mit. Startstärke ist die Modellzahl zu Beginn der 1. Runde.'}}},
 fallback:{t:'Zurückweichen – wie genau?',ref:'09.07, 06.03',foot:'Danach gilt bis Zugende: kein Schießen, kein Angriff, keine Action.',n:{
  s:{q:'Ist die Einheit geschockt (battle-shocked)?',o:[['Ja','de'],['Nein','ch']]},
  ch:{q:'Welche Variante wählst du?',o:[['Geordneter Rückzug (Ordered Retreat)','or'],['Verzweifelte Flucht (Desperate Escape)','de']]},
  or:{r:'Geordneter Rückzug: Die Einheit bewegt sich bis zu ihrem M-Wert, nicht durch Gegner hindurch, und muss danach außerhalb von 2" zu allen Gegnern stehen.'},
  de:{r:'Verzweifelte Flucht: Vorher für jedes Modell ein Hazard-Wurf (W6, bei 1–2 eine tödliche Wunde; 3, wenn die Einheit nur aus MONSTER/VEHICLE besteht). Die Modelle dürfen durch Gegner hindurch, müssen aber außerhalb von 2" enden. War die Einheit nicht geschockt, macht sie danach einen Battle-shock-Test.'}}},
 terrain:{t:'Wie kommt meine Einheit durchs Gelände?',ref:'13.06, 17.01, 21.03, 24.35',foot:'Klettern kostet Bewegung: Strecke nach oben und unten zählt mit, das Modell bleibt dabei innerhalb ½" am Gelände.',n:{
  s:{q:'Welches Gelände?',o:[['Offen oder leicht (Krater, Barrikaden, niedrige Mauern)','el'],['Dicht (Ruinen, Gebäude, Wälder, Container)','dt']]},
  el:{r:'Alle Modelle dürfen horizontal und vertikal hindurch. Leichtes Gelände kann Deckung geben, bremst aber nicht.'},
  dt:{q:'Welche Art Modell?',o:[['INFANTRY, BEASTS oder SWARM','inf'],['MOBILE (z. B. Bikes)','mob'],['Mit FLY, und es fliegt in dieser Bewegung','fly'],['Anderes (Fahrzeuge, Monster …)','veh']]},
  inf:{r:'Darf horizontal und vertikal durch dichtes Gelände. Darf auch auf oberen Etagen stehen bleiben, wenn es sicher steht und die Base nicht übersteht. Kein Teil des Modells darf am Ende durch geschlossene Wände bis 3" Höhe ragen – auch nicht durch Türen oder Fenster.'},
  mob:{r:'Darf horizontal durch dichtes Gelände hindurch. Auf Flächen oberhalb des Bodens darf es nicht stehen bleiben.'},
  fly:{r:'Fliegen: Die Maximaldistanz ist 2" kürzer (außer mit Hover), dafür zählt die Höhe nicht, und die Einheit bewegt sich durch alle Modelle und alles Gelände. Oben stehen bleiben ist mit FLY erlaubt, wenn das Modell sicher steht.'},
  veh:{r:'Durch Abschnitte bis 2" Höhe darf es horizontal hindurch. Höhere Abschnitte muss es hoch- und wieder runterklettern (nicht durch Decken und Böden). Oben stehen bleiben dürfen davon nur MONSTER. Bei normaler Bewegung und Vorstoß dürfen MONSTER und VEHICLE durch Modelle hindurch, aber nicht durch gegnerische MONSTER/VEHICLE. SUPER-HEAVY WALKER zusätzlich durch Gelände bis 4" Höhe.'}}},
 disembark:{t:'Aussteigen aus dem Transporter',ref:'18.02–18.05',foot:'Einsteigen: nach normaler Bewegung, Vorstoß oder Zurückweichen, wenn jedes Modell ≤ 3" vom Transporter ist, die Einheit nicht diesen Zug aufgestellt wurde und Platz ist. Eingestiegene Einheiten sind nicht auf dem Spielfeld.',n:{
  s:{q:'Warum steigt die Einheit aus?',o:[['Der Transporter wurde zerstört','em'],['Freiwillig in meiner Bewegungsphase','mv']]},
  em:{r:'Notausstieg: vor dem Entfernen des Transporters jedes Modell innerhalb 6" und so nah wie möglich aufstellen, Hazard-Wurf pro Modell. Wer nicht hinpasst, ist zerstört. Danach ist die Einheit geschockt und darf diesen Zug nicht angreifen.'},
  mv:{q:'Ist die Einheit in dieser Phase erst eingestiegen, oder hat der Transporter in dieser Phase einen Vorstoß gemacht oder ist zurückgewichen?',o:[['Ja','no'],['Nein','m2']]},
  no:{r:'Dann darf sie in dieser Phase nicht aussteigen.'},
  m2:{q:'Was hat der Transporter in dieser Phase gemacht?',o:[['Normal bewegt oder gerade aus der Reserve angekommen','rap'],['Noch nicht bewegt oder bleibt stehen','tac'],['Nichts davon passt, oder die Einheit findet keinen Platz','com']]},
  rap:{r:'Schneller Ausstieg (Rapid): jedes Modell vollständig innerhalb 3" vom Transporter. Kam der Transporter aus der Reserve, gelten dieselben Abstandsregeln wie für ihn. Diesen Zug kein Angriff.'},
  tac:{r:'Taktischer Ausstieg (Tactical): jedes Modell vollständig innerhalb 3" vom Transporter, danach bewegt sich die Einheit sofort normal oder mit Vorstoß.'},
  com:{r:'Kampfausstieg (Combat): innerhalb 6", Hazard-Wurf pro Modell. Die Modelle dürfen in den Nahkampf mit Gegnern gestellt werden, mit denen der Transporter im Nahkampf ist. Danach ist die Einheit geschockt und darf diesen Zug nicht angreifen.'}}},
 reserve:{t:'Ankunft aus der Reserve',ref:'20.03–20.04, 23, 24.09',foot:'Frühestens in Runde 2. Wer am Ende von Runde 3 noch in der Reserve ist, gilt als zerstört.',n:{
  s:{q:'Wie kommt die Einheit an?',o:[['Normal (Strategic Reserves)','sr'],['Mit Deep Strike','ds'],['Es ist ein AIRCRAFT','ac']]},
  sr:{r:'Vollständig innerhalb 6" von einem Spielfeldrand, mehr als 8" von allen Gegnern. Vor Runde 3 nicht in der gegnerischen Aufstellungszone. Bis zur nächsten Angriffsphase keine weitere Bewegung – angreifen darf sie trotzdem.'},
  ds:{r:'Überall auf dem Spielfeld, mehr als 8" von allen Gegnern – auch in der gegnerischen Aufstellungszone. Gilt nur, wenn jedes Modell Deep Strike hat.'},
  ac:{r:'AIRCRAFT bewegen sich nur durch Ankunft aus der Reserve und kehren am Ende des gegnerischen Zugs in die Reserve zurück. Sie greifen nicht an und kämpfen nur gegen Einheiten mit FLY. Andere Modelle dürfen durch sie hindurch.'}}},
 shoottype:{t:'Welche Art zu schießen?',ref:'10.04–10.07, 17.03, 24.07',n:{
  s:{q:'Ist die Einheit in diesem Zug zurückgewichen?',o:[['Ja','fb'],['Nein','e']]},
  fb:{r:'Dann darf sie in diesem Zug nicht schießen.'},
  e:{q:'Steckt die Einheit im Nahkampf?',o:[['Ja','eng'],['Nein','adv']]},
  eng:{q:'Ist es ein MONSTER oder VEHICLE?',o:[['Ja','mv'],['Nein','cq']]},
  mv:{r:'Nahdistanz-Schießen: erlaubt, auch auf Gegner im Nahkampf mit ihr. Alle Fernkampfattacken -1 auf Treffer, außer [CLOSE-QUARTERS]-Waffen (Pistolen) gegen eine Einheit, mit der sie im Nahkampf steckt. [BLAST] nie gegen Einheiten im Nahkampf.'},
  cq:{r:'Nahdistanz-Schießen: nur mit [CLOSE-QUARTERS]-Waffen (Pistolen) und nur auf Gegner, mit denen sie im Nahkampf steckt. Ohne solche Waffen schießt sie nicht. Nach einem Vorstoß gar nicht.'},
  adv:{q:'Hat die Einheit in diesem Zug einen Vorstoß gemacht?',o:[['Ja','as'],['Nein','in']]},
  as:{r:'Sturm-Schießen: nur Waffen mit [ASSAULT].'},
  in:{q:'Willst du mit einer [INDIRECT FIRE]-Waffe ein Ziel beschießen, das du nicht sehen kannst?',o:[['Ja','ind'],['Nein','nor']]},
  ind:{r:'Indirektes Feuer: Das Ziel hat immer Deckung, keine Wiederholungswürfe für Treffer, nur eine 6 trifft. Stand die Einheit diesen Zug still und sieht eine eigene Einheit das Ziel, trifft schon eine 4+. Die übrigen Waffen der Einheit schießen normal.'},
  nor:{r:'Normales Schießen: alle Fernkampfwaffen, jede darf ein eigenes Ziel haben (sichtbar, in Reichweite, nicht im Nahkampf). Modelle mit [CLOSE-QUARTERS]-Waffen nehmen entweder diese oder ihre anderen Fernkampfwaffen. [HEAVY]: +1 auf Treffer, wenn kein Modell mehr als 3" bewegt wurde. [RAPID FIRE X]: in halber Reichweite X Attacken mehr. Feuerdeck eines Transporters: bis zu X Insassen leihen ihm je eine Waffe.'}}},
 sight:{t:'Kann ich das Ziel sehen?',ref:'06.01, 13.09–13.11, 24.24',foot:'Modelle der eigenen und der Zieleinheit blockieren die Sicht nicht. Eine Einheit ist sichtbar, wenn mindestens ein Modell sichtbar ist.',n:{
  s:{q:'Ist das Ziel ein Lone Operative ohne angeschlossenen Anführer?',o:[['Ja','lo'],['Nein','h']]},
  lo:{q:'Ist der Schütze höchstens 12" entfernt?',o:[['Ja','h'],['Nein','nlo']]},
  nlo:{r:'Nicht sichtbar. Auch mit [INDIRECT FIRE] erst ab 12" oder näher beschießbar.'},
  h:{q:'Ist das Ziel versteckt? Jedes Modell ist INFANTRY/BEASTS/SWARM, steht in einer Geländefläche mit leichtem oder dichtem Gelände, und die Einheit hat diesen und letzten Zug nicht geschossen.',o:[['Ja','h2'],['Nein','ob']]},
  h2:{q:'Wie weit ist der Schütze entfernt?',o:[['Höchstens 12"','ob'],['Mehr als 12", höchstens 15"','gtg'],['Mehr als 15"','hid']]},
  gtg:{q:'Ist jedes Zielmodell nicht vollständig sichtbar, weil dichtes Gelände dazwischen liegt (Gone to Ground)?',o:[['Ja','hid'],['Nein','ob']]},
  hid:{r:'Versteckte Modelle sieht nur, wer höchstens 15" entfernt ist – höchstens 12", wenn dichtes Gelände sie teilweise verdeckt (Gone to Ground). Dein Schütze sieht sie nicht – höchstens [INDIRECT FIRE] kann sie treffen.'},
  ob:{q:'Liegt eine Geländefläche mit leichtem oder dichtem Gelände dazwischen, in der weder Schütze noch Ziel steht, und kreuzt jede mögliche Sichtlinie diese Fläche?',o:[['Ja','obs'],['Nein','so']]},
  obs:{r:'Verdeckt: Die Modelle sehen sich nicht.'},
  so:{q:'Kannst du eine gerade, 1 mm dünne Linie von irgendeinem Teil des Schützen zu irgendeinem Teil eines Zielmodells ziehen? Durch Fenster und Türen von dichtem Gelände zählt sie nur oberhalb 3" Höhe.',o:[['Ja','vis'],['Nein','nvis']]},
  vis:{r:'Sichtbar. Ist nicht jeder zugewandte Teil zu sehen, ist das Modell nur teilweise sichtbar – prüft dann die Deckung.'},
  nvis:{r:'Nicht sichtbar.'}}},
 alloc:{t:'Wer verliert die Lebenspunkte?',ref:'05.03–05.04, 06.02, 24.10, 24.12, 24.28',n:{
  s:{q:'Welche Art Schaden?',o:[['Normale Attacken mit Rettungswurf','n'],['Tödliche Wunden (Mortal Wounds)','mw']]},
  n:{r:'Der Verteidiger bildet Gruppen: jedes CHARACTER-Modell eine eigene, die übrigen nach gleichen W-, Sv- und Inv-Werten. Eine Gruppe mit bereits verwundetem Modell kommt zuerst, Charaktere immer zuletzt – außer der Angreifer nutzt [PRECISION] und sieht den Charakter. Rettungswürfe vom niedrigsten zum höchsten abarbeiten. Schaden geht zuerst an bereits verwundete Modelle; überzähliger Schaden einer Attacke verfällt.'},
  mw:{r:'Jede tödliche Wunde kostet 1 LP ohne Rettungswurf. Reihenfolge: verwundetes Nicht-Charakter-Modell, sonst irgendein Nicht-Charakter, dann verwundeter Charakter, dann Charakter. Bei gemischtem Schaden erst den normalen abwickeln. Ausnahme [DEVASTATING WOUNDS]: höchstens ein Modell pro kritischer Verwundung. Feel No Pain X+: pro verlorenem LP W6, bei X+ nicht verloren.'}}},
 objective:{t:'Wer hält das Missionsziel?',ref:'14.01–14.03',foot:'Am Ende jeder Phase und jedes Zugs zählt jeder Spieler die OC seiner Modelle in Reichweite. Höhere Summe kontrolliert, bei Gleichstand niemand. Geschockte Einheiten haben OC „–“. Ein gesichertes Ziel bleibt deins, bis der Gegner am Ende einer Phase mehr OC hat.',n:{
  s:{q:'Liegt der Zielpunkt in einer Geländefläche?',o:[['Ja','t'],['Nein, Marker auf freier Fläche','m']]},
  t:{r:'Dann ist die ganze Geländefläche das Missionsziel. In Reichweite ist jedes Modell, das in dieser Fläche steht.'},
  m:{r:'Flacher 40-mm-Marker. In Reichweite ist jedes Modell innerhalb 3" horizontal und 5" vertikal. Man darf darüber laufen und darauf stehen.'}}}
};
export const HELP_NAMES: Record<HelpId, string> = {halfstr:'Halbe Stärke?',fallback:'Zurückweichen',terrain:'Gelände',disembark:'Transporter',reserve:'Reserven',shoottype:'Schussart',sight:'Sichtlinie',alloc:'Schaden verteilen',objective:'Missionsziele'};

