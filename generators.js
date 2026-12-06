/* =========================================================
   Aufgaben-Generatoren (Mathematik): Jede Runde neue Zahlen.
   Ein Thema mit  gen: "name"  holt sich seine Aufgaben von GEN.name(n).
   Antwortarten:
     check "num"    – eine Zahl (Leerzeichen/Punkte als Tausendertrennung erlaubt)
     check "fields" – mehrere Zahlenfelder, z. B. h + min oder Uhrzeit
   ========================================================= */
(function () {
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const P = a => a[Math.floor(Math.random() * a.length)];
  const mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pad = m => String(m).padStart(2, "0");
  const norm = min => ((min % 1440) + 1440) % 1440;
  const T = min => `${Math.floor(norm(min) / 60)}:${pad(norm(min) % 60)}`;
  const DUR = min => { const h = Math.floor(min / 60), m = min % 60; return h && m ? `${h} h ${m} min` : h ? `${h} h` : `${m} min`; };
  const N = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  const step5 = (a, b) => R(a / 5, b / 5) * 5;
  const times = (n, f) => Array.from({ length: n }, (_, i) => f(i));

  const numQ = (g, ask, prompt, val, tip, unit) => ({ type: "write", gkey: g, ask, prompt, check: "num", val, unit: unit || "", a: N(val) + (unit ? " " + unit : ""), tip, q: ask + " " + prompt });
  const timeQ = (g, ask, prompt, min, tip) => ({ type: "write", gkey: g, ask, prompt, check: "fields", fields: ["h", "min"], sep: ":", suffix: "Uhr", vals: [Math.floor(norm(min) / 60), norm(min) % 60], a: T(min) + " Uhr", tip, q: ask + " " + prompt });
  const durQ = (g, ask, prompt, min, tip) => ({ type: "write", gkey: g, ask, prompt, check: "fields", fields: ["h", "min"], vals: [Math.floor(min / 60), min % 60], a: DUR(min), tip, q: ask + " " + prompt });
  const mcQ = (g, q, right, wrong, explain, svg) => ({ type: "mc", gkey: g, q, options: [right, ...wrong], correct: 0, explain, svg });

  const TIP_DAUER = "Rechne zuerst bis zur nächsten vollen Stunde, dann die ganzen Stunden, dann die restlichen Minuten.";
  const TIP_NACHT = "Über Mitternacht: zuerst bis 24:00 Uhr rechnen, dann ab 0:00 Uhr weiter – und beide Teile addieren.";

  const GEN = {
    /* ---------- Zeit ---------- */
    einheiten(n) {
      return times(n, () => {
        const k = R(0, 5);
        if (k === 0) { const h = R(1, 9), m = R(1, 59); return numQ("einh-hmin", "Rechne in Minuten um:", `${h} h ${m} min = ? min`, h * 60 + m, "1 h = 60 min", "min"); }
        if (k === 1) { const t = R(65, 600); return durQ("einh-min-h", "Rechne in Stunden und Minuten um:", `${t} min = ? h ? min`, t, "Wie oft passen 60 min hinein? Der Rest sind die Minuten."); }
        if (k === 2) { const m = R(1, 9), s = R(1, 59); return numQ("einh-ms", "Rechne in Sekunden um:", `${m} min ${s} s = ? s`, m * 60 + s, "1 min = 60 s", "s"); }
        if (k === 3) { const d = R(1, 4), h = R(1, 23); return numQ("einh-dh", "Rechne in Stunden um:", `${d} Tag${d > 1 ? "e" : ""} ${h} h = ? h`, d * 24 + h, "1 Tag = 24 h", "h"); }
        if (k === 4) { const t = R(70, 500); return { type: "write", gkey: "einh-s-min", ask: "Rechne in Minuten und Sekunden um:", prompt: `${t} s = ? min ? s`, check: "fields", fields: ["min", "s"], vals: [Math.floor(t / 60), t % 60], a: `${Math.floor(t / 60)} min ${t % 60} s`, tip: "1 min = 60 s", q: "s→min " + t }; }
        const h = R(2, 5); return numQ("einh-hmin", "Rechne in Minuten um:", `${h} h = ? min`, h * 60, "1 h = 60 min", "min");
      });
    },
    dauer(n) {
      const ctx = ["Emmas Turntraining", "Der Schultag", "Ein Film", "Eine Wanderung", "Ein Konzert", "Der Ausflug", "Die Zugfahrt"];
      return times(n, () => {
        const s = step5(6 * 60, 15 * 60), d = R(3, 110) * 5;
        return durQ("dauer", "Wie lange dauert es? Berechne die Zeitdauer.", `${P(ctx)}: Beginn ${T(s)} Uhr, Ende ${T(s + d)} Uhr`, d, TIP_DAUER);
      });
    },
    punkt(n) {
      return times(n, i => {
        const s = step5(7 * 60, 17 * 60), d = R(4, 60) * 5;
        if (R(0, 1)) return timeQ("punkt-ende", "Wann ist es zu Ende? Berechne den Zeitpunkt.", `${P(["Das Theaterstück", "Das Turnier", "Der Kinofilm", "Die Probe"])} beginnt um ${T(s)} Uhr und dauert ${DUR(d)}.`, s + d, "Ende = Beginn + Zeitdauer");
        return timeQ("punkt-beginn", "Wann beginnt es? Berechne den Zeitpunkt.", `${P(["Das Konzert", "Das Theaterstück", "Der Wettkampf", "Die Feier"])} dauert ${DUR(d)} und endet um ${T(s + d)} Uhr.`, s, "Beginn = Ende − Zeitdauer");
      });
    },
    zug(n) {
      return times(n, () => {
        const ab = step5(18 * 60, 23 * 60 + 30), lo = Math.ceil((24 * 60 - ab) / 5) + 3, d = R(lo, Math.max(lo, 156)) * 5, an = ab + d;
        const k = R(0, 2);
        if (k === 0) return durQ("zug-fahrzeit", "Berechne die Fahrzeit des Nachtzuges.", `Abfahrt ${T(ab)} Uhr, Ankunft am nächsten Tag ${T(an)} Uhr`, d, TIP_NACHT);
        if (k === 1) return timeQ("zug-ankunft", "Wann kommt der Zug an?", `Abfahrt ${T(ab)} Uhr, Fahrzeit ${DUR(d)}`, an, TIP_NACHT);
        return timeQ("zug-abfahrt", "Wann ist der Zug abgefahren?", `Ankunft ${T(an)} Uhr, Fahrzeit ${DUR(d)}`, ab, "Abfahrt = Ankunft − Fahrzeit. Rechne über Mitternacht zurück.");
      });
    },
    sonne(n) {
      return times(n, () => {
        if (R(0, 2)) {
          const auf = R(6 * 60 + 10, 8 * 60), unter = R(16 * 60, 20 * 60 + 40);
          return durQ("sonne", "Wie lange scheint die Sonne (wenn keine Wolken da sind)?", `Sonnenaufgang ${T(auf)} Uhr, Sonnenuntergang ${T(unter)} Uhr`, unter - auf, TIP_DAUER);
        }
        const auf = R(12 * 60, 23 * 60 + 30), unter = R(30, 9 * 60) + 24 * 60;
        return durQ("mond", "Wie lange ist der Mond sichtbar?", `Mondaufgang ${T(auf)} Uhr, Monduntergang am nächsten Tag ${T(unter)} Uhr`, unter - auf, TIP_NACHT);
      });
    },
    welt(n) {
      const C = [["London", -1], ["New York", -6], ["Orlando", -6], ["Peking", 7], ["St. Petersburg", 2], ["Tokio", 8], ["Sydney", 10]];
      return times(n, () => {
        const [c, o] = P(C), at = step5(0, 23 * 60 + 55), k = R(0, 2);
        const tipO = `${c} ist ${Math.abs(o)} h ${o > 0 ? "später" : "früher"} dran als Österreich (${o > 0 ? "+" : "−"}${Math.abs(o)} h).`;
        if (k === 0) return timeQ("welt-dort", "Zeitverschiebung: Wie spät ist es dort?", `In Österreich ist es ${T(at)} Uhr. Wie spät ist es in ${c}?`, at + o * 60, tipO);
        if (k === 1) return timeQ("welt-hier", "Zeitverschiebung: Wie spät ist es in Österreich?", `In ${c} ist es ${T(at)} Uhr. Wie spät ist es in Österreich?`, at - o * 60, tipO);
        const ab = step5(8 * 60, 14 * 60), fl = R(18, 150) * 5;
        return timeQ("welt-flug", "Flug: Wann landet das Flugzeug (Ortszeit)?", `Abflug in Wien ${T(ab)} Uhr, Flugzeit ${DUR(fl)}. Wie spät ist es bei der Landung in ${c}?`, ab + fl + o * 60, `Zuerst Ankunft nach österreichischer Zeit berechnen, dann ${tipO}`);
      });
    },
    /* ---------- Rechenregeln ---------- */
    vorteil(n) {
      return times(n, () => {
        const ten = P([100, 100, 50, 200]);
        const a = R(11, ten - 11), b = R(11, ten - 11), c = R(11, 99);
        const nums = mix([a, ten - a, b, ten - b].concat(R(0, 1) ? [c] : []));
        return numQ("vorteil", "Rechne vorteilhaft! Suche Zahlen, die zusammen eine runde Zahl ergeben.", nums.join(" + ") + " = ?", nums.reduce((x, y) => x + y, 0), `Vertausche und verbinde: ${a} + ${ten - a} = ${ten}, ${b} + ${ten - b} = ${ten}.`);
      });
    },
    klammer(n) {
      return times(n, () => {
        const k = R(0, 3), a = R(200, 999), b = R(40, 180), c = R(10, 35);
        if (k === 0) return numQ("klammer", "Berechne! Was in der Klammer steht, wird zuerst gerechnet.", `${a} − (${b} − ${c}) = ?`, a - (b - c), `Zuerst ${b} − ${c} = ${b - c}.`);
        if (k === 1) return numQ("klammer", "Berechne! Was in der Klammer steht, wird zuerst gerechnet.", `(${a} − ${b}) − ${c} = ?`, a - b - c, `Zuerst ${a} − ${b} = ${a - b}.`);
        if (k === 2) return numQ("klammer", "Berechne! Was in der Klammer steht, wird zuerst gerechnet.", `${a} − (${b} + ${c}) = ?`, a - b - c, `Zuerst ${b} + ${c} = ${b + c}.`);
        return numQ("klammer", "Berechne! Was in der Klammer steht, wird zuerst gerechnet.", `${a} + (${b} − ${c}) = ?`, a + b - c, `Zuerst ${b} − ${c} = ${b - c}.`);
      });
    },
    zusammen(n) {
      return times(n, () => {
        if (R(0, 1)) {
          const a = R(3000, 9999), s = [R(100, 999), R(100, 999), R(50, 900)];
          return numQ("zusammen", "Fasse die Subtrahenden zusammen: a − b − c − d = a − (b + c + d)", `${N(a)} − ${s.map(N).join(" − ")} = ?`, a - s[0] - s[1] - s[2], `Zuerst ${s.join(" + ")} = ${s[0] + s[1] + s[2]}, dann ${a} − ${s[0] + s[1] + s[2]}.`);
        }
        const a = R(500, 2000), p = [R(100, 900), R(100, 900)], m = [R(50, 600), R(50, 600)];
        return numQ("zusammen", "Addiere zuerst alle Summanden, dann alle Subtrahenden, dann bilde die Differenz.", `${a} + ${p[0]} − ${m[0]} + ${p[1]} − ${m[1]} = ?`, a + p[0] + p[1] - m[0] - m[1], `Plus: ${a + p[0] + p[1]}, Minus: ${m[0] + m[1]}.`);
      });
    },
    gauss(n) {
      return times(n, () => {
        const s = R(1, 40), len = 2 * R(5, 10), e = s + len - 1;
        return numQ("gauss", "Berechne die Summe wie der kleine Gauß!", `Summe aller Zahlen von ${s} bis ${e} = ?`, (s + e) * len / 2, `Bilde Paare: ${s} + ${e} = ${s + e}. Es gibt ${len / 2} solche Paare.`);
      });
    },
    kauf(n) {
      return times(n, () => {
        if (R(0, 1)) {
          const sold = [R(30, 90), R(20, 70), R(80, 190), R(5, 20), R(20, 60)], total = sold.reduce((x, y) => x + y, 0) + R(10, 80);
          return numQ("kauf", "Sachaufgabe:", `Ein Gemüsehändler hat ${total} kg Kartoffeln. Er verkauft ${sold.join(" kg, ")} kg. Wie viele Kilogramm bleiben übrig?`, total - sold.reduce((x, y) => x + y, 0), `${total} − (${sold.join(" + ")})`, "kg");
        }
        const have = R(150, 600), g = [R(12, 60), R(20, 90), R(5, 40)];
        return numQ("kauf", "Sachaufgabe:", `Lena hat ${have} € gespart. Sie kauft Turnschuhe um ${g[0]} €, eine Trainingshose um ${g[1]} € und ein Haarband um ${g[2]} €. Wie viel Geld bleibt ihr?`, have - g[0] - g[1] - g[2], "Zähle zuerst alle Ausgaben zusammen.", "€");
      });
    },
    /* ---------- schriftlich rechnen ---------- */
    schriftAS(n) {
      return times(n, () => {
        if (R(0, 1)) { const a = R(1000, 9999), b = R(1000, 9999); return numQ("plus", "Rechne schriftlich auf einem Zettel:", `${N(a)} + ${N(b)} = ?`, a + b, "Stellengerecht untereinander schreiben: Einer unter Einer, Zehner unter Zehner …"); }
        const a = R(4000, 99999), b = R(1000, a - 500); return numQ("minus", "Rechne schriftlich auf einem Zettel:", `${N(a)} − ${N(b)} = ?`, a - b, "Stellengerecht untereinander schreiben, von rechts nach links rechnen.");
      });
    },
    mal(n) {
      return times(n, () => {
        const k = R(0, 3);
        let a, b;
        if (k === 0) { a = R(101, 999); b = R(11, 99); }
        else if (k === 1) { a = R(1000, 9999); b = R(11, 99); }
        else if (k === 2) { a = R(101, 999); b = R(101, 999); }
        else { a = R(10, 99) * 10 + P([0, 1]) * 0; a = a * 10 + R(0, 1) * R(1, 9); b = R(21, 99); }
        const r1 = x => { const p = Math.pow(10, String(x).length - 1); return Math.round(x / p) * p; };
        return numQ("mal", "Rechne schriftlich auf einem Zettel:", `${N(a)} · ${b} = ?`, a * b, `Überschlag: ${N(r1(a))} · ${r1(b)} = ${N(r1(a) * r1(b))}. Dein Ergebnis sollte ungefähr so groß sein.`);
      });
    },
    /* ---------- Geometrie (mit Zeichnungen) ---------- */
    linien(n) {
      return times(n, () => {
        const kind = P(["Strecke", "Strahl", "Gerade"]);
        return mcQ("linien", "Was ist das? Schau dir die Enden an.", kind, ["Strecke", "Strahl", "Gerade"].filter(x => x !== kind),
          { Strecke: "Eine Strecke hat zwei Endpunkte.", Strahl: "Ein Strahl hat genau einen Endpunkt.", Gerade: "Eine Gerade hat keine Endpunkte." }[kind], svgLine(kind));
      });
    },
    lage(n) {
      return times(n, () => {
        const kind = P(["parallel", "normal", "schneiden"]);
        const label = { parallel: "g ∥ h (parallel)", normal: "g ⊥ h (normal)", schneiden: "Sie schneiden sich, sind aber nicht normal." };
        return mcQ("lage", "Wie liegen die Geraden g und h zueinander?", label[kind], Object.keys(label).filter(k => k !== kind).map(k => label[k]),
          { parallel: "Parallele Geraden haben überall den gleichen Abstand und keinen Schnittpunkt.", normal: "Normale Geraden schneiden einander im rechten Winkel (90°).", schneiden: "Die Geraden haben einen Schnittpunkt, der Winkel ist aber kein rechter." }[kind], svgLage(kind));
      });
    },
    winkel(n) {
      const types = [["spitz", 15, 80], ["recht", 90, 90], ["stumpf", 100, 170], ["gestreckt", 180, 180], ["erhaben", 195, 340], ["voll", 360, 360]];
      const NAME = { spitz: "spitzer Winkel", recht: "rechter Winkel", stumpf: "stumpfer Winkel", gestreckt: "gestreckter Winkel", erhaben: "erhabener Winkel", voll: "voller Winkel" };
      const WHY = { spitz: "kleiner als 90°", recht: "genau 90°", stumpf: "größer als 90°, kleiner als 180°", gestreckt: "genau 180°", erhaben: "größer als 180°, kleiner als 360°", voll: "genau 360°" };
      return times(n, () => {
        const [t, lo, hi] = P(types), deg = lo === hi ? lo : R(lo / 5, hi / 5) * 5;
        const wrong = mix(Object.keys(NAME).filter(k => k !== t)).slice(0, 3).map(k => NAME[k]);
        if (R(0, 2)) return mcQ("winkel-bild", "Welche Winkelart ist der markierte Winkel α?", NAME[t], wrong, `Ein ${NAME[t]} ist ${WHY[t]}.`, svgAngle(deg));
        return mcQ("winkel-grad", `Ein Winkel ist ${deg}° groß. Welche Winkelart ist das?`, NAME[t], wrong, `Ein ${NAME[t]} ist ${WHY[t]}.`);
      });
    },
  };

  Object.assign(GEN, {
    begriffe(n) {
      const Q = [
        ["Eine gerade Linie mit zwei Endpunkten heißt …", "Strecke", ["Strahl", "Gerade", "Kreis"]],
        ["Eine gerade Linie mit genau einem Endpunkt heißt …", "Strahl", ["Strecke", "Gerade", "Sehne"]],
        ["Eine gerade Linie ohne Endpunkte heißt …", "Gerade", ["Strecke", "Strahl", "Radius"]],
        ["Die kürzeste Verbindung zweier Punkte ist …", "die Strecke", ["der Strahl", "ein Kreisbogen", "die Gerade"]],
        ["Punkte bezeichnet man mit …", "Großbuchstaben (A, B, C …)", ["Kleinbuchstaben (a, b, c …)", "griechischen Buchstaben", "Zahlen"]],
        ["Linien (Strecken, Geraden) bezeichnet man mit …", "Kleinbuchstaben (g, h, s …)", ["Großbuchstaben", "griechischen Buchstaben", "Zahlen"]],
        ["Was bedeutet AB mit Strich darüber (A̅B̅)?", "die Länge der Strecke AB, z. B. 35 mm", ["die Strecke selbst", "die Gerade durch A und B", "den Strahl von A nach B"]],
        ["Was bedeutet P ∈ g?", "P liegt auf der Geraden g.", ["P liegt nicht auf g.", "P ist parallel zu g.", "P steht normal auf g."]],
        ["Was bedeutet Q ∉ g?", "Q liegt nicht auf der Geraden g.", ["Q liegt auf g.", "Q ist der Schnittpunkt.", "Q ist parallel zu g."]],
        ["Was bedeutet g ∥ h?", "g ist parallel zu h.", ["g steht normal auf h.", "g schneidet h.", "g ist länger als h."]],
        ["Was bedeutet g ⊥ h?", "g steht normal auf h (rechter Winkel).", ["g ist parallel zu h.", "g und h haben keinen Schnittpunkt.", "g ist eine Strecke."]],
        ["Zwei parallele Geraden g ∥ h haben wie viele Schnittpunkte?", "keinen: g ∩ h = { }", ["genau einen", "zwei", "unendlich viele"]],
        ["Der Normalabstand eines Punktes von einer Geraden ist …", "die kürzeste Verbindung – sie steht normal auf die Gerade.", ["irgendeine Verbindung zur Geraden", "die längste Verbindung", "immer 1 cm"]],
        ["Wie misst man den Abstand zweier paralleler Geraden?", "Mit der Nulllinie des Geodreiecks auf einer Geraden – normal hinüber messen.", ["Schräg von einem Ende zum anderen", "Mit dem Zirkel um einen Punkt", "Man kann ihn nicht messen."]],
        ["Wie viele Geraden durch einen Punkt P sind parallel zu g (P ∉ g)?", "genau eine", ["keine", "zwei", "unendlich viele"]],
        ["Wie viele Geraden kann man durch zwei Punkte A und B zeichnen?", "genau eine", ["keine", "zwei", "unendlich viele"]],
        ["Wie viele Geraden kann man durch einen einzigen Punkt zeichnen?", "unendlich viele", ["genau eine", "zwei", "keine"]],
        ["Wie viele parallele Geraden haben von g den Abstand 2 cm?", "zwei (auf jeder Seite eine)", ["eine", "keine", "unendlich viele"]],
      ];
      return times(n, () => { const [q, r, w] = P(Q); return mcQ("begriffe", q, r, w); });
    },
    winkelmass(n) {
      const NAME = ["spitzer Winkel", "rechter Winkel", "stumpfer Winkel", "gestreckter Winkel", "erhabener Winkel", "voller Winkel"];
      const art = d => d < 90 ? 0 : d === 90 ? 1 : d < 180 ? 2 : d === 180 ? 3 : d < 360 ? 4 : 5;
      return times(n, () => {
        const k = R(0, 4);
        if (k === 0) { const d = P([R(1, 89), 90, R(91, 179), 180, R(181, 359), 360]); return mcQ("wm-art", `α = ${d}° – welche Winkelart?`, NAME[art(d)], mix(NAME.filter((_, i) => i !== art(d))).slice(0, 3), "spitz < 90° · recht = 90° · stumpf zwischen 90° und 180° · gestreckt = 180° · erhaben zwischen 180° und 360° · voll = 360°"); }
        if (k === 1) { const d = R(10, 170); return numQ("wm-erg", "Wie groß ist der Winkel, der α zu einem gestreckten Winkel (180°) ergänzt?", `α = ${d}°`, 180 - d, "180° − α", "°"); }
        if (k === 2) { const d = R(10, 350); return numQ("wm-voll", "Wie groß ist der Winkel, der α zum vollen Winkel (360°) ergänzt?", `α = ${d}°`, 360 - d, "360° − α", "°"); }
        if (k === 3) { const d = R(181, 359); return numQ("wm-erh", "Einen erhabenen Winkel zeichnet man so: zuerst 180°, dann den Rest dazu. Wie groß ist der Rest?", `ε = ${d}°  →  ${d}° = 180° + ?`, d - 180, "Rest = Winkel − 180°", "°"); }
        return mcQ("wm-grad", "1° (ein Winkelgrad) entsteht, wenn man …", "den rechten Winkel in 90 gleiche Teile teilt.", ["den vollen Winkel in 100 Teile teilt.", "den gestreckten Winkel halbiert.", "einen Kreis in 60 Teile teilt."]);
      });
    },
    uhr(n) {
      return times(n, () => {
        const h = R(1, 11), deg = h * 30, small = Math.min(deg, 360 - deg);
        if (R(0, 1)) return numQ("uhr", `Es ist genau ${h} Uhr. Wie groß ist der (kleinere) Winkel zwischen Stunden- und Minutenzeiger?`, `${h}:00 Uhr`, small, "Zwischen zwei Ziffern liegen 30° (360° : 12).", "°");
        const m = P([5, 10, 15, 20, 30, 40, 45]);
        return numQ("uhr-min", "Um wie viel Grad dreht sich der Minutenzeiger?", `in ${m} Minuten`, m * 6, "In 60 min dreht er sich 360°, in 1 min also 6°.", "°");
      });
    },
    himmel(n) {
      const D = ["N", "NO", "O", "SO", "S", "SW", "W", "NW"];
      const NAME = { 45: "spitzer Winkel (45°)", 90: "rechter Winkel (90°)", 135: "stumpfer Winkel (135°)", 180: "gestreckter Winkel (180°)" };
      return times(n, () => {
        const i = R(0, 7), j = (i + R(1, 4)) % 8, d = ((j - i + 8) % 8) * 45, small = Math.min(d, 360 - d);
        return mcQ("himmel", `Windrose: Welchen Winkel schließen ${D[i]} und ${D[j]} ein (der kleinere)?`, NAME[small], Object.values(NAME).filter(x => x !== NAME[small]), "Zwischen zwei benachbarten Richtungen der Windrose liegen 45°.", svgRose());
      });
    },
    kreis(n) {
      return times(n, () => {
        const k = R(0, 3);
        if (k === 0) { const r = R(12, 80); return numQ("kreis-d", "Der Radius ist gegeben. Wie lang ist der Durchmesser?", `r = ${r} mm  →  d = ?`, 2 * r, "d = 2 · r", "mm"); }
        if (k === 1) { const r = R(6, 45); return numQ("kreis-r", "Der Durchmesser ist gegeben. Wie lang ist der Radius?", `d = ${2 * r} mm  →  r = ?`, r, "r = d : 2", "mm"); }
        if (k === 2) { const r = R(2, 7), mm = R(1, 9); return numQ("kreis-mm", "Rechne in Millimeter um:", `r = ${r} cm ${mm} mm`, r * 10 + mm, "1 cm = 10 mm", "mm"); }
        const r = R(2, 6), mm = R(1, 9); return numQ("kreis-d2", "Wie lang ist der Durchmesser (in mm)?", `r = ${r} cm ${mm} mm`, 2 * (r * 10 + mm), "Zuerst in mm umrechnen, dann · 2.", "mm");
      });
    },
    kreisteile(n) {
      const Q = [
        ["Jeder Punkt der Kreislinie hat vom Mittelpunkt M den gleichen Abstand. Dieser heißt …", "Radius r", ["Durchmesser d", "Sehne s", "Tangente t"]],
        ["Eine Strecke durch M von Kreisrand zu Kreisrand heißt …", "Durchmesser d", ["Radius r", "Kreisbogen b", "Passante"]],
        ["Eine Strecke, die zwei Punkte der Kreislinie verbindet, heißt …", "Kreissehne (Sehne)", ["Radius", "Kreisbogen", "Tangente"]],
        ["Die längste Sehne eines Kreises ist …", "der Durchmesser", ["der Radius", "der Kreisbogen", "die Tangente"]],
        ["Eine Fläche, begrenzt von einem Kreisbogen und der zugehörigen Sehne, heißt …", "Kreissegment (Kreisabschnitt)", ["Kreissektor", "Kreisring", "Zentriwinkel"]],
        ["Eine Fläche, begrenzt von einem Kreisbogen und zwei Radien, heißt …", "Kreissektor (Kreisausschnitt)", ["Kreissegment", "Sehne", "Passante"]],
        ["Der Winkel zwischen den zwei Radien eines Kreissektors heißt …", "Zentriwinkel", ["rechter Winkel", "Scheitelwinkel", "Tangentenwinkel"]],
        ["Was meint man in der Geometrie mit „Kreis“?", "die Kreislinie k", ["die Kreisfläche K", "den Mittelpunkt", "den Radius"]],
        ["Eine Gerade, die den Kreis in zwei Punkten schneidet, heißt …", "Sekante", ["Passante", "Tangente", "Sehne"]],
        ["Eine Gerade, die den Kreis nicht schneidet, heißt …", "Passante", ["Sekante", "Tangente", "Radius"]],
        ["Eine Gerade, die den Kreis in genau einem Punkt berührt, heißt …", "Tangente", ["Sekante", "Passante", "Durchmesser"]],
        ["Die Tangente steht im Berührpunkt T …", "normal auf den Radius MT.", ["parallel zum Radius MT.", "durch den Mittelpunkt.", "schräg zum Durchmesser."]],
        ["Wie viele Sehnen kann man von einem Punkt A der Kreislinie aus zeichnen?", "unendlich viele", ["genau eine", "zwei", "keine"]],
        ["Ein Punkt hat von M den Abstand 3 cm, der Radius ist 4 cm. Wo liegt der Punkt?", "innerhalb des Kreises (auf der Kreisfläche)", ["auf der Kreislinie", "außerhalb des Kreises", "genau auf M"]],
      ];
      return times(n, () => { const [q, r, w] = P(Q); return mcQ("kreisteile", q, r, w); });
    },
    kreisgerade(n) {
      const NAME = { s: "Sekante (2 Schnittpunkte)", t: "Tangente (1 Berührpunkt)", p: "Passante (kein Schnittpunkt)" };
      return times(n, () => {
        const r = R(20, 50), k = P(["s", "t", "p"]), d = k === "t" ? r : k === "s" ? R(0, r - 3) : R(r + 3, r + 30);
        if (R(0, 1)) return mcQ("kg-bild", "Wie liegt die Gerade g zum Kreis k?", NAME[k], Object.keys(NAME).filter(x => x !== k).map(x => NAME[x]), "Sekante schneidet, Tangente berührt, Passante geht vorbei.", svgKreisGerade(k));
        return mcQ("kg-abstand", `Kreis mit r = ${r} mm. Die Gerade g hat vom Mittelpunkt den Normalabstand ${d} mm. Was ist g?`, NAME[k], Object.keys(NAME).filter(x => x !== k).map(x => NAME[x]), "Abstand < r → Sekante · Abstand = r → Tangente · Abstand > r → Passante");
      });
    },
    gesetze(n) {
      const Q = [
        ["a + b = b + a heißt …", "Vertauschungsgesetz (Kommutativgesetz)", ["Verbindungsgesetz", "Klammerregel", "Gauß-Regel"]],
        ["(a + b) + c = a + (b + c) heißt …", "Verbindungsgesetz (Assoziativgesetz)", ["Vertauschungsgesetz", "Klammerregel", "Subtraktionsregel"]],
        ["Gilt das Vertauschungsgesetz auch für die Subtraktion? (9 − 2 = 2 − 9?)", "Nein, bei der Subtraktion darf man nicht vertauschen.", ["Ja, immer.", "Nur bei kleinen Zahlen.", "Nur mit Klammern."]],
        ["Welche Rechnung ist richtig?", "92 − 33 − 18 = 92 − (33 + 18)", ["92 − 33 − 18 = 92 − (33 − 18)", "92 − 33 = 33 − 92", "(42 − 21) + 13 = 42 − (21 + 13)"]],
        ["Was wird zuerst gerechnet?", "Was in der Klammer steht.", ["Immer von rechts nach links.", "Zuerst die größte Zahl.", "Zuerst die Subtraktion."]],
        ["a − b − c − d ist gleich …", "a − (b + c + d)", ["a − (b − c − d)", "(a − b) + (c − d)", "a + b + c + d"]],
        ["Wird ein Summand um 5 größer, der andere um 5 kleiner, dann …", "bleibt die Summe gleich.", ["wird die Summe um 10 größer.", "wird die Summe um 5 kleiner.", "verdoppelt sich die Summe."]],
        ["Werden Minuend und Subtrahend um 7 größer, dann …", "bleibt die Differenz gleich.", ["wird die Differenz um 7 größer.", "wird die Differenz um 14 größer.", "wird die Differenz um 7 kleiner."]],
        ["Kilian rechnet 396 − 201 = 396 − 200 − 1. Stimmt das?", "Ja: 201 = 200 + 1, also beides abziehen.", ["Nein, es müsste + 1 heißen.", "Nein, es müsste 396 − 202 heißen.", "Nur mit dem Taschenrechner."]],
        ["453 + 199 = 453 + 200 − 1. Stimmt das?", "Ja, 199 = 200 − 1.", ["Nein, es müsste + 1 heißen.", "Nein, es müsste 453 + 201 heißen.", "Nein, bei Addition darf man das nicht."]],
      ];
      return times(n, () => { const [q, r, w] = P(Q); return mcQ("gesetze", q, r, w); });
    },
  });

  /* ---------- Zeichnungen ---------- */
  const ST = "stroke:var(--ink);stroke-width:2.5;stroke-linecap:round";
  const TX = "fill:var(--ink);font:600 15px var(--f-body),sans-serif";
  function svgLine(kind) {
    const a = R(-25, 25) * Math.PI / 180, cx = 150, cy = 80, L = 80;
    const dx = Math.cos(a), dy = -Math.sin(a);
    const A = [cx - dx * L, cy - dy * L], B = [cx + dx * L, cy + dy * L];
    const dash = (P1, dir) => `<line x1="${P1[0]}" y1="${P1[1]}" x2="${P1[0] + dir[0] * 40}" y2="${P1[1] + dir[1] * 40}" style="${ST};stroke-dasharray:6 6"/>`;
    let s = `<line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" style="${ST}"/>`;
    if (kind === "Strecke") s += [A, B].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="4.5" style="fill:var(--ink)"/>`).join("");
    if (kind === "Strahl") s += `<circle cx="${A[0]}" cy="${A[1]}" r="4.5" style="fill:var(--ink)"/>` + dash(B, [dx, dy]);
    if (kind === "Gerade") s += dash(B, [dx, dy]) + dash(A, [-dx, -dy]);
    return `<svg viewBox="0 0 300 160" role="img" aria-label="Linie">${s}</svg>`;
  }
  function svgLage(kind) {
    const a = R(-40, 40) * Math.PI / 180, L = 220;
    const ln = (cx, cy, ang, name) => { const dx = Math.cos(ang), dy = -Math.sin(ang); return `<line x1="${cx - dx * L}" y1="${cy - dy * L}" x2="${cx + dx * L}" y2="${cy + dy * L}" style="${ST}"/><text x="${cx + dx * 95 + 6}" y="${cy + dy * 95 - 8}" style="${TX}">${name}</text>`; };
    let b, cx2 = 150, cy2 = 90;
    if (kind === "parallel") { b = a; cx2 = 150 + Math.sin(a) * 45; cy2 = 90 + Math.cos(a) * 45; }
    else if (kind === "normal") b = a + Math.PI / 2;
    else b = a + P([1, -1]) * R(30, 60) * Math.PI / 180;
    return `<svg viewBox="0 0 300 180" role="img" aria-label="Zwei Geraden"><g>${ln(150, 90, a, "g")}${ln(cx2, cy2, b, "h")}</g></svg>`;
  }
  function svgAngle(deg) {
    const V = [150, 105], r = 85, ar = 30, a1 = R(0, 359) * Math.PI / 180, a2 = a1 + deg * Math.PI / 180;
    const pt = (ang, rr) => [V[0] + Math.cos(ang) * rr, V[1] - Math.sin(ang) * rr];
    const p1 = pt(a1, r), p2 = pt(a2, r), q1 = pt(a1, ar), q2 = pt(a2, ar), mid = pt(a1 + deg * Math.PI / 360, ar + 16);
    let arc;
    if (deg === 360) arc = `<circle cx="${V[0]}" cy="${V[1]}" r="${ar}" style="fill:var(--berry-soft);stroke:var(--berry);stroke-width:2"/>`;
    else if (deg === 90) { const c = pt(a1 + Math.PI / 4, 20 * Math.SQRT2), s1 = pt(a1, 20), s2 = pt(a2, 20); arc = `<path d="M${s1} L${c} L${s2}" style="fill:var(--berry-soft);stroke:var(--berry);stroke-width:2"/><circle cx="${pt(a1 + Math.PI / 4, 12)[0]}" cy="${pt(a1 + Math.PI / 4, 12)[1]}" r="2.2" style="fill:var(--berry)"/>`; }
    else arc = `<path d="M${V} L${q1} A${ar} ${ar} 0 ${deg > 180 ? 1 : 0} 0 ${q2} Z" style="fill:var(--berry-soft);stroke:var(--berry);stroke-width:2"/>`;
    return `<svg viewBox="0 0 300 210" role="img" aria-label="Winkel">${arc}<line x1="${V[0]}" y1="${V[1]}" x2="${p1[0]}" y2="${p1[1]}" style="${ST}"/>${deg === 360 ? "" : `<line x1="${V[0]}" y1="${V[1]}" x2="${p2[0]}" y2="${p2[1]}" style="${ST}"/>`}<circle cx="${V[0]}" cy="${V[1]}" r="3.5" style="fill:var(--ink)"/><text x="${mid[0] - 5}" y="${mid[1] + 5}" style="${TX};fill:var(--berry)">α</text></svg>`;
  }

  function svgRose() {
    const D = ["N", "NO", "O", "SO", "S", "SW", "W", "NW"], c = [150, 100];
    return `<svg viewBox="0 0 300 200" role="img" aria-label="Windrose">${D.map((d, i) => { const a = Math.PI / 2 - i * Math.PI / 4, L = i % 2 ? 62 : 78, x = c[0] + Math.cos(a) * L, y = c[1] - Math.sin(a) * L, tx = c[0] + Math.cos(a) * (L + 15), ty = c[1] - Math.sin(a) * (L + 15) + 5; return `<line x1="${c[0]}" y1="${c[1]}" x2="${x}" y2="${y}" style="${ST};stroke-width:${i % 2 ? 1.5 : 2.5}"/><text x="${tx}" y="${ty}" text-anchor="middle" style="${TX};font-size:13px">${d}</text>`; }).join("")}</svg>`;
  }
  function svgKreisGerade(k) {
    const r = 55, c = [150, 95], a = R(0, 359) * Math.PI / 180, d = k === "t" ? r : k === "s" ? R(0, 35) : R(70, 85);
    const nx = Math.cos(a), ny = Math.sin(a), px = c[0] + nx * d, py = c[1] + ny * d;
    return `<svg viewBox="0 0 300 190" role="img" aria-label="Kreis und Gerade"><circle cx="${c[0]}" cy="${c[1]}" r="${r}" style="fill:var(--berry-soft);stroke:var(--ink);stroke-width:2.5"/><circle cx="${c[0]}" cy="${c[1]}" r="3" style="fill:var(--ink)"/><text x="${c[0] + 6}" y="${c[1] + 16}" style="${TX}">M</text><line x1="${px - ny * 200}" y1="${py + nx * 200}" x2="${px + ny * 200}" y2="${py - nx * 200}" style="${ST};stroke:var(--mat)"/><text x="${px + ny * 95 + 6}" y="${py - nx * 95 - 6}" style="${TX};fill:var(--mat)">g</text></svg>`;
  }
  window.GEN = GEN;
  window.GEN_HELP = { T, DUR, N, svgAngle, svgLine, svgLage };
})();
