/* =========================================================
   Mathematik: 2. Schularbeit (Do, 10.12.2026)
   Buch S. 44–51 (Zeit, Rechenregeln), S. 196–224 (Geometrie, Kreis),
   schriftliches Multiplizieren. Die Übungen mit "gen" erzeugen jede Runde neue Zahlen (generators.js).
   ========================================================= */
(function () {
  const c = (q, a) => ({ q, a });
  const T = (id, name, section, gen, cards, n) => ({ id, name, section, gen, cards: cards || [], n: n || 10 });
  window.BUILTIN = (window.BUILTIN || []).concat([{
    id: "mathe", name: "Mathematik", builtin: true,
    tests: [{ name: "Schularbeit", date: "2026-12-10", sections: ["zeit", "regeln", "rechnen", "geo", "winkel", "kreis"] }],
    sections: [
      { id: "rechnen", name: "Schriftlich rechnen", note: "Multiplizieren, Addieren, Subtrahieren – neue Zahlen bei jeder Runde, rechne auf einem Zettel mit" },
      { id: "zeit", name: "Zeitdauer und Zeitpunkt (S. 44–46)", note: "Zeiteinheiten, Dauer, Beginn/Ende, Nachtzug, Sonne & Mond, Zeitverschiebung" },
      { id: "regeln", name: "Rechenregeln Addieren & Subtrahieren (S. 47–51)", note: "Vertauschungs- und Verbindungsgesetz, Klammern, vorteilhaft rechnen, Gauß" },
      { id: "geo", name: "Strecke, Strahl, Gerade, parallel, normal, Abstand (S. 196–204)", note: "Begriffe, Zeichen ∈ ∉ ∥ ⊥, Lage von Geraden" },
      { id: "winkel", name: "Winkel (S. 205–215)", note: "Winkelarten, Winkelmaß, Uhrzeiger, Windrose" },
      { id: "kreis", name: "Kreis (S. 216–224)", note: "Radius, Durchmesser, Sehne, Segment, Sektor, Sekante, Passante, Tangente" },
    ],
    topics: [
      T("m-mal", "Schriftlich multiplizieren", "rechnen", "mal", [
        c("Wie multipliziert man schriftlich mit einer zweistelligen Zahl, z. B. 123 · 45?", "Zuerst 123 · 4 (Zehner), dann 123 · 5 eine Stelle weiter rechts darunter, dann addieren."),
        c("Wozu macht man einen Überschlag?", "Um zu prüfen, ob das Ergebnis ungefähr stimmt: 3110 · 77 ≈ 3000 · 80 = 240 000."),
        c("Was ist bei Zahlen mit Nullen am Ende praktisch, z. B. 808 · 50?", "Zuerst 808 · 5 = 4040 rechnen, dann die Null anhängen: 40 400."),
      ], 8),
      T("m-plusminus", "Schriftlich addieren & subtrahieren", "rechnen", "schriftAS", [
        c("Worauf musst du beim schriftlichen Addieren achten?", "Stellengerecht untereinander schreiben (Einer unter Einer …) und den Übertrag nicht vergessen."),
      ], 8),
      T("m-einheiten", "Zeiteinheiten umrechnen", "zeit", "einheiten", [
        c("1 Stunde = ? Minuten", "60 min"), c("1 Minute = ? Sekunden", "60 s"), c("1 Tag = ? Stunden", "24 h"),
        c("Wie rechnet man 135 min in h und min um?", "135 : 60 = 2 Rest 15 → 2 h 15 min"),
      ]),
      T("m-dauer", "Zeitdauer berechnen", "zeit", "dauer", [
        c("Zeitdauer = ?", "Zeitpunkt 2 (Ende) − Zeitpunkt 1 (Beginn)"),
        c("Wie berechnest du die Dauer von 8:45 Uhr bis 13:10 Uhr am einfachsten?", "Bis zur vollen Stunde: 8:45 → 9:00 = 15 min, dann 9:00 → 13:00 = 4 h, dann 10 min. Zusammen 4 h 25 min."),
        c("Zeitpunkt oder Zeitdauer? „Um 8 Uhr beginnt der Unterricht.“", "Zeitpunkt (wann?)"),
        c("Zeitpunkt oder Zeitdauer? „Der Film dauert 1 h 45 min.“", "Zeitdauer (wie lange?)"),
      ]),
      T("m-punkt", "Beginn und Ende berechnen", "zeit", "punkt", [
        c("Ende = ?", "Beginn + Zeitdauer"), c("Beginn = ?", "Ende − Zeitdauer"),
      ]),
      T("m-zug", "Nachtzug: über Mitternacht", "zeit", "zug", [
        c("Wie rechnest du eine Fahrzeit über Mitternacht (z. B. 21:20 Uhr bis 6:05 Uhr)?", "Teil 1 bis 24:00 Uhr: 2 h 40 min. Teil 2 ab 0:00 Uhr: 6 h 5 min. Zusammen 8 h 45 min."),
        c("Wie heißt 0:00 Uhr noch?", "24:00 Uhr (Mitternacht)"),
      ]),
      T("m-sonne", "Sonne und Mond", "zeit", "sonne", [c("Wie lange scheint die Sonne?", "Sonnenuntergang − Sonnenaufgang")]),
      T("m-welt", "Zeitverschiebung & Flüge", "zeit", "welt", [
        c("London im Vergleich zu Österreich?", "1 h früher (−1 h)"), c("New York / Orlando?", "6 h früher (−6 h)"),
        c("Peking?", "7 h später (+7 h)"), c("St. Petersburg?", "2 h später (+2 h)"),
        c("Wie rechnest du die Landezeit nach einem Flug in eine andere Zeitzone?", "Abflug + Flugzeit (österreichische Zeit), dann die Zeitverschiebung dazu oder abziehen."),
      ]),
      T("m-gesetze", "Rechengesetze erkennen", "regeln", "gesetze", [
        c("Vertauschungsgesetz", "a + b = b + a – beim Addieren darf man Summanden vertauschen."),
        c("Verbindungsgesetz", "(a + b) + c = a + (b + c) – beim Addieren darf man beliebig zusammenfassen."),
        c("Klammerregel", "Was in Klammern steht, wird zuerst gerechnet."),
        c("Gelten die Gesetze bei der Subtraktion?", "Nein! 9 − 2 ≠ 2 − 9. Aber: a − b − c = a − (b + c)."),
        c("Mehrere Summanden und Subtrahenden", "1. Summanden addieren · 2. Subtrahenden addieren · 3. Subtrahenden-Summe abziehen"),
      ]),
      T("m-vorteil", "Vorteilhaft rechnen", "regeln", "vorteil", [c("Wie rechnest du 25 + 91 + 75 + 9 vorteilhaft?", "(25 + 75) + (91 + 9) = 100 + 100 = 200")]),
      T("m-klammer", "Klammern", "regeln", "klammer", [c("Ist 92 − (53 − 18) = 92 − 53 − 18?", "Nein! 92 − (53 − 18) = 92 − 35 = 57, aber 92 − 53 − 18 = 21.")]),
      T("m-zusammen", "Summanden & Subtrahenden zusammenfassen", "regeln", "zusammen", []),
      T("m-gauss", "Summen wie der kleine Gauß", "regeln", "gauss", [
        c("Wie rechnet man 1 + 2 + … + 100 schnell?", "Paare bilden: 1 + 100 = 101, 2 + 99 = 101 … 50 Paare → 50 · 101 = 5050."),
      ], 6),
      T("m-kauf", "Sachaufgaben", "regeln", "kauf", [], 6),
      T("m-begriffe", "Strecke, Strahl, Gerade, Zeichen", "geo", "begriffe", [
        c("Strecke", "gerade Linie mit zwei Endpunkten; kürzeste Verbindung zweier Punkte"),
        c("Strahl", "gerade Linie mit einem Endpunkt"), c("Gerade", "gerade Linie ohne Endpunkte"),
        c("AB vs. A̅B̅ (mit Strich)", "AB = die Strecke selbst · A̅B̅ = ihre Länge, z. B. 35 mm"),
        c("P ∈ g / Q ∉ g", "P liegt auf g / Q liegt nicht auf g"),
        c("g ∥ h / g ⊥ h", "g parallel zu h / g steht normal auf h (rechter Winkel)"),
        c("g ∩ h = {S}", "Der Schnittpunkt von g und h ist S. Bei parallelen Geraden: g ∩ h = { }"),
        c("Normalabstand", "kürzeste Verbindung von einem Punkt zu einer Geraden – steht normal auf die Gerade"),
        c("Wie zeichnet man eine Normale mit dem Geodreieck?", "Die Nulllinie (Mittellinie) des Geodreiecks auf die Gerade legen und an der langen Kante entlang zeichnen."),
      ]),
      T("m-linien", "Linien erkennen", "geo", "linien", [], 8),
      T("m-lage", "parallel oder normal?", "geo", "lage", [], 8),
      T("m-winkelart", "Winkelarten erkennen", "winkel", "winkel", [
        c("spitzer Winkel", "0° < α < 90°"), c("rechter Winkel", "genau 90°"), c("stumpfer Winkel", "90° < α < 180°"),
        c("gestreckter Winkel", "genau 180°"), c("erhabener Winkel", "180° < α < 360°"), c("voller Winkel", "genau 360°"),
        c("Wie heißen die Teile eines Winkels?", "Scheitel S (Spitze) und zwei Schenkel (Strahlen)"),
        c("Mit welchen Buchstaben bezeichnet man Winkel?", "griechisch: α alpha, β beta, γ gamma, δ delta, ε epsilon, φ phi"),
        c("Wie zeichnest du einen erhabenen Winkel, z. B. 220°?", "Zuerst einen gestreckten Winkel (180°), dann 220° − 180° = 40° dazu."),
      ]),
      T("m-winkelmass", "Winkelmaß rechnen", "winkel", "winkelmass", [], 10),
      T("m-uhr", "Winkel der Uhrzeiger", "winkel", "uhr", [
        c("Winkel zwischen zwei Ziffern der Uhr?", "30° (360° : 12)"), c("Wie weit dreht sich der Minutenzeiger in 1 Minute?", "6° (360° : 60)"),
      ], 8),
      T("m-himmel", "Windrose", "winkel", "himmel", [c("Winkel zwischen N und NO?", "45°"), c("Winkel zwischen N und O?", "90° (rechter Winkel)")], 8),
      T("m-kreisteile", "Kreis: Begriffe", "kreis", "kreisteile", [
        c("Radius r", "Abstand vom Mittelpunkt M zur Kreislinie"), c("Durchmesser d", "geht durch M von Rand zu Rand; d = 2 · r"),
        c("Kreislinie k / Kreisfläche K", "In der Geometrie meint „Kreis“ die Linie k. Die Fläche heißt Kreisfläche K."),
        c("Sehne", "Strecke zwischen zwei Punkten der Kreislinie; die längste Sehne ist der Durchmesser"),
        c("Kreissegment", "Fläche zwischen Kreisbogen und Sehne"), c("Kreissektor", "Fläche zwischen Kreisbogen und zwei Radien, mit Zentriwinkel α"),
        c("Sekante / Passante / Tangente", "schneidet in 2 Punkten / geht vorbei / berührt in genau 1 Punkt"),
        c("Tangente konstruieren", "Radius zum Berührpunkt T zeichnen, dann im Punkt T die Normale auf den Radius."),
        c("Kreis zeichnen", "1. Mittelpunkt M · 2. Strecke r zeichnen · 3. mit dem Zirkel abnehmen · 4. in M einstechen und zeichnen · 5. beschriften"),
      ]),
      T("m-kreisrechnen", "Radius und Durchmesser", "kreis", "kreis", [], 8),
      T("m-kreisgerade", "Kreis und Gerade", "kreis", "kreisgerade", [], 8),
    ],
  }]);
})();
