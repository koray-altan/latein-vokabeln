// Zusätzliche Spielmodi: Multiple Choice, Paare, 60-Sekunden, Deklinieren, Konjugieren.
// Dazu Tagesziel und Serie. Nutzt globale Funktionen und "daten" aus index.html.

// ---------- Tagesziel und Serie ----------
const ZIEL = 50;
const PUNKTE = { tippen: 2, mc: 1, paar: 1, challenge: 1, zelle: 1 };
const tagKey = (t = Date.now()) => new Date(t).toLocaleDateString("sv-SE");   // JJJJ-MM-TT
function punkteAm(k) { return (daten.tage || {})[k] || 0; }
function addPunkte(p) {
  if (!p || istAdmin()) return;
  daten.tage = daten.tage || {};
  const k = tagKey(), vorher = punkteAm(k);
  daten.tage[k] = vorher + p;
  if (vorher < ZIEL && daten.tage[k] >= ZIEL) zielErreicht = true;
}
let zielErreicht = false;
function serie() {
  let d = new Date(); d.setHours(12);
  if (punkteAm(tagKey(d)) < ZIEL) d.setDate(d.getDate() - 1);
  let n = 0;
  while (punkteAm(tagKey(d)) >= ZIEL) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
function zielKarte() {
  const p = punkteAm(tagKey()), s = serie(), proz = Math.min(100, Math.round(100 * p / ZIEL));
  return `<div class="karte ziel">
    <div style="display:flex;justify-content:space-between;align-items:center">
      <b>${p >= ZIEL ? "✅ Tagesziel geschafft!" : "🎯 Tagesziel"}</b>
      <span class="serie">🔥 ${s} ${s === 1 ? "Tag" : "Tage"}</span></div>
    <div class="balken" style="height:12px;margin-top:8px"><div style="width:${proz}%;background:${p >= ZIEL ? "var(--gruen)" : "#e0a030"}"></div></div>
    <div class="klein" style="margin-top:6px">${Math.min(p, 999)} von ${ZIEL} Punkten heute</div></div>`;
}
function zielMeldung() {
  if (!zielErreicht) return "";
  zielErreicht = false;
  return `<div class="rm ok" style="text-align:center;font-size:18px">🎉 Tagesziel geschafft! Serie: ${serie()} ${serie() === 1 ? "Tag" : "Tage"}</div>`;
}

// ---------- Hilfen ----------
function kurzDe(v) {
  const t = teile(deText(v))[0] || deText(v);
  return t.replace(/\(\s*\+[^)]*\)\s*/g, "").replace(/\s+/g, " ").trim();
}
function laKurz(v) { return v.la; }
function verlaufEintrag(modus, richtig, gesamt, start, lektionen) {
  daten.verlauf.unshift({ zeit: Date.now(), modus, lektionen, richtig, gesamt, dauer: Math.round((Date.now() - start) / 1000) });
  daten.verlauf = daten.verlauf.slice(0, 150);
  speichern(); hochladen();
}
function lektionsNamen(pool) { return [...new Set(pool.map(x => x.lek.titel))]; }
function optionen(x, pool, anzahl = 4) {
  const richtig = kurzDe(x.v);
  const kand = mische((pool.length >= 8 ? pool : LEKTIONEN.flatMap(l => l.vokabeln.map(v => ({ v }))))
    .map(y => kurzDe(y.v)).filter(t => ohneLaenge(t) !== ohneLaenge(richtig)));
  const falsch = [...new Set(kand)].slice(0, anzahl - 1);
  return mische([richtig, ...falsch]);
}
function ergebnisZeigen(titel, gross, text, nochmal) {
  document.getElementById("meTitel").textContent = titel;
  document.getElementById("meGross").textContent = gross;
  document.getElementById("meText").innerHTML = text + zielMeldung();
  document.getElementById("meNochmal").onclick = nochmal;
  zeige("modusErgebnis");
}
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// ---------- Multiple Choice ----------
// Zählt nur wenig: ein Wort kann hier höchstens auf Stufe 1 kommen, "gelernt" geht nur per Tippen.
let mc = null;
function starteMC() {
  const pool = gewaehlteVokabeln();
  if (!pool.length) return;
  mc = { pool, liste: mische(pool.slice()).slice(0, 20), i: 0, richtig: 0, start: Date.now(), gesperrt: false };
  zeige("mc"); mcFrage();
}
function mcFrage() {
  if (mc.i >= mc.liste.length) {
    verlaufEintrag("Multiple Choice", mc.richtig, mc.liste.length, mc.start, lektionsNamen(mc.liste));
    return ergebnisZeigen("Multiple Choice", `${mc.richtig}/${mc.liste.length}`, "richtig beantwortet", starteMC);
  }
  const x = mc.liste[mc.i];
  mc.gesperrt = false;
  document.getElementById("mcZaehler").textContent = `${mc.i + 1} von ${mc.liste.length}`;
  document.getElementById("mcBalken").style.width = (100 * mc.i / mc.liste.length) + "%";
  document.getElementById("mcWort").textContent = x.v.la;
  document.getElementById("mcInfo").textContent = x.v.info || "";
  document.getElementById("mcOpt").innerHTML = optionen(x, mc.pool).map(o =>
    `<button class="opt" onclick="mcWahl(this)" data-t="${esc(o)}">${esc(o)}</button>`).join("");
}
function mcWahl(btn) {
  if (mc.gesperrt) return; mc.gesperrt = true;
  const x = mc.liste[mc.i], s = stat(x.k), ok = btn.dataset.t === kurzDe(x.v);
  s.zuletzt = Date.now();
  if (ok) { mc.richtig++; s.richtig++; if (s.box < 1) s.box = 1; addPunkte(PUNKTE.mc); }
  else { s.falsch++; s.box = 0; }
  document.querySelectorAll("#mcOpt .opt").forEach(b => {
    if (b.dataset.t === kurzDe(x.v)) b.classList.add("gut"); else if (b === btn) b.classList.add("schlecht");
  });
  speichern();
  setTimeout(() => { mc.i++; mcFrage(); }, ok ? 600 : 1500);
}

