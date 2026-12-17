/** Each group keeps the existing calculation functions and one canonical URL. */
export type CalculatorGroup = {
  slug: string;
  title: string;
  description: string;
  members: readonly string[];
};

export const calculatorGroups: readonly CalculatorGroup[] = [
  {
    "slug": "prosent",
    "title": "Prosentkalkulator",
    "description": "Regn ut prosent av tall, andel, rabatt, påslag, prosentvis endring, prosentpoeng og flere endringer etter hverandre.",
    "members": [
      "prosent",
      "prosent-av-tall",
      "prosentvis-endring",
      "prosentpoeng",
      "compound-prosent"
    ]
  },
  {
    "slug": "lanekalkulator",
    "title": "Lånekalkulator",
    "description": "Beregn terminbeløp, serielån, annuitetslån, effektiv rente, ekstra innbetaling og tid til gjeldfri.",
    "members": [
      "lanekalkulator",
      "serielan",
      "annuitet-vs-serie",
      "effektiv-rente",
      "ekstra-innbetaling-lan",
      "nedbetaling-gjeld"
    ]
  },
  {
    "slug": "egenkapital-bolig",
    "title": "Boligkjøpskalkulator",
    "description": "Beregn egenkapital, låneramme og pris per kvadratmeter.",
    "members": [
      "egenkapital-bolig",
      "laneramme",
      "pris-per-kvm"
    ]
  },
  {
    "slug": "rentes-rente",
    "title": "Sparekalkulator",
    "description": "Beregn rentes rente, tid til sparemål og hvor lang tid det tar å doble pengene.",
    "members": [
      "rentes-rente",
      "million-sparing",
      "regel-72"
    ]
  },
  {
    "slug": "lonn-omregning",
    "title": "Lønnskalkulator",
    "description": "Regn om årslønn, månedslønn og timelønn, beregn utbetalt lønn og lønnsøkning.",
    "members": [
      "lonn-omregning",
      "brutto-netto",
      "lonnsokning"
    ]
  },
  {
    "slug": "pe-ratio",
    "title": "Aksjeverdsettelse",
    "description": "Beregn P/E, EPS, P/B, PEG, markedsverdi, enterprise value og EV/EBITDA.",
    "members": [
      "pe-ratio",
      "eps",
      "pb-ratio",
      "peg-ratio",
      "markedsverdi",
      "enterprise-value",
      "ev-ebitda"
    ]
  },
  {
    "slug": "utbytteavkastning",
    "title": "Utbyttekalkulator",
    "description": "Beregn utbytteinntekt, direkteavkastning og utbetalingsgrad.",
    "members": [
      "utbytteavkastning",
      "utbytteinntekt",
      "utbetalingsgrad"
    ]
  },
  {
    "slug": "roe",
    "title": "Finansielle nøkkeltall",
    "description": "Beregn egenkapitalavkastning, gearing og netto gjeld i forhold til EBITDA.",
    "members": [
      "roe",
      "gearing",
      "net-debt-ebitda"
    ]
  },
  {
    "slug": "totalavkastning-aksje",
    "title": "Avkastningskalkulator",
    "description": "Beregn avkastning, gevinst og gjennomsnittlig årlig vekst (CAGR) for investeringer og aksjer.",
    "members": [
      "totalavkastning-aksje",
      "avkastning",
      "cagr",
      "cagr-aksje"
    ]
  },
  {
    "slug": "snittkurs-aksje",
    "title": "Aksjehandelskalkulator",
    "description": "Beregn gjennomsnittlig kjøpskurs og hvilken kurs som dekker kurtasjen.",
    "members": [
      "snittkurs-aksje",
      "break-even-kurtasje"
    ]
  },
  {
    "slug": "odds-kalkulator",
    "title": "Odds og sannsynlighet",
    "description": "Beregn odds, implisitt sannsynlighet, forventet verdi og Kelly-innsats.",
    "members": [
      "odds-kalkulator",
      "verdibett",
      "bankroll-kelly"
    ]
  },
  {
    "slug": "areal",
    "title": "Geometrikalkulator",
    "description": "Beregn areal, omkrets, volum, kulevolum, sirkelbue og trekantareal med Herons formel.",
    "members": [
      "areal",
      "omkrets",
      "volum",
      "volum-kule",
      "sirkelbue",
      "heron"
    ]
  },
  {
    "slug": "pythagoras",
    "title": "Trekant og trigonometri",
    "description": "Finn sider og vinkler i trekanter med Pytagoras, vinkelsum og trigonometri.",
    "members": [
      "pythagoras",
      "trekant-vinkler",
      "trigonometri"
    ]
  },
  {
    "slug": "andregrad",
    "title": "Ligningskalkulator",
    "description": "Løs førstegradsligninger og andregradsligninger.",
    "members": [
      "andregrad",
      "forstegard"
    ]
  },
  {
    "slug": "potens-rot",
    "title": "Potenser, røtter og logaritmer",
    "description": "Regn ut potenser, røtter og logaritmer.",
    "members": [
      "potens-rot",
      "logaritme"
    ]
  },
  {
    "slug": "sff-mfm",
    "title": "Heltall og faktorisering",
    "description": "Finn største felles faktor, minste felles multiplum og primtallsfaktorer.",
    "members": [
      "sff-mfm",
      "primtallsfaktorisering"
    ]
  },
  {
    "slug": "stigningstall",
    "title": "Koordinatgeometri",
    "description": "Finn stigningstall, avstand mellom punkter og regn med vektorer.",
    "members": [
      "stigningstall",
      "avstand-punkt",
      "vektor-2d"
    ]
  },
  {
    "slug": "gjennomsnitt",
    "title": "Statistikkalkulator",
    "description": "Beregn gjennomsnitt, median, percentil, sum, standardavvik og beskrivende statistikk.",
    "members": [
      "gjennomsnitt",
      "deskriptiv-statistikk",
      "standardavvik",
      "median-percentil",
      "relativ-frekvens"
    ]
  },
  {
    "slug": "z-verdi",
    "title": "Normalfordeling og estimering",
    "description": "Beregn z-verdi, normalfordeling, konfidensintervall og utvalgsstørrelse.",
    "members": [
      "z-verdi",
      "normalfordeling",
      "konfidensintervall",
      "utvalgsstorrelse"
    ]
  },
  {
    "slug": "sannsynlighet-enkel",
    "title": "Sannsynlighetskalkulator",
    "description": "Beregn enkel sannsynlighet, binomialsannsynlighet, Bayes, fakultet og kombinatorikk.",
    "members": [
      "sannsynlighet-enkel",
      "binomialsannsynlighet",
      "bayes-enkel",
      "kombinatorikk",
      "fakultet"
    ]
  },
  {
    "slug": "korrelasjon",
    "title": "Korrelasjon og regresjon",
    "description": "Beregn korrelasjon og lineær regresjon.",
    "members": [
      "korrelasjon",
      "lineaer-regresjon"
    ]
  },
  {
    "slug": "lengde",
    "title": "Enhetskalkulator",
    "description": "Konverter lengde, masse, temperatur, volum, areal, hastighet, data, tid, vinkler, trykk og energi.",
    "members": [
      "lengde",
      "vekt",
      "temperatur",
      "volum-enheter",
      "areal-enheter",
      "hastighet-enheter",
      "data-enheter",
      "tid-enheter",
      "grader-radianer",
      "trykk-enheter",
      "energi-enheter"
    ]
  },
  {
    "slug": "karakterkalkulator",
    "title": "Karakterkalkulator",
    "description": "Beregn karaktersnitt, vektet snitt, karakterpoeng, karakterbehov, prosent til karakter og eksamen.",
    "members": [
      "karakterkalkulator",
      "karakterbehov",
      "prosent-karakter",
      "eksamen-standpunkt",
      "karakterskala",
      "karakterpoeng",
      "vekttall-snitt"
    ]
  },
  {
    "slug": "studiebelastning",
    "title": "Studie- og lesekalkulator",
    "description": "Beregn studiebelastning, studiepoeng i timer, lesetid og tid til pensum.",
    "members": [
      "studiebelastning",
      "studiepoeng-timer",
      "lesetid",
      "pensum-timer"
    ]
  },
  {
    "slug": "km-t-min-km",
    "title": "Løpekalkulator",
    "description": "Beregn fart, tempo, sluttid, rundetid, måltempo, splittider, banerunder og negativ splitt.",
    "members": [
      "km-t-min-km",
      "rundetid-400m",
      "maltempo",
      "sluttid-loping",
      "split-tider",
      "banerunder",
      "negativ-split"
    ]
  },
  {
    "slug": "predikert-lopsid",
    "title": "Løpsform og prestasjon",
    "description": "Beregn forventet løpstid, treningsfart, Cooper-test, VO2max og kritisk hastighet.",
    "members": [
      "predikert-lopsid",
      "treningstempo",
      "cooper-test",
      "vo2max",
      "kritisk-hastighet"
    ]
  },
  {
    "slug": "intervallokt",
    "title": "Løpetreningskalkulator",
    "description": "Planlegg intervalløkter, ukentlig opptrapping og regn ut kadens og steglengde.",
    "members": [
      "intervallokt",
      "opptrapping-loping",
      "kadens-steglengde"
    ]
  },
  {
    "slug": "makspuls",
    "title": "Pulskalkulator",
    "description": "Beregn estimert makspuls og treningssoner.",
    "members": [
      "makspuls",
      "pulssoner-sport"
    ]
  },
  {
    "slug": "enrm",
    "title": "Styrketreningskalkulator",
    "description": "Beregn estimert maksløft, treningsvolum, skivevekter, DOTS, progresjon og hviletid.",
    "members": [
      "enrm",
      "treningsvolum",
      "skivekalkulator",
      "dots-styrkeloft",
      "progresjon-styrke",
      "hviletid-sett"
    ]
  },
  {
    "slug": "watt-per-kg",
    "title": "Sykkelkalkulator",
    "description": "Beregn watt per kilo, FTP-soner og sykkelkadens.",
    "members": [
      "watt-per-kg",
      "ftp-soner",
      "sykkel-kadens"
    ]
  },
  {
    "slug": "bmi",
    "title": "Kroppsmål og BMI",
    "description": "Beregn BMI, New BMI, midje-høyde-forhold, kroppsoverflate og kroppsfett.",
    "members": [
      "bmi",
      "new-bmi",
      "midje-hoyde",
      "kroppsoverflate",
      "kroppsfett-navy"
    ]
  },
  {
    "slug": "kaloribehov",
    "title": "Energibehov og aktivitet",
    "description": "Beregn energibehov, kaloriforbruk ved løping og MET-basert energiforbruk.",
    "members": [
      "kaloribehov",
      "kalorier-loping",
      "met-kalorier"
    ]
  },
  {
    "slug": "carbs-kalkulator",
    "title": "Sportsernæringskalkulator",
    "description": "Beregn karbohydrater til trening og blanding av sportsdrikk.",
    "members": [
      "carbs-kalkulator",
      "sportsdrikk-sukker"
    ]
  },
  {
    "slug": "terminkalkulator",
    "title": "Graviditetskalkulator",
    "description": "Beregn estimert termin og graviditetsuke.",
    "members": [
      "terminkalkulator",
      "graviditetsuke"
    ]
  },
  {
    "slug": "sovnbehov",
    "title": "Søvnkalkulator",
    "description": "Beregn søvnbehov og tidspunkt for søvn.",
    "members": [
      "sovnbehov",
      "sovn"
    ]
  },
  {
    "slug": "stromkostnad",
    "title": "Strømkalkulator",
    "description": "Beregn strømkostnad, nettleie og kostnad ved bruk av vaskemaskin.",
    "members": [
      "stromkostnad",
      "nettleie",
      "vaskemaskin-kostnad"
    ]
  },
  {
    "slug": "drivstoff",
    "title": "Reisekalkulator",
    "description": "Beregn drivstoffkostnad, reisetid og bompenger.",
    "members": [
      "drivstoff",
      "reisetid",
      "bompenger-reise"
    ]
  },
  {
    "slug": "alder",
    "title": "Dato- og alderskalkulator",
    "description": "Beregn alder, dager mellom datoer, dato etter et antall dager og ukenummer.",
    "members": [
      "alder",
      "dager-mellom",
      "dato-pluss",
      "ukenummer"
    ]
  },
  {
    "slug": "oppskrift",
    "title": "Oppskriftskalkulator",
    "description": "Skaler oppskrifter, porsjoner og kjøkkenmål.",
    "members": [
      "oppskrift",
      "gjester",
      "kokkemal"
    ]
  },
  {
    "slug": "bakerprosent",
    "title": "Bakekalkulator",
    "description": "Beregn bakerprosent, gjærmengde og hevetid.",
    "members": [
      "bakerprosent",
      "gjaer",
      "hevetid"
    ]
  },
  {
    "slug": "steketid",
    "title": "Matlagingskalkulator",
    "description": "Beregn steketid, ovnstemperatur, pasta og ris, eggvekt og marineringstid.",
    "members": [
      "steketid",
      "ovn-temperatur",
      "pasta-ris",
      "egg-vekt",
      "marinering-tid"
    ]
  },
  {
    "slug": "saltlake",
    "title": "Blandingskalkulator for mat",
    "description": "Beregn saltlake og sukkerlake.",
    "members": [
      "saltlake",
      "sukker-sirup"
    ]
  },
  {
    "slug": "maling",
    "title": "Vegg- og overflatekalkulator",
    "description": "Beregn materialbehov til maling, tapet, gips, fliser og gulvbelegg.",
    "members": [
      "maling",
      "tapet",
      "gipsplater",
      "fliser",
      "gulvbelegg"
    ]
  },
  {
    "slug": "betong",
    "title": "Betong- og massekalkulator",
    "description": "Beregn mengde betong, grus og sand.",
    "members": [
      "betong",
      "grus-sand"
    ]
  },
  {
    "slug": "hastighet-strekning-tid",
    "title": "Bevegelseskalkulator",
    "description": "Beregn hastighet, strekning, tid, akselerert bevegelse og sentripetalakselerasjon.",
    "members": [
      "hastighet-strekning-tid",
      "bevegelse",
      "sentripetal"
    ]
  },
  {
    "slug": "kraft",
    "title": "Kraft og mekanikk",
    "description": "Beregn kraft, impuls, friksjon, fjærkraft og pendelperiode.",
    "members": [
      "kraft",
      "impuls",
      "friksjon",
      "hooke",
      "pendel-periode"
    ]
  },
  {
    "slug": "kinetisk-energi",
    "title": "Energi, arbeid og effekt",
    "description": "Beregn kinetisk energi, arbeid, effekt og virkningsgrad.",
    "members": [
      "kinetisk-energi",
      "arbeid-effekt",
      "effekt-kalkulator",
      "virkningsgrad"
    ]
  },
  {
    "slug": "trykk",
    "title": "Trykk, tetthet og oppdrift",
    "description": "Beregn trykk, tetthet, hydrostatisk trykk og oppdrift.",
    "members": [
      "trykk",
      "tetthet",
      "hydrostatisk",
      "oppdrift"
    ]
  },
  {
    "slug": "varmeenergi",
    "title": "Varme og gass",
    "description": "Beregn varmeenergi, faseovergang og idealgassloven.",
    "members": [
      "varmeenergi",
      "faseovergang",
      "ideell-gass"
    ]
  },
  {
    "slug": "bolge",
    "title": "Bølger og lyd",
    "description": "Beregn bølgelengde, frekvens og desibel.",
    "members": [
      "bolge",
      "desibel"
    ]
  },
  {
    "slug": "snell",
    "title": "Optikkalkulator",
    "description": "Beregn lysbrytning og linseformelen.",
    "members": [
      "snell",
      "linse"
    ]
  },
  {
    "slug": "stoffmengde",
    "title": "Kjemikalkulator",
    "description": "Beregn stoffmengde og konsentrasjon.",
    "members": [
      "stoffmengde",
      "konsentrasjon"
    ]
  },
  {
    "slug": "ohms-lov",
    "title": "Strøm, spenning og motstand",
    "description": "Beregn Ohms lov, serie- og parallellkobling, resistivitet, spenningsfall, spenningsdeler og strømdeler.",
    "members": [
      "ohms-lov",
      "serie-parallell",
      "resistivitet",
      "spenningsfall",
      "spenningsdeler",
      "stromdeler",
      "led-motstand",
      "indre-motstand"
    ]
  },
  {
    "slug": "kondensator",
    "title": "Kondensatorer og tidskonstanter",
    "description": "Beregn kapasitans, ladning, kondensatorkobling, RC- og RL-tidskonstanter og RC-filter.",
    "members": [
      "kondensator",
      "ladning-q",
      "kondensator-kopling",
      "rc-tidskonstant",
      "rl-tidskonstant",
      "rc-filter"
    ]
  },
  {
    "slug": "reaktans-impedans",
    "title": "Vekselstrøm og signaler",
    "description": "Beregn impedans, reaktans, resonans, RMS, frekvens, periode, desibel og PWM.",
    "members": [
      "reaktans-impedans",
      "resonans",
      "rms-verdi",
      "frekvens-periode",
      "desibel-elektro",
      "pwm-duty"
    ]
  },
  {
    "slug": "trefase-effekt",
    "title": "Elektrisk effekt og energi",
    "description": "Beregn trefaseeffekt, effekttrekant, virkningsgrad, Joule-varme og batterikapasitet.",
    "members": [
      "trefase-effekt",
      "effekttrekant",
      "virkningsgrad-elektro",
      "joule-varme",
      "batteri-wh-ah"
    ]
  },
  {
    "slug": "hundealder",
    "title": "Dyrealder",
    "description": "Beregn alder for hund, katt, kanin og hest.",
    "members": [
      "hundealder",
      "kattealder",
      "kaninalder",
      "hestealder"
    ]
  },
  {
    "slug": "eksponeringstrekant",
    "title": "Fotoeksponering",
    "description": "Beregn eksponering, lukkertid og ND-filter.",
    "members": [
      "eksponeringstrekant",
      "lukker-tommelfinger",
      "nd-filter"
    ]
  },
  {
    "slug": "crop-faktor",
    "title": "Objektiv og synsfelt",
    "description": "Beregn crop-faktor, synsfelt og dybdeskarphet.",
    "members": [
      "crop-faktor",
      "synsfelt-fov",
      "dybdeskarphet-enkel"
    ]
  },
  {
    "slug": "utskriftsstorrelse",
    "title": "Bildeoppløsning og utskrift",
    "description": "Beregn megapiksler og utskriftsstørrelse.",
    "members": [
      "utskriftsstorrelse",
      "megapiksel"
    ]
  },
  {
    "slug": "bpm-tid",
    "title": "Musikktempo og rytme",
    "description": "Beregn BPM, notelengde, metronom og delay-tid.",
    "members": [
      "bpm-tid",
      "notelengde",
      "metronom-click",
      "delay-bpm"
    ]
  },
  {
    "slug": "note-frekvens",
    "title": "Toner og stemming",
    "description": "Beregn notefrekvens, intervaller og stemming med A4.",
    "members": [
      "note-frekvens",
      "intervall-musikk",
      "stemming-a4"
    ]
  }
];

const groupByMember = new Map<string, CalculatorGroup>();
for (const group of calculatorGroups) {
  for (const slug of group.members) groupByMember.set(slug, group);
}

export function getCalculatorGroup(slug: string): CalculatorGroup | undefined {
  return groupByMember.get(slug);
}

export function canonicalCalculatorSlug(slug: string): string {
  return getCalculatorGroup(slug)?.slug ?? slug;
}

export function calculatorHref(slug: string): string {
  const canonical = canonicalCalculatorSlug(slug);
  return `/kalkulator/${canonical}${canonical === slug ? "" : `#beregning-${slug}`}`;
}

export function consolidatedCalculatorRedirects() {
  return calculatorGroups.flatMap((group) =>
    group.members.filter((slug) => slug !== group.slug).map((slug) => ({
      source: `/kalkulator/${slug}`,
      destination: calculatorHref(slug),
      permanent: true,
    })),
  );
}

