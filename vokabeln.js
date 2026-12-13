// Vokabeln Lektion 1 bis 21, aus Korays Excel-Liste (13.12.2026).
// la: Grundform, info: Formen/Grammatik, de: Bedeutungen wie im Buch.
const LEKTIONEN = [
 {
  "id": "l1",
  "kurz": "L1",
  "titel": "Lektion 1: Wohnen im alten Rom",
  "vokabeln": [
   {
    "la": "nam",
    "info": "Konj.",
    "de": "denn"
   },
   {
    "la": "hodiē",
    "info": "Adv.",
    "de": "heute"
   },
   {
    "la": "familia",
    "info": "familiam f.",
    "de": "die Hausgemeinschaft, die Familie"
   },
   {
    "la": "exspectat",
    "info": "",
    "de": "er/sie/es erwartet"
   },
   {
    "la": "subitō",
    "info": "Adv.",
    "de": "plötzlich"
   },
   {
    "la": "clāmor",
    "info": "clāmōrem m.",
    "de": "der Lärm, das Geschrei, der Ruf"
   },
   {
    "la": "audit",
    "info": "",
    "de": "er/sie/es hört (zu)"
   },
   {
    "la": "rogāre",
    "info": "rogat",
    "de": "er/sie/es fragt"
   },
   {
    "la": "quid?",
    "info": "",
    "de": "was?"
   },
   {
    "la": "quaerit",
    "info": "",
    "de": "er/sie/es sucht"
   },
   {
    "la": "nōn",
    "info": "",
    "de": "nicht"
   },
   {
    "la": "videt",
    "info": "",
    "de": "er/sie/es sieht"
   },
   {
    "la": "sed",
    "info": "Konj.",
    "de": "aber, sondern"
   },
   {
    "la": "ubī?",
    "info": "",
    "de": "wo?"
   },
   {
    "la": "ecce!",
    "info": "+ Nom./Akk.",
    "de": "sieh(e)!, sieh(e) da!"
   },
   {
    "la": "intrat",
    "info": "",
    "de": "er/sie/es betritt"
   },
   {
    "la": "tum",
    "info": "Adv.",
    "de": "dann, darauf, da (zeitlich)"
   },
   {
    "la": "ibī",
    "info": "Adv.",
    "de": "dort"
   },
   {
    "la": "nunc",
    "info": "Adv.",
    "de": "nun, jetzt"
   },
   {
    "la": "etiam",
    "info": "Konj.",
    "de": "auch"
   },
   {
    "la": "rīdet",
    "info": "",
    "de": "er/sie/es lacht"
   },
   {
    "la": "tenet",
    "info": "",
    "de": "er/sie/es hält (hier: im Maul)"
   }
  ]
 },
 {
  "id": "l2",
  "kurz": "L2",
  "titel": "Lektion 2: Die römische Hausgemeinschaft",
  "vokabeln": [
   {
    "la": "amāre",
    "info": "amat",
    "de": "lieben, mögen"
   },
   {
    "la": "soror",
    "info": "sorōrem f.",
    "de": "die Schwester"
   },
   {
    "la": "respondēre",
    "info": "respondet",
    "de": "antworten"
   },
   {
    "la": "iterum",
    "info": "Adv.",
    "de": "wieder"
   },
   {
    "la": "statim",
    "info": "Adv.",
    "de": "sofort"
   },
   {
    "la": "puer",
    "info": "puerum m.",
    "de": "das Kind, der Junge"
   },
   {
    "la": "puella",
    "info": "puellam f.",
    "de": "das Mädchen"
   },
   {
    "la": "frāter",
    "info": "frātrem m.",
    "de": "der Bruder"
   },
   {
    "la": "itaque",
    "info": "Adv.",
    "de": "deshalb"
   },
   {
    "la": "sunt",
    "info": "",
    "de": "sie sind"
   },
   {
    "la": "culīna",
    "info": "culīnam f.",
    "de": "die Küche"
   },
   {
    "la": "dēbēre",
    "info": "dēbet",
    "de": "müssen"
   },
   {
    "la": "nōn dēbēre",
    "info": "",
    "de": "nicht dürfen"
   },
   {
    "la": "adhūc",
    "info": "Adv.",
    "de": "bis jetzt, noch"
   },
   {
    "la": "illīc",
    "info": "Adv.",
    "de": "dort"
   },
   {
    "la": "līberī",
    "info": "līberōs m. Pl.",
    "de": "die Kinder"
   },
   {
    "la": "vir",
    "info": "virum m.",
    "de": "der Mann"
   },
   {
    "la": "ātrium",
    "info": "ātrium n.",
    "de": "das Atrium"
   },
   {
    "la": "ōtium",
    "info": "ōtium n.",
    "de": "die Ruhe, die Freizeit"
   },
   {
    "la": "parentēs",
    "info": "parentēs m. Pl.",
    "de": "die Eltern"
   },
   {
    "la": "peristȳlium",
    "info": "peristȳlium n.",
    "de": "das Peristyl"
   },
   {
    "la": "officium",
    "info": "officium n.",
    "de": "die Pflicht"
   },
   {
    "la": "explēre",
    "info": "explet",
    "de": "erfüllen"
   },
   {
    "la": "Salvēte!",
    "info": "",
    "de": "Seid gegrüßt!"
   },
   {
    "la": "dīcere",
    "info": "dīcit",
    "de": "sagen"
   },
   {
    "la": "cūr?",
    "info": "Adv.",
    "de": "warum?"
   },
   {
    "la": "semper",
    "info": "Adv.",
    "de": "immer"
   },
   {
    "la": "placēre",
    "info": "placet",
    "de": "gefallen, Spaß machen"
   },
   {
    "la": "labor",
    "info": "labōrem m.",
    "de": "die Mühe, die Arbeit"
   },
   {
    "la": "neglegere",
    "info": "neglegit",
    "de": "vernachlässigen, nicht beachten"
   },
   {
    "la": "pergere",
    "info": "pergit",
    "de": "etw. weiter tun, fortsetzen"
   }
  ]
 },
 {
  "id": "l3",
  "kurz": "L3",
  "titel": "Lektion 3: Auf dem Land",
  "vokabeln": [
   {
    "la": "equus",
    "info": "equum m.",
    "de": "das Pferd"
   },
   {
    "la": "ego/mē, tū/tē, nōs/nōs, vōs/vōs",
    "info": "Pers.-Pron.",
    "de": "ich/mich, du/dich, wir/uns, ihr/euch"
   },
   {
    "la": "canis",
    "info": "canem m.",
    "de": "der Hund"
   },
   {
    "la": "dēlectāre",
    "info": "dēlectō",
    "de": "erfreuen"
   },
   {
    "la": "bōs",
    "info": "bovem m.",
    "de": "das Rind, der Ochse"
   },
   {
    "la": "alere",
    "info": "alō",
    "de": "nähren, ernähren"
   },
   {
    "la": "paulō post",
    "info": "",
    "de": "ein wenig später"
   },
   {
    "la": "vīlla",
    "info": "vīllam f.",
    "de": "das Landhaus, das Landgut"
   },
   {
    "la": "salūtāre",
    "info": "salūtō",
    "de": "grüßen"
   },
   {
    "la": "iam",
    "info": "Adv.",
    "de": "schon, gleich, jetzt"
   },
   {
    "la": "uxor",
    "info": "uxōrem f.",
    "de": "die Ehefrau"
   },
   {
    "la": "cēna",
    "info": "cēnam f.",
    "de": "die Mahlzeit, das Essen"
   },
   {
    "la": "parāre",
    "info": "parō",
    "de": "vorbereiten, zubereiten"
   },
   {
    "la": "adiuvāre",
    "info": "adiuvō",
    "de": "unterstützen"
   },
   {
    "la": "in",
    "info": "Präp. + Akk.",
    "de": "in (... hinein)"
   },
   {
    "la": "properāre",
    "info": "properō",
    "de": "eilen, sich beeilen"
   },
   {
    "la": "īnstruere",
    "info": "īnstruō",
    "de": "anweisen, unterrichten"
   },
   {
    "la": "ante",
    "info": "Präp. + Akk.",
    "de": "vor"
   },
   {
    "la": "agere",
    "info": "agō",
    "de": "tun, handeln"
   },
   {
    "la": "ad",
    "info": "Präp. + Akk.",
    "de": "zu (... hin)"
   },
   {
    "la": "bene",
    "info": "Adv.",
    "de": "gut"
   },
   {
    "la": "caedere",
    "info": "caedō",
    "de": "töten, schlachten"
   },
   {
    "la": "servāre",
    "info": "servō",
    "de": "retten"
   },
   {
    "la": "certē",
    "info": "Adv.",
    "de": "sicher, gewiss"
   },
   {
    "la": "hortus",
    "info": "hortum m.",
    "de": "der Garten"
   },
   {
    "la": "esse",
    "info": "sum, es, est, sumus, estis, sunt",
    "de": "sein"
   },
   {
    "la": "per",
    "info": "Präp. + Akk.",
    "de": "über, durch"
   },
   {
    "la": "autem",
    "info": "Konj.",
    "de": "aber"
   },
   {
    "la": "obsecrāre",
    "info": "obsecrō",
    "de": "anflehen"
   },
   {
    "la": "igitur",
    "info": "Adv.",
    "de": "also"
   }
  ]
 },
 {
  "id": "l4",
  "kurz": "L4",
  "titel": "Lektion 4: In der Schule",
  "vokabeln": [
   {
    "la": "schola",
    "info": "scholam f.",
    "de": "die Schule"
   },
   {
    "la": "dūcere",
    "info": "dūcō",
    "de": "führen"
   },
   {
    "la": "vocāre",
    "info": "vocō",
    "de": "rufen"
   },
   {
    "la": "magister",
    "info": "magistrum m.",
    "de": "der Lehrer"
   },
   {
    "la": "sedēre",
    "info": "sedeō",
    "de": "sitzen"
   },
   {
    "la": "cōnsīdere",
    "info": "cōnsīdō",
    "de": "sich hinsetzen"
   },
   {
    "la": "-que",
    "info": "Konj.",
    "de": "und"
   },
   {
    "la": "habēre",
    "info": "habeō",
    "de": "haben, halten"
   },
   {
    "la": "-ne?",
    "info": "",
    "de": "zeigt an, dass es sich um eine Frage handelt"
   },
   {
    "la": "tabula",
    "info": "tabulam f.",
    "de": "das Wachstäfelchen"
   },
   {
    "la": "discipulus / discipula",
    "info": "discipulum m. / discipulam f.",
    "de": "der Schüler / die Schülerin"
   },
   {
    "la": "nōnne?",
    "info": "",
    "de": "etwa nicht?, doch wohl?"
   },
   {
    "la": "posse",
    "info": "possum, potes, potest, possumus, potestis, possunt",
    "de": "können"
   },
   {
    "la": "discere",
    "info": "discō",
    "de": "lernen"
   },
   {
    "la": "num?",
    "info": "",
    "de": "denn?, etwa?"
   },
   {
    "la": "scrībere",
    "info": "scrībō",
    "de": "schreiben"
   },
   {
    "la": "atque",
    "info": "Konj.",
    "de": "und"
   },
   {
    "la": "legere",
    "info": "legō",
    "de": "lesen"
   },
   {
    "la": "tacēre",
    "info": "taceō",
    "de": "schweigen"
   },
   {
    "la": "monēre",
    "info": "moneō",
    "de": "ermahnen, mahnen"
   },
   {
    "la": "nōlī, nōlīte",
    "info": "+ Inf.",
    "de": "zeigt an, dass es sich um ein Verbot handelt"
   },
   {
    "la": "ita",
    "info": "Adv.",
    "de": "so"
   },
   {
    "la": "posteā",
    "info": "Adv.",
    "de": "danach, später"
   },
   {
    "la": "quis?",
    "info": "",
    "de": "wer?"
   },
   {
    "la": "mōnstrāre",
    "info": "mōnstrō",
    "de": "zeigen"
   },
   {
    "la": "rīdēre",
    "info": "rīdeō",
    "de": "lachen, (+ Akk.) jdn. auslachen"
   },
   {
    "la": "domum",
    "info": "",
    "de": "nach Hause"
   },
   {
    "la": "pūnīre",
    "info": "pūniō",
    "de": "bestrafen"
   },
   {
    "la": "portāre",
    "info": "portō",
    "de": "tragen"
   },
   {
    "la": "docēre",
    "info": "doceō",
    "de": "unterrichten, lehren"
   },
   {
    "la": "ergō",
    "info": "Adv.",
    "de": "deshalb, also"
   }
  ]
 },
 {
  "id": "l5",
  "kurz": "L5",
  "titel": "Lektion 5: Das Forum Romanum",
  "vokabeln": [
   {
    "la": "forum",
    "info": "forum n.",
    "de": "das Forum, der Marktplatz"
   },
   {
    "la": "Rōmānus",
    "info": "Rōmānus m., Rōmāna f., Rōmānum n.",
    "de": "römisch"
   },
   {
    "la": "multī",
    "info": "multī m. Pl., multae f. Pl., multa n. Pl.",
    "de": "viele"
   },
   {
    "la": "monumentum",
    "info": "monumentum n.",
    "de": "das Denkmal"
   },
   {
    "la": "statua",
    "info": "statuam f.",
    "de": "die Statue"
   },
   {
    "la": "parvus",
    "info": "-a, -um",
    "de": "klein"
   },
   {
    "la": "magnus",
    "info": "-a, -um",
    "de": "groß"
   },
   {
    "la": "pulcher",
    "info": "pulcher m., pulchra f., pulchrum n.",
    "de": "schön"
   },
   {
    "la": "prope",
    "info": "Präp. + Akk.",
    "de": "nahe bei"
   },
   {
    "la": "homō",
    "info": "hominem m.",
    "de": "der Mensch, der Mann"
   },
   {
    "la": "cōnspicere",
    "info": "cōnspiciō",
    "de": "erblicken, sehen"
   },
   {
    "la": "accēdere",
    "info": "accēdō",
    "de": "sich nähern, herbeikommen"
   },
   {
    "la": "īrātus",
    "info": "-a, -um",
    "de": "zornig, wütend"
   },
   {
    "la": "amīcus / amīca",
    "info": "amīcum m. / amīcam f.",
    "de": "der Freund / die Freundin"
   },
   {
    "la": "facere",
    "info": "faciō",
    "de": "machen, tun"
   },
   {
    "la": "cupere",
    "info": "cupiō",
    "de": "wollen, wünschen"
   },
   {
    "la": "praebēre",
    "info": "praebeō",
    "de": "bieten, gewähren"
   },
   {
    "la": "tam",
    "info": "Adv.",
    "de": "so"
   },
   {
    "la": "capere",
    "info": "capiō",
    "de": "fangen, ergreifen"
   },
   {
    "la": "accūsāre",
    "info": "accūsō",
    "de": "beschuldigen"
   },
   {
    "la": "incipere",
    "info": "incipiō",
    "de": "anfangen, beginnen"
   },
   {
    "la": "fūr",
    "info": "fūrem m.",
    "de": "der Dieb"
   },
   {
    "la": "malus",
    "info": "-a, -um",
    "de": "schlecht, böse"
   },
   {
    "la": "fugere",
    "info": "fugiō + Akk.",
    "de": "fliehen (vor), entkommen (vor)"
   },
   {
    "la": "aureus",
    "info": "-a, -um",
    "de": "golden"
   },
   {
    "la": "dōnum",
    "info": "dōnum n.",
    "de": "das Geschenk"
   },
   {
    "la": "reddere",
    "info": "reddō",
    "de": "zurückgeben"
   },
   {
    "la": "aut",
    "info": "Konj.",
    "de": "oder"
   },
   {
    "la": "mors",
    "info": "mortem f.",
    "de": "der Tod"
   },
   {
    "la": "manēre",
    "info": "maneō",
    "de": "bleiben, erwarten"
   },
   {
    "la": "bonus",
    "info": "-a, -um",
    "de": "gut"
   },
   {
    "la": "rēctus",
    "info": "-a, -um",
    "de": "gerade, richtig, ehrlich"
   },
   {
    "la": "miser",
    "info": "-a, -um",
    "de": "arm, unglücklich"
   },
   {
    "la": "prōfectō",
    "info": "Adv.",
    "de": "tatsächlich"
   },
   {
    "la": "tūtus",
    "info": "-a, -um",
    "de": "sicher"
   }
  ]
 },
 {
  "id": "l6",
  "kurz": "L6",
  "titel": "Lektion 6: Im Circus Maximus",
  "vokabeln": [
   {
    "la": "Circus Maximus",
    "info": "Circī Maximī m.",
    "de": "der Circus Maximus"
   },
   {
    "la": "spectātor",
    "info": "spectātōris m.",
    "de": "der Zuschauer"
   },
   {
    "la": "gaudium",
    "info": "gaudiī n.",
    "de": "die Freude"
   },
   {
    "la": "agitātor",
    "info": "agitātōris m.",
    "de": "der Wagenlenker"
   },
   {
    "la": "praeclārus",
    "info": "-a, -um",
    "de": "berühmt, ausgezeichnet"
   },
   {
    "la": "tandem",
    "info": "Adv.",
    "de": "schließlich, endlich"
   },
   {
    "la": "tunica",
    "info": "tunicae f.",
    "de": "die Tunika"
   },
   {
    "la": "meus",
    "info": "-a, -um Poss.-Pron.",
    "de": "mein(e)"
   },
   {
    "la": "tuus",
    "info": "-a, -um Poss.-Pron.",
    "de": "dein(e)"
   },
   {
    "la": "noster",
    "info": "-tra, -trum Poss.-Pron.",
    "de": "unser(e)"
   },
   {
    "la": "vester",
    "info": "-tra, -trum Poss.-Pron.",
    "de": "euer, eure"
   },
   {
    "la": "suus",
    "info": "-a, -um refl. Poss.-Pron.",
    "de": "sein(e), ihr(e)"
   },
   {
    "la": "eius / eōrum",
    "info": "nicht-refl. Poss.-Pron. / eārum, eōrum Pl.",
    "de": "sein(e), ihr(e), dessen / deren"
   },
   {
    "la": "vincere",
    "info": "vincō",
    "de": "siegen, besiegen"
   },
   {
    "la": "verbum",
    "info": "verbī n.",
    "de": "das Wort"
   },
   {
    "la": "iam",
    "info": "Adv.",
    "de": "schon, gleich, jetzt"
   },
   {
    "la": "nōn iam",
    "info": "Adv.",
    "de": "nicht mehr"
   },
   {
    "la": "sīgnum",
    "info": "sīgnī n.",
    "de": "das Zeichen"
   },
   {
    "la": "imperātor",
    "info": "imperātōris m.",
    "de": "der Kaiser"
   },
   {
    "la": "tuba",
    "info": "tubae f.",
    "de": "die Trompete"
   },
   {
    "la": "canere",
    "info": "canō",
    "de": "ertönen"
   },
   {
    "la": "dare",
    "info": "dō",
    "de": "geben"
   },
   {
    "la": "cūnctī",
    "info": "-ae, -a Pl.",
    "de": "alle"
   },
   {
    "la": "incitāre",
    "info": "incitō",
    "de": "antreiben, anfeuern"
   },
   {
    "la": "cēterī",
    "info": "-ae, -a Pl.",
    "de": "die übrigen"
   },
   {
    "la": "arcēre",
    "info": "arceō",
    "de": "abwehren, fernhalten"
   },
   {
    "la": "surgere",
    "info": "surgō",
    "de": "aufstehen, sich erheben"
   },
   {
    "la": "inter",
    "info": "Präp. + Akk.",
    "de": "zwischen, unter"
   },
   {
    "la": "praestāre",
    "info": "praestō",
    "de": "sich hervortun, sich auszeichnen, besser sein"
   },
   {
    "la": "crēscere",
    "info": "crēscō",
    "de": "wachsen"
   },
   {
    "la": "simul",
    "info": "Adv.",
    "de": "gleichzeitig, zugleich"
   },
   {
    "la": "ferē",
    "info": "Adv.",
    "de": "fast, etwa"
   },
   {
    "la": "tangere",
    "info": "tangō",
    "de": "berühren"
   },
   {
    "la": "mortuus",
    "info": "-a, -um",
    "de": "tot"
   },
   {
    "la": "sē",
    "info": "Akk.",
    "de": "sich"
   },
   {
    "la": "pecūnia",
    "info": "pecūniae f.",
    "de": "das Geld"
   },
   {
    "la": "spectāre",
    "info": "spectō",
    "de": "anschauen, betrachten, sehen"
   },
   {
    "la": "audītor",
    "info": "audītōris m.",
    "de": "der Zuhörer"
   },
   {
    "la": "victor",
    "info": "victōris m.",
    "de": "der Sieger"
   }
  ]
 },
 {
  "id": "l7",
  "kurz": "L7",
  "titel": "Lektion 7: Badevergnügen für alle!",
  "vokabeln": [
   {
    "la": "cum",
    "info": "Präp. + Abl.",
    "de": "mit, zusammen mit"
   },
   {
    "la": "thermae",
    "info": "thermārum f. Pl.",
    "de": "die Thermen"
   },
   {
    "la": "prīmum",
    "info": "Adv.",
    "de": "zunächst, zuerst"
   },
   {
    "la": "in",
    "info": "Präp. + Abl.",
    "de": "in, an, auf, bei"
   },
   {
    "la": "toga",
    "info": "togae f.",
    "de": "die Toga"
   },
   {
    "la": "dēpōnere",
    "info": "dēpōnō",
    "de": "ablegen"
   },
   {
    "la": "vestis",
    "info": "vestis f.",
    "de": "die Kleidung"
   },
   {
    "la": "saepe",
    "info": "Adv.",
    "de": "oft"
   },
   {
    "la": "septimus",
    "info": "-a, -um",
    "de": "der siebte"
   },
   {
    "la": "hōra",
    "info": "hōrae f.",
    "de": "die Stunde"
   },
   {
    "la": "ē, ex",
    "info": "Präp. + Abl.",
    "de": "aus (... heraus), von"
   },
   {
    "la": "silentium",
    "info": "silentiī n.",
    "de": "die Stille, das Schweigen"
   },
   {
    "la": "iūcundus",
    "info": "-a, -um",
    "de": "erfreulich, angenehm"
   },
   {
    "la": "paucī",
    "info": "-ae, -a Pl.",
    "de": "wenige, nur wenige"
   },
   {
    "la": "aqua",
    "info": "aquae f.",
    "de": "das Wasser"
   },
   {
    "la": "nihil",
    "info": "",
    "de": "nichts"
   },
   {
    "la": "cōgitāre",
    "info": "cōgitō",
    "de": "denken"
   },
   {
    "la": "at",
    "info": "Konj.",
    "de": "aber"
   },
   {
    "la": "vōx",
    "info": "vōcis f.",
    "de": "die Stimme"
   },
   {
    "la": "excitāre",
    "info": "excitō",
    "de": "aufschrecken, aufwecken"
   },
   {
    "la": "patrōnus",
    "info": "patrōnī m.",
    "de": "der Schutzherr, der Patron"
   },
   {
    "la": "sermō",
    "info": "sermōnis m.",
    "de": "das Gespräch"
   },
   {
    "la": "cōnsilium",
    "info": "cōnsiliī n.",
    "de": "der Rat, die Beratung"
   },
   {
    "la": "ēgregius",
    "info": "-a, -um",
    "de": "hervorragend, herausragend, ausgezeichnet"
   },
   {
    "la": "occupātus",
    "info": "-a, -um",
    "de": "beschäftigt"
   },
   {
    "la": "īre",
    "info": "eō, īs, it, īmus, ītis, eunt",
    "de": "gehen"
   },
   {
    "la": "molestus",
    "info": "-a, -um",
    "de": "lästig, unangenehm"
   },
   {
    "la": "sēcum",
    "info": "",
    "de": "bei sich"
   },
   {
    "la": "aestās",
    "info": "aestātis f.",
    "de": "der Sommer"
   },
   {
    "la": "errāre",
    "info": "errō",
    "de": "irren, sich irren"
   },
   {
    "la": "quō",
    "info": "Adv.",
    "de": "wohin?"
   },
   {
    "la": "ā, ab",
    "info": "Präp. + Abl.",
    "de": "von"
   },
   {
    "la": "accipere",
    "info": "accipiō",
    "de": "annehmen, aufnehmen, empfangen"
   }
  ]
 },
 {
  "id": "l8",
  "kurz": "L8",
  "titel": "Lektion 8: Amphitheater",
  "vokabeln": [
   {
    "la": "pūgna",
    "info": "pūgnae f.",
    "de": "der Kampf"
   },
   {
    "la": "gladiātor",
    "info": "gladiātōris m.",
    "de": "der Gladiator"
   },
   {
    "la": "arēna",
    "info": "arēnae f.",
    "de": "die Arena"
   },
   {
    "la": "adesse",
    "info": "adsum",
    "de": "da sein, anwesend sein"
   },
   {
    "la": "inquit",
    "info": "3. P. Sg.",
    "de": "er/sie/es sagt"
   },
   {
    "la": "pūgnāre",
    "info": "pūgnō",
    "de": "kämpfen"
   },
   {
    "la": "īgnōtus",
    "info": "-a, -um",
    "de": "unbekannt"
   },
   {
    "la": "arma",
    "info": "armōrum n. Pl.",
    "de": "die Waffen"
   },
   {
    "la": "gladius",
    "info": "gladiī m.",
    "de": "das Schwert"
   },
   {
    "la": "animadvertere",
    "info": "animadvertō",
    "de": "merken, bemerken"
   },
   {
    "la": "petere",
    "info": "petō",
    "de": "angreifen; aufsuchen; fordern, (er)bitten"
   },
   {
    "la": "saevus",
    "info": "-a, -um",
    "de": "wild, heftig"
   },
   {
    "la": "iactāre",
    "info": "iactō",
    "de": "werfen, schleudern"
   },
   {
    "la": "oppūgnāre",
    "info": "oppūgnō",
    "de": "angreifen, bestürmen"
   },
   {
    "la": "cadere",
    "info": "cadō",
    "de": "fallen"
   },
   {
    "la": "putāre",
    "info": "putō",
    "de": "glauben, meinen"
   },
   {
    "la": "in",
    "info": "Präp. + Akk.",
    "de": "in (... hinein); gegen"
   },
   {
    "la": "intendere",
    "info": "intendō",
    "de": "(gegen jdn.) richten"
   },
   {
    "la": "humī",
    "info": "",
    "de": "auf dem Boden"
   },
   {
    "la": "iacēre",
    "info": "iaceō",
    "de": "liegen"
   },
   {
    "la": "rūrsus",
    "info": "Adv.",
    "de": "wieder, von neuem"
   },
   {
    "la": "neque",
    "info": "Konj.",
    "de": "und nicht"
   },
   {
    "la": "dēfendere",
    "info": "dēfendō",
    "de": "verteidigen"
   },
   {
    "la": "iūdicium",
    "info": "iūdiciī n.",
    "de": "das Urteil, die Meinung"
   },
   {
    "la": "aspicere",
    "info": "aspiciō",
    "de": "ansehen"
   },
   {
    "la": "aliī",
    "info": "-ae, -a Pl.",
    "de": "andere"
   },
   {
    "la": "mittere",
    "info": "mittō",
    "de": "schicken, wegschicken"
   },
   {
    "la": "valdē",
    "info": "Adv.",
    "de": "sehr"
   },
   {
    "la": "vīvere",
    "info": "vīvō",
    "de": "leben"
   }
  ]
 },
 {
  "id": "l9",
  "kurz": "L9",
  "titel": "Lektion 9: Der Theaterbesuch",
  "vokabeln": [
   {
    "la": "pārēre",
    "info": "pāreō",
    "de": "gehorchen"
   },
   {
    "la": "iānua",
    "info": "iānuae f.",
    "de": "die Tür"
   },
   {
    "la": "aperīre",
    "info": "aperiō",
    "de": "öffnen"
   },
   {
    "la": "sinere",
    "info": "sinō",
    "de": "lassen, zulassen"
   },
   {
    "la": "intrāre",
    "info": "intrō",
    "de": "betreten, eintreten"
   },
   {
    "la": "is",
    "info": "ea, id Dem.-Pron./Pers.-Pron.",
    "de": "dieser, diese, dieses; er, sie, es"
   },
   {
    "la": "cēnsēre",
    "info": "cēnseō",
    "de": "denken, meinen"
   },
   {
    "la": "rūrī",
    "info": "",
    "de": "auf dem Land"
   },
   {
    "la": "abīre",
    "info": "abeō",
    "de": "weggehen, verschwinden"
   },
   {
    "la": "cēdere",
    "info": "cēdō",
    "de": "gehen, (zurück)weichen"
   },
   {
    "la": "improbus",
    "info": "-a, -um",
    "de": "schlecht, böse"
   },
   {
    "la": "fortūnae",
    "info": "fortūnārum f. Pl.",
    "de": "das Vermögen, die Reichtümer"
   },
   {
    "la": "perdere",
    "info": "perdō",
    "de": "verschwenden, vergeuden"
   },
   {
    "la": "nocēre",
    "info": "noceō",
    "de": "schaden"
   },
   {
    "la": "studēre",
    "info": "studeō",
    "de": "sich bemühen"
   },
   {
    "la": "bibere",
    "info": "bibō",
    "de": "trinken"
   },
   {
    "la": "licet",
    "info": "",
    "de": "es ist erlaubt"
   },
   {
    "la": "corrumpere",
    "info": "corrumpō",
    "de": "verderben"
   },
   {
    "la": "enim",
    "info": "Konj.",
    "de": "nämlich"
   },
   {
    "la": "convīvium",
    "info": "convīviī n.",
    "de": "das Gastmahl, das Festessen"
   },
   {
    "la": "īnstituere",
    "info": "īnstituō",
    "de": "veranstalten, ausrichten"
   },
   {
    "la": "cūrāre",
    "info": "cūrō",
    "de": "(+ dē) sich kümmern um"
   },
   {
    "la": "dē",
    "info": "Präp. + Abl.",
    "de": "über, von"
   },
   {
    "la": "vīta",
    "info": "vītae f.",
    "de": "das Leben"
   },
   {
    "la": "modo",
    "info": "Adv.",
    "de": "bloß, nur"
   },
   {
    "la": "scīre",
    "info": "sciō",
    "de": "wissen, kennen"
   },
   {
    "la": "reprehendere",
    "info": "reprehendō",
    "de": "tadeln"
   },
   {
    "la": "poena",
    "info": "poenae f.",
    "de": "die Strafe"
   },
   {
    "la": "īnstāre",
    "info": "īnstō",
    "de": "bevorstehen, drohen"
   }
  ]
 },
 {
  "id": "l10",
  "kurz": "L10",
  "titel": "Lektion 10: Das Kapitol",
  "vokabeln": [
   {
    "la": "ascendere",
    "info": "ascendō, ascendī",
    "de": "besteigen, hinaufsteigen"
   },
   {
    "la": "templum",
    "info": "templī n.",
    "de": "der Tempel"
   },
   {
    "la": "procul",
    "info": "Adv.",
    "de": "von fern, weit (weg), von weitem"
   },
   {
    "la": "deus / dea",
    "info": "deī m. / deae f.",
    "de": "der Gott / die Göttin"
   },
   {
    "la": "nūper",
    "info": "Adv.",
    "de": "neulich"
   },
   {
    "la": "audīre",
    "info": "audiō, audīvī",
    "de": "(zu)hören"
   },
   {
    "la": "scrībere",
    "info": "scrībō, scrīpsī",
    "de": "schreiben"
   },
   {
    "la": "fābula",
    "info": "fābulae f.",
    "de": "die Sage, die Erzählung"
   },
   {
    "la": "legere",
    "info": "legō, lēgī",
    "de": "lesen"
   },
   {
    "la": "nārrāre",
    "info": "nārrō, nārrāvī",
    "de": "erzählen"
   },
   {
    "la": "quondam",
    "info": "Adv.",
    "de": "einst"
   },
   {
    "la": "oppūgnāre",
    "info": "oppūgnō, oppūgnāvī",
    "de": "angreifen, bestürmen"
   },
   {
    "la": "fēmina",
    "info": "fēminae f.",
    "de": "die Frau"
   },
   {
    "la": "arx",
    "info": "arcis f., Gen. Pl. arcium",
    "de": "die Festung, die Anhöhe"
   },
   {
    "la": "fugere",
    "info": "fugiō, fūgī + Akk.",
    "de": "fliehen (vor), entkommen (vor), meiden"
   },
   {
    "la": "obsidēre",
    "info": "obsideō, obsēdī",
    "de": "belagern"
   },
   {
    "la": "arcēre",
    "info": "arceō, arcuī",
    "de": "abwehren, fernhalten"
   },
   {
    "la": "famēs",
    "info": "famis f.",
    "de": "der Hunger"
   },
   {
    "la": "urgēre",
    "info": "urgeō, ursī",
    "de": "drängen, bedrängen"
   },
   {
    "la": "tamen",
    "info": "Adv.",
    "de": "dennoch, trotzdem"
   },
   {
    "la": "abstinēre",
    "info": "abstineō, abstinuī",
    "de": "fernhalten"
   },
   {
    "la": "sacer",
    "info": "sacra, sacrum",
    "de": "heilig, geweiht"
   },
   {
    "la": "forte",
    "info": "Adv.",
    "de": "zufällig"
   },
   {
    "la": "cōnspicere",
    "info": "cōnspiciō, cōnspexī",
    "de": "erblicken, sehen"
   },
   {
    "la": "nox",
    "info": "noctis f., Gen. Pl. noctium",
    "de": "die Nacht"
   },
   {
    "la": "saxum",
    "info": "saxī n.",
    "de": "der Fels"
   },
   {
    "la": "neque … neque",
    "info": "",
    "de": "weder … noch"
   },
   {
    "la": "custōs",
    "info": "custōdis m.",
    "de": "der Wächter"
   },
   {
    "la": "mīles",
    "info": "mīlitis m.",
    "de": "der Soldat"
   },
   {
    "la": "animadvertere",
    "info": "animadvertō, animadvertī",
    "de": "merken, bemerken"
   },
   {
    "la": "excitāre",
    "info": "excitō, excitāvī",
    "de": "aufschrecken, aufwecken"
   },
   {
    "la": "intrāre",
    "info": "intrō, intrāvī",
    "de": "betreten, eintreten"
   },
   {
    "la": "prīmus",
    "info": "-a, -um",
    "de": "der erste"
   },
   {
    "la": "iactāre",
    "info": "iactō, iactāvī",
    "de": "werfen, schleudern"
   },
   {
    "la": "venīre",
    "info": "veniō, vēnī",
    "de": "kommen"
   },
   {
    "la": "adiuvāre",
    "info": "adiuvō, adiūvī",
    "de": "unterstützen"
   },
   {
    "la": "servāre",
    "info": "servō, servāvī",
    "de": "retten"
   },
   {
    "la": "ad",
    "info": "Präp. + Akk.",
    "de": "zu (... hin); bei"
   },
   {
    "la": "sacrum",
    "info": "sacrī n.",
    "de": "das Opfer"
   },
   {
    "la": "facere",
    "info": "faciō, fēcī",
    "de": "machen, tun"
   },
   {
    "la": "dēbēre",
    "info": "dēbeō, dēbuī",
    "de": "müssen"
   },
   {
    "la": "dēfendere",
    "info": "dēfendō, dēfendī",
    "de": "verteidigen"
   },
   {
    "la": "pūgnāre",
    "info": "pūgnō, pūgnāvī",
    "de": "kämpfen"
   },
   {
    "la": "dīcere",
    "info": "dīcō, dīxī",
    "de": "sagen"
   },
   {
    "la": "vidēre",
    "info": "videō, vīdī",
    "de": "sehen"
   },
   {
    "la": "dēpōnere",
    "info": "dēpōnō, dēposuī",
    "de": "ablegen"
   }
  ]
 },
 {
  "id": "l11",
  "kurz": "L11",
  "titel": "Lektion 11: Das Trojanische Pferd",
  "vokabeln": [
   {
    "la": "socius",
    "info": "sociī m.",
    "de": "der Gefährte"
   },
   {
    "la": "dare",
    "info": "dō, dedī",
    "de": "geben"
   },
   {
    "la": "posse",
    "info": "possum, potuī",
    "de": "können"
   },
   {
    "la": "dolus",
    "info": "dolī m.",
    "de": "die List"
   },
   {
    "la": "adhibēre",
    "info": "adhibeō, adhibuī",
    "de": "anwenden"
   },
   {
    "la": "cōnstruere",
    "info": "cōnstruō, cōnstrūxī",
    "de": "bauen, errichten"
   },
   {
    "la": "īre",
    "info": "eō, iī",
    "de": "gehen"
   },
   {
    "la": "occultāre",
    "info": "occultō, occultāvī",
    "de": "verbergen"
   },
   {
    "la": "esse",
    "info": "sum, fuī",
    "de": "sein"
   },
   {
    "la": "urbs",
    "info": "urbis f.",
    "de": "die Stadt"
   },
   {
    "la": "dūcere",
    "info": "dūcō, dūxī",
    "de": "führen, ziehen"
   },
   {
    "la": "recipere",
    "info": "recipiō, recēpī",
    "de": "zurückziehen"
   },
   {
    "la": "ūnus",
    "info": "-a, -um, Gen. ūnīus, Dat. ūnī",
    "de": "einer"
   },
   {
    "la": "relinquere",
    "info": "relinquō, relīquī",
    "de": "zurücklassen, verlassen"
   },
   {
    "la": "hic",
    "info": "haec, hoc Dem.-Pron.",
    "de": "dieser, diese, dieses; der, die, das hier"
   },
   {
    "la": "sīgnificāre",
    "info": "sīgnificō, sīgnificāvī",
    "de": "anzeigen, bedeuten, bezeichnen"
   },
   {
    "la": "aliī … aliī",
    "info": "",
    "de": "einige … andere, die einen … die anderen"
   },
   {
    "la": "timēre",
    "info": "timeō, timuī",
    "de": "(sich) fürchten; (+ Akk.) Angst haben (vor)"
   },
   {
    "la": "dēlēre",
    "info": "dēleō, dēlēvī",
    "de": "zerstören, vernichten"
   },
   {
    "la": "cupere",
    "info": "cupiō, cupīvī",
    "de": "wollen, wünschen"
   },
   {
    "la": "sacerdōs",
    "info": "sacerdōtis m./f.",
    "de": "der Priester, die Priesterin"
   },
   {
    "la": "monēre",
    "info": "moneō, monuī",
    "de": "ermahnen, mahnen, warnen"
   },
   {
    "la": "ille",
    "info": "illa, illud Dem.-Pron.",
    "de": "jener, jene, jenes; der, die, das dort; jener, jene, jenes berühmte"
   },
   {
    "la": "fallere",
    "info": "fallō, fefellī",
    "de": "täuschen"
   },
   {
    "la": "appārēre",
    "info": "appāreō, appāruī",
    "de": "erscheinen"
   },
   {
    "la": "lacrima",
    "info": "lacrimae f.",
    "de": "die Träne"
   },
   {
    "la": "respondēre",
    "info": "respondeō, respondī",
    "de": "antworten"
   },
   {
    "la": "dōnāre",
    "info": "dōnō, dōnāvī",
    "de": "schenken"
   },
   {
    "la": "crēdere",
    "info": "crēdō, crēdidī",
    "de": "vertrauen, Glauben schenken, glauben"
   },
   {
    "la": "quia",
    "info": "Subj.",
    "de": "weil"
   },
   {
    "la": "dubitāre",
    "info": "dubitō, dubitāvī",
    "de": "zögern, zweifeln"
   },
   {
    "la": "duo",
    "info": "duae, duo",
    "de": "zwei"
   },
   {
    "la": "petere",
    "info": "petō, petīvī",
    "de": "angreifen, aufsuchen, fordern, (er)bitten"
   },
   {
    "la": "occīdere",
    "info": "occīdō, occīdī",
    "de": "töten"
   },
   {
    "la": "inquit",
    "info": "3. P. Sg.",
    "de": "er/sie/es sagt, er/sie/es sagte"
   },
   {
    "la": "īra",
    "info": "īrae f.",
    "de": "der Zorn"
   },
   {
    "la": "accendere",
    "info": "accendō, accendī",
    "de": "anzünden, entzünden"
   },
   {
    "la": "tunc",
    "info": "Adv.",
    "de": "dann, damals"
   },
   {
    "la": "quamquam",
    "info": "Subj.",
    "de": "obwohl"
   },
   {
    "la": "perīculum",
    "info": "perīculī n.",
    "de": "die Gefahr"
   },
   {
    "la": "vērus",
    "info": "-a, -um",
    "de": "wahr, richtig"
   },
   {
    "la": "sine",
    "info": "Präp. + Abl.",
    "de": "ohne"
   },
   {
    "la": "timor",
    "info": "timōris m.",
    "de": "die Furcht, die Angst"
   },
   {
    "la": "proximus",
    "info": "-a, -um",
    "de": "der nächste"
   },
   {
    "la": "porta",
    "info": "portae f.",
    "de": "das Tor"
   },
   {
    "la": "aperīre",
    "info": "aperiō, aperuī",
    "de": "öffnen"
   },
   {
    "la": "intereā",
    "info": "Adv.",
    "de": "inzwischen, in der Zwischenzeit"
   },
   {
    "la": "accēdere",
    "info": "accēdō, accessī",
    "de": "sich nähern, herbeikommen"
   },
   {
    "la": "tēctum",
    "info": "tēctī n.",
    "de": "das Haus, das Dach"
   }
  ]
 },
 {
  "id": "l12",
  "kurz": "L12",
  "titel": "Lektion 12: Aeneas flieht aus Troja",
  "vokabeln": [
   {
    "la": "diū",
    "info": "Adv.",
    "de": "lange"
   },
   {
    "la": "ubīque",
    "info": "Adv.",
    "de": "überall"
   },
   {
    "la": "prō",
    "info": "Präp. + Abl.",
    "de": "für"
   },
   {
    "la": "timēre",
    "info": "timeō, timuī",
    "de": "(sich) fürchten; (+ Akk.) Angst haben (vor); (+ prō) sich fürchten um, Angst haben um"
   },
   {
    "la": "adīre",
    "info": "adeō, adiī",
    "de": "an jdn. herangehen, sich jdm. nähern"
   },
   {
    "la": "perīre",
    "info": "pereō, periī",
    "de": "ums Leben kommen, sterben"
   },
   {
    "la": "pius",
    "info": "-a, -um",
    "de": "pflichtbewusst"
   },
   {
    "la": "currere",
    "info": "currō, cucurrī",
    "de": "laufen"
   },
   {
    "la": "penātēs",
    "info": "penātium m. Pl.",
    "de": "die Penaten"
   },
   {
    "la": "annus",
    "info": "annī m.",
    "de": "das Jahr"
   },
   {
    "la": "īnfīrmus",
    "info": "-a, -um",
    "de": "schwach, geschwächt"
   },
   {
    "la": "dextra",
    "info": "dextrae f.",
    "de": "die rechte Hand"
   },
   {
    "la": "capere",
    "info": "capiō, cēpī",
    "de": "fangen, ergreifen"
   },
   {
    "la": "ruīnae",
    "info": "ruīnārum f. Pl.",
    "de": "die Ruinen, die Trümmer"
   },
   {
    "la": "flamma",
    "info": "flammae f.",
    "de": "die Flamme"
   },
   {
    "la": "lītus",
    "info": "lītoris n.",
    "de": "die Küste, der Strand"
   },
   {
    "la": "iter",
    "info": "itineris n.",
    "de": "der Weg, der Marsch"
   },
   {
    "la": "respicere",
    "info": "respiciō, respexī",
    "de": "zurückblicken"
   },
   {
    "la": "oculus",
    "info": "oculī m.",
    "de": "das Auge"
   },
   {
    "la": "trādere",
    "info": "trādō, trādidī",
    "de": "übergeben, anvertrauen"
   },
   {
    "la": "nōmen",
    "info": "nōminis n.",
    "de": "der Name"
   },
   {
    "la": "dēspērāre",
    "info": "dēspērō",
    "de": "die Hoffnung aufgeben, verzweifeln"
   },
   {
    "la": "cum",
    "info": "Subj. + Perf.",
    "de": "als (plötzlich)"
   },
   {
    "la": "umbra",
    "info": "umbrae f.",
    "de": "der Schatten, das Schattenbild"
   },
   {
    "la": "fātum",
    "info": "fātī n.",
    "de": "das Schicksal, der Schicksalsspruch"
   },
   {
    "la": "patria",
    "info": "patriae f.",
    "de": "die Heimat"
   },
   {
    "la": "novus",
    "info": "-a, -um",
    "de": "neu"
   },
   {
    "la": "mūnus",
    "info": "mūneris n.",
    "de": "die Aufgabe"
   },
   {
    "la": "temptāre",
    "info": "temptō",
    "de": "versuchen"
   },
   {
    "la": "nāvis",
    "info": "nāvis f., Gen. Pl. nāvium",
    "de": "das Schiff"
   }
  ]
 },
 {
  "id": "l13",
  "kurz": "L13",
  "titel": "Lektion 13: Aeneas in Italien",
  "vokabeln": [
   {
    "la": "post",
    "info": "Präp. + Akk.",
    "de": "nach"
   },
   {
    "la": "error",
    "info": "errōris m.",
    "de": "die Irrfahrt"
   },
   {
    "la": "exīre",
    "info": "exeō, exiī",
    "de": "hinausgehen, herausgehen, verlassen"
   },
   {
    "la": "habitāre",
    "info": "habitō",
    "de": "wohnen, bewohnen"
   },
   {
    "la": "futūrus",
    "info": "-a, -um",
    "de": "zukünftig"
   },
   {
    "la": "voluntās",
    "info": "voluntātis f.",
    "de": "der Wille, der Wunsch"
   },
   {
    "la": "cōgnōscere",
    "info": "cōgnōscō, cōgnōvī",
    "de": "erfahren, erkennen"
   },
   {
    "la": "ipse",
    "info": "ipsa, ipsum Dem.-Pron.",
    "de": "selbst, persönlich, direkt, unmittelbar"
   },
   {
    "la": "cōnsistere",
    "info": "cōnsistō, cōnstitī",
    "de": "haltmachen, sich aufstellen"
   },
   {
    "la": "tempus",
    "info": "temporis n.",
    "de": "die Zeit, der Zeitpunkt"
   },
   {
    "la": "deinde",
    "info": "Adv.",
    "de": "hierauf, dann"
   },
   {
    "la": "prōvidēre",
    "info": "prōvideō, prōvīdī",
    "de": "voraussehen, vorhersehen"
   },
   {
    "la": "quandō?",
    "info": "Adv.",
    "de": "wann?"
   },
   {
    "la": "fīnis",
    "info": "fīnis m., Gen. Pl. fīnium",
    "de": "das Ende, das Ziel"
   },
   {
    "la": "tot",
    "info": "",
    "de": "so viele"
   },
   {
    "la": "cōnsīdere",
    "info": "cōnsīdō, cōnsēdī",
    "de": "sich hinsetzen, sich niederlassen"
   },
   {
    "la": "grātia",
    "info": "grātiae f.",
    "de": "der Dank"
   },
   {
    "la": "īnstituere",
    "info": "īnstituō, īnstituī",
    "de": "veranstalten, ausrichten; errichten"
   },
   {
    "la": "dēligere",
    "info": "dēligō, dēlēgī",
    "de": "auswählen"
   },
   {
    "la": "subīre",
    "info": "subeō, subiī",
    "de": "ertragen, auf sich nehmen"
   },
   {
    "la": "adīre",
    "info": "adeō, adiī",
    "de": "an jdn. herangehen, sich jdm. nähern; auf sich nehmen"
   },
   {
    "la": "terra",
    "info": "terrae f.",
    "de": "die Erde, das Land"
   },
   {
    "la": "in",
    "info": "Präp. + Akk.",
    "de": "in (... hinein); gegen; nach"
   },
   {
    "la": "mox",
    "info": "Adv.",
    "de": "bald"
   },
   {
    "la": "hostis",
    "info": "hostis m., Gen. Pl. hostium",
    "de": "der Feind"
   },
   {
    "la": "bellum",
    "info": "bellī n.",
    "de": "der Krieg"
   },
   {
    "la": "adesse",
    "info": "adsum, adfuī",
    "de": "da sein, anwesend sein; (+ Dat.) jdm. beistehen, helfen"
   },
   {
    "la": "cēdere",
    "info": "cēdō, cessī",
    "de": "gehen, (zurück)weichen; nachgeben"
   }
  ]
 },
 {
  "id": "l14",
  "kurz": "L14",
  "titel": "Lektion 14: Romulus und Remus",
  "vokabeln": [
   {
    "la": "condere",
    "info": "condō, condidī",
    "de": "gründen"
   },
   {
    "la": "parāre",
    "info": "parō",
    "de": "vorbereiten, zubereiten; (+ Inf.) sich vorbereiten, etwas zu tun"
   },
   {
    "la": "lupa",
    "info": "lupae f.",
    "de": "die Wölfin"
   },
   {
    "la": "pāstor",
    "info": "pāstōris m.",
    "de": "der Hirte"
   },
   {
    "la": "invenīre",
    "info": "inveniō, invēnī",
    "de": "finden"
   },
   {
    "la": "alere",
    "info": "alō, aluī",
    "de": "nähren, ernähren"
   },
   {
    "la": "uterque",
    "info": "",
    "de": "jeder von beiden"
   },
   {
    "la": "regere",
    "info": "regō, rēxī",
    "de": "lenken, herrschen"
   },
   {
    "la": "cōnsilium",
    "info": "cōnsiliī n.",
    "de": "der Rat, die Beratung; der Plan"
   },
   {
    "la": "sex",
    "info": "",
    "de": "sechs"
   },
   {
    "la": "avis",
    "info": "avis f., Gen. Pl. avium",
    "de": "der Vogel"
   },
   {
    "la": "rēgnum",
    "info": "rēgnī n.",
    "de": "die Herrschaft, das Königtum, das Königreich"
   },
   {
    "la": "duodecim",
    "info": "",
    "de": "zwölf"
   },
   {
    "la": "volāre",
    "info": "volō",
    "de": "eilen, fliegen"
   },
   {
    "la": "rīpa",
    "info": "rīpae f.",
    "de": "das Ufer"
   },
   {
    "la": "convenīre",
    "info": "conveniō, convēnī",
    "de": "zusammenkommen"
   },
   {
    "la": "habēre",
    "info": "habeō, habuī",
    "de": "haben, halten"
   },
   {
    "la": "rēx",
    "info": "rēgis m.",
    "de": "der König"
   },
   {
    "la": "contendere",
    "info": "contendō, contendī",
    "de": "behaupten"
   },
   {
    "la": "quod",
    "info": "Subj.",
    "de": "weil"
   },
   {
    "la": "anteā",
    "info": "Adv.",
    "de": "vorher, früher, zuvor"
   },
   {
    "la": "appellāre",
    "info": "appellō",
    "de": "ansprechen, (jdn. etwas) nennen"
   },
   {
    "la": "vix",
    "info": "Adv.",
    "de": "kaum"
   },
   {
    "la": "incipere",
    "info": "incipiō, coepī",
    "de": "anfangen, beginnen"
   },
   {
    "la": "mūrus",
    "info": "mūrī m.",
    "de": "die Mauer"
   },
   {
    "la": "īnstruere",
    "info": "īnstruō, īnstrūxī",
    "de": "anweisen, unterrichten; bauen"
   },
   {
    "la": "rīdēre",
    "info": "rīdeō, rīsī",
    "de": "lachen, (+ Akk.) jdn. auslachen"
   },
   {
    "la": "ō(h)!",
    "info": "",
    "de": "oh, ach"
   },
   {
    "la": "scelestus",
    "info": "-a, -um",
    "de": "verbrecherisch"
   },
   {
    "la": "caedere",
    "info": "caedō, cecīdī",
    "de": "töten, schlachten"
   },
   {
    "la": "caedēs",
    "info": "caedis f., Gen. Pl. caedium",
    "de": "die Ermordung, der Mord"
   },
   {
    "la": "occupāre",
    "info": "occupō",
    "de": "einnehmen, besetzen"
   }
  ]
 },
 {
  "id": "l15",
  "kurz": "L15",
  "titel": "Lektion 15: Bauern und Adlige",
  "vokabeln": [
   {
    "la": "rōstra",
    "info": "rōstrōrum n. Pl.",
    "de": "die Rednerbühne (auf dem Forum Romanum)"
   },
   {
    "la": "nōbilēs",
    "info": "nōbilium m. Pl.",
    "de": "die Adligen"
   },
   {
    "la": "cīvis",
    "info": "cīvis m., Gen. Pl. cīvium",
    "de": "der Bürger"
   },
   {
    "la": "ager",
    "info": "agrī m.",
    "de": "der Acker, das Feld"
   },
   {
    "la": "pellere",
    "info": "pellō, pepulī",
    "de": "vertreiben"
   },
   {
    "la": "probus",
    "info": "-a, -um",
    "de": "anständig, tüchtig, gut"
   },
   {
    "la": "labōrāre",
    "info": "labōrō",
    "de": "arbeiten; (+ Abl.) an etwas leiden"
   },
   {
    "la": "grātia",
    "info": "grātiae f.",
    "de": "der Dank; die Gunst, die Beliebtheit"
   },
   {
    "la": "populus",
    "info": "populī m.",
    "de": "das Volk"
   },
   {
    "la": "lapis",
    "info": "lapidis m.",
    "de": "der Stein"
   },
   {
    "la": "in",
    "info": "Präp. + Akk.",
    "de": "in (... hinein); gegen; nach; auf"
   },
   {
    "la": "iacere",
    "info": "iaciō, iēcī",
    "de": "werfen"
   },
   {
    "la": "auris",
    "info": "auris f., Gen. Pl. aurium",
    "de": "das Ohr"
   },
   {
    "la": "vincere",
    "info": "vincō, vīcī",
    "de": "siegen, besiegen"
   },
   {
    "la": "glōria",
    "info": "glōriae f.",
    "de": "die Ehre, der Ruhm"
   },
   {
    "la": "vērō",
    "info": "Adv.",
    "de": "wirklich, tatsächlich, aber"
   },
   {
    "la": "sēdēs",
    "info": "sēdis f.",
    "de": "der Wohnsitz"
   },
   {
    "la": "lūxuria",
    "info": "lūxuriae f.",
    "de": "die Genusssucht"
   },
   {
    "la": "avāritia",
    "info": "avāritiae f.",
    "de": "die Habgier, der Geiz"
   },
   {
    "la": "quamdiū?",
    "info": "",
    "de": "wie lange?"
   },
   {
    "la": "opprimere",
    "info": "opprimō, oppressī",
    "de": "unterdrücken"
   },
   {
    "la": "lēx",
    "info": "lēgis f.",
    "de": "das Gesetz"
   },
   {
    "la": "mūtāre",
    "info": "mūtō",
    "de": "verändern, (ver)wandeln"
   }
  ]
 },
 {
  "id": "l16",
  "kurz": "L16",
  "titel": "Lektion 16: Römische exempla",
  "vokabeln": [
   {
    "la": "ārdēre",
    "info": "ārdeō, ārsī, –",
    "de": "brennen"
   },
   {
    "la": "obses",
    "info": "obsidis m., f.",
    "de": "die Geisel"
   },
   {
    "la": "nōnnūllī",
    "info": "-ae, -a Pl.",
    "de": "einige, manche"
   },
   {
    "la": "castra",
    "info": "castrōrum n. Pl.",
    "de": "das Lager, das Kriegslager"
   },
   {
    "la": "flūmen",
    "info": "flūminis n.",
    "de": "der Fluss"
   },
   {
    "la": "tēlum",
    "info": "tēlī n.",
    "de": "das Geschoss, das Wurfgeschoss"
   },
   {
    "la": "iactāre",
    "info": "iactō, iactāvī, iactātum",
    "de": "werfen, schleudern"
   },
   {
    "la": "neque",
    "info": "Konj.",
    "de": "und nicht, aber nicht"
   },
   {
    "la": "vulnus",
    "info": "vulneris n.",
    "de": "die Wunde"
   },
   {
    "la": "recipere",
    "info": "recipiō, recēpī, receptum",
    "de": "zurückziehen, aufnehmen"
   },
   {
    "la": "sollicitāre",
    "info": "sollicitō, sollicitāvī, sollicitātum",
    "de": "beunruhigen, erregen"
   },
   {
    "la": "foedus",
    "info": "foederis n.",
    "de": "der Vertrag, der Friedensvertrag, das Bündnis"
   },
   {
    "la": "quī",
    "info": "quae, quod Rel.-Pron.",
    "de": "der, die, das; welcher, welche, welches"
   },
   {
    "la": "vocāre",
    "info": "vocō, vocāvī, vocātum",
    "de": "rufen"
   },
   {
    "la": "explēre",
    "info": "expleō, explēvī, explētum",
    "de": "erfüllen"
   },
   {
    "la": "reprehendere",
    "info": "reprehendō, reprehendī, reprehēnsum",
    "de": "tadeln"
   },
   {
    "la": "pūnīre",
    "info": "pūniō, pūnīvī, pūnītum",
    "de": "bestrafen"
   },
   {
    "la": "nūntius",
    "info": "nūntiī m.",
    "de": "der Bote"
   },
   {
    "la": "iubēre",
    "info": "iubeō, iussī, iussum",
    "de": "befehlen"
   },
   {
    "la": "repetere",
    "info": "repetō, repetīvī, repetītum",
    "de": "zurückverlangen"
   },
   {
    "la": "sī",
    "info": "Subj.",
    "de": "wenn"
   },
   {
    "la": "rumpere",
    "info": "rumpō, rūpī, ruptum",
    "de": "brechen, zerbrechen"
   },
   {
    "la": "aliter",
    "info": "Adv.",
    "de": "sonst, andernfalls"
   },
   {
    "la": "apud",
    "info": "Präp. + Akk.",
    "de": "bei"
   },
   {
    "la": "reddere",
    "info": "reddō, reddidī, redditum",
    "de": "zurückgeben"
   },
   {
    "la": "lībertās",
    "info": "lībertātis f.",
    "de": "die Freiheit"
   },
   {
    "la": "remittere",
    "info": "remittō, remīsī, remissum",
    "de": "zurückschicken"
   },
   {
    "la": "virtūs",
    "info": "virtūtis f.",
    "de": "die Tapferkeit, die Tugend"
   },
   {
    "la": "is",
    "info": "ea, id Dem.-Pron./Pers.-Pron.",
    "de": "dieser, diese, dieses; er, sie, es; (+ quī, quae, quod) der(jenige), der"
   },
   {
    "la": "redūcere",
    "info": "redūcō, redūxī, reductum",
    "de": "zurückführen, hinbringen"
   },
   {
    "la": "facinus",
    "info": "facinoris n.",
    "de": "die Handlung, die Tat"
   },
   {
    "la": "laudāre",
    "info": "laudō, laudāvī, laudātum",
    "de": "loben"
   },
   {
    "la": "ob",
    "info": "Präp. + Akk.",
    "de": "wegen"
   },
   {
    "la": "honor",
    "info": "honōris m.",
    "de": "die Ehre"
   },
   {
    "la": "afficere",
    "info": "afficiō, affēcī, affectum + Abl.",
    "de": "mit etw. versehen"
   },
   {
    "la": "pōnere",
    "info": "pōnō, posuī, positum",
    "de": "stellen, aufstellen, setzen"
   },
   {
    "la": "trādere",
    "info": "trādō, trādidī, trāditum",
    "de": "übergeben, anvertrauen, überliefern"
   }
  ]
 },
 {
  "id": "l17",
  "kurz": "L17",
  "titel": "Lektion 17: Geben und Nehmen: Politik in Rom",
  "vokabeln": [
   {
    "la": "gravis",
    "info": "gravis m., gravis f., grave n.",
    "de": "schwer, charakterfest, ernst"
   },
   {
    "la": "comes",
    "info": "comitis m.",
    "de": "der Begleiter"
   },
   {
    "la": "prōvincia",
    "info": "prōvinciae f.",
    "de": "die Provinz"
   },
   {
    "la": "grandis",
    "info": "grande",
    "de": "groß, bedeutend"
   },
   {
    "la": "mōs",
    "info": "mōris m.",
    "de": "die Sitte, der Brauch"
   },
   {
    "la": "illūstris",
    "info": "illūstre",
    "de": "bekannt, berühmt"
   },
   {
    "la": "cōgnōscere",
    "info": "cōgnōscō, cōgnōvī, cōgnitum",
    "de": "erfahren, erkennen; kennenlernen"
   },
   {
    "la": "varius",
    "info": "-a, -um",
    "de": "verschieden, verschiedenartig"
   },
   {
    "la": "dīvidere",
    "info": "dīvidō, dīvīsī, dīvīsum",
    "de": "teilen, unterteilen"
   },
   {
    "la": "omnis",
    "info": "omne",
    "de": "jeder, ganz (Sg.); alle (Pl.)"
   },
   {
    "la": "singulāris",
    "info": "singulāre",
    "de": "einzigartig"
   },
   {
    "la": "velut",
    "info": "",
    "de": "wie zum Beispiel"
   },
   {
    "la": "vās",
    "info": "vāsis n.",
    "de": "das Gefäß"
   },
   {
    "la": "praebēre",
    "info": "praebeō, praebuī, praebitum",
    "de": "bieten, gewähren, anbieten"
   },
   {
    "la": "ubi",
    "info": "Subj.",
    "de": "als, sobald"
   },
   {
    "la": "rēgius",
    "info": "-a, -um",
    "de": "königlich"
   },
   {
    "la": "audāx",
    "info": "Gen. audācis",
    "de": "wagemutig, frech"
   },
   {
    "la": "audēre",
    "info": "audeō",
    "de": "wagen"
   },
   {
    "la": "agere",
    "info": "agō, ēgī, āctum",
    "de": "tun, handeln"
   },
   {
    "la": "alius",
    "info": "alia, aliud, Gen. alterīus, Dat. aliī",
    "de": "ein anderer"
   },
   {
    "la": "modus",
    "info": "modī m.",
    "de": "die Art, die Weise"
   },
   {
    "la": "mittere",
    "info": "mittō, mīsī, missum",
    "de": "schicken, wegschicken"
   },
   {
    "la": "fēlīx",
    "info": "Gen. fēlīcis",
    "de": "glücklich"
   },
   {
    "la": "ingēns",
    "info": "Gen. ingentis",
    "de": "ungeheuer groß"
   },
   {
    "la": "celer",
    "info": "celeris, celere",
    "de": "schnell"
   },
   {
    "la": "ācer",
    "info": "ācris, ācre",
    "de": "energisch, heftig, scharf"
   },
   {
    "la": "sibi",
    "info": "Dat.",
    "de": "sich"
   },
   {
    "la": "parāre",
    "info": "parō",
    "de": "vorbereiten, zubereiten; (+ Inf.) sich vorbereiten, etwas zu tun; verschaffen"
   }
  ]
 },
 {
  "id": "l18",
  "kurz": "L18",
  "titel": "Lektion 18: Ein VIP der Antike: Caesar",
  "vokabeln": [
   {
    "la": "nāvigāre",
    "info": "nāvigō",
    "de": "segeln"
   },
   {
    "la": "pīrāta",
    "info": "pīrātae m.",
    "de": "der Seeräuber, der Pirat"
   },
   {
    "la": "capere",
    "info": "capiō, cēpī, captum",
    "de": "fangen, ergreifen; einnehmen; gefangen nehmen"
   },
   {
    "la": "brevis",
    "info": "breve",
    "de": "kurz"
   },
   {
    "la": "dux",
    "info": "ducis m.",
    "de": "der Anführer"
   },
   {
    "la": "nōbilis",
    "info": "nōbile",
    "de": "adlig, vornehm"
   },
   {
    "la": "dīves",
    "info": "Gen. dīvitis, Abl. Sg. -e, Nom. Pl. n. -a, Gen. Pl. -um",
    "de": "reich"
   },
   {
    "la": "solvere",
    "info": "solvō, solvī, solūtum",
    "de": "zahlen, bezahlen"
   },
   {
    "la": "vīgintī",
    "info": "",
    "de": "zwanzig"
   },
   {
    "la": "nūllus",
    "info": "-a, -um, Gen. nūllīus, Dat. nūllī",
    "de": "keiner"
   },
   {
    "la": "terrēre",
    "info": "terreō, terruī, territum",
    "de": "jdn. erschrecken"
   },
   {
    "la": "tantum",
    "info": "Adv.",
    "de": "nur"
   },
   {
    "la": "poscere",
    "info": "poscō, poposcī, –",
    "de": "fordern"
   },
   {
    "la": "quīnquāgintā",
    "info": "",
    "de": "fünfzig"
   },
   {
    "la": "propinquus",
    "info": "-a, -um",
    "de": "nahe, benachbart"
   },
   {
    "la": "colligere",
    "info": "colligō, collēgī, collēctum",
    "de": "sammeln"
   },
   {
    "la": "sē gerere",
    "info": "gerō, gessī, gestum",
    "de": "sich verhalten"
   },
   {
    "la": "cum",
    "info": "Subj. + Impf.",
    "de": "(jedes Mal) wenn"
   },
   {
    "la": "dormīre",
    "info": "dormiō",
    "de": "schlafen"
   },
   {
    "la": "carmen",
    "info": "carminis n.",
    "de": "das Gedicht, das Lied"
   },
   {
    "la": "recitāre",
    "info": "recitō",
    "de": "vorlesen"
   },
   {
    "la": "laus",
    "info": "laudis f.",
    "de": "das Lob"
   },
   {
    "la": "audācia",
    "info": "audāciae f.",
    "de": "die Frechheit, der Mut"
   },
   {
    "la": "perturbāre",
    "info": "perturbō",
    "de": "verwirren, in Unruhe versetzen"
   },
   {
    "la": "captīvus",
    "info": "captīvī m.",
    "de": "der Gefangene"
   },
   {
    "la": "an?",
    "info": "",
    "de": "oder (etwa)?"
   },
   {
    "la": "supplicium",
    "info": "suppliciī n.",
    "de": "die Todesstrafe"
   },
   {
    "la": "redīre",
    "info": "redeō, rediī, reditum",
    "de": "zurückkehren, zurückgehen"
   },
   {
    "la": "expōnere",
    "info": "expōnō, exposuī, expositum",
    "de": "aussetzen"
   },
   {
    "la": "īnstāre",
    "info": "īnstō, īnstitī, –",
    "de": "bevorstehen, drohen; verfolgen"
   },
   {
    "la": "carcer",
    "info": "carceris m.",
    "de": "das Gefängnis"
   },
   {
    "la": "amor",
    "info": "amōris m.",
    "de": "die Liebe"
   },
   {
    "la": "terror",
    "info": "terrōris m.",
    "de": "der Schrecken"
   }
  ]
 },
 {
  "id": "l19",
  "kurz": "L19",
  "titel": "Lektion 19: Cicero und die Republik",
  "vokabeln": [
   {
    "la": "īgnōrāre",
    "info": "īgnōrō",
    "de": "nicht kennen, nicht wissen"
   },
   {
    "la": "et / et … et",
    "info": "Konj.",
    "de": "und / sowohl … als auch"
   },
   {
    "la": "patrēs cōnscrīptī",
    "info": "patrum cōnscrīptōrum m. Pl.",
    "de": "die Senatoren"
   },
   {
    "la": "coniūrātiō",
    "info": "coniūrātiōnis f.",
    "de": "die Verschwörung"
   },
   {
    "la": "iste",
    "info": "ista, istud Dem.-Pron.",
    "de": "dieser da, diese da, dieses da"
   },
   {
    "la": "immō",
    "info": "Adv.",
    "de": "vielmehr, ja sogar"
   },
   {
    "la": "contemnere",
    "info": "contemnō, contempsī, contemptum",
    "de": "verachten"
   },
   {
    "la": "interesse",
    "info": "intersum, interfuī, –",
    "de": "sich dazwischen befinden; (+ Dat.) an etw. teilnehmen"
   },
   {
    "la": "nostrum",
    "info": "Gen. von nōs",
    "de": "von uns"
   },
   {
    "la": "nōndum",
    "info": "Adv.",
    "de": "noch nicht"
   },
   {
    "la": "dēligere",
    "info": "dēligō, dēlēgī, dēlēctum",
    "de": "auswählen"
   },
   {
    "la": "patēre / patet",
    "info": "pateō, patuī, – / + AcI",
    "de": "offensichtlich sein, offen stehen / es ist offensichtlich, dass …"
   },
   {
    "la": "satis / satis est",
    "info": "Adv. / + AcI",
    "de": "genug / es ist genug, dass …"
   },
   {
    "la": "etsī",
    "info": "Subj.",
    "de": "auch wenn"
   },
   {
    "la": "latēre",
    "info": "lateō, latuī, –",
    "de": "verborgen sein, versteckt sein"
   },
   {
    "la": "vestrum",
    "info": "Gen. von vōs",
    "de": "von euch"
   },
   {
    "la": "salvus",
    "info": "-a, -um",
    "de": "gesund, wohlbehalten"
   },
   {
    "la": "nēmō",
    "info": "Gen. nūllīus, Dat. nēminī, Akk. nēminem, Abl. nūllō",
    "de": "niemand"
   },
   {
    "la": "dēsinere",
    "info": "dēsinō, dēsiī, dēsitum",
    "de": "aufhören"
   },
   {
    "la": "quamdiū",
    "info": "Subj.",
    "de": "so lange (wie)"
   },
   {
    "la": "Rōmae",
    "info": "Rōmae f.",
    "de": "in Rom"
   },
   {
    "la": "pars",
    "info": "partis f.",
    "de": "der Teil"
   },
   {
    "la": "incendere",
    "info": "incendō, incendī, incēnsum",
    "de": "in Brand stecken, entflammen"
   },
   {
    "la": "proinde",
    "info": "Adv.",
    "de": "also, deswegen"
   },
   {
    "la": "excēdere",
    "info": "excēdō, excessī, excessum",
    "de": "hinausgehen, sich entfernen"
   },
   {
    "la": "ūnā",
    "info": "Adv.",
    "de": "zusammen"
   },
   {
    "la": "ōrātiō",
    "info": "ōrātiōnis f.",
    "de": "die Rede"
   },
   {
    "la": "aeternus",
    "info": "-a, -um",
    "de": "ewig"
   }
  ]
 },
 {
  "id": "l20",
  "kurz": "L20",
  "titel": "Lektion 20: Götter und Helden",
  "vokabeln": [
   {
    "la": "vīvere",
    "info": "vīvō, vīxī, –",
    "de": "leben"
   },
   {
    "la": "iter",
    "info": "itineris n.",
    "de": "der Weg, der Marsch, die Fahrt"
   },
   {
    "la": "cōnstituere",
    "info": "cōnstituō, cōnstituī, cōnstitūtum",
    "de": "beschließen"
   },
   {
    "la": "ōrnāre",
    "info": "ōrnō",
    "de": "ausrüsten"
   },
   {
    "la": "docēre",
    "info": "doceō, docuī, doctum",
    "de": "unterrichten, lehren"
   },
   {
    "la": "imprīmīs",
    "info": "Adv.",
    "de": "vor allem, besonders"
   },
   {
    "la": "īnsula",
    "info": "īnsulae f.",
    "de": "die Insel"
   },
   {
    "la": "situs",
    "info": "-a, -um",
    "de": "befindlich, gelegen"
   },
   {
    "la": "prope",
    "info": "Präp. + Akk.",
    "de": "nahe bei; in die Nähe (von)"
   },
   {
    "la": "dulcis",
    "info": "dulce",
    "de": "süß, angenehm"
   },
   {
    "la": "cōgere",
    "info": "cōgō, coēgī, coāctum + Akk. + Inf.",
    "de": "jdn. zwingen, etw. zu tun"
   },
   {
    "la": "numquam",
    "info": "Adv.",
    "de": "niemals"
   },
   {
    "la": "accidere",
    "info": "accidō, accidī, –",
    "de": "geschehen, zustoßen"
   },
   {
    "la": "memoria",
    "info": "memoriae f.",
    "de": "das Gedächtnis, die Erinnerung"
   },
   {
    "la": "unda",
    "info": "undae f.",
    "de": "die Welle, die Flut"
   },
   {
    "la": "āmittere",
    "info": "āmittō, āmīsī, āmissum",
    "de": "verlieren"
   },
   {
    "la": "monēre",
    "info": "moneō, monuī, monitum",
    "de": "ermahnen, mahnen; warnen"
   },
   {
    "la": "solvere",
    "info": "solvō, solvī, solūtum",
    "de": "zahlen, bezahlen, lösen, losbinden"
   },
   {
    "la": "postquam",
    "info": "Subj. + Perf.",
    "de": "nachdem"
   },
   {
    "la": "praeter",
    "info": "Präp. + Akk.",
    "de": "an … vorbei"
   },
   {
    "la": "dum",
    "info": "Subj. + Präs.",
    "de": "während"
   },
   {
    "la": "frūstrā",
    "info": "Adv.",
    "de": "vergeblich, umsonst"
   },
   {
    "la": "vinculum",
    "info": "vinculī n.",
    "de": "die Fessel"
   },
   {
    "la": "neglegere",
    "info": "neglegō, neglēxī, neglēctum",
    "de": "vernachlässigen, nicht beachten"
   },
   {
    "la": "effugere",
    "info": "effugiō, effūgī, –",
    "de": "entfliehen, entkommen"
   }
  ]
 },
 {
  "id": "l21",
  "kurz": "L21",
  "titel": "Lektion 21: Orpheus und Eurydike",
  "vokabeln": [
   {
    "la": "diēs",
    "info": "diēī m.",
    "de": "der Tag"
   },
   {
    "la": "rēs",
    "info": "reī f.",
    "de": "die Sache, der Vorfall"
   },
   {
    "la": "nōn modo … sed etiam",
    "info": "",
    "de": "nicht nur … sondern auch"
   },
   {
    "la": "bēstia",
    "info": "bēstiae f.",
    "de": "das (wilde) Tier"
   },
   {
    "la": "nūptiae",
    "info": "nūptiārum f. Pl.",
    "de": "die Hochzeit"
   },
   {
    "la": "pēs",
    "info": "pedis m.",
    "de": "der Fuß; der Fuß als Längenmaß (ca. 30 cm)"
   },
   {
    "la": "perniciēs",
    "info": "perniciēī f.",
    "de": "das Verderben"
   },
   {
    "la": "flēre",
    "info": "fleō, flēvī, flētum",
    "de": "(be)weinen"
   },
   {
    "la": "plēnus",
    "info": "-a, -um + Gen.",
    "de": "voll"
   },
   {
    "la": "dolor",
    "info": "dolōris m.",
    "de": "der Schmerz"
   },
   {
    "la": "commovēre",
    "info": "commoveō, commōvī, commōtum",
    "de": "bewegen, veranlassen; (jdn.) rühren"
   },
   {
    "la": "rēgīna",
    "info": "rēgīnae f.",
    "de": "die Königin"
   },
   {
    "la": "pergere",
    "info": "pergō, perrēxī, perrēctum",
    "de": "etw. weiter tun, fortsetzen"
   },
   {
    "la": "dēmum",
    "info": "Adv.",
    "de": "endlich"
   },
   {
    "la": "pervenīre",
    "info": "perveniō, pervēnī, perventum",
    "de": "gelangen"
   },
   {
    "la": "spēs",
    "info": "speī f.",
    "de": "die Hoffnung"
   },
   {
    "la": "fidēs",
    "info": "fideī f.",
    "de": "der Schutz, der Beistand"
   },
   {
    "la": "ōrāre",
    "info": "ōrō",
    "de": "(er)bitten"
   },
   {
    "la": "quaesō",
    "info": "",
    "de": "(ich) bitte!"
   },
   {
    "la": "salūs",
    "info": "salūtis f.",
    "de": "das Wohlergehen"
   },
   {
    "la": "mandāre",
    "info": "mandō",
    "de": "übergeben"
   },
   {
    "la": "turba",
    "info": "turbae f.",
    "de": "die Menge"
   },
   {
    "la": "optāre",
    "info": "optō",
    "de": "wünschen"
   },
   {
    "la": "lūx",
    "info": "lūcis f.",
    "de": "das Licht, das Tageslicht"
   },
   {
    "la": "animus",
    "info": "animī m.",
    "de": "der Geist, das Gemüt, das Herz, der Mut"
   },
   {
    "la": "abesse",
    "info": "absum, āfuī, –",
    "de": "weg sein, entfernt sein"
   },
   {
    "la": "dēsīderium",
    "info": "dēsīderiī n.",
    "de": "die Sehnsucht"
   },
   {
    "la": "superāre",
    "info": "superō",
    "de": "überwältigen, besiegen"
   },
   {
    "la": "ē, ex",
    "info": "Präp. + Abl.",
    "de": "aus (... heraus), von, seit"
   }
  ]
 }
];