// ---------- Paare finden ----------
let pa = null;
function startePaare() {
  const pool = gewaehlteVokabeln();
  if (pool.length < 2) return;
  const gemischt = mische(pool.slice()), bretter = [];
  let akt = [], gesehen = new Set();
  for (const x of gemischt) {
    const d = ohneLaenge(kurzDe(x.v)), l = ohneLaenge(x.v.la);
    if (gesehen.has(d) || gesehen.has("la:" + l)) continue;
    akt.push(x); gesehen.add(d); gesehen.add("la:" + l);
    if (akt.length === 6) { bretter.push(akt); akt = []; gesehen = new Set(); if (bretter.length === 3) break; }
  }
  if (akt.length >= 2 && bretter.length < 3) bretter.push(akt);
  pa = { bretter, b: 0, fehler: 0, paare: 0, start: Date.now(), wahl: null, uhr: null };
  zeige("paare"); paBrett();
  clearInterval(pa.uhr);
  pa.uhr = setInterval(() => { if (pa) document.getElementById("paUhr").textContent = "⏱ " + Math.floor((Date.now() - pa.start) / 1000) + " s"; }, 500);
}
function paBrett() {
  const br = pa.bretter[pa.b];
  document.getElementById("paZaehler").textContent = `Runde ${pa.b + 1} von ${pa.bretter.length}`;
  const links = mische(br.map((x, i) => `<button class="karteP la" data-i="${i}" data-s="la" onclick="paWahl(this)">${esc(x.v.la)}</button>`));
  const rechts = mische(br.map((x, i) => `<button class="karteP" data-i="${i}" data-s="de" onclick="paWahl(this)">${esc(kurzDe(x.v))}</button>`));
  document.getElementById("paBrett").innerHTML = `<div class="spalte">${links.join("")}</div><div class="spalte">${rechts.join("")}</div>`;
}
function paWahl(btn) {
  if (btn.classList.contains("weg")) return;
  if (!pa.wahl) { pa.wahl = btn; btn.classList.add("gewaehlt"); return; }
  if (pa.wahl === btn) { btn.classList.remove("gewaehlt"); pa.wahl = null; return; }
  if (pa.wahl.dataset.s === btn.dataset.s) { pa.wahl.classList.remove("gewaehlt"); pa.wahl = btn; btn.classList.add("gewaehlt"); return; }
  const a = pa.wahl; pa.wahl = null; a.classList.remove("gewaehlt");
  if (a.dataset.i === btn.dataset.i) {
    a.classList.add("weg"); btn.classList.add("weg"); pa.paare++; addPunkte(PUNKTE.paar);
    if (!document.querySelectorAll("#paBrett .karteP:not(.weg)").length) {
      pa.b++;
      if (pa.b < pa.bretter.length) setTimeout(paBrett, 400);
      else {
        clearInterval(pa.uhr);
        const sek = Math.round((Date.now() - pa.start) / 1000);
        const best = daten.rekordPaare;
        const neu = !pa.fehler && pa.paare >= 12 && (!best || sek < best);
        if (neu) daten.rekordPaare = sek;
        verlaufEintrag("Paare finden", pa.paare, pa.paare + pa.fehler, pa.start, lektionsNamen(pa.bretter.flat()));
        const p = pa; pa = null;
        ergebnisZeigen("Paare finden", `${sek} s`,
          `${p.paare} Paare, ${p.fehler} ${p.fehler === 1 ? "Fehler" : "Fehler"}` + (neu ? "<br>🏆 Neuer Rekord ohne Fehler!" : best ? `<br>Rekord ohne Fehler: ${best} s` : ""), startePaare);
      }
    }
  } else {
    pa.fehler++;
    a.classList.add("schlecht"); btn.classList.add("schlecht");
    setTimeout(() => { a.classList.remove("schlecht"); btn.classList.remove("schlecht"); }, 600);
  }
}

