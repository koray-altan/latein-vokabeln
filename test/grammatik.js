// Erzeugt Deklinations- und Konjugationstabellen aus den Vokabeln.
// Nur Wörter, deren Formen sicher ableitbar sind. Alles andere wird weggelassen.
const KASUS = ["Nominativ", "Genitiv", "Dativ", "Akkusativ", "Ablativ"];
const PERSON = ["1. Sg. (ich)", "2. Sg. (du)", "3. Sg. (er/sie/es)", "1. Pl. (wir)", "2. Pl. (ihr)", "3. Pl. (sie)"];
const ohneLaenge = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const silben = s => (ohneLaenge(s).replace(/ae|au|oe|ei|eu/g, "a").match(/[aeiouy]/g) || []).length;

// Ergänzungen (14.12.2026): Formen, die in der Vokabelliste fehlen.
// Geprüft: Perfekt und Genitiv gegen Navigium, Tabellen gegen Wiktionary bzw. Navigium.
const ERG = {"perfekt": {"dēlectāre": "dēlectāvī", "salūtāre": "salūtāvī", "parāre": "parāvī", "properāre": "properāvī", "obsecrāre": "obsecrāvī", "sedēre": "sēdī", "discere": "didicī", "tacēre": "tacuī", "mōnstrāre": "mōnstrāvī", "portāre": "portāvī", "accūsāre": "accūsāvī", "manēre": "mānsī", "canere": "cecinī", "incitāre": "incitāvī", "surgere": "surrēxī", "praestāre": "praestitī", "crēscere": "crēvī", "tangere": "tetigī", "spectāre": "spectāvī", "cōgitāre": "cōgitāvī", "errāre": "errāvī", "accipere": "accēpī", "cadere": "cecidī", "putāre": "putāvī", "intendere": "intendī", "iacēre": "iacuī", "aspicere": "aspexī", "pārēre": "pāruī", "sinere": "sīvī", "cēnsēre": "cēnsuī", "perdere": "perdidī", "nocēre": "nocuī", "studēre": "studuī", "bibere": "bibī", "corrumpere": "corrūpī", "cūrāre": "cūrāvī", "scīre": "scīvī", "dēspērāre": "dēspērāvī", "temptāre": "temptāvī", "habitāre": "habitāvī", "volāre": "volāvī", "appellāre": "appellāvī", "occupāre": "occupāvī", "labōrāre": "labōrāvī", "mūtāre": "mūtāvī", "nāvigāre": "nāvigāvī", "dormīre": "dormīvī", "recitāre": "recitāvī", "perturbāre": "perturbāvī", "īgnōrāre": "īgnōrāvī", "ōrnāre": "ōrnāvī", "ōrāre": "ōrāvī", "mandāre": "mandāvī", "optāre": "optāvī", "superāre": "superāvī", "rogāre": "rogāvī", "amāre": "amāvī", "placēre": "placuī"}, "erste": {"rogāre": "rogō", "amāre": "amō", "placēre": "placeō"}, "genitiv": {"familia": "familiae", "clāmor": "clāmōris", "soror": "sorōris", "puer": "puerī", "puella": "puellae", "frāter": "frātris", "culīna": "culīnae", "vir": "virī", "labor": "labōris", "equus": "equī", "canis": "canis", "bōs": "bovis", "vīlla": "vīllae", "uxor": "uxōris", "cēna": "cēnae", "hortus": "hortī", "schola": "scholae", "magister": "magistrī", "tabula": "tabulae", "statua": "statuae", "homō": "hominis", "fūr": "fūris", "mors": "mortis"}, "tabellen": {"puer": {"g": "m", "sg": ["puer", "puerī", "puerō", "puerum", "puerō"], "pl": ["puerī", "puerōrum", "puerīs", "puerōs", "puerīs"]}, "vir": {"g": "m", "sg": ["vir", "virī", "virō", "virum", "virō"], "pl": ["virī", "virōrum", "virīs", "virōs", "virīs"]}, "magister": {"g": "m", "sg": ["magister", "magistrī", "magistrō", "magistrum", "magistrō"], "pl": ["magistrī", "magistrōrum", "magistrīs", "magistrōs", "magistrīs"]}, "bōs": {"g": "m", "sg": ["bōs", "bovis", "bovī", "bovem", "bove"], "pl": ["bovēs", "boum", "bōbus", "bovēs", "bōbus"]}, "arx": {"g": "f", "sg": ["arx", "arcis", "arcī", "arcem", "arce"], "pl": ["arcēs", "arcium", "arcibus", "arcēs", "arcibus"]}, "nox": {"g": "f", "sg": ["nox", "noctis", "noctī", "noctem", "nocte"], "pl": ["noctēs", "noctium", "noctibus", "noctēs", "noctibus"]}, "nāvis": {"g": "f", "sg": ["nāvis", "nāvis", "nāvī", "nāvem", "nāve"], "pl": ["nāvēs", "nāvium", "nāvibus", "nāvēs", "nāvibus"]}, "fīnis": {"g": "m", "sg": ["fīnis", "fīnis", "fīnī", "fīnem", "fīne"], "pl": ["fīnēs", "fīnium", "fīnibus", "fīnēs", "fīnibus"]}, "hostis": {"g": "m", "sg": ["hostis", "hostis", "hostī", "hostem", "hoste"], "pl": ["hostēs", "hostium", "hostibus", "hostēs", "hostibus"]}, "avis": {"g": "f", "sg": ["avis", "avis", "avī", "avem", "ave"], "pl": ["avēs", "avium", "avibus", "avēs", "avibus"]}, "caedēs": {"g": "f", "sg": ["caedēs", "caedis", "caedī", "caedem", "caede"], "pl": ["caedēs", "caedium", "caedibus", "caedēs", "caedibus"]}, "cīvis": {"g": "m", "sg": ["cīvis", "cīvis", "cīvī", "cīvem", "cīve"], "pl": ["cīvēs", "cīvium", "cīvibus", "cīvēs", "cīvibus"]}, "auris": {"g": "f", "sg": ["auris", "auris", "aurī", "aurem", "aure"], "pl": ["aurēs", "aurium", "auribus", "aurēs", "auribus"]}, "famēs": {"g": "f", "sg": ["famēs", "famis", "famī", "famem", "famē"], "pl": null}, "sacerdōs": {"g": "m", "sg": ["sacerdōs", "sacerdōtis", "sacerdōtī", "sacerdōtem", "sacerdōte"], "pl": ["sacerdōtēs", "sacerdōtum", "sacerdōtibus", "sacerdōtēs", "sacerdōtibus"]}, "obses": {"g": "m", "sg": ["obses", "obsidis", "obsidī", "obsidem", "obside"], "pl": ["obsidēs", "obsidum", "obsidibus", "obsidēs", "obsidibus"]}, "vās": {"g": "n", "sg": ["vās", "vāsis", "vāsī", "vās", "vāse"], "pl": ["vāsa", "vāsōrum", "vāsīs", "vāsa", "vāsīs"]}, "spēs": {"g": "f", "sg": ["spēs", "speī", "speī", "spem", "spē"], "pl": ["spēs", "spērum", "spēbus", "spēs", "spēbus"]}, "fidēs": {"g": "f", "sg": ["fidēs", "fideī", "fideī", "fidem", "fidē"], "pl": null}, "perniciēs": {"g": "f", "sg": ["perniciēs", "perniciēī", "perniciēī", "perniciem", "perniciē"], "pl": null}, "deus / dea": {"g": "m", "nom": "deus", "sg": ["deus", "deī", "deō", "deum", "deō"], "pl": ["dī", "deōrum", "dīs", "deōs", "dīs"]}, "līberī": {"g": "m", "sg": null, "pl": ["līberī", "līberōrum", "līberīs", "līberōs", "līberīs"]}, "parentēs": {"g": "m", "sg": null, "pl": ["parentēs", "parentum", "parentibus", "parentēs", "parentibus"]}, "thermae": {"g": "f", "sg": null, "pl": ["thermae", "thermārum", "thermīs", "thermās", "thermīs"]}, "arma": {"g": "n", "sg": null, "pl": ["arma", "armōrum", "armīs", "arma", "armīs"]}, "fortūnae": {"g": "f", "sg": null, "pl": ["fortūnae", "fortūnārum", "fortūnīs", "fortūnās", "fortūnīs"]}, "penātēs": {"g": "m", "sg": null, "pl": ["penātēs", "penātium", "penātibus", "penātēs", "penātibus"]}, "ruīnae": {"g": "f", "sg": null, "pl": ["ruīnae", "ruīnārum", "ruīnīs", "ruīnās", "ruīnīs"]}, "rōstra": {"g": "n", "sg": null, "pl": ["rōstra", "rōstrōrum", "rōstrīs", "rōstra", "rōstrīs"]}, "nōbilēs": {"g": "m", "sg": null, "pl": ["nōbilēs", "nōbilium", "nōbilibus", "nōbilēs", "nōbilibus"]}, "castra": {"g": "n", "sg": null, "pl": ["castra", "castrōrum", "castrīs", "castra", "castrīs"]}, "nūptiae": {"g": "f", "sg": null, "pl": ["nūptiae", "nūptiārum", "nūptiīs", "nūptiās", "nūptiīs"]}}};