// ---------- 60 Sekunden ----------
let ch = null;
function starteChallenge() {
  const pool = gewaehlteVokabeln();
  if (!pool.length) return;
  ch = { pool, liste: mische(pool.slice()), i: 0, richtig: 0, falsch: 0, start: Date.now(), ende: Date.now() + 60000, gesperrt: false };
  zeige("challenge"); chFrage();
  ch.uhr = setInterval(() => {
    const rest = Math.max(0, Math.ceil((ch.ende - Date.now()) / 1000));
    document.getElementById("chUhr").textContent = rest + " s";
    document.getElementById("chBalken").style.width = (100 * rest / 60) + "%";
    if (rest <= 0) chEnde();
  }, 200);
}
function chFrage() {
  if (ch.i >= ch.liste.length) { ch.liste = ch.liste.concat(mische(ch.pool.slice())); }
  const x = ch.liste[ch.i];
  ch.gesperrt = false;
  document.getElementById("chPunkte").textContent = `✓ ${ch.richtig}   ✗ ${ch.falsch}`;
  document.getElementById("chWort").textContent = x.v.la;
  document.getElementById("chOpt").innerHTML = optionen(x, ch.pool).map(o =>
    `<button class="opt" onclick="chWahl(this)" data-t="${esc(o)}">${esc(o)}</button>`).join("");
}
function chWahl(btn) {
  if (!ch || ch.gesperrt) return; ch.gesperrt = true;
  const x = ch.liste[ch.i], ok = btn.dataset.t === kurzDe(x.v);
  if (ok) { ch.richtig++; addPunkte(PUNKTE.challenge); btn.classList.add("gut"); }
  else {
    ch.falsch++; btn.classList.add("schlecht");
    document.querySelectorAll("#chOpt .opt").forEach(b => { if (b.dataset.t === kurzDe(x.v)) b.classList.add("gut"); });
  }
  setTimeout(() => { if (!ch) return; ch.i++; chFrage(); }, ok ? 250 : 900);
}
function chEnde() {
  if (!ch) return;
  clearInterval(ch.uhr);
  const c = ch; ch = null;
  const alt = daten.rekordChallenge || 0, neu = c.richtig > alt;
  if (neu) daten.rekordChallenge = c.richtig;
  verlaufEintrag("60 Sekunden", c.richtig, c.richtig + c.falsch, c.start, lektionsNamen(c.liste.slice(0, c.i + 1)));
  ergebnisZeigen("60 Sekunden", `${c.richtig}`, `richtig, ${c.falsch} falsch` + (neu ? "<br>🏆 Neuer Rekord!" : `<br>Rekord: ${alt}`), starteChallenge);
}
function chAbbrechen() { if (ch) { clearInterval(ch.uhr); ch = null; } zeige("start"); }

// ---------- Deklinieren und Konjugieren (Tabellen) ----------
let GRAM = null;
const TEMPUS = { pr: "Präsens", im: "Imperfekt", pf: "Perfekt" };
function gram() { return GRAM || (GRAM = baueGrammatik(LEKTIONEN)); }
function gramPool(art) {
  const ids = daten.reiter === "gemischt" ? daten.gemischt : [daten.reiter];
  const seen = new Set(), out = [];
  for (const id of ids) for (const t of (gram()[id] || {})[art] || []) {
    const k = ohneLaenge(art === "nomen" ? t.nom : t.inf);
    if (!seen.has(k)) { seen.add(k); out.push({ ...t, lek: LEKTIONEN.find(l => l.id === id) }); }
  }
  return out;
}
function gramStat(k) { daten.gram = daten.gram || {}; return daten.gram[k] || (daten.gram[k] = { richtig: 0, falsch: 0, sicher: false }); }
function gramKey(art, t, tempus) { return art === "nomen" ? "N|" + ohneLaenge(t.nom) : "V|" + ohneLaenge(t.inf) + "|" + tempus; }
let tb = null;
function starteTabelle(art) {
  let pool = gramPool(art);
  if (art === "verben") {
    const tw = daten.tempus || "pr";
    pool = pool.flatMap(t => (tw === "mix" ? ["pr", "im", "pf"] : [tw]).filter(z => t[z]).map(z => ({ ...t, tempus: z })));
  }
  if (!pool.length) return;
  // Unsichere zuerst
  const offen = mische(pool.filter(t => !gramStat(gramKey(art, t, t.tempus)).sicher));
  const sicher = mische(pool.filter(t => gramStat(gramKey(art, t, t.tempus)).sicher));
  tb = { art, liste: offen.concat(sicher).slice(0, 5), i: 0, richtig: 0, gesamt: 0, start: Date.now(), geprueft: false };
  zeige("tabelle"); tbZeigen();
}
function tbZeigen() {
  const t = tb.liste[tb.i];
  tb.geprueft = false;
  document.getElementById("tbZaehler").textContent = `Tabelle ${tb.i + 1} von ${tb.liste.length}`;
  document.getElementById("tbBalken").style.width = (100 * tb.i / tb.liste.length) + "%";
  document.getElementById("tbKnopf").textContent = "Prüfen";
  let kopf, zeilen, spalten = ["Singular", "Plural"], soll;
  if (tb.art === "nomen") {
    kopf = `<div class="wort" style="font-size:26px">${esc(t.nom)}, ${esc(t.gen)} ${t.g}.${t.nurPl ? " Pl." : ""}</div><div class="zaehler">${esc(kurzDe(t.v))}${t.nurPl ? " · nur Plural" : t.nurSg ? " · nur Singular" : ""}</div>`;
    zeilen = KASUS; soll = KASUS.map((_, r) => [t.sg ? t.sg[r] : null, t.pl ? t.pl[r] : null]);
  } else {
    kopf = `<div class="wort" style="font-size:26px">${esc(t.inf)}</div><div class="zaehler">${esc(t.v.info)} · ${esc(kurzDe(t.v))}</div>
      <div class="tempus">${TEMPUS[t.tempus]}</div>`;
    zeilen = ["1. Person", "2. Person", "3. Person"]; soll = [0, 1, 2].map(r => [t[t.tempus][r], t[t.tempus][r + 3]]);
  }
  tb.soll = soll;
  let h = `<table class="tab"><tr><th></th><th>${spalten[0]}</th><th>${spalten[1]}</th></tr>`;
  zeilen.forEach((z, r) => {
    h += `<tr><th>${z}</th>` + [0, 1].map(c => {
      if (soll[r][c] === null) return `<td class="klein" style="text-align:center;padding-top:12px">–</td>`;
      const erstC = soll[0][0] === null ? 1 : 0;
      const vorgabe = tb.art === "nomen" && r === 0 && c === erstC;
      return `<td><input class="zelle${vorgabe ? " vorgabe" : ""}" data-r="${r}" data-c="${c}" ${vorgabe ? `value="${esc(soll[r][c])}" readonly tabindex="-1"` : ""}
        autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="next"><div class="loesung"></div></td>`;
    }).join("") + `</tr>`;
  });
  h += `</table>`;
  document.getElementById("tbInhalt").innerHTML = kopf + h;
  const felder = [...document.querySelectorAll("#tbInhalt .zelle:not(.vorgabe)")];
  felder.forEach((f, i) => f.addEventListener("keydown", e => {
    if (e.key === "Enter") { e.preventDefault(); if (felder[i + 1]) felder[i + 1].focus(); else tbWeiter(); }
  }));
  felder[0].focus();
}
function tbWeiter() {
  if (tb.geprueft) { tb.i++; return tb.i < tb.liste.length ? tbZeigen() : tbEnde(); }
  const t = tb.liste[tb.i];
  let r = 0, n = 0;
  document.querySelectorAll("#tbInhalt .zelle:not(.vorgabe)").forEach(f => {
    const soll = tb.soll[f.dataset.r][f.dataset.c];
    const ok = ohneLaenge(f.value).trim().replace(/\s+/g, " ") === ohneLaenge(soll);
    n++; if (ok) r++;
    f.classList.add(ok ? "gut" : "schlecht"); f.readOnly = true;
    f.nextElementSibling.textContent = ok ? "" : soll;
    if (ok && f.value.trim() !== soll) f.nextElementSibling.textContent = soll;   // Längen zeigen
  });
  tb.richtig += r; tb.gesamt += n;
  addPunkte(r * PUNKTE.zelle);
  const s = gramStat(gramKey(tb.art, t, t.tempus));
  if (r === n) { s.richtig++; s.sicher = true; } else { s.falsch++; s.sicher = false; }
  speichern();
  tb.geprueft = true;
  document.getElementById("tbKnopf").textContent = r === n ? "✓ Alles richtig! Weiter" : `${r} von ${n} richtig. Weiter`;
}
function tbEnde() {
  const titel = tb.art === "nomen" ? "Deklinieren" : "Konjugieren";
  verlaufEintrag(titel, tb.richtig, tb.gesamt, tb.start, lektionsNamen(tb.liste));
  const art = tb.art;
  ergebnisZeigen(titel, tb.gesamt ? Math.round(100 * tb.richtig / tb.gesamt) + " %" : "–",
    `${tb.richtig} von ${tb.gesamt} Formen richtig`, () => starteTabelle(art));
}
function waehleTempus(z) { daten.tempus = z; speichernLokal(); baueStart(); }