// ---------- Nomen ----------
const NOMEN_AUS = ["deus", "domus", "vis", "iuppiter", "bos", "vas", "fides", "spes", "fames", "pernicies"];   // unregelmäßig
const NOMEN_FEST = {
  iter: { gen: "itineris", g: "n", sg: ["iter", "itineris", "itinerī", "iter", "itinere"], pl: ["itinera", "itinerum", "itineribus", "itinera", "itineribus"] },
};
function nomenTabelle(v) {
  const roh = v.la.trim();
  const fest = ERG.tabellen[roh];
  if (fest) {
    const nom = fest.nom || (fest.sg ? fest.sg[0] : fest.pl[0]);
    return { nom, gen: fest.sg ? fest.sg[1] : fest.pl[1], g: fest.g, sg: fest.sg, pl: fest.pl, nurPl: !fest.sg, nurSg: !fest.pl };
  }
  const nom = roh;
  let info = (v.info || "").trim();
  if (ERG.genitiv[nom]) { const gm0 = info.match(/\b([mfn])\.\s*$/); if (gm0) info = ERG.genitiv[nom] + " " + gm0[1] + "."; }
  if (/[\/,\s]/.test(nom) || /\//.test(info) || /\bPl\./.test(info)) return null;
  if ((info.match(/\b[mfn]\.(?=\s|,|$)/g) || []).length > 1) return null;   // Adjektive, zweigeschlechtlich
  const gm = info.match(/\b([mfn])\.(?=\s|,|$)/);
  if (!gm) return null;
  const g = gm[1];
  const key = ohneLaenge(nom);
  if (NOMEN_FEST[key]) return { ...NOMEN_FEST[key], nom };
  if (NOMEN_AUS.includes(key)) return null;
  const f2 = info.split(/[\s,]/)[0];
  const F = ohneLaenge(f2);
  const genPlI = /Gen\.\s*Pl\.\s*\S*ium/.test(info);
  let sg, pl;

  if (/eī$|ēī$/.test(f2) || (F.endsWith("ei") && key.endsWith("es"))) {           // e-Deklination
    const s = nom.slice(0, -2);
    const gd = f2;
    sg = [nom, gd, gd, s + "em", s + "ē"];
    pl = [nom, s + "ērum", s + "ēbus", nom, s + "ēbus"];
  } else if (F.endsWith("us") && /ūs$/.test(f2) && key.endsWith("us")) {          // u-Deklination
    const s = nom.slice(0, -2);
    sg = [nom, s + "ūs", s + "uī", s + "um", s + "ū"];
    pl = [s + "ūs", s + "uum", s + "ibus", s + "ūs", s + "ibus"];
  } else if ((F.endsWith("ae") || (F.endsWith("am") && key.endsWith("a"))) && key.endsWith("a") && g !== "n") { // a-Dekl.
    const s = nom.slice(0, -1);
    sg = [nom, s + "ae", s + "ae", s + "am", s + "ā"];
    pl = [s + "ae", s + "ārum", s + "īs", s + "ās", s + "īs"];
  } else if (F.endsWith("i") && !F.endsWith("is") && /ī$/.test(f2)) {              // o-Deklination (Genitiv gegeben)
    const s = f2.slice(0, -1);
    if (g === "n" && key.endsWith("um")) { sg = [nom, s + "ī", s + "ō", nom, s + "ō"]; pl = [s + "a", s + "ōrum", s + "īs", s + "a", s + "īs"]; }
    else if (g !== "n" && (key.endsWith("us") || key.endsWith("er") || key.endsWith("ir"))) { sg = [nom, s + "ī", s + "ō", s + "um", s + "ō"]; pl = [s + "ī", s + "ōrum", s + "īs", s + "ōs", s + "īs"]; }
    else return null;
  } else if (F.endsWith("um") && F === key && g === "n") {                         // o-Dekl. Neutrum, nur Akk. gegeben
    const s = nom.slice(0, -2);
    sg = [nom, s + "ī", s + "ō", nom, s + "ō"]; pl = [s + "a", s + "ōrum", s + "īs", s + "a", s + "īs"];
  } else if (F.endsWith("um") && key.endsWith("us") && g === "m") {                // o-Dekl. mask., nur Akk. gegeben
    const s = f2.slice(0, -2);
    sg = [nom, s + "ī", s + "ō", s + "um", s + "ō"]; pl = [s + "ī", s + "ōrum", s + "īs", s + "ōs", s + "īs"];
  } else if (F.endsWith("is") || (F.endsWith("em") && g !== "n")) {                // 3. Deklination
    const s = f2.slice(0, -2);
    const S = ohneLaenge(s);
    const doppel = /[^aeiouy][^aeiouy]$/.test(S) && /[sx]$/.test(key);          // mors, urbs, nox, pars
    const gleich = F.endsWith("is") && /(is|es)$/.test(key) && silben(nom) === silben(f2);
    if (g === "n") {
      const iNeutr = /(e|al|ar)$/.test(key);
      sg = [nom, s + "is", s + "ī", nom, iNeutr ? s + "ī" : s + "e"];
      pl = [s + (iNeutr ? "ia" : "a"), s + (iNeutr || genPlI ? "ium" : "um"), s + "ibus", s + (iNeutr ? "ia" : "a"), s + "ibus"];
    } else {
      const nieI = ["canis", "iuvenis", "senex", "parens", "pater", "mater", "frater"].includes(key);
      const iSt = !nieI && (genPlI || doppel || gleich);
      sg = [nom, s + "is", s + "ī", s + "em", s + "e"];
      pl = [s + "ēs", s + (iSt ? "ium" : "um"), s + "ibus", s + "ēs", s + "ibus"];
    }
  } else return null;
  return { nom, gen: sg[1], g, sg, pl };
}

// ---------- Verben ----------
const ENDUNG = {
  a: { pr: ["ō", "ās", "at", "āmus", "ātis", "ant"], im: ["ābam", "ābās", "ābat", "ābāmus", "ābātis", "ābant"] },
  e: { pr: ["eō", "ēs", "et", "ēmus", "ētis", "ent"], im: ["ēbam", "ēbās", "ēbat", "ēbāmus", "ēbātis", "ēbant"] },
  i: { pr: ["iō", "īs", "it", "īmus", "ītis", "iunt"], im: ["iēbam", "iēbās", "iēbat", "iēbāmus", "iēbātis", "iēbant"] },
  k: { pr: ["ō", "is", "it", "imus", "itis", "unt"], im: ["ēbam", "ēbās", "ēbat", "ēbāmus", "ēbātis", "ēbant"] },
  m: { pr: ["iō", "is", "it", "imus", "itis", "iunt"], im: ["iēbam", "iēbās", "iēbat", "iēbāmus", "iēbātis", "iēbant"] },
};
const PERF = ["ī", "istī", "it", "imus", "istis", "ērunt"];
const UNREG = {
  esse: { pr: ["sum", "es", "est", "sumus", "estis", "sunt"], im: ["eram", "erās", "erat", "erāmus", "erātis", "erant"], pf: "fu" },
  posse: { pr: ["possum", "potes", "potest", "possumus", "potestis", "possunt"], im: ["poteram", "poterās", "poterat", "poterāmus", "poterātis", "poterant"], pf: "potu" },
  velle: { pr: ["volō", "vīs", "vult", "volumus", "vultis", "volunt"], im: ["volēbam", "volēbās", "volēbat", "volēbāmus", "volēbātis", "volēbant"], pf: "volu" },
  nolle: { pr: ["nōlō", "nōn vīs", "nōn vult", "nōlumus", "nōn vultis", "nōlunt"], im: ["nōlēbam", "nōlēbās", "nōlēbat", "nōlēbāmus", "nōlēbātis", "nōlēbant"], pf: "nōlu" },
  ferre: { pr: ["ferō", "fers", "fert", "ferimus", "fertis", "ferunt"], im: ["ferēbam", "ferēbās", "ferēbat", "ferēbāmus", "ferēbātis", "ferēbant"], pf: "tul" },
  ire: { pr: ["eō", "īs", "it", "īmus", "ītis", "eunt"], im: ["ībam", "ībās", "ībat", "ībāmus", "ībātis", "ībant"], pf: null },
  dare: { pr: ["dō", "dās", "dat", "damus", "datis", "dant"], im: ["dabam", "dabās", "dabat", "dabāmus", "dabātis", "dabant"], pf: "ded" },
};
function verbTabelle(v, perfektForm) {
  const inf = v.la.trim(), I = ohneLaenge(inf);
  if (/[\/,\s]/.test(inf) || !/(re|sse)$/.test(I) || /ri$/.test(I)) return null;
  const teile = (v.info || "").split(",").map(t => t.trim()).filter(Boolean);
  const erste = ERG.erste[inf] || teile[0] || "", E = ohneLaenge(erste);
  perfektForm = perfektForm || ERG.perfekt[inf];
  if (!/o$|sum$/.test(E)) return null;
  const pfRoh = perfektForm || (teile[1] || "").split(" ")[0];
  // iī-Perfekt (dēsiī) wird in Büchern unterschiedlich gelehrt, daher weglassen
  let pr, im, pfStamm = /ī$/.test(pfRoh) && !/iī$/.test(pfRoh) ? pfRoh.slice(0, -1) : null;

  // unregelmäßig und Komposita (adesse, abīre, afferre ...)
  for (const [grund, t] of Object.entries(UNREG)) {
    if (I === grund || (I.endsWith(grund) && grund !== "dare" && grund !== "velle" && grund !== "nolle")) {
      const pre = inf.slice(0, inf.length - grund.length);
      if (grund === "esse" && pre && !["ad", "ab", "de", "in", "inter", "prae", "super", "sub"].includes(ohneLaenge(pre))) return null;
      if (grund === "posse" && pre) return null;
      if (grund === "ire" && !/eo$/.test(E)) break;           // z. B. audīre ist regulär
      if (grund === "ferre" && pre && !E.endsWith("fero")) return null;
      const praefix = grund === "esse" ? (ohneLaenge(pre) === "ab" ? "ab" : pre) : pre;
      pr = t.pr.map(f => praefix + f);
      im = t.im.map(f => praefix + f);
      if (grund === "esse" && ohneLaenge(pre) === "ab") pr = ["absum", "abes", "abest", "absumus", "abestis", "absunt"];
      if (grund === "ire") pfStamm = null;                    // iī-Perfekt: Bücher lehren es unterschiedlich
      else if (!pre && t.pf) pfStamm = t.pf;
      return { inf, erste, pr, im, pf: pfStamm ? PERF.map(e => pfStamm + e) : null };
    }
  }
  let k, s;
  if (/are$/.test(I)) { k = "a"; s = inf.slice(0, -3); }
  else if (/ere$/.test(I) && /eo$/.test(E) && /ēre$/.test(inf)) { k = "e"; s = inf.slice(0, -3); }
  else if (/ire$/.test(I) && /io$/.test(E)) { k = "i"; s = inf.slice(0, -3); }
  else if (/ere$/.test(I) && /io$/.test(E) && !/ēre$/.test(inf)) { k = "m"; s = inf.slice(0, -3); }
  else if (/ere$/.test(I) && !/ēre$/.test(inf) && /[^i]o$/.test(E)) { k = "k"; s = inf.slice(0, -3); }
  else return null;
  // Kontrolle: erzeugte 1. Sg. muss zur Angabe im Buch passen
  if (ohneLaenge(s + ENDUNG[k].pr[0]) !== E) return null;
  pr = ENDUNG[k].pr.map(e => s + e);
  im = ENDUNG[k].im.map(e => s + e);
  return { inf, erste, pr, im, pf: pfStamm ? PERF.map(e => pfStamm + e) : null };
}

// Alle Tabellen je Lektion. Perfekt wird aus späteren Lektionen ergänzt.
function baueGrammatik(lektionen) {
  const perfekt = {};
  for (const l of lektionen) for (const v of l.vokabeln) {
    const t = (v.info || "").split(",").map(x => x.trim());
    const pf = (t[1] || "").split(" ")[0];
    if (/(re|sse)$/.test(ohneLaenge(v.la)) && /ī$/.test(pf)) perfekt[v.la.trim()] = pf;
  }
  const out = {};
  for (const l of lektionen) {
    out[l.id] = { nomen: [], verben: [] };
    for (const v of l.vokabeln) {
      const n = nomenTabelle(v); if (n) { out[l.id].nomen.push({ v, ...n }); continue; }
      const vb = verbTabelle(v, perfekt[v.la.trim()]); if (vb) out[l.id].verben.push({ v, ...vb });
    }
  }
  return out;
}
if (typeof module !== "undefined") module.exports = { nomenTabelle, verbTabelle, baueGrammatik, ohneLaenge, KASUS, PERSON };