// ---------- Startseite: Modus-Kacheln ----------
function modusKacheln() {
  const nN = gramPool("nomen").length, nV = gramPool("verben").length, tw = daten.tempus || "pr";
  const k = (icon, name, sub, fn, an = true) =>
    `<button class="kachel" ${an ? "" : "disabled"} onclick="${fn}"><span class="icon">${icon}</span><b>${name}</b><span class="klein">${sub}</span></button>`;
  return `<div class="kacheln">
    ${k("✍️", "Abfragen", "Bedeutung tippen", "starte('alle')")}
    ${k("🔁", "Schwierige", "nur noch nicht gelernte", "starte('schwer')", gewaehlteVokabeln().some(x => stat(x.k).box < GELERNT))}
    ${k("🔘", "Multiple Choice", "aus 4 auswählen", "starteMC()")}
    ${k("🧩", "Paare finden", "gegen die Uhr", "startePaare()", gewaehlteVokabeln().length >= 2)}
    ${k("⚡", "60 Sekunden", "so viele wie möglich", "starteChallenge()")}
    ${k("📋", "Deklinieren", nN ? nN + " Nomen" : "keine Nomen hier", "starteTabelle('nomen')", nN > 0)}
    ${k("📝", "Konjugieren", nV ? nV + " Verben" : "keine Verben hier", "starteTabelle('verben')", nV > 0)}
    ${k("🔍", "Formen bestimmen", "Fall, Person, Zeit erkennen", "starteBestimmen()", nN + nV > 0)}
  </div>
  <div class="karte" style="padding:12px 16px"><span class="klein">Zeitform beim Konjugieren:</span>
    <div class="chips">${[["pr", "Präsens"], ["im", "Imperfekt"], ["pf", "Perfekt"], ["mix", "Gemischt"]].map(([z, n]) =>
      `<button class="${tw === z ? "aktiv" : ""}" onclick="waehleTempus('${z}')">${n}</button>`).join("")}</div></div>`;
}

// ---------- Formen bestimmen ----------
// Zeigt eine Form, man wählt Fall + Zahl (Nomen) oder Person + Zahl + Zeit (Verb).
// Mehrdeutige Formen: jede passende Bestimmung zählt, danach werden alle gezeigt.
let fb = null;
const NUM = ["Singular", "Plural"];
function fbAufgaben() {
  const out = [];
  for (const t of gramPool("nomen"))
    [t.sg, t.pl].forEach((reihe, n) => (reihe || []).forEach((f, k) => out.push({ art: "nomen", t, form: f })));
  for (const t of gramPool("verben"))
    for (const z of ["pr", "im", "pf"]) if (t[z]) t[z].forEach(f => { if (!/\s/.test(f)) out.push({ art: "verb", t, form: f }); });
  return out;
}
function fbLoesungen(a) {
  const L = [];
  if (a.art === "nomen") [a.t.sg, a.t.pl].forEach((reihe, n) => (reihe || []).forEach((f, k) => { if (f === a.form) L.push({ k, n }); }));
  else for (const z of ["pr", "im", "pf"]) if (a.t[z]) a.t[z].forEach((f, i) => { if (f === a.form) L.push({ p: i % 3, n: Math.floor(i / 3), z }); });
  return L;
}
function fbText(a, l) {
  return a.art === "nomen" ? `${KASUS[l.k]} ${NUM[l.n]}` : `${l.p + 1}. Person ${NUM[l.n]} ${TEMPUS[l.z]}`;
}
function starteBestimmen() {
  const alle = fbAufgaben();
  if (!alle.length) return;
  // je Wort höchstens 2 Formen, damit es abwechslungsreich bleibt
  const jeWort = {}, liste = [];
  for (const a of mische(alle)) {
    const w = a.art + (a.t.nom || a.t.inf);
    if ((jeWort[w] = (jeWort[w] || 0) + 1) > 2) continue;
    liste.push(a); if (liste.length === 15) break;
  }
  fb = { liste, i: 0, richtig: 0, start: Date.now(), wahl: {}, geprueft: false };
  zeige("bestimmen"); fbFrage();
}
function fbFrage() {
  const a = fb.liste[fb.i];
  fb.wahl = {}; fb.geprueft = false;
  document.getElementById("fbZaehler").textContent = `${fb.i + 1} von ${fb.liste.length}`;
  document.getElementById("fbBalken").style.width = (100 * fb.i / fb.liste.length) + "%";
  document.getElementById("fbForm").textContent = a.form;
  document.getElementById("fbArt").textContent = a.art === "nomen" ? "Nomen: Fall und Zahl?" : "Verb: Person, Zahl und Zeit?";
  const gruppe = (name, werte) => `<div class="klein" style="margin-top:10px">${name}</div><div class="chips">` +
    werte.map((w, i) => `<button onclick="fbWahl('${name}',${typeof w === "object" ? `'${w[0]}'` : i},this)">${typeof w === "object" ? w[1] : w}</button>`).join("") + `</div>`;
  document.getElementById("fbWahl").innerHTML = a.art === "nomen"
    ? gruppe("Fall", KASUS) + gruppe("Zahl", NUM)
    : gruppe("Person", ["1.", "2.", "3."]) + gruppe("Zahl", NUM) + gruppe("Zeit", [["pr", "Präsens"], ["im", "Imperfekt"], ["pf", "Perfekt"]]);
  document.getElementById("fbRm").innerHTML = "";
  document.getElementById("fbKnopf").textContent = "Prüfen";
}
function fbWahl(gruppe, wert, btn) {
  if (fb.geprueft) return;
  fb.wahl[gruppe] = wert;
  btn.parentElement.querySelectorAll("button").forEach(b => b.classList.toggle("aktiv", b === btn));
}
function fbWeiter() {
  if (fb.geprueft) { fb.i++; return fb.i < fb.liste.length ? fbFrage() : fbEnde(); }
  const a = fb.liste[fb.i], w = fb.wahl;
  const noetig = a.art === "nomen" ? ["Fall", "Zahl"] : ["Person", "Zahl", "Zeit"];
  if (noetig.some(g => w[g] === undefined)) { document.getElementById("fbRm").innerHTML = `<div class="rm fast">Bitte ${noetig.filter(g => w[g] === undefined).join(" und ")} auswählen.</div>`; return; }
  const L = fbLoesungen(a);
  const ok = L.some(l => a.art === "nomen" ? l.k === w.Fall && l.n === w.Zahl : l.p === w.Person && l.n === w.Zahl && l.z === w.Zeit);
  if (ok) { fb.richtig++; addPunkte(1); }
  const herkunft = a.art === "nomen" ? `${a.t.nom}, ${a.t.gen} ${a.t.g}.` : `${a.t.inf}`;
  const alle = L.map(l => fbText(a, l)).join(" oder ");
  document.getElementById("fbRm").innerHTML = `<div class="rm ${ok ? "ok" : "falsch"}">${ok ? "✓ Richtig!" : "✗ Leider falsch."} <b>${esc(alle)}</b><br><span class="klein">von ${esc(herkunft)} (${esc(kurzDe(a.t.v))})</span></div>`;
  fb.geprueft = true;
  document.getElementById("fbKnopf").textContent = "Weiter";
  speichern();
}
function fbEnde() {
  verlaufEintrag("Formen bestimmen", fb.richtig, fb.liste.length, fb.start, lektionsNamen(fb.liste.map(a => a.t)));
  ergebnisZeigen("Formen bestimmen", `${fb.richtig}/${fb.liste.length}`, "richtig bestimmt", starteBestimmen);
}
