// Pinterest-Pins. Der Bot fügt jede Woche neue hinzu (siehe BOT.md).
// Aus dieser Liste entstehen die Pin-Grafiken (tools/grafiken.py) und der Feed pins.xml (tools/site.py build),
// den Make.com abholt und auf Pinterest veröffentlicht. Bereits veröffentlichte Pins nie ändern oder löschen.
window.PINS = [
  {
    "id": "2026-10-16-wichteln-unter-15",
    "datum": "2026-10-16",
    "titel": "8 Wichtelgeschenke unter 15 €, die nicht nach Verlegenheit aussehen",
    "beschreibung": "Wichteln im Büro, in der Klasse oder mit Freunden? Hier sind kleine Geschenke unter 15 €, über die sich jeder freut – vom Thermobecher bis zum Party-Kartenspiel. #wichteln #wichtelgeschenk #geschenkideen #weihnachten #werbung",
    "emoji": "🎅",
    "seite": "wichtelgeschenke-unter-15-euro",
    "filter": {}
  },
  {
    "id": "2026-10-16-teenager-weihnachten",
    "datum": "2026-10-16",
    "titel": "Weihnachtsgeschenke für Teenager: Ideen, die wirklich ankommen",
    "beschreibung": "Was schenkt man Teenagern zu Weihnachten? Von LED-Strips fürs Zimmer über Gaming-Headsets bis zur Sofortbildkamera – Ideen für jedes Budget. #geschenkefürteenager #weihnachtsgeschenke #geschenkideen #gaming #werbung",
    "emoji": "🎮",
    "seite": "weihnachtsgeschenke",
    "filter": {
      "recipient": "teenager"
    },
    "produkte": [
      "LED-Strip mit App-Steuerung",
      "Gaming-Headset",
      "Sofortbildkamera",
      "Bluetooth-Lautsprecher wasserdicht",
      "Powerbank 20.000 mAh",
      "Spielkonsole"
    ]
  },
  {
    "id": "2026-10-16-nikolaus-kinder",
    "datum": "2026-10-16",
    "titel": "Was kommt in den Nikolausstiefel? Kleine Ideen für Kinder und Teens",
    "beschreibung": "Mehr als nur Schokolade: kleine Nikolausgeschenke für Kinder und Teenager, vom Knete-Set bis zum Sternenhimmel-Projektor fürs Kinderzimmer. #nikolaus #nikolausgeschenke #geschenkideenkinder #advent #werbung",
    "emoji": "🥾",
    "seite": "nikolausgeschenke",
    "filter": {}
  },
  {
    "id": "2026-10-16-tierfreunde",
    "datum": "2026-10-16",
    "titel": "Geschenke für Hunde- und Katzenbesitzer, über die sich auch das Tier freut",
    "beschreibung": "Vom Schnüffelteppich über den Kratzbaum bis zum GPS-Tracker für den Hund: Geschenkideen für alle, deren bester Freund vier Pfoten hat. #hundeliebe #katzenliebe #geschenkideen #hundezubehör #werbung",
    "emoji": "🐾",
    "seite": "geschenke-fuer-tierfreunde",
    "filter": {},
    "produkte": [
      "Intelligenzspielzeug für Hunde",
      "Katzen-Kratzbaum",
      "Schnüffelteppich für Hunde",
      "Interaktives Katzenspielzeug",
      "GPS-Tracker für Hunde",
      "Hundebett mit erhöhtem Rand"
    ]
  },
  {
    "id": "2026-10-16-home-training",
    "datum": "2026-10-16",
    "titel": "Home-Training: Geschenkideen für alle, die zu Hause fit bleiben wollen",
    "beschreibung": "Kein Fitnessstudio nötig: Von Yogamatte und Fitnessbändern über Kettlebell und Hantel-Set bis zum Walking Pad fürs Homeoffice – Geschenke für Sportler und gute Vorsätze. #hometraining #homeworkout #fitnessgeschenk #geschenkideen #werbung",
    "emoji": "🏋️",
    "seite": "home-training-geschenke",
    "filter": {},
    "produkte": [
      "Yogamatte rutschfest",
      "Verstellbares Kurzhantel-Set",
      "Fitnessbänder-Set",
      "Kettlebell",
      "Walking Pad (Laufband klappbar)",
      "Klimmzugstange für den Türrahmen"
    ]
  },
  {
    "id": "2026-10-16-weihnachten-hundebesitzer",
    "datum": "2026-10-16",
    "titel": "Weihnachtsgeschenke für Hundebesitzer und Katzenfans: Ideen mit Herz",
    "beschreibung": "Du suchst ein Weihnachtsgeschenk für Hundebesitzer oder ein Geschenk für Katzenliebhaber? Vom LED-Leuchthalsband für dunkle Gassi-Runden über die Katzenhöhle bis zum Schnüffelteppich ist für jedes Budget etwas dabei. Alle Ideen für Tierfreunde findest du auf der Seite. #weihnachtsgeschenke #hundebesitzer #katzenliebe #geschenkideen #werbung",
    "emoji": "🐶",
    "seite": "weihnachtsgeschenke",
    "filter": {
      "category": "pets"
    },
    "produkte": [
      "LED-Leuchthalsband für Hunde",
      "Katzenhöhle zum Kuscheln",
      "Schnüffelteppich für Hunde",
      "Katzen-Kratzbaum",
      "Hunde-Regenmantel",
      "Katzen-Trinkbrunnen"
    ]
  },
  {
    "id": "2026-10-16-geschenke-fuer-teenager",
    "datum": "2026-10-16",
    "titel": "Geschenke für Teenager: Ideen von Retro-Sound bis Zimmer-Deko",
    "beschreibung": "Was schenkt man Teenagern zum Geburtstag oder zu Weihnachten? Ob Plattenspieler für Vinyl-Fans, Sunset-Lampe fürs Zimmer oder Bullet-Journal für Kreative – hier findest du Geschenke für Jugendliche, die wirklich ankommen. Alle Ideen nach Budget sortiert findest du auf der Seite. #geschenkefürteenager #geschenkideen #teenager #weihnachtsgeschenke #werbung",
    "emoji": "🎧",
    "seite": "geschenke-fuer-teenager",
    "filter": {},
    "produkte": [
      "Plattenspieler mit Lautsprechern",
      "Sunset-Lampe",
      "Bullet-Journal-Notizbuch",
      "Sofortbildkamera",
      "LED-Strip mit App-Steuerung",
      "Noise-Cancelling-Kopfhörer"
    ]
  },
  {
    "id": "2026-10-16-weihnachten-eltern",
    "datum": "2026-10-16",
    "titel": "Weihnachtsgeschenke für Eltern: Ideen zum Entspannen und Genießen",
    "beschreibung": "Du suchst Weihnachtsgeschenke für Eltern oder ein Geschenk für Mama und Papa, das wirklich genutzt wird? Vom Milchaufschäumer für Kaffee-Fans über das Nackenmassagegerät bis zum digitalen Bilderrahmen mit Familienfotos gibt es hier Ideen für jedes Budget. Schau dir alle Geschenke auf der Seite an. #weihnachtsgeschenke #geschenkfürmama #geschenkfürpapa #geschenkideen #werbung",
    "emoji": "🎁",
    "seite": "weihnachtsgeschenke",
    "filter": {
      "recipient": "parents"
    },
    "produkte": [
      "Digitaler Bilderrahmen mit WLAN",
      "Shiatsu-Nackenmassagegerät",
      "Elektrischer Milchaufschäumer",
      "Kuscheldecke mit Ärmeln",
      "Elektrische Heizdecke",
      "Aroma-Diffuser"
    ]
  },
  {
    "id": "2026-10-16-wichteln-kollegen",
    "datum": "2026-10-16",
    "titel": "Wichtelgeschenke für Kollegen: 6 Ideen unter 15 €, die gut ankommen",
    "beschreibung": "Du suchst ein Wichtelgeschenk für Kollegen und kennst die Person kaum? Vom Thermobecher über das Bullet Journal bis zum Party-Kartenspiel sind das kleine Geschenke unter 15 €, die jeder gebrauchen kann. Alle Wichtel-Ideen findest du auf der Seite. #wichteln #wichtelgeschenk #büro #geschenkideen #werbung",
    "emoji": "🎅",
    "seite": "wichtelgeschenke-unter-15-euro",
    "filter": {},
    "design": "b",
    "produkte": [
      "Edelstahl-Thermobecher",
      "Bullet-Journal-Notizbuch",
      "Kartenspiel für Partys",
      "Kräutergarten-Anzuchtset",
      "Puzzle 1000 Teile",
      "Sunset-Lampe"
    ]
  },
  {
    "id": "2026-10-16-geschenk-hundebesitzer",
    "datum": "2026-10-16",
    "titel": "Geschenk für Hundebesitzer: 6 Ideen für Gassi, Spiel und Kuscheln",
    "beschreibung": "Was schenkt man Hundebesitzern? Ein Leuchthalsband für dunkle Gassi-Runden, ein Schnüffelteppich gegen Langeweile oder ein gemütliches Hundebett – Geschenke für Hund und Herrchen in jedem Budget. Alle Ideen für Tierfreunde gibt es auf der Seite. #hundebesitzer #hundeliebe #geschenkideen #hundezubehör #werbung",
    "emoji": "🐕",
    "seite": "geschenke-fuer-tierfreunde",
    "filter": {},
    "design": "d",
    "produkte": [
      "LED-Leuchthalsband für Hunde",
      "Schnüffelteppich für Hunde",
      "Intelligenzspielzeug für Hunde",
      "Hundebett mit erhöhtem Rand",
      "Hunde-Regenmantel",
      "GPS-Tracker für Hunde"
    ],
    "foto": "hund sofa",
    "foto_id": 2561134
  },
  {
    "id": "2026-10-16-technik-teenager-video",
    "datum": "2026-10-16",
    "titel": "Technik-Geschenke für Teenager: von der Drohne bis zum Plattenspieler",
    "beschreibung": "Du suchst Technik-Geschenke für Teenager? Eine Kamera-Drohne für Fotos von oben, ein Plattenspieler für Vinyl-Fans oder eine Sofortbildkamera für Erinnerungen zum Anfassen – Ideen für Jugendliche in jedem Budget. Alle Geschenke für Teenager findest du auf der Seite. #geschenkefürteenager #technikgeschenke #drohne #geschenkideen #werbung",
    "emoji": "🚁",
    "seite": "geschenke-fuer-teenager",
    "filter": {
      "category": "tech"
    },
    "video": true,
    "produkte": [
      "Kamera-Drohne für Einsteiger",
      "Plattenspieler mit Lautsprechern",
      "Sofortbildkamera",
      "LED-Strip mit App-Steuerung",
      "Gaming-Headset",
      "Mini-Drohne für Kinder"
    ]
  },
  {
    "id": "2026-10-17-adventskalender",
    "datum": "2026-10-17",
    "titel": "Adventskalender 2026: Ideen für Kinder, Erwachsene, Hund und Katze",
    "beschreibung": "Du suchst einen Adventskalender für Kinder, für die Freundin oder sogar für Hund und Katze? Vom Spielzeug- und Beauty-Adventskalender über Tee und Grillgewürze bis zum Kalender zum Selbstbefüllen findest du hier Ideen für jedes Budget – rechtzeitig vor dem 1. Dezember. #adventskalender #weihnachten #advent #geschenkideen #werbung",
    "emoji": "📅",
    "seite": "adventskalender",
    "filter": {},
    "design": "d",
    "foto": "adventskalender",
    "board": "weihnachten",
    "produkte": [
      "Spielzeug-Adventskalender für Kinder",
      "Beauty-Adventskalender",
      "Tee-Adventskalender",
      "Adventskalender für Hunde",
      "Puzzle-Adventskalender",
      "Adventskalender zum Befüllen"
    ],
    "foto_id": 3858327
  },
  {
    "id": "2026-10-17-geschenke-maenner",
    "datum": "2026-10-17",
    "titel": "Geschenke für Männer, die angeblich nichts brauchen: Ideen für jedes Budget",
    "beschreibung": "Was schenkt man Männern zum Geburtstag oder zu Weihnachten? Ein Multitool für Heimwerker, ein Grillthermometer für Grillfans oder Noise-Cancelling-Kopfhörer für Technik-Fans – praktische Geschenke für Männer in jedem Budget. Alle Ideen findest du auf der Seite. #geschenkefürmänner #geschenkideen #weihnachtsgeschenke #geschenkfürihn #werbung",
    "emoji": "🧔",
    "seite": "geschenke-fuer-maenner",
    "filter": {},
    "design": "d",
    "foto": "werkzeug werkbank",
    "produkte": [
      "Multitool",
      "Digitales Grillthermometer",
      "Noise-Cancelling-Kopfhörer",
      "Bestückter Werkzeugkoffer",
      "Bartpflege-Set",
      "Aufladbare LED-Taschenlampe"
    ],
    "foto_id": 7092687
  },
  {
    "id": "2026-10-17-geschenke-frauen",
    "datum": "2026-10-17",
    "titel": "Geschenke für Frauen und die Freundin: Ideen zum Verwöhnen",
    "beschreibung": "Du suchst ein Geschenk für die Freundin, die Partnerin oder die Schwester? Vom Duftkerzen-Set über den flauschigen Bademantel bis zum Schmuckkästchen sind das Ideen zum Verwöhnen und Wohlfühlen – für jedes Budget. Schau dir alle Geschenke auf der Seite an. #geschenkefürfrauen #geschenkfürsie #geschenkideen #weihnachtsgeschenke #werbung",
    "emoji": "💐",
    "seite": "geschenke-fuer-frauen",
    "filter": {},
    "design": "d",
    "foto": "kerzen gemütlich",
    "produkte": [
      "Duftkerzen-Set",
      "Flauschiger Bademantel",
      "Schmuckkästchen",
      "Seidenkissenbezug",
      "Aroma-Diffuser",
      "Sofortbildkamera"
    ],
    "foto_id": 8454262
  },
  {
    "id": "2026-10-18-adventskalender-erwachsene",
    "datum": "2026-10-18",
    "titel": "Adventskalender für Erwachsene: Ideen mit Tee, Beauty, Puzzle und Grillgewürzen",
    "beschreibung": "Du suchst einen Adventskalender für Erwachsene, für die Freundin oder für Mama und Papa? Vom Tee-Adventskalender für gemütliche Abende über den Beauty-Adventskalender bis zum Grillgewürz-Kalender für Grillfans ist für jeden Geschmack etwas dabei. Alle Adventskalender-Ideen findest du rechtzeitig vor dem 1. Dezember auf der Seite. #adventskalender #adventskalenderfürerwachsene #advent #geschenkideen #werbung",
    "emoji": "📅",
    "seite": "adventskalender",
    "filter": {
      "recipient": "parents"
    },
    "design": "d",
    "foto": "tee kerze gemütlich",
    "board": "weihnachten",
    "produkte": [
      "Tee-Adventskalender",
      "Beauty-Adventskalender",
      "Grillgewürz-Adventskalender",
      "Puzzle-Adventskalender",
      "Adventskalender zum Befüllen",
      "Adventskalender für Katzen"
    ],
    "foto_id": 7968441
  },
  {
    "id": "2026-10-18-geschenke-fuer-gamer",
    "datum": "2026-10-18",
    "titel": "Geschenke für Gamer: Ideen von Headset bis Retro-Konsole",
    "beschreibung": "Du suchst Geschenke für Gamer oder ein Weihnachtsgeschenk für Zocker? Ein Gaming-Headset für Online-Runden, eine Retro-Spielkonsole mit Klassikern oder LED-Licht fürs Gaming-Zimmer kommen bei PC- und Konsolenfans gut an. Alle Ideen nach Budget sortiert findest du auf der Seite. #gamer #geschenkefürgamer #gaming #geschenkideen #werbung",
    "emoji": "🎮",
    "seite": "geschenke-fuer-gamer",
    "filter": {},
    "design": "d",
    "foto": "videospiel controller",
    "produkte": [
      "Gaming-Headset",
      "Retro-Spielkonsole mit Klassikern",
      "Gaming-Maus",
      "LED-Strip mit App-Steuerung",
      "Gaming-Mauspad XXL",
      "USB-Mikrofon für Streaming"
    ],
    "foto_id": 3597331
  },
  {
    "id": "2026-10-18-home-workout-15-50",
    "datum": "2026-10-18",
    "titel": "Home-Workout-Geschenke unter 50 €: Ideen fürs Training im Wohnzimmer",
    "beschreibung": "Du suchst ein Fitness-Geschenk für jemanden, der zu Hause trainiert? Eine rutschfeste Yogamatte, eine Kettlebell oder ein höhenverstellbarer Aerobic-Stepper bringen Abwechslung ins Home-Workout – ganz ohne Fitnessstudio. Alle Ideen fürs Home-Training findest du auf der Seite. #hometraining #homeworkout #fitnessgeschenk #geschenkideen #werbung",
    "emoji": "🧘",
    "seite": "home-training-geschenke",
    "filter": {
      "budget": "15to50"
    },
    "design": "d",
    "foto": "yoga matte",
    "produkte": [
      "Yogamatte rutschfest",
      "Kettlebell",
      "Aerobic-Stepper höhenverstellbar",
      "Klimmzugstange für den Türrahmen",
      "Gymnastikball",
      "Isolierte Trinkflasche"
    ],
    "foto_id": 3053487
  },
  {
    "id": "2026-10-18-tierfreunde-unter-15",
    "datum": "2026-10-18",
    "titel": "Kleine Geschenke für Hundebesitzer und Katzenliebhaber unter 15 €",
    "beschreibung": "Du suchst ein kleines Geschenk für Hundebesitzer oder ein Wichtelgeschenk für Katzenliebhaber? Ein Schnüffelteppich, ein LED-Leuchthalsband für dunkle Gassi-Runden oder ein Katzentunnel machen Tier und Mensch Freude – alles unter 15 €. Alle Ideen für Tierfreunde findest du auf der Seite. #hundebesitzer #katzenliebe #wichtelgeschenk #geschenkideen #werbung",
    "emoji": "🐾",
    "seite": "geschenke-fuer-tierfreunde",
    "filter": {
      "budget": "under15"
    },
    "design": "b",
    "produkte": [
      "Schnüffelteppich für Hunde",
      "LED-Leuchthalsband für Hunde",
      "Katzentunnel",
      "Interaktives Katzenspielzeug",
      "Leckerli-Beutel für Spaziergänge",
      "Robustes Kauspielzeug für Hunde"
    ]
  },
  {
    "id": "2026-10-18-geschenk-fuer-ihn-15-50",
    "datum": "2026-10-18",
    "titel": "Geschenk für ihn unter 50 €: 6 praktische Ideen für Männer",
    "beschreibung": "Du suchst ein Geschenk für den Freund, den Papa oder den Bruder, das nicht im Schrank verstaubt? Ein Multitool, ein digitales Grillthermometer oder ein Bartpflege-Set sind praktische Geschenke für Männer unter 50 €. Alle Geschenkideen für ihn findest du auf der Seite. #geschenkfürihn #geschenkefürmänner #weihnachtsgeschenke #geschenkideen #werbung",
    "emoji": "🧔",
    "seite": "geschenke-fuer-maenner",
    "filter": {
      "budget": "15to50"
    },
    "design": "c",
    "produkte": [
      "Multitool",
      "Digitales Grillthermometer",
      "Bartpflege-Set",
      "Schlüsselfinder-Set",
      "Aufladbare LED-Taschenlampe",
      "Uhrenbox aus Holz"
    ]
  },
  {
    "id": "2026-10-21-adventskalender-hund-katze",
    "datum": "2026-10-21",
    "titel": "Adventskalender für Hunde und Katzen: 24 Türchen für Fellnasen",
    "beschreibung": "Du suchst einen Adventskalender für Hunde oder einen Adventskalender für Katzen? Mit Spielzeug-Türchen wird die Adventszeit auch für Fellnasen spannend – und für Frauchen und Herrchen gibt es Tee- oder Beauty-Adventskalender dazu. Alle Adventskalender-Ideen findest du auf der Seite. #adventskalender #hundeliebe #katzenliebe #weihnachten #werbung",
    "emoji": "🐶",
    "seite": "adventskalender",
    "filter": {
      "recipient": "household"
    },
    "design": "d",
    "foto": "hund weihnachten",
    "produkte": [
      "Adventskalender für Hunde",
      "Adventskalender für Katzen",
      "Tee-Adventskalender",
      "Beauty-Adventskalender",
      "Adventskalender zum Befüllen"
    ],
    "foto_id": 5793625
  },
  {
    "id": "2026-10-21-geschenk-fuer-sie-15-50",
    "datum": "2026-10-21",
    "titel": "Geschenk für sie unter 50 €: 6 Ideen zum Verwöhnen für die Freundin",
    "beschreibung": "Du suchst ein Weihnachtsgeschenk für die Freundin oder ein kleines Geschenk für sie, das von Herzen kommt? Ein Seidenkissenbezug, ein flauschiger Bademantel oder ein Tee-Geschenkset machen gemütliche Winterabende noch schöner. Alle Geschenke für Frauen nach Budget findest du auf der Seite. #geschenkfürsie #geschenkfürfreundin #weihnachtsgeschenke #geschenkideen #werbung",
    "emoji": "💐",
    "seite": "geschenke-fuer-frauen",
    "filter": {
      "budget": "15to50"
    },
    "design": "c",
    "produkte": [
      "Seidenkissenbezug",
      "Flauschiger Bademantel",
      "Tee-Geschenkset",
      "Schmuckkästchen",
      "Duftkerzen-Set",
      "Wellness-Geschenkset"
    ]
  },
  {
    "id": "2026-10-21-weihnachtsgeschenke-kaffeeliebhaber",
    "datum": "2026-10-21",
    "titel": "Weihnachtsgeschenke für Kaffeeliebhaber: Ideen von Handmühle bis Milchschaum",
    "beschreibung": "Du suchst Geschenke für Kaffeeliebhaber zu Weihnachten? Eine Handkaffeemühle für frisch gemahlene Bohnen, ein elektrischer Milchaufschäumer für Cappuccino zu Hause oder ein Thermobecher für unterwegs machen jeden Kaffeefan glücklich. Alle Küchen-Ideen findest du auf der Seite. #kaffeeliebe #kaffeeliebhaber #weihnachtsgeschenke #geschenkideen #werbung",
    "emoji": "☕",
    "seite": "weihnachtsgeschenke",
    "filter": {
      "category": "kitchen"
    },
    "design": "d",
    "foto": "kaffee tasse gemütlich",
    "produkte": [
      "Handkaffeemühle",
      "Elektrischer Milchaufschäumer",
      "Edelstahl-Thermobecher",
      "Kaffeevollautomat",
      "Tee-Geschenkset",
      "Waffeleisen"
    ],
    "foto_id": 1974841
  },
  {
    "id": "2026-10-21-nikolausstiefel-kinder-unter-15",
    "datum": "2026-10-21",
    "titel": "Nikolausstiefel füllen: kleine Nikolausgeschenke für Kinder unter 15 €",
    "beschreibung": "Du willst den Nikolausstiefel füllen und suchst neben Nüssen und Schokolade noch eine Kleinigkeit? Nikolausgeschenke für Kinder wie Knete, ein Vorlese-Bilderbuch oder eine Taschenlampe mit Projektor passen genau in den Stiefel. Alle kleinen Ideen für den 6. Dezember findest du auf der Seite. #nikolaus #nikolausstiefel #nikolausgeschenk #kinder #werbung",
    "emoji": "🥾",
    "seite": "nikolausgeschenke",
    "filter": {
      "recipient": "kids",
      "budget": "under15"
    },
    "design": "b",
    "produkte": [
      "Knete-Set für Kinder",
      "Vorlese-Bilderbuch zu Weihnachten",
      "Kinder-Taschenlampe als Projektor",
      "Springseil mit Zähler"
    ]
  },
  {
    "id": "2026-10-21-tierfreunde-15-50-katze",
    "datum": "2026-10-21",
    "titel": "Weihnachtsgeschenke für Katzenliebhaber und Hundebesitzer unter 50 €",
    "beschreibung": "Du suchst ein Geschenk für Katzenliebhaber oder Weihnachtsgeschenke für Hundebesitzer? Eine Katzen-Fensterliege zum Sonnen, eine Katzenhöhle zum Kuscheln oder ein Intelligenzspielzeug für Hunde machen Tier und Mensch Freude. Alle Ideen für Tierfreunde nach Budget findest du auf der Seite. #katzenliebe #hundebesitzer #weihnachtsgeschenke #geschenkideen #werbung",
    "emoji": "🐈",
    "seite": "geschenke-fuer-tierfreunde",
    "filter": {
      "budget": "15to50"
    },
    "design": "d",
    "foto": "katze decke",
    "produkte": [
      "Katzen-Fensterliege",
      "Katzenhöhle zum Kuscheln",
      "Katzen-Trinkbrunnen",
      "Intelligenzspielzeug für Hunde",
      "Hundedecke fürs Auto",
      "Kuschelhaus für Meerschweinchen und Kaninchen"
    ],
    "foto_id": 7139626
  },
  {
    "id": "2026-10-22-adventskalender-maenner",
    "datum": "2026-10-22",
    "titel": "Adventskalender für Männer: Ideen mit Werkzeug, Grillgewürzen und Puzzle",
    "beschreibung": "Du suchst einen Adventskalender für Männer, der mehr ist als Schokolade? Ein Werkzeug-Adventskalender für Heimwerker oder ein Grillgewürz-Kalender für Grillfans macht 24 Tage lang Freude – und auch als Adventskalender für Erwachsene zum Selbstbefüllen gibt es schöne Ideen. Alle Kalender findest du auf der Seite. #adventskalender #adventskalenderfürmänner #weihnachten #geschenkideen #werbung",
    "emoji": "🔧",
    "seite": "adventskalender",
    "filter": {
      "budget": "15to50"
    },
    "design": "d",
    "foto": "advent kerzen holz",
    "produkte": [
      "Werkzeug-Adventskalender",
      "Grillgewürz-Adventskalender",
      "Puzzle-Adventskalender",
      "Adventskalender zum Befüllen"
    ],
    "foto_id": 4673311
  },
  {
    "id": "2026-10-22-weihnachtsgeschenke-maenner-150",
    "datum": "2026-10-22",
    "titel": "Weihnachtsgeschenke für Männer bis 150 €: Ideen für Technik, Werkstatt und Sport",
    "beschreibung": "Du suchst ein Weihnachtsgeschenk für ihn, das richtig genutzt wird? Ob Noise-Cancelling-Kopfhörer für den Pendler, ein bestückter Werkzeugkoffer für den Heimwerker oder eine Retro-Spielkonsole für Zocker – hier findest du Geschenke für Männer, die angeblich schon alles haben. Alle Ideen nach Budget sortiert findest du auf der Seite. #geschenkefürmänner #geschenkfürihn #weihnachtsgeschenke #werbung",
    "emoji": "🎁",
    "seite": "geschenke-fuer-maenner",
    "filter": {
      "budget": "50to150"
    },
    "design": "d",
    "foto": "kamin sessel winter",
    "produkte": [
      "Noise-Cancelling-Kopfhörer",
      "Bestückter Werkzeugkoffer",
      "Retro-Spielkonsole mit Klassikern",
      "Beheizbare Weste",
      "Verstellbares Kurzhantel-Set",
      "Dashcam fürs Auto"
    ],
    "foto_id": 3950679
  },
  {
    "id": "2026-10-22-wichteln-tierfreunde-unter-15",
    "datum": "2026-10-22",
    "titel": "Wichtelgeschenke für Hundebesitzer und Katzenliebhaber unter 15 €",
    "beschreibung": "Beim Wichteln einen Hundebesitzer oder Katzenfreund gezogen? Ein Schnüffelteppich für Hunde, ein Katzentunnel oder ein LED-Leuchthalsband für dunkle Gassi-Runden sind kleine Geschenke für Hundebesitzer und Katzenliebhaber, über die sich Mensch und Tier freuen. Alle Wichtelideen unter 15 € findest du auf der Seite. #wichteln #hundebesitzer #katzenliebe #wichtelgeschenk #werbung",
    "emoji": "🐾",
    "seite": "wichtelgeschenke-unter-15-euro",
    "filter": {
      "category": "pets"
    },
    "design": "d",
    "foto": "hund geschenk",
    "produkte": [
      "Schnüffelteppich für Hunde",
      "Katzentunnel",
      "LED-Leuchthalsband für Hunde",
      "Interaktives Katzenspielzeug",
      "Robustes Kauspielzeug für Hunde",
      "Leckerli-Beutel für Spaziergänge"
    ],
    "foto_id": 4712928
  },
  {
    "id": "2026-10-22-wichteln-kollegen-unter-15",
    "datum": "2026-10-22",
    "titel": "Wichtelgeschenke für Kollegen unter 15 €: kleine Ideen fürs Büro",
    "beschreibung": "Wichteln im Büro steht an und du hast keine Idee? Kleine Wichtelgeschenke für Kollegen wie ein Thermobecher für den Arbeitsweg, ein Bullet-Journal-Notizbuch oder eine Wärmflasche mit Strickbezug passen fast immer. Alle Ideen unter 15 € findest du auf der Seite. #wichteln #wichtelgeschenk #büro #weihnachten #werbung",
    "emoji": "🎅",
    "seite": "wichtelgeschenke-unter-15-euro",
    "filter": {
      "recipient": "household"
    },
    "design": "b",
    "produkte": [
      "Edelstahl-Thermobecher",
      "Bullet-Journal-Notizbuch",
      "Wärmflasche mit Strickbezug",
      "Kräutergarten-Anzuchtset",
      "Puzzle 1000 Teile",
      "Badebomben-Set"
    ]
  },
  {
    "id": "2026-10-22-nikolaus-erwachsene-unter-15",
    "datum": "2026-10-22",
    "titel": "Nikolausgeschenke für Erwachsene unter 15 €: kleine Ideen für den Stiefel",
    "beschreibung": "Nicht nur Kinder freuen sich am 6. Dezember: Nikolausgeschenke für Erwachsene wie ein Badebomben-Set, ein Bullet-Journal-Notizbuch oder eine Wärmflasche mit Strickbezug machen den Nikolausstiefel auch für Partner, Eltern oder Freunde besonders. Alle kleinen Ideen findest du auf der Seite. #nikolaus #nikolausgeschenk #nikolausstiefel #geschenkideen #werbung",
    "emoji": "🥾",
    "seite": "nikolausgeschenke",
    "filter": {
      "recipient": "parents",
      "budget": "under15"
    },
    "design": "c",
    "produkte": [
      "Badebomben-Set",
      "Bullet-Journal-Notizbuch",
      "Wärmflasche mit Strickbezug",
      "Schnüffelteppich für Hunde"
    ]
  },
  {
    "id": "2026-10-25-geschenke-fuer-kaffeeliebhaber",
    "datum": "2026-10-25",
    "titel": "Geschenke für Kaffeeliebhaber: Ideen von der Handkaffeemühle bis Latte Art",
    "beschreibung": "Du suchst ein Geschenk für Kaffeeliebhaber oder Kaffeetrinker, die schon eine Maschine haben? Eine Handkaffeemühle für frisch gemahlene Bohnen, eine French Press fürs Wochenend-Frühstück oder ein Milchkännchen für Latte Art kommen bei Hobby-Baristas gut an. Alle Ideen nach Budget sortiert findest du auf der Seite. #kaffeeliebhaber #kaffee #geschenkideen #weihnachtsgeschenke #werbung",
    "emoji": "☕",
    "seite": "geschenke-fuer-kaffeeliebhaber",
    "filter": {},
    "design": "d",
    "foto": "kaffee tasse morgen",
    "produkte": [
      "Handkaffeemühle",
      "French Press",
      "Milchkännchen für Latte Art",
      "Elektrischer Milchaufschäumer",
      "Edelstahl-Thermobecher",
      "Kaffeevollautomat"
    ],
    "foto_id": 2714970
  },
  {
    "id": "2026-10-25-adventskalender-frauen-tee",
    "datum": "2026-10-25",
    "titel": "Adventskalender für Frauen: Ideen mit Beauty, Tee und Puzzle",
    "beschreibung": "Du suchst einen Adventskalender für Frauen oder einen Adventskalender für Erwachsene, der nicht nur Schokolade enthält? Ein Beauty-Adventskalender für kleine Wellness-Momente, ein Tee-Adventskalender für gemütliche Abende oder ein Puzzle-Adventskalender machen die Adventszeit für die Freundin, Mama oder Schwester besonders. Alle Kalender findest du auf der Seite. #adventskalender #adventskalenderfürfrauen #weihnachten #selfcare #werbung",
    "emoji": "📅",
    "seite": "adventskalender",
    "filter": {
      "recipient": "household",
      "budget": "15to50"
    },
    "design": "d",
    "foto": "adventskranz kerzen",
    "produkte": [
      "Beauty-Adventskalender",
      "Tee-Adventskalender",
      "Puzzle-Adventskalender",
      "Adventskalender zum Befüllen"
    ],
    "foto_id": 7660345
  },
  {
    "id": "2026-10-25-weihnachten-haustiere-unter-15",
    "datum": "2026-10-25",
    "titel": "Weihnachtsgeschenke für Haustiere unter 15 €: Hund, Katze und Kaninchen",
    "beschreibung": "Auch Hund, Katze und Kaninchen dürfen sich auf Weihnachten freuen: Ein Schnüffelteppich für Hunde, ein Katzentunnel oder Knabberspielzeug für Kleintiere sind kleine Weihnachtsgeschenke für Haustiere, über die sich auch die Besitzer freuen. Alle Ideen unter 15 € findest du auf der Seite. #haustiere #weihnachten #hundeliebe #kaninchen #werbung",
    "emoji": "🐾",
    "seite": "weihnachtsgeschenke",
    "filter": {
      "category": "pets",
      "budget": "under15"
    },
    "design": "d",
    "foto": "katze weihnachtsbaum",
    "produkte": [
      "Knabberspielzeug für Kleintiere",
      "Schnüffelteppich für Hunde",
      "Katzentunnel",
      "Interaktives Katzenspielzeug",
      "LED-Leuchthalsband für Hunde",
      "Robustes Kauspielzeug für Hunde"
    ],
    "foto_id": 6894854
  },
  {
    "id": "2026-10-25-fitness-geschenke-unter-15",
    "datum": "2026-10-25",
    "titel": "Fitness Geschenke unter 15 €: kleine Ideen fürs Home-Workout",
    "beschreibung": "Du suchst ein kleines Fitness-Geschenk für zu Hause? Ein Pilates-Ring, ein Fitnessbänder-Set oder ein Springseil mit Zähler brauchen kaum Platz und passen gut zum Wichteln oder als Geschenk für alle, die im neuen Jahr mehr Sport machen wollen. Alle Ideen unter 15 € findest du auf der Seite. #homeworkout #fitness #pilates #wichteln #werbung",
    "emoji": "🏋️",
    "seite": "home-training-geschenke",
    "filter": {
      "budget": "under15"
    },
    "design": "b",
    "produkte": [
      "Pilates-Ring",
      "Fitnessbänder-Set",
      "Springseil mit Zähler",
      "Faszienrolle",
      "Bauchroller"
    ]
  },
  {
    "id": "2026-10-25-kleine-geschenke-fuer-sie",
    "datum": "2026-10-25",
    "titel": "Kleine Geschenke für sie unter 15 €: Ideen für Freundin, Schwester und Kollegin",
    "beschreibung": "Du suchst ein kleines Geschenk für die Freundin oder ein Wichtelgeschenk für die Kollegin? Ein Badebomben-Set für den Wellness-Abend, Briefpapier zum Schreiben oder ein Gesichtsmasken-Set sind kleine Geschenke für sie, die von Herzen kommen. Alle Ideen findest du auf der Seite. #geschenkfürsie #geschenkefürfrauen #selfcare #wichteln #werbung",
    "emoji": "💝",
    "seite": "geschenke-fuer-frauen",
    "filter": {
      "budget": "under15"
    },
    "design": "d",
    "foto": "kerzen handtuch wellness",
    "produkte": [
      "Badebomben-Set",
      "Gesichtsmasken-Set",
      "Briefpapier-Set",
      "Wärmflasche mit Strickbezug"
    ],
    "foto_id": 7313380
  },
  {
    "id": "2026-10-27-adventskalender-fuer-kinder",
    "datum": "2026-10-27",
    "titel": "Adventskalender für Kinder: Ideen zum Öffnen und Befüllen",
    "beschreibung": "Du suchst einen Adventskalender für Kinder, der nicht nur aus Schokolade besteht? Ein Spielzeug-Adventskalender oder ein Kalender zum Befüllen mit kleinen Überraschungen macht die 24 Tage bis Weihnachten spannend. Alle Ideen findest du auf der Seite. #adventskalender #adventskalenderkinder #weihnachten #werbung",
    "emoji": "🎁",
    "seite": "adventskalender",
    "filter": {
      "recipient": "kids"
    },
    "design": "d",
    "foto": "kinder weihnachten fenster",
    "foto_id": 1053463,
    "produkte": [
      "Spielzeug-Adventskalender für Kinder",
      "Adventskalender zum Befüllen",
      "Puzzle-Adventskalender"
    ]
  },
  {
    "id": "2026-10-27-nikolaus-hund-katze-unter-15",
    "datum": "2026-10-27",
    "titel": "Nikolausgeschenke für Hund und Katze unter 15 €",
    "beschreibung": "Der Nikolaus darf auch an die Haustiere denken: Ein Schnüffelteppich für Hunde, ein Kratzbrett aus Wellpappe oder interaktives Katzenspielzeug passen gut neben den Stiefel. Kleine Geschenke für Hundebesitzer und Katzenfreunde unter 15 € findest du auf der Seite. #nikolaus #hund #katze #haustiere #werbung",
    "emoji": "🐾",
    "seite": "nikolausgeschenke",
    "filter": {
      "category": "pets",
      "budget": "under15"
    },
    "design": "d",
    "foto": "hund decke winter",
    "produkte": [
      "Kratzbrett aus Wellpappe",
      "Schnüffelteppich für Hunde",
      "Interaktives Katzenspielzeug",
      "Knabberspielzeug für Kleintiere"
    ],
    "foto_id": 10024592
  },
  {
    "id": "2026-10-27-weihnachtsgeschenke-fuer-papa",
    "datum": "2026-10-27",
    "titel": "Weihnachtsgeschenke für Papa: Ideen für Werkstatt, Grill und Auto",
    "beschreibung": "Du suchst ein Weihnachtsgeschenk für Papa, das nicht im Schrank verschwindet? Ein bestückter Werkzeugkoffer, ein digitales Grillthermometer oder eine Uhrenbox aus Holz sind Geschenke für Männer, die man wirklich nutzt. Alle Geschenkideen für ihn findest du auf der Seite. #geschenkfürpapa #geschenkefürmänner #weihnachtsgeschenke #werbung",
    "emoji": "🎁",
    "seite": "geschenke-fuer-maenner",
    "filter": {
      "recipient": "parents"
    },
    "design": "d",
    "foto": "werkzeug werkbank",
    "produkte": [
      "Bestückter Werkzeugkoffer",
      "Digitales Grillthermometer",
      "Multitool",
      "Uhrenbox aus Holz",
      "Grillbesteck-Set im Koffer",
      "Dashcam fürs Auto"
    ],
    "foto_id": 7092687
  },
  {
    "id": "2026-10-27-nikolausgeschenke-teenager-unter-15",
    "datum": "2026-10-27",
    "titel": "Nikolausgeschenke für Teenager unter 15 €: kleine Ideen fürs Zimmer",
    "beschreibung": "Was passt für Teenager in den Nikolausstiefel? Eine Sunset-Lampe, LED-Lichter fürs Zimmer oder ein Notizbuch zum Planen sind kleine Nikolausgeschenke, die nicht nach Kinderkram aussehen. Alle Ideen unter 15 € findest du auf der Seite. #nikolaus #nikolausgeschenke #teenager #werbung",
    "emoji": "🥾",
    "seite": "nikolausgeschenke",
    "filter": {
      "recipient": "teenager",
      "budget": "under15"
    },
    "design": "b",
    "produkte": [
      "Sunset-Lampe",
      "LED-Strip mit App-Steuerung",
      "Bullet-Journal-Notizbuch",
      "Handcreme-Set",
      "Springseil mit Zähler",
      "Gaming-Mauspad XXL"
    ]
  },
  {
    "id": "2026-10-27-wichteln-kollegen-kueche-unter-15",
    "datum": "2026-10-27",
    "titel": "Wichtelgeschenke für Kollegen unter 15 €: Ideen für Küche und Kaffeepause",
    "beschreibung": "Du suchst ein Wichtelgeschenk für Kollegen, das wirklich genutzt wird? Ein Thermobecher für den Weg zur Arbeit, ein Milchkännchen für Latte Art oder Ausstecher für die Weihnachtsbäckerei sind praktische Wichtelgeschenke unter 15 €. Alle Ideen findest du auf der Seite. #wichteln #wichtelgeschenke #büro #werbung",
    "emoji": "☕",
    "seite": "wichtelgeschenke-unter-15-euro",
    "filter": {
      "category": "kitchen"
    },
    "design": "c",
    "produkte": [
      "Edelstahl-Thermobecher",
      "Milchkännchen für Latte Art",
      "Plätzchen-Ausstecher-Set",
      "Silikon-Backmatten-Set"
    ]
  },
  {
    "id": "2026-10-31-adventskalender-geniesser",
    "datum": "2026-10-31",
    "titel": "Adventskalender für Erwachsene unter 50 €: Tee, Grillgewürze und Werkzeug",
    "beschreibung": "Du suchst einen Adventskalender für Erwachsene, der nicht nur aus Schokolade besteht? Ein Tee-Adventskalender für gemütliche Abende, ein Grillgewürz-Adventskalender oder ein Werkzeug-Adventskalender für Bastler bringt jeden Tag eine kleine Überraschung. Alle Adventskalender unter 50 € findest du auf der Seite. #adventskalender #adventskalenderfürerwachsene #advent #werbung",
    "emoji": "📅",
    "seite": "adventskalender",
    "filter": {
      "recipient": "parents",
      "budget": "15to50"
    },
    "design": "d",
    "foto": "tee kekse winter",
    "produkte": [
      "Tee-Adventskalender",
      "Grillgewürz-Adventskalender",
      "Werkzeug-Adventskalender",
      "Beauty-Adventskalender",
      "Puzzle-Adventskalender"
    ],
    "foto_id": 8020912
  },
  {
    "id": "2026-10-31-weihnachtsgeschenke-hundebesitzer-unter-50",
    "datum": "2026-10-31",
    "titel": "Weihnachtsgeschenke für Hundebesitzer unter 50 €: Ideen für Hund und Katze",
    "beschreibung": "Du suchst ein Weihnachtsgeschenk für Hundebesitzer oder eine Hundemama? Ein gepolstertes Hundegeschirr für die Winterspaziergänge, eine Hundedecke fürs Auto oder eine Katzen-Fensterliege sind Geschenke für Tierfreunde, die im Alltag benutzt werden. Alle Ideen unter 50 € findest du auf der Seite. #hundebesitzer #weihnachtsgeschenke #hund #katze #werbung",
    "emoji": "🐶",
    "seite": "weihnachtsgeschenke",
    "filter": {
      "category": "pets",
      "budget": "15to50"
    },
    "design": "d",
    "foto": "hund weihnachtsbaum",
    "produkte": [
      "Gepolstertes Hundegeschirr",
      "Hundedecke fürs Auto",
      "Intelligenzspielzeug für Hunde",
      "Katzen-Fensterliege",
      "Katzenhöhle zum Kuscheln",
      "Kuschelhaus für Meerschweinchen und Kaninchen"
    ],
    "foto_id": 5932577
  },
  {
    "id": "2026-10-31-fitness-geschenke-zuhause-eltern",
    "datum": "2026-10-31",
    "titel": "Fitness-Geschenke für zu Hause: Ideen für Eltern, die aktiv bleiben wollen",
    "beschreibung": "Mama oder Papa trainiert gerne zu Hause? Verstellbare Kurzhanteln, eine Kettlebell oder ein klappbares Walking Pad sind Home-Workout-Geschenke, die ohne Fitnessstudio auskommen. Im Ratgeber auf der Seite erfährst du, was zu wem passt und worauf du bei wenig Platz achten solltest. #homeworkout #fitnessgeschenke #geschenkefürsportler #werbung",
    "emoji": "🏋️",
    "seite": "home-training-geschenke",
    "filter": {
      "recipient": "parents"
    },
    "design": "d",
    "foto": "fitness training",
    "produkte": [
      "Verstellbares Kurzhantel-Set",
      "Kettlebell",
      "Walking Pad (Laufband klappbar)",
      "Rudergerät",
      "Gymnastikball",
      "Faszienrolle"
    ],
    "foto_id": 2604149
  },
  {
    "id": "2026-10-31-self-care-geschenke-frauen",
    "datum": "2026-10-31",
    "titel": "Self-Care-Geschenke für Frauen: Ideen zum Verwöhnen an Winterabenden",
    "beschreibung": "Du suchst ein Self-Care-Geschenk für die Freundin, Schwester oder Mama? Ein Wellness-Geschenkset, ein Seidenkissenbezug oder ein Mani- und Pediküre-Set sind Weihnachtsgeschenke für Frauen, die sich eine Pause gönnen möchten. Alle Geschenkideen für sie findest du auf der Seite. #selfcare #geschenkfürsie #weihnachtsgeschenke #werbung",
    "emoji": "💆",
    "seite": "geschenke-fuer-frauen",
    "filter": {
      "category": "beauty"
    },
    "design": "b",
    "produkte": [
      "Wellness-Geschenkset",
      "Seidenkissenbezug",
      "Mani- und Pediküre-Set",
      "Flauschiger Bademantel",
      "Gesichtsmasken-Set",
      "Badebomben-Set"
    ]
  },
  {
    "id": "2026-10-31-weihnachtsgeschenke-unter-50",
    "datum": "2026-10-31",
    "titel": "Weihnachtsgeschenke unter 50 €: Ideen für die ganze Familie zum Merken",
    "beschreibung": "Du willst die Weihnachtsgeschenke 2026 dieses Jahr früh erledigen? Ein Nadelfilz-Set für kreative Abende, eine Handkaffeemühle, eine Kuscheldecke mit Ärmeln oder ein Familien-Brettspiel sind Geschenke unter 50 € für Eltern, Freunde und Familie. Alle Ideen nach Empfänger sortiert findest du auf der Seite. #weihnachtsgeschenke #geschenkideen #weihnachten #werbung",
    "emoji": "🎄",
    "seite": "weihnachtsgeschenke",
    "filter": {
      "budget": "15to50"
    },
    "design": "c",
    "produkte": [
      "Nadelfilz-Set für Anfänger",
      "Handkaffeemühle",
      "Kuscheldecke mit Ärmeln",
      "Familien-Brettspiel",
      "Duftkerzen-Set",
      "Multitool"
    ]
  },
  {
    "id": "2026-11-01-geschenke-fuer-kinder-bauen-basteln",
    "datum": "2026-11-01",
    "titel": "Geschenke für Kinder: Ideen zum Bauen, Basteln und Entdecken",
    "beschreibung": "Du suchst Weihnachtsgeschenke für Kinder oder ein Geschenk zum Kindergeburtstag? Ein Experimentierkasten, Klemmbausteine, Bügelperlen oder Walkie-Talkies beschäftigen Kinder auch ohne Bildschirm. Alle Ideen vom Kleinkind bis zum Schulkind findest du auf der Seite. #geschenkefürkinder #weihnachtsgeschenke #kindergeburtstag #werbung",
    "emoji": "🧸",
    "seite": "geschenke-fuer-kinder",
    "filter": {},
    "design": "d",
    "foto": "kinder spielen zimmer",
    "produkte": [
      "Experimentierkasten für Kinder",
      "Klemmbaustein-Set",
      "Bügelperlen-Set",
      "Walkie-Talkies für Kinder",
      "Malset im Koffer",
      "Balance Board aus Holz"
    ],
    "foto_id": 5022349
  },
  {
    "id": "2026-11-01-adventskalender-zum-befuellen-familie",
    "datum": "2026-11-01",
    "titel": "Adventskalender zum Befüllen: Ideen für Kinder und die ganze Familie",
    "beschreibung": "Du möchtest dieses Jahr einen Adventskalender zum Befüllen statt Schokolade? Mit Leerkalender, Puzzle-Adventskalender oder Spielzeug-Adventskalender findest du für Kinder und Familie etwas Passendes. Jetzt ist noch Zeit, die 24 Türchen entspannt vorzubereiten – alle Ideen stehen auf der Seite. #adventskalender #adventskalenderbefüllen #weihnachten #werbung",
    "emoji": "🎁",
    "seite": "adventskalender",
    "filter": {
      "recipient": "kids",
      "budget": "15to50"
    },
    "design": "d",
    "foto": "weihnachten basteln",
    "produkte": [
      "Adventskalender zum Befüllen",
      "Puzzle-Adventskalender",
      "Spielzeug-Adventskalender für Kinder"
    ],
    "foto_id": 7649621
  },
  {
    "id": "2026-11-01-geschenke-tierliebe-kinder",
    "datum": "2026-11-01",
    "titel": "Geschenke für tierliebe Kinder: Ideen für Katze, Kaninchen und Meerschweinchen",
    "beschreibung": "Dein Kind liebt sein Haustier? Ein Katzentunnel, ein Kuschelhaus für Meerschweinchen oder ein Pfotenabdruck-Set sind schöne Geschenke für Tierfreunde. So werden Weihnachtsgeschenke für Katzenliebhaber und kleine Tierfans zum gemeinsamen Erlebnis. Alle Ideen findest du auf der Seite. #geschenkefürtierfreunde #haustiere #geschenkefürkinder #werbung",
    "emoji": "🐱",
    "seite": "geschenke-fuer-tierfreunde",
    "filter": {
      "recipient": "kids"
    },
    "design": "d",
    "foto": "kind katze",
    "produkte": [
      "Katzentunnel",
      "Kuschelhaus für Meerschweinchen und Kaninchen",
      "Pfotenabdruck-Set",
      "Interaktives Katzenspielzeug",
      "Knabberspielzeug für Kleintiere",
      "Katzenhöhle zum Kuscheln"
    ],
    "foto_id": 4097327
  },
  {
    "id": "2026-11-01-sportgeschenke-maenner-zuhause",
    "datum": "2026-11-01",
    "titel": "Geschenke für Männer, die zu Hause trainieren: Ideen fürs Home-Workout",
    "beschreibung": "Du suchst ein Geschenk für ihn, der gern zu Hause trainiert? Ein verstellbares Kurzhantel-Set, eine Massagepistole oder eine beheizbare Weste sind Sportgeschenke für Männer, die auch im Winter genutzt werden. Mehr Weihnachtsgeschenke für Männer findest du auf der Seite. #homeworkout #geschenkefürmänner #geschenkefürsportler #werbung",
    "emoji": "🏋️",
    "seite": "geschenke-fuer-maenner",
    "filter": {
      "category": "sport"
    },
    "design": "d",
    "foto": "hantel gewichte",
    "produkte": [
      "Verstellbares Kurzhantel-Set",
      "Massagepistole",
      "Beheizbare Weste"
    ],
    "foto_id": 595529
  },
  {
    "id": "2026-11-01-geschenke-teenager-unter-15-euro",
    "datum": "2026-11-01",
    "titel": "Geschenke für Teenager unter 15 €: kleine Ideen fürs Zimmer und für Freunde",
    "beschreibung": "Du suchst kleine Geschenke für Teenager oder Nikolausgeschenke für Jugendliche? Eine Sunset-Lampe, ein Bullet-Journal-Notizbuch oder ein Kartenspiel für Partys passen zu vielen Interessen. Im Ratgeber auf der Seite erfährst du, was zu wem passt und welche Fehler du vermeiden kannst. #geschenkefürteenager #kleinegeschenke #nikolaus #werbung",
    "emoji": "🎧",
    "seite": "geschenke-fuer-teenager",
    "filter": {
      "budget": "under15"
    },
    "design": "b",
    "produkte": [
      "Sunset-Lampe",
      "Bullet-Journal-Notizbuch",
      "Kartenspiel für Partys",
      "LED-Strip mit App-Steuerung",
      "Gaming-Mauspad XXL",
      "Badebomben-Set"
    ]
  },
  {
    "id": "2026-11-03-geschenke-fuer-gamer-unter-50",
    "datum": "2026-11-03",
    "titel": "Geschenke für Gamer unter 50 €: Ideen von Headset bis Neonschild",
    "beschreibung": "Du suchst Geschenke für Gamer unter 50 Euro oder ein Geschenk für Zocker zu Weihnachten? Ein Gaming-Headset, eine Gaming-Maus oder ein USB-Mikrofon fürs Streaming passen zu vielen, die gern am PC oder an der Konsole spielen. Alle Ideen findest du auf der Seite. #geschenkefürgamer #gaming #weihnachtsgeschenke #werbung",
    "emoji": "🎮",
    "seite": "geschenke-fuer-gamer",
    "filter": {
      "budget": "15to50"
    },
    "design": "d",
    "foto": "gaming zimmer",
    "produkte": [
      "Gaming-Headset",
      "Gaming-Maus",
      "USB-Mikrofon für Streaming",
      "LED-Neonschild fürs Zimmer",
      "Ringlicht mit Handyhalter"
    ],
    "foto_id": 3264751
  },
  {
    "id": "2026-11-03-kaffeeliebhaber-unter-50",
    "datum": "2026-11-03",
    "titel": "Geschenke für Kaffeeliebhaber unter 50 €: Handmühle, French Press und mehr",
    "beschreibung": "Du suchst Geschenke für Kaffeeliebhaber oder ein kleines Weihnachtsgeschenk für alle, die morgens nicht ohne Tasse starten? Eine Handkaffeemühle, eine French Press oder ein Milchaufschäumer machen die Kaffeepause zu Hause schöner. Alle Ideen unter 50 € findest du auf der Seite. #kaffeeliebe #geschenkefürkaffeeliebhaber #weihnachtsgeschenke #werbung",
    "emoji": "☕",
    "seite": "geschenke-fuer-kaffeeliebhaber",
    "filter": {
      "budget": "15to50"
    },
    "design": "d",
    "foto": "kaffee tasse bohnen",
    "produkte": [
      "Handkaffeemühle",
      "French Press",
      "Elektrischer Milchaufschäumer"
    ],
    "foto_id": 2714970
  },
  {
    "id": "2026-11-03-wichtelgeschenke-zuhause-unter-15",
    "datum": "2026-11-03",
    "titel": "Wichtelgeschenke fürs Zuhause unter 15 €: Ideen für gemütliche Winterabende",
    "beschreibung": "Du suchst Wichtelgeschenke unter 15 Euro, die nicht im Schrank verschwinden? Ein Windlicht-Set aus Glas, eine Wärmflasche mit Strickbezug oder ein Kräutergarten-Anzuchtset sind kleine Geschenke für Kollegen und Freunde, die zu Hause gern genutzt werden. Alle Ideen nach Budget findest du auf der Seite. #wichtelgeschenke #wichteln #kleinegeschenke #werbung",
    "emoji": "🕯️",
    "seite": "wichtelgeschenke-unter-15-euro",
    "filter": {
      "category": "home"
    },
    "design": "d",
    "produkte": [
      "Windlicht-Set aus Glas",
      "Wärmflasche mit Strickbezug",
      "Kräutergarten-Anzuchtset"
    ],
    "foto": "kerzen winter gemütlich",
    "foto_id": 8512488
  },
  {
    "id": "2026-11-03-nikolausgeschenke-unter-50",
    "datum": "2026-11-03",
    "titel": "Nikolausgeschenke unter 50 €: Ideen für Kinder und Erwachsene",
    "beschreibung": "Darf es zum Nikolaus etwas mehr sein als Schokolade? Eine Kuscheldecke mit Ärmeln, ein Sternenhimmel-Projektor oder ein Malset im Koffer sind Nikolausgeschenke für Kinder und Erwachsene, die auch nach dem 6. Dezember Freude machen. Alle Ideen findest du auf der Seite. #nikolaus #nikolausgeschenke #geschenkideen #werbung",
    "emoji": "🎅",
    "seite": "nikolausgeschenke",
    "filter": {
      "budget": "15to50"
    },
    "design": "d",
    "foto": "nikolaus stiefel",
    "produkte": [
      "Kuscheldecke mit Ärmeln",
      "Sternenhimmel-Projektor",
      "Malset im Koffer"
    ],
    "foto_id": 3009717
  },
  {
    "id": "2026-11-03-katzenbesitzer-hundebesitzer-bis-150",
    "datum": "2026-11-03",
    "titel": "Geschenke für Katzenbesitzer und Hundebesitzer bis 150 €: größere Ideen",
    "beschreibung": "Du suchst ein größeres Geschenk für Katzenbesitzer oder Hundebesitzer? Ein Katzen-Kratzbaum, ein Hundebett mit erhöhtem Rand oder ein automatischer Futterspender sind Weihnachtsgeschenke für Katzenliebhaber und Hundefans, die im Alltag gebraucht werden. Alle Ideen findest du auf der Seite. #geschenkefürtierfreunde #katzenliebe #hundeliebe #werbung",
    "emoji": "🐱",
    "seite": "geschenke-fuer-tierfreunde",
    "filter": {
      "budget": "50to150"
    },
    "design": "d",
    "foto": "katze fenster",
    "produkte": [
      "Katzen-Kratzbaum",
      "Hundebett mit erhöhtem Rand",
      "Automatischer Futterspender"
    ],
    "foto_id": 10110760
  },
  {
    "id": "2026-11-05-weihnachtsgeschenke-eltern-bis-150",
    "datum": "2026-11-05",
    "titel": "Weihnachtsgeschenke für Eltern bis 150 €: Ideen zum Merken vor der Black Week",
    "beschreibung": "Du suchst Weihnachtsgeschenke für Eltern und willst dich mit den Geschwistern zusammentun? Ein digitaler Bilderrahmen, eine Heißluftfritteuse oder ein Gusseisentopf sind größere Geschenke für Mama und Papa, die im Alltag wirklich benutzt werden. Merk dir die Ideen schon vor dem Black Friday – alle findest du nach Budget sortiert auf der Seite. #weihnachtsgeschenke #geschenkefüreltern #blackweek #werbung",
    "emoji": "🎄",
    "seite": "weihnachtsgeschenke",
    "filter": {
      "recipient": "parents",
      "budget": "50to150"
    },
    "design": "d",
    "foto": "wohnzimmer weihnachtsbaum sofa",
    "produkte": [
      "Digitaler Bilderrahmen mit WLAN",
      "Heißluftfritteuse",
      "Gusseisentopf mit Deckel",
      "Elektrische Heizdecke"
    ],
    "foto_id": 6905872
  },
  {
    "id": "2026-11-05-geschenke-fuer-mama-unter-50",
    "datum": "2026-11-05",
    "titel": "Geschenke für Mama unter 50 €: Teekanne, Fotoalbum und Kuscheldecke",
    "beschreibung": "Du suchst ein Geschenk für Mama oder ein Weihnachtsgeschenk für die Oma? Eine Teekanne aus Glas mit Stövchen, ein Fotoalbum zum Einkleben oder eine Kuscheldecke mit Ärmeln sind persönliche Geschenke für gemütliche Winterabende. Alle Ideen unter 50 Euro findest du auf der Seite. #geschenkefürmama #geschenkefürfrauen #weihnachtsgeschenke #werbung",
    "emoji": "🫖",
    "seite": "geschenke-fuer-frauen",
    "filter": {
      "recipient": "parents",
      "budget": "15to50"
    },
    "design": "d",
    "foto": "tee buch gemütlich",
    "produkte": [
      "Teekanne aus Glas mit Stövchen",
      "Fotoalbum zum Einkleben",
      "Kuscheldecke mit Ärmeln",
      "Duftkerzen-Set",
      "Tee-Geschenkset"
    ],
    "foto_id": 8295812
  },
  {
    "id": "2026-11-05-geschenke-fuer-papa-black-friday",
    "datum": "2026-11-05",
    "titel": "Geschenke für Papa unter 50 €: Ideen für Grill und Werkstatt vor dem Black Friday",
    "beschreibung": "Du brauchst noch ein Geschenk für Papa oder ein Weihnachtsgeschenk für den Opa? Ein Multitool, ein digitales Grillthermometer oder ein Grillbesteck-Set im Koffer sind Geschenke für Männer, die gern anpacken. Merk dir die Ideen schon vor dem Black Friday. Alle findest du auf der Seite. #geschenkefürpapa #geschenkefürmänner #blackfriday #werbung",
    "emoji": "🔧",
    "seite": "geschenke-fuer-maenner",
    "filter": {
      "recipient": "parents",
      "budget": "15to50"
    },
    "design": "d",
    "foto": "werkzeug holz tisch",
    "produkte": [
      "Multitool",
      "Digitales Grillthermometer",
      "Grillbesteck-Set im Koffer",
      "Aufladbare LED-Taschenlampe",
      "Uhrenbox aus Holz"
    ],
    "foto_id": 4070631
  },
  {
    "id": "2026-11-05-geschenke-fuer-hundebesitzer-unter-50",
    "datum": "2026-11-05",
    "titel": "Geschenke für Hundebesitzer unter 50 €: Pullover, Geschirr und Decke fürs Auto",
    "beschreibung": "Du suchst ein Geschenk für Hundebesitzer, das auch im Winter gebraucht wird? Ein Hundepullover, ein gepolstertes Hundegeschirr oder eine Hundedecke fürs Auto passen zu kalten Spaziergängen und sind schöne Weihnachtsgeschenke für Tierfreunde. Alle Ideen für Hund und Katze findest du auf der Seite. #geschenkefürhundebesitzer #hundeliebe #tierfreunde #werbung",
    "emoji": "🐕",
    "seite": "geschenke-fuer-tierfreunde",
    "filter": {
      "recipient": "household",
      "budget": "15to50"
    },
    "design": "d",
    "foto": "hund winter spaziergang",
    "produkte": [
      "Hundepullover für den Winter",
      "Gepolstertes Hundegeschirr",
      "Hundedecke fürs Auto",
      "Hunde-Regenmantel",
      "Intelligenzspielzeug für Hunde"
    ],
    "foto_id": 6884916
  },
  {
    "id": "2026-11-05-fitness-geschenke-unter-50",
    "datum": "2026-11-05",
    "titel": "Fitness-Geschenke für Eltern unter 50 €: Yogamatte, Kettlebell und Stepper",
    "beschreibung": "Du suchst Fitness-Geschenke für Mama und Papa, die zu Hause trainieren? Eine rutschfeste Yogamatte, eine Kettlebell oder ein Aerobic-Stepper sind Geschenke fürs Home-Workout, die wenig Platz brauchen. Alle Ideen für das Training zu Hause findest du auf der Seite. #fitnessgeschenke #homeworkout #geschenkideen #werbung",
    "emoji": "🏋️",
    "seite": "home-training-geschenke",
    "filter": {
      "recipient": "parents",
      "budget": "15to50"
    },
    "design": "c",
    "produkte": [
      "Yogamatte rutschfest",
      "Kettlebell",
      "Gymnastikball",
      "Klimmzugstange für den Türrahmen",
      "Aerobic-Stepper höhenverstellbar"
    ]
  },
  {
    "id": "2026-11-09-geschenke-fuer-eltern-oma-opa",
    "datum": "2026-11-09",
    "titel": "Geschenke für Eltern, Oma und Opa: Fotoalbum, Rezeptbuch und mehr zu Weihnachten",
    "beschreibung": "Du suchst Weihnachtsgeschenke für Eltern oder ein persönliches Geschenk für Oma und Opa? Ein Fotoalbum zum Einkleben, ein digitaler Bilderrahmen oder ein Rezeptbuch zum Selbstschreiben halten Erinnerungen fest und passen auch zu Großeltern, die schon alles haben. Alle Ideen nach Budget sortiert findest du auf der Seite. #geschenkefüreltern #geschenkefüromaundopa #weihnachtsgeschenke #werbung",
    "emoji": "👵",
    "seite": "geschenke-fuer-eltern-und-grosseltern",
    "filter": {},
    "board": "eltern",
    "design": "d",
    "foto": "großeltern enkel",
    "produkte": [
      "Fotoalbum zum Einkleben",
      "Digitaler Bilderrahmen mit WLAN",
      "Rezeptbuch zum Selbstschreiben",
      "Teekanne aus Glas mit Stövchen",
      "Kuscheldecke mit Ärmeln",
      "Familien-Brettspiel"
    ],
    "foto_id": 373441
  },
  {
    "id": "2026-11-09-kaffeeliebhaber-eltern",
    "datum": "2026-11-09",
    "titel": "Geschenke für Kaffeeliebhaber: Ideen für Mama, Papa und alle, die morgens Kaffee brauchen",
    "beschreibung": "Du suchst ein Weihnachtsgeschenk für Kaffeeliebhaber oder ein Geschenk für Eltern, die ohne Kaffee nicht in den Tag starten? Eine French Press, ein elektrischer Milchaufschäumer oder eine Handkaffeemühle bringen Abwechslung ins Frühstück. Alle Ideen für Kaffeetrinker findest du auf der Seite. #geschenkefürkaffeeliebhaber #kaffeeliebe #weihnachtsgeschenke #werbung",
    "emoji": "☕",
    "seite": "geschenke-fuer-kaffeeliebhaber",
    "filter": {
      "recipient": "parents"
    },
    "design": "d",
    "foto": "kaffee kekse weihnachten",
    "produkte": [
      "French Press",
      "Elektrischer Milchaufschäumer",
      "Handkaffeemühle",
      "Milchkännchen für Latte Art",
      "Edelstahl-Thermobecher",
      "Kaffeevollautomat"
    ],
    "foto_id": 1891445
  },
  {
    "id": "2026-11-09-geschenke-oma-opa-mit-haustier",
    "datum": "2026-11-09",
    "titel": "Geschenke für Hundebesitzer und Katzenfreunde: Ideen für Eltern, Oma und Opa mit Haustier",
    "beschreibung": "Du suchst ein Geschenk für Hundebesitzer oder ein Geschenk für Katzenbesitzer in der Familie? Für Eltern, Oma und Opa mit Haustier passen eine Hundedecke fürs Auto, ein Schnüffelteppich oder eine Katzen-Fensterliege, und für Kaninchen und Meerschweinchen eine Heuraufe. Alle Ideen für Tierfreunde findest du auf der Seite. #geschenkefürhundebesitzer #geschenkefürkatzenbesitzer #tierfreunde #werbung",
    "emoji": "🐶",
    "seite": "geschenke-fuer-tierfreunde",
    "filter": {
      "recipient": "parents"
    },
    "design": "d",
    "foto": "senior hund sofa",
    "produkte": [
      "Hundedecke fürs Auto",
      "Schnüffelteppich für Hunde",
      "Katzen-Fensterliege",
      "Katzenhöhle zum Kuscheln",
      "Fellpflegebürste für Hunde",
      "Heuraufe für Kaninchen und Meerschweinchen"
    ],
    "foto_id": 2579885
  },
  {
    "id": "2026-11-09-home-workout-geschenke-bis-150",
    "datum": "2026-11-09",
    "titel": "Home-Workout Geschenke bis 150 €: Ideen fürs Training zu Hause vor dem Black Friday",
    "beschreibung": "Du suchst Fitness-Geschenke für alle, die lieber zu Hause trainieren? Eine klappbare Hantelbank oder ein verstellbares Kurzhantel-Set brauchen wenig Platz und passen gut in die Ecke im Wohnzimmer oder Keller. Merk dir die Ideen schon vor dem Black Friday. Alle Geschenke fürs Home-Workout findest du auf der Seite. #homeworkout #fitnessgeschenke #homegym #werbung",
    "emoji": "🏋️",
    "seite": "home-training-geschenke",
    "filter": {
      "budget": "50to150"
    },
    "design": "d",
    "foto": "gewichte sport",
    "produkte": [
      "Klappbare Hantelbank",
      "Verstellbares Kurzhantel-Set",
      "Massagepistole"
    ],
    "foto_id": 3324977
  },
  {
    "id": "2026-11-09-geschenke-teenager-unter-50",
    "datum": "2026-11-09",
    "titel": "Geschenke für Teenager unter 50 €: Ideen zum Merken vor dem Black Friday",
    "beschreibung": "Du suchst ein Weihnachtsgeschenk für Teenager, das nicht nur im Regal steht? Ein Sternenhimmel-Projektor, ein LED-Neonschild fürs Zimmer oder ein Handlettering-Set sind Geschenke für Jugendliche, die zu Hause wirklich genutzt werden. Alle Ideen unter 50 € findest du auf der Seite. #geschenkefürteenager #geschenkefürjugendliche #weihnachtsgeschenke #werbung",
    "emoji": "🎧",
    "seite": "geschenke-fuer-teenager",
    "filter": {
      "budget": "15to50"
    },
    "design": "b",
    "produkte": [
      "Sternenhimmel-Projektor",
      "LED-Neonschild fürs Zimmer",
      "Handlettering-Set",
      "Bluetooth-Lautsprecher wasserdicht",
      "Klemmbaustein-Set",
      "Kuscheldecke mit Ärmeln"
    ]
  },
  {
    "id": "2026-11-10-geschenke-fuer-kinder-15-bis-50",
    "datum": "2026-11-10",
    "titel": "Geschenke für Kinder von 15 bis 50 €: Ideen zum Bauen, Basteln und Entdecken",
    "beschreibung": "Du suchst Weihnachtsgeschenke für Kinder, die nicht nach einem Tag in der Ecke liegen? Ein Experimentierkasten, ein Klemmbaustein-Set oder ein Malset im Koffer laden zum Forschen und kreativen Spielen ein, und Walkie-Talkies bringen Bewegung ins Kinderzimmer. Alle Geschenkideen für Kinder von 15 bis 50 € findest du auf der Seite. #geschenkefürkinder #weihnachtsgeschenke #spielzeug #werbung",
    "emoji": "🧸",
    "seite": "geschenke-fuer-kinder",
    "filter": {
      "budget": "15to50"
    },
    "design": "d",
    "foto": "kinder basteln tisch",
    "produkte": [
      "Experimentierkasten für Kinder",
      "Klemmbaustein-Set",
      "Malset im Koffer",
      "Walkie-Talkies für Kinder",
      "Kinderkamera digital",
      "Familien-Brettspiel"
    ],
    "foto_id": 4052803
  },
  {
    "id": "2026-11-10-nikolausgeschenke-fuer-erwachsene",
    "datum": "2026-11-10",
    "titel": "Nikolausgeschenke für Erwachsene: kleine Ideen für den Stiefel",
    "beschreibung": "Du suchst ein Nikolausgeschenk für den Partner, die Mitbewohnerin oder Kollegen? Eine Wärmflasche mit Strickbezug, ein Windlicht-Set oder ein Handcreme-Set passen in jeden Stiefel, und für Plätzchenfans gibt es Ausstecher. Kleine Geschenke für Erwachsene zum 6. Dezember findest du alle auf der Seite. #nikolausgeschenke #nikolaus #kleinegeschenke #werbung",
    "emoji": "🎅",
    "seite": "nikolausgeschenke",
    "filter": {
      "recipient": "household"
    },
    "design": "d",
    "foto": "nikolaus stiefel",
    "produkte": [
      "Wärmflasche mit Strickbezug",
      "Windlicht-Set aus Glas",
      "Handcreme-Set",
      "Plätzchen-Ausstecher-Set",
      "Kuscheldecke mit Ärmeln",
      "Bullet-Journal-Notizbuch"
    ],
    "foto_id": 3009717
  },
  {
    "id": "2026-11-10-geschenke-fuer-gamer-unter-15",
    "datum": "2026-11-10",
    "titel": "Geschenke für Gamer unter 15 €: kleine Ideen für Zocker",
    "beschreibung": "Du suchst ein kleines Geschenk für Gamer zum Wichteln oder für den Nikolausstiefel? Ein großes Gaming-Mauspad, ein Headset-Ständer für den Schreibtisch oder ein LED-Strip fürs Zimmer werden beim Zocken jeden Tag genutzt. Alle Gaming-Geschenke unter 15 € findest du auf der Seite. #geschenkefürgamer #gaming #wichtelgeschenke #werbung",
    "emoji": "🎮",
    "seite": "geschenke-fuer-gamer",
    "filter": {
      "budget": "under15"
    },
    "design": "c",
    "produkte": [
      "Gaming-Mauspad XXL",
      "Headset-Ständer für den Schreibtisch",
      "LED-Strip mit App-Steuerung"
    ]
  },
  {
    "id": "2026-11-10-wichtelgeschenke-fuer-teenager",
    "datum": "2026-11-10",
    "titel": "Wichtelgeschenke für Teenager unter 15 €: Ideen für die Klasse",
    "beschreibung": "Du suchst Wichtelgeschenke für die Klasse oder ein kleines Geschenk für Jugendliche? Eine Sunset-Lampe, ein Kartenspiel für Partys oder ein Bullet-Journal-Notizbuch kommen bei Teenagern gut an und bleiben unter 15 €. Alle Wichtelideen für Teenager findest du auf der Seite. #wichtelgeschenke #geschenkefürteenager #wichteln #werbung",
    "emoji": "🎁",
    "seite": "wichtelgeschenke-unter-15-euro",
    "filter": {
      "recipient": "teenager"
    },
    "design": "b",
    "produkte": [
      "Sunset-Lampe",
      "Kartenspiel für Partys",
      "Bullet-Journal-Notizbuch",
      "LED-Strip mit App-Steuerung",
      "Gesichtsmasken-Set",
      "Springseil mit Zähler"
    ]
  },
  {
    "id": "2026-11-10-geschenk-fuer-hundebesitzer-teenager",
    "datum": "2026-11-10",
    "titel": "Geschenk für Hundebesitzer: Ideen für Teenager mit eigenem Hund",
    "beschreibung": "Du suchst ein Geschenk für Hundebesitzer, die jeden Tag mit dem Hund unterwegs sind? Für Jugendliche mit Hund passen ein LED-Leuchthalsband für dunkle Abende, ein Leckerli-Beutel für Spaziergänge oder ein Hundehandtuch für nasse Pfoten. Alle Geschenke für Tierfreunde findest du auf der Seite. #geschenkfürhundebesitzer #hundeliebe #tierfreunde #werbung",
    "emoji": "🐕",
    "seite": "geschenke-fuer-tierfreunde",
    "filter": {
      "recipient": "teenager"
    },
    "design": "d",
    "foto": "mädchen hund sofa",
    "produkte": [
      "LED-Leuchthalsband für Hunde",
      "Leckerli-Beutel für Spaziergänge",
      "Hundehandtuch aus Mikrofaser",
      "Intelligenzspielzeug für Hunde",
      "Fellpflegebürste für Hunde",
      "Interaktives Katzenspielzeug"
    ],
    "foto_id": 1866531
  },
  {
    "id": "2026-11-12-weihnachtsgeschenke-unter-15-euro",
    "datum": "2026-11-12",
    "titel": "Weihnachtsgeschenke unter 15 €: kleine Ideen für Kollegen, Freunde und Familie",
    "beschreibung": "Du suchst kleine Weihnachtsgeschenke unter 15 Euro oder ein Geschenk für Kollegen zu Weihnachten? Ein Windlicht-Set aus Glas, eine Wärmflasche mit Strickbezug oder ein Edelstahl-Thermobecher passen fast immer und sprengen kein Budget. Alle Weihnachtsgeschenke unter 15 € findest du auf der Seite. #weihnachtsgeschenke #kleinegeschenke #geschenkideen #werbung",
    "emoji": "🎄",
    "seite": "weihnachtsgeschenke",
    "filter": {
      "budget": "under15"
    },
    "design": "d",
    "foto": "kerzen geschenke tisch",
    "produkte": [
      "Windlicht-Set aus Glas",
      "Wärmflasche mit Strickbezug",
      "Edelstahl-Thermobecher",
      "Puzzle 1000 Teile",
      "Handcreme-Set",
      "Plätzchen-Ausstecher-Set"
    ],
    "foto_id": 1849900
  },
  {
    "id": "2026-11-12-geschenk-fuer-sie-bis-150",
    "datum": "2026-11-12",
    "titel": "Geschenk für sie bis 150 €: größere Ideen für Freundin, Frau und Mama",
    "beschreibung": "Du suchst ein Geschenk für sie, das ein bisschen größer ausfallen darf – für die Freundin, die Frau oder die Mama? Eine Sofortbildkamera für gemeinsame Erinnerungen, eine Warmluftbürste oder eine elektrische Heizdecke für gemütliche Winterabende sind schöne Weihnachtsgeschenke für Frauen. Alle Ideen nach Budget sortiert findest du auf der Seite. #geschenkfürsie #weihnachtsgeschenke #geschenkefürfrauen #werbung",
    "emoji": "💝",
    "seite": "geschenke-fuer-frauen",
    "filter": {
      "budget": "50to150"
    },
    "design": "d",
    "foto": "frau decke sofa",
    "produkte": [
      "Sofortbildkamera",
      "Warmluftbürste",
      "Elektrische Heizdecke",
      "Hängesessel"
    ],
    "foto_id": 3281583
  },
  {
    "id": "2026-11-12-geschenke-maenner-kochen-grillen",
    "datum": "2026-11-12",
    "titel": "Geschenke für Männer, die gern kochen und grillen: Ideen für Weihnachten",
    "beschreibung": "Du suchst ein Weihnachtsgeschenk für Männer, die gern am Herd oder am Grill stehen? Ein digitales Grillthermometer, ein Grillbesteck-Set im Koffer oder ein Gusseisentopf mit Deckel sind Geschenke für Hobbyköche, die oft im Einsatz sind. Alle Geschenkideen für Männer findest du auf der Seite. #geschenkefürmänner #grillen #hobbykoch #werbung",
    "emoji": "🔥",
    "seite": "geschenke-fuer-maenner",
    "filter": {
      "category": "kitchen"
    },
    "design": "b",
    "produkte": [
      "Digitales Grillthermometer",
      "Grillbesteck-Set im Koffer",
      "Gusseisentopf mit Deckel",
      "Edelstahl-Thermobecher"
    ]
  },
  {
    "id": "2026-11-12-kleine-geschenke-fuer-kinder-unter-15",
    "datum": "2026-11-12",
    "titel": "Kleine Geschenke für Kinder unter 15 €: Basteln, Malen und Vorlesen",
    "beschreibung": "Du suchst kleine Geschenke für Kinder unter 15 Euro – als Nikolausgeschenk, für den Adventskalender oder zu Weihnachten? Ein Bügelperlen-Set, ein Window-Color-Set oder ein Vorlese-Bilderbuch zu Weihnachten machen Kindern Freude und regen zum Basteln an. Alle Geschenke für Kinder findest du auf der Seite. #geschenkefürkinder #basteln #weihnachten #werbung",
    "emoji": "🧸",
    "seite": "geschenke-fuer-kinder",
    "filter": {
      "budget": "under15"
    },
    "design": "d",
    "foto": "kinder basteln tisch",
    "produkte": [
      "Bügelperlen-Set",
      "Window-Color-Set für Kinder",
      "Vorlese-Bilderbuch zu Weihnachten",
      "Knete-Set für Kinder",
      "Kinder-Taschenlampe als Projektor"
    ],
    "foto_id": 4052803
  },
  {
    "id": "2026-11-12-weihnachtsgeschenke-fuer-katzenbesitzer",
    "datum": "2026-11-12",
    "titel": "Weihnachtsgeschenke für Katzenbesitzer: Ideen für Katze und Halter",
    "beschreibung": "Du suchst Geschenke für Katzenbesitzer oder ein Weihnachtsgeschenk für die Katze selbst? Ein Spielkissen mit Katzenminze, eine Katzenhöhle zum Kuscheln oder eine Katzen-Fensterliege für den Ausblick freuen Tier und Halter gleichermaßen. Alle Weihnachtsgeschenke für Tierfreunde findest du auf der Seite. #geschenkfürkatzenbesitzer #katzenliebe #weihnachtsgeschenke #werbung",
    "emoji": "🐈",
    "seite": "weihnachtsgeschenke",
    "filter": {
      "category": "pets"
    },
    "design": "d",
    "foto": "katze weihnachtsbaum",
    "produkte": [
      "Spielkissen mit Katzenminze",
      "Katzenhöhle zum Kuscheln",
      "Katzen-Fensterliege",
      "Kratzbrett aus Wellpappe",
      "Katzentunnel",
      "Erhöhter Katzennapf aus Keramik"
    ],
    "foto_id": 3822157
  },
  {
    "id": "2026-11-15-geschenke-fuer-hobbykoeche",
    "datum": "2026-11-15",
    "titel": "Geschenke für Hobbyköche: Ideen für alle, die gern kochen und Gäste einladen",
    "beschreibung": "Du suchst Geschenke für Hobbyköche – zu Weihnachten oder zum Geburtstag? Ein Gusseisentopf mit Deckel, ein Pizzastein für den Backofen oder eine Nudelmaschine werden in der Küche wirklich benutzt, und mit einem Gewürzmühlen-Set ist auch ein kleines Geschenk für Kochfans dabei. Alle Ideen nach Budget sortiert findest du auf der Seite. #geschenkefürhobbyköche #kochen #weihnachtsgeschenke #werbung",
    "emoji": "🍳",
    "seite": "geschenke-fuer-hobbykoeche",
    "filter": {},
    "design": "d",
    "foto": "kochen küche gemüse",
    "produkte": [
      "Gusseisentopf mit Deckel",
      "Pizzastein für den Backofen",
      "Nudelmaschine",
      "Gewürzmühlen-Set für Salz und Pfeffer",
      "Digitales Grillthermometer",
      "Rezeptbuch zum Selbstschreiben"
    ],
    "foto_id": 1979272
  },
  {
    "id": "2026-11-15-geschenk-fuer-hundebesitzer-unter-15",
    "datum": "2026-11-15",
    "titel": "Geschenk für Hundebesitzer unter 15 €: kleine Ideen für Weihnachten",
    "beschreibung": "Du suchst ein kleines Geschenk für Hundebesitzer oder ein Wichtelgeschenk für die Kollegin mit Hund? Ein Schnüffelteppich, ein LED-Leuchthalsband für die dunklen Gassirunden oder ein Hundehandtuch aus Mikrofaser bleiben unter 15 € und werden im Winter oft gebraucht. Auch für Katzenbesitzer ist etwas dabei. Alle Ideen findest du auf der Seite. #geschenkfürhundebesitzer #hundeliebe #wichtelgeschenke #werbung",
    "emoji": "🐕",
    "seite": "geschenke-fuer-tierfreunde",
    "filter": {
      "recipient": "household",
      "budget": "under15"
    },
    "design": "d",
    "foto": "hund decke sofa",
    "produkte": [
      "Schnüffelteppich für Hunde",
      "LED-Leuchthalsband für Hunde",
      "Hundehandtuch aus Mikrofaser",
      "Leckerli-Beutel für Spaziergänge",
      "Fellpflegebürste für Hunde",
      "Spielkissen mit Katzenminze"
    ],
    "foto_id": 4526558
  },
  {
    "id": "2026-11-15-home-workout-geschenke-fuer-partner",
    "datum": "2026-11-15",
    "titel": "Home Workout Geschenke für Partner und Freunde: Ideen fürs Training zu Hause",
    "beschreibung": "Du suchst Fitness Geschenke für den Partner, die beste Freundin oder einen Kollegen, der zu Hause trainiert? Gewichtsmanschetten, ein Fitnessbänder-Set, eine rutschfeste Yogamatte oder ein Balance Board aus Holz passen auch ins kleine Wohnzimmer – gerade rechtzeitig für gute Vorsätze im neuen Jahr. Alle Home-Training-Ideen findest du auf der Seite. #homeworkout #fitnessgeschenke #trainingzuhause #werbung",
    "emoji": "🏋️",
    "seite": "home-training-geschenke",
    "filter": {
      "recipient": "household"
    },
    "design": "c",
    "produkte": [
      "Gewichtsmanschetten für Arme und Beine",
      "Fitnessbänder-Set",
      "Yogamatte rutschfest",
      "Balance Board aus Holz",
      "Faszienrolle",
      "Pilates-Ring"
    ]
  },
  {
    "id": "2026-11-15-gemuetliche-weihnachtsgeschenke-zuhause",
    "datum": "2026-11-15",
    "titel": "Gemütliche Weihnachtsgeschenke fürs Zuhause: Kuscheldecke, Hausschuhe und Windlichter",
    "beschreibung": "Du suchst Weihnachtsgeschenke für gemütliche Winterabende – für die Freundin, die Eltern oder den Partner? Eine Kuscheldecke mit Ärmeln, Plüsch-Hausschuhe, ein Windlicht-Set aus Glas oder eine Wärmflasche mit Strickbezug machen das Sofa noch gemütlicher. Merk dir die Ideen schon jetzt, bevor am 19. November die Black Week bei Amazon beginnt. Alle Weihnachtsgeschenke findest du auf der Seite. #weihnachtsgeschenke #gemütlich #cozyhome #werbung",
    "emoji": "🕯️",
    "seite": "weihnachtsgeschenke",
    "filter": {
      "category": "home"
    },
    "design": "d",
    "foto": "wohnzimmer kerzen decke",
    "produkte": [
      "Kuscheldecke mit Ärmeln",
      "Plüsch-Hausschuhe",
      "Windlicht-Set aus Glas",
      "Wärmflasche mit Strickbezug",
      "Duftkerzen-Set",
      "Elektrische Heizdecke"
    ],
    "foto_id": 8230254
  },
  {
    "id": "2026-11-15-wichtelgeschenke-fuer-erwachsene-unter-15",
    "datum": "2026-11-15",
    "titel": "Wichtelgeschenke für Erwachsene unter 15 €: Ideen für Kollegen und Familie",
    "beschreibung": "Du suchst Wichtelgeschenke für Kollegen oder fürs Familienwichteln unter Erwachsenen? Ein Edelstahl-Thermobecher, ein Puzzle mit 1000 Teilen, ein Handcreme-Set oder ein Kräutergarten-Anzuchtset sind kleine Geschenke unter 15 €, die nicht in der Schublade landen. Alle Wichtelgeschenke findest du auf der Seite. #wichtelgeschenke #wichteln #geschenkfürkollegen #werbung",
    "emoji": "🎁",
    "seite": "wichtelgeschenke-unter-15-euro",
    "filter": {
      "recipient": "parents"
    },
    "design": "b",
    "produkte": [
      "Edelstahl-Thermobecher",
      "Puzzle 1000 Teile",
      "Handcreme-Set",
      "Kräutergarten-Anzuchtset",
      "Windlicht-Set aus Glas",
      "Briefpapier-Set"
    ]
  },
  {
    "id": "2026-11-17-geschenke-fuer-oma-und-opa-unter-50",
    "datum": "2026-11-17",
    "titel": "Geschenke für Oma und Opa unter 50 €: Fotoalbum, Teekanne und gemütliche Ideen",
    "beschreibung": "Du suchst ein Weihnachtsgeschenk für Oma und Opa oder ein Geschenk für die Eltern, das wirklich benutzt wird? Ein Fotoalbum zum Einkleben, ein Rezeptbuch zum Selbstschreiben, eine Teekanne mit Stövchen oder Plüsch-Hausschuhe machen den Winter gemütlicher und bringen gemeinsame Erinnerungen auf den Tisch. Alle Ideen für Eltern und Großeltern findest du auf der Seite. #geschenkefürgroßeltern #weihnachtsgeschenke #geschenkfüroma #werbung",
    "emoji": "👵",
    "seite": "geschenke-fuer-eltern-und-grosseltern",
    "filter": {
      "budget": "15to50"
    },
    "design": "d",
    "foto": "oma tee tisch",
    "produkte": [
      "Fotoalbum zum Einkleben",
      "Rezeptbuch zum Selbstschreiben",
      "Teekanne aus Glas mit Stövchen",
      "Tee-Geschenkset",
      "Plüsch-Hausschuhe",
      "Familien-Brettspiel"
    ],
    "foto_id": 1170554
  },
  {
    "id": "2026-11-17-geschenke-fuer-teenager-bis-150",
    "datum": "2026-11-17",
    "titel": "Geschenke für Teenager bis 150 €: größere Ideen zum Merken für die Black Week",
    "beschreibung": "Du suchst ein größeres Weihnachtsgeschenk für Teenager – für die Tochter, den Sohn oder das Patenkind? Eine Sofortbildkamera, ein Plattenspieler mit Lautsprechern, Noise-Cancelling-Kopfhörer oder ein Hängesessel fürs Jugendzimmer sind Geschenkideen, die lange Freude machen. Merk sie dir für die Black Week bis 30. November. Alle Geschenke für Teenager nach Budget findest du auf der Seite. #geschenkefürteenager #weihnachtsgeschenke #blackweek #werbung",
    "emoji": "🎧",
    "seite": "geschenke-fuer-teenager",
    "filter": {
      "budget": "50to150"
    },
    "design": "b",
    "produkte": [
      "Sofortbildkamera",
      "Plattenspieler mit Lautsprechern",
      "Noise-Cancelling-Kopfhörer",
      "Hängesessel",
      "Handy-Gimbal für Videos",
      "Retro-Spielkonsole mit Klassikern"
    ]
  },
  {
    "id": "2026-11-17-nikolausgeschenke-fuer-kinder",
    "datum": "2026-11-17",
    "titel": "Nikolausgeschenke für Kinder: kleine Ideen zum Basteln, Malen und Vorlesen",
    "beschreibung": "Du suchst Nikolausgeschenke für Kinder, die in den Stiefel passen und mehr als Süßes sind? Ein Bügelperlen-Set, Window-Color zum Bemalen der Fenster, ein Vorlese-Bilderbuch zu Weihnachten oder ein Plätzchen-Ausstecher-Set für die Adventsbäckerei sorgen für gemütliche Nachmittage. Alle Ideen für den Nikolausstiefel findest du auf der Seite. #nikolausgeschenke #nikolausstiefel #geschenkefürkinder #werbung",
    "emoji": "🎅",
    "seite": "nikolausgeschenke",
    "filter": {
      "recipient": "kids"
    },
    "design": "d",
    "foto": "kinder plätzchen backen",
    "produkte": [
      "Bügelperlen-Set",
      "Window-Color-Set für Kinder",
      "Vorlese-Bilderbuch zu Weihnachten",
      "Plätzchen-Ausstecher-Set",
      "Knete-Set für Kinder",
      "Kinder-Taschenlampe als Projektor"
    ],
    "foto_id": 1085719
  },
  {
    "id": "2026-11-17-geschenke-fuer-kinder-mit-kaninchen-und-hamster",
    "datum": "2026-11-17",
    "titel": "Geschenke für Kaninchen, Hamster und Meerschweinchen: Ideen für Kinder mit Haustier",
    "beschreibung": "Dein Kind hat ein Kaninchen, Meerschweinchen oder einen Hamster und wünscht sich zu Weihnachten etwas fürs Haustier? Ein Kuschelhaus, eine Heuraufe, ein Laufrad für den Hamster oder Knabberspielzeug für Kleintiere sind Geschenke für Tierfreunde, die Kind und Tier gemeinsam Freude machen. Alle Geschenke für Haustierbesitzer findest du auf der Seite. #kaninchen #meerschweinchen #geschenkefürtierfreunde #werbung",
    "emoji": "🐰",
    "seite": "geschenke-fuer-tierfreunde",
    "filter": {
      "recipient": "kids"
    },
    "design": "d",
    "foto": "kaninchen kind",
    "produkte": [
      "Kuschelhaus für Meerschweinchen und Kaninchen",
      "Heuraufe für Kaninchen und Meerschweinchen",
      "Laufrad für Hamster",
      "Knabberspielzeug für Kleintiere",
      "Pfotenabdruck-Set",
      "Katzentunnel"
    ],
    "foto_id": 6808652
  },
  {
    "id": "2026-11-17-geschenke-fuer-kaffeeliebhaber-black-week",
    "datum": "2026-11-17",
    "titel": "Geschenke für Kaffeeliebhaber zur Black Week: Espressokocher, Handmühle und mehr",
    "beschreibung": "Du suchst ein Weihnachtsgeschenk für Kaffeeliebhaber oder jemanden, der gern Tee trinkt? Ein Espressokocher für den Herd, eine Handkaffeemühle, eine French Press oder ein Wasserkocher mit Temperaturwahl machen aus der morgendlichen Tasse ein kleines Ritual. Merk dir die Ideen für die Black Week bis 30. November. Alle Kaffee-Geschenke findest du auf der Seite. #kaffeeliebhaber #kaffeegeschenke #weihnachtsgeschenke #werbung",
    "emoji": "☕",
    "seite": "geschenke-fuer-kaffeeliebhaber",
    "filter": {},
    "design": "c",
    "produkte": [
      "Espressokocher für den Herd",
      "Handkaffeemühle",
      "French Press",
      "Wasserkocher mit Temperaturwahl",
      "Milchkännchen für Latte Art",
      "Elektrischer Milchaufschäumer"
    ]
  },
  {
    "id": "2026-11-19-weihnachtsgeschenke-bis-150-black-week",
    "datum": "2026-11-19",
    "titel": "Weihnachtsgeschenke bis 150 €: größere Ideen zum Merken für die Black Week",
    "beschreibung": "Du suchst ein größeres Weihnachtsgeschenk für den Partner, die Eltern oder die ganze Familie? Ein Raclette-Grill für gemeinsame Abende, ein Plattenspieler mit Lautsprechern, eine elektrische Heizdecke oder ein Hängesessel sind Geschenkideen, die lange genutzt werden. Merk sie dir für die Black Week bis 30. November. Alle Weihnachtsgeschenke nach Budget findest du auf der Seite. #weihnachtsgeschenke #geschenkideen #blackweek #werbung",
    "emoji": "🎄",
    "seite": "weihnachtsgeschenke",
    "filter": {
      "budget": "50to150"
    },
    "design": "c",
    "produkte": [
      "Raclette-Grill",
      "Plattenspieler mit Lautsprechern",
      "Elektrische Heizdecke",
      "Hängesessel",
      "Gusseisentopf mit Deckel",
      "Wasserkocher mit Temperaturwahl"
    ]
  },
  {
    "id": "2026-11-19-weihnachtsgeschenke-haustier-bis-150",
    "datum": "2026-11-19",
    "titel": "Weihnachtsgeschenke für Hunde- und Katzenbesitzer: größere Ideen fürs Haustier",
    "beschreibung": "Du suchst ein Weihnachtsgeschenk für Hundebesitzer oder Katzenbesitzer, das wirklich gebraucht wird? Ein Kratzbaum, ein Hundebett mit erhöhtem Rand oder ein automatischer Futterspender sind Geschenke für Tierfreunde, über die sich Mensch und Tier freuen. Alle Haustier-Geschenke zu Weihnachten findest du auf der Seite. #geschenkefürhundebesitzer #katzenliebe #weihnachtsgeschenke #werbung",
    "emoji": "🐾",
    "seite": "weihnachtsgeschenke",
    "filter": {
      "category": "pets",
      "budget": "50to150"
    },
    "design": "d",
    "foto": "hund weihnachtsbaum",
    "produkte": [
      "Katzen-Kratzbaum",
      "Hundebett mit erhöhtem Rand",
      "Automatischer Futterspender"
    ],
    "foto_id": 5932577
  },
  {
    "id": "2026-11-19-geschenke-fuer-frauen-gemuetliches-zuhause",
    "datum": "2026-11-19",
    "titel": "Geschenke für Frauen fürs gemütliche Zuhause: Ideen für kalte Winterabende",
    "beschreibung": "Du suchst ein Weihnachtsgeschenk für die Freundin, Mama oder Schwester, das zu langen Winterabenden passt? Eine Kuscheldecke mit Ärmeln, ein Duftkerzen-Set, eine Wärmflasche mit Strickbezug oder Plüsch-Hausschuhe machen es zu Hause richtig gemütlich. Alle Geschenke für Frauen nach Budget findest du auf der Seite. #geschenkefürfrauen #weihnachtsgeschenke #gemütlich #werbung",
    "emoji": "🕯️",
    "seite": "geschenke-fuer-frauen",
    "filter": {
      "category": "home"
    },
    "design": "d",
    "foto": "strickdecke tee winter",
    "produkte": [
      "Kuscheldecke mit Ärmeln",
      "Duftkerzen-Set",
      "Wärmflasche mit Strickbezug",
      "Plüsch-Hausschuhe",
      "Windlicht-Set aus Glas",
      "Schmuckkästchen"
    ],
    "foto_id": 6795381
  },
  {
    "id": "2026-11-19-geschenke-fuer-hobbykoeche-unter-50",
    "datum": "2026-11-19",
    "titel": "Geschenke für Hobbyköche unter 50 €: Nudelmaschine, Pizzastein und mehr",
    "beschreibung": "Du suchst ein Weihnachtsgeschenk für jemanden, der gerne kocht? Eine Nudelmaschine für frische Pasta, ein Pizzastein für den Backofen, ein Gewürzmühlen-Set oder ein Rezeptbuch zum Selbstschreiben sind Geschenke für Hobbyköche, die in jeder Küche Platz finden. Alle Küchen-Geschenke nach Budget findest du auf der Seite. #geschenkefürhobbyköche #kochen #weihnachtsgeschenke #werbung",
    "emoji": "🍝",
    "seite": "geschenke-fuer-hobbykoeche",
    "filter": {
      "budget": "15to50"
    },
    "design": "d",
    "foto": "pasta kochen küche",
    "produkte": [
      "Nudelmaschine",
      "Pizzastein für den Backofen",
      "Gewürzmühlen-Set für Salz und Pfeffer",
      "Rezeptbuch zum Selbstschreiben",
      "Fondue-Set",
      "Digitales Grillthermometer"
    ],
    "foto_id": 6639970
  },
  {
    "id": "2026-11-19-nikolausgeschenke-erwachsene-unter-15",
    "datum": "2026-11-19",
    "titel": "Nikolausgeschenke für Erwachsene unter 15 €: kleine Ideen für den Stiefel",
    "beschreibung": "Du suchst ein kleines Nikolausgeschenk für den Partner, die Kollegin oder die Eltern? Ein Windlicht-Set, eine Wärmflasche mit Strickbezug, ein Handcreme-Set oder Badebomben passen in jeden Nikolausstiefel und machen den 6. Dezember gemütlich. Alle Nikolausgeschenke nach Budget findest du auf der Seite. #nikolausgeschenke #nikolaus #kleinegeschenke #werbung",
    "emoji": "🥾",
    "seite": "nikolausgeschenke",
    "filter": {
      "budget": "under15"
    },
    "design": "b",
    "produkte": [
      "Windlicht-Set aus Glas",
      "Wärmflasche mit Strickbezug",
      "Handcreme-Set",
      "Badebomben-Set",
      "Milchkännchen für Latte Art",
      "Bullet-Journal-Notizbuch"
    ]
  },
  {
    "id": "2026-11-22-geschenke-fuer-papa-bis-150",
    "datum": "2026-11-22",
    "titel": "Geschenke für Papa bis 150 €: Werkzeugkoffer, Hantelbank und mehr zur Black Week",
    "beschreibung": "Du suchst ein größeres Weihnachtsgeschenk für Papa oder ein Geschenk für den Mann, der schon fast alles hat? Ein bestückter Werkzeugkoffer, eine klappbare Hantelbank, eine beheizbare Weste oder ein Gusseisentopf sind Ideen, die lange genutzt werden. Merk dir die Ideen für die Black Week – alle Geschenke für Männer nach Budget findest du auf der Seite. #geschenkefürpapa #geschenkefürmänner #weihnachtsgeschenke #werbung",
    "emoji": "🧰",
    "seite": "geschenke-fuer-maenner",
    "filter": {
      "recipient": "parents",
      "budget": "50to150"
    },
    "design": "d",
    "foto": "werkstatt holz werkzeug",
    "produkte": [
      "Bestückter Werkzeugkoffer",
      "Klappbare Hantelbank",
      "Beheizbare Weste",
      "Gusseisentopf mit Deckel",
      "Noise-Cancelling-Kopfhörer",
      "Dashcam fürs Auto"
    ],
    "foto_id": 1629587
  },
  {
    "id": "2026-11-22-geschenke-fuer-katzenbesitzer-unter-50",
    "datum": "2026-11-22",
    "titel": "Geschenke für Katzenbesitzer unter 50 €: Kuschelhöhle, Fummelbrett und Fensterliege",
    "beschreibung": "Du suchst ein Weihnachtsgeschenk für Katzenbesitzer oder etwas Schönes für die eigene Wohnungskatze? Eine Katzenhöhle zum Kuscheln, ein Fummelbrett für Katzen, eine Katzen-Fensterliege oder ein Trinkbrunnen machen Katze und Halter gleichermaßen froh. Alle Geschenke für Tierfreunde nach Budget findest du auf der Seite. #katzenliebe #geschenkefürkatzenbesitzer #katzen #werbung",
    "emoji": "🐈",
    "seite": "geschenke-fuer-tierfreunde",
    "filter": {
      "recipient": "household",
      "budget": "15to50"
    },
    "design": "d",
    "foto": "katze fenster winter",
    "produkte": [
      "Katzenhöhle zum Kuscheln",
      "Fummelbrett für Katzen",
      "Katzen-Fensterliege",
      "Katzen-Trinkbrunnen",
      "Heizungsliege für Katzen",
      "Erhöhter Katzennapf aus Keramik"
    ],
    "foto_id": 4070953
  },
  {
    "id": "2026-11-22-home-workout-geschenke-teenager",
    "datum": "2026-11-22",
    "titel": "Home Workout Geschenke für Teenager: Ideen fürs Training im Kinderzimmer",
    "beschreibung": "Dein Teenager will zu Hause trainieren, aber das Zimmer ist klein? Ein Springseil mit Zähler, Fitnessbänder, eine Klimmzugstange für den Türrahmen oder eine Soft-Plyo-Box brauchen wenig Platz und passen gut als Weihnachtsgeschenk. Alle Home-Training-Geschenke nach Budget findest du auf der Seite. #homeworkout #fitnesszuhause #geschenkefürteenager #werbung",
    "emoji": "🏋️",
    "seite": "home-training-geschenke",
    "filter": {
      "recipient": "teenager"
    },
    "design": "d",
    "foto": "fitness training",
    "produkte": [
      "Springseil mit Zähler",
      "Fitnessbänder-Set",
      "Klimmzugstange für den Türrahmen",
      "Soft-Plyo-Box",
      "Balance Board aus Holz",
      "Liegestützgriffe"
    ],
    "foto_id": 2604149
  },
  {
    "id": "2026-11-22-geschenke-fuer-hobbykoeche-bis-150",
    "datum": "2026-11-22",
    "titel": "Geschenke für Hobbyköche bis 150 €: größere Küchen-Ideen zum Merken für die Black Week",
    "beschreibung": "Du suchst ein besonderes Weihnachtsgeschenk für jemanden, der gerne kocht? Ein Gusseisentopf mit Deckel, ein Sous-Vide-Garer oder ein Raclette-Grill für gesellige Abende sind Geschenke für Hobbyköche, die jahrelang in der Küche bleiben. Alle Ideen für Hobbyköche nach Budget findest du auf der Seite. #geschenkefürhobbyköche #kochen #weihnachtsgeschenke #werbung",
    "emoji": "🍲",
    "seite": "geschenke-fuer-hobbykoeche",
    "filter": {
      "budget": "50to150"
    },
    "design": "c",
    "produkte": [
      "Gusseisentopf mit Deckel",
      "Sous-Vide-Garer",
      "Raclette-Grill"
    ]
  },
  {
    "id": "2026-11-22-weihnachtsgeschenke-fuer-gamer-teenager",
    "datum": "2026-11-22",
    "titel": "Weihnachtsgeschenke für Gamer im Teenageralter: Headset, Tastatur und Zimmer-Deko",
    "beschreibung": "Du suchst ein Weihnachtsgeschenk für einen Gamer im Teenageralter? Ein Gaming-Headset, eine mechanische Gaming-Tastatur, ein XXL-Mauspad oder ein LED-Neonschild fürs Zimmer passen zu jedem Zocker-Schreibtisch. Alle Geschenke für Gamer nach Budget findest du auf der Seite. #gaming #geschenkefürgamer #geschenkefürteenager #werbung",
    "emoji": "🎮",
    "seite": "geschenke-fuer-gamer",
    "filter": {
      "recipient": "teenager"
    },
    "design": "b",
    "produkte": [
      "Gaming-Headset",
      "Mechanische Gaming-Tastatur",
      "Gaming-Mauspad XXL",
      "LED-Neonschild fürs Zimmer",
      "Headset-Ständer für den Schreibtisch",
      "Gaming-Maus"
    ]
  },
  {
    "id": "2026-11-26-geschenke-fuer-kinder-entdecken",
    "datum": "2026-11-26",
    "titel": "Geschenke für Kinder zum Entdecken und Spielen: Mikroskop, Bausteine und Brettspiel",
    "beschreibung": "Du suchst ein Weihnachtsgeschenk für Kinder, das nicht nach einem Tag in der Ecke liegt? Ein Mikroskop für Kinder, ein Experimentierkasten oder ein Klemmbaustein-Set laden zum Forschen und Bauen ein, ein Familien-Brettspiel bringt alle an einen Tisch. Alle Geschenke für Kinder nach Budget findest du auf der Seite. #geschenkefürkinder #weihnachtsgeschenke #spielzeug #werbung",
    "emoji": "🔬",
    "seite": "geschenke-fuer-kinder",
    "filter": {
      "category": "fun"
    },
    "design": "d",
    "foto": "kinder spielen teppich",
    "produkte": [
      "Mikroskop für Kinder",
      "Experimentierkasten für Kinder",
      "Klemmbaustein-Set",
      "Familien-Brettspiel",
      "Malset im Koffer",
      "Holzspielzeug-Set für Kleinkinder"
    ],
    "foto_id": 1639351
  },
  {
    "id": "2026-11-26-geschenke-fuer-eltern-bis-150",
    "datum": "2026-11-26",
    "titel": "Geschenke für Eltern bis 150 €: Bilderrahmen, Heizdecke und Brotbackautomat zum Black Friday",
    "beschreibung": "Du suchst ein größeres Weihnachtsgeschenk für Mama und Papa oder für Oma und Opa? Ein digitaler Bilderrahmen mit WLAN zeigt neue Familienfotos, eine elektrische Heizdecke wärmt an kalten Abenden und ein Brotbackautomat sorgt für frisches Brot am Wochenende. Alle Geschenke für Eltern und Großeltern nach Budget findest du auf der Seite. #geschenkefüreltern #weihnachtsgeschenke #großeltern #werbung",
    "emoji": "🎁",
    "seite": "geschenke-fuer-eltern-und-grosseltern",
    "filter": {
      "budget": "50to150"
    },
    "design": "d",
    "foto": "großeltern sofa weihnachten",
    "produkte": [
      "Digitaler Bilderrahmen mit WLAN",
      "Elektrische Heizdecke",
      "Brotbackautomat",
      "Wasserkocher mit Temperaturwahl"
    ],
    "foto_id": 670240
  },
  {
    "id": "2026-11-26-wichtelgeschenke-kinder-unter-15",
    "datum": "2026-11-26",
    "titel": "Wichtelgeschenke für Kinder unter 15 €: kleine Ideen für Klasse, Kita und Familie",
    "beschreibung": "Wichteln in der Schulklasse, im Kindergarten oder bei der Familienfeier? Ein Plätzchen-Ausstecher-Set oder ein Springseil mit Zähler sind kleine Wichtelgeschenke für Kinder, und für Kinder mit Kaninchen oder Meerschweinchen passt ein Knabberspielzeug für Kleintiere. Alle Wichtelgeschenke unter 15 € findest du auf der Seite. #wichteln #wichtelgeschenk #geschenkefürkinder #werbung",
    "emoji": "🎅",
    "seite": "wichtelgeschenke-unter-15-euro",
    "filter": {
      "recipient": "kids"
    },
    "design": "b",
    "produkte": [
      "Plätzchen-Ausstecher-Set",
      "Springseil mit Zähler",
      "Knabberspielzeug für Kleintiere",
      "Katzentunnel",
      "Heuraufe für Kaninchen und Meerschweinchen",
      "Pfotenabdruck-Set"
    ]
  },
  {
    "id": "2026-11-26-nikolausgeschenke-hundebesitzer",
    "datum": "2026-11-26",
    "titel": "Nikolausgeschenke für Hundebesitzer und Katzenfreunde: Kleinigkeiten für den Stiefel",
    "beschreibung": "Du suchst ein kleines Nikolausgeschenk für Hundebesitzer oder ein Geschenk für Katzenliebhaber? Eine Trinkflasche für Hunde unterwegs, eine Ballschleuder oder ein Spielkissen mit Katzenminze passen in jeden Nikolausstiefel. Alle Nikolausgeschenke für Tierfreunde findest du auf der Seite. #nikolaus #nikolausgeschenk #hundeliebe #katzenliebe #werbung",
    "emoji": "🐾",
    "seite": "nikolausgeschenke",
    "filter": {
      "category": "pets",
      "recipient": "household"
    },
    "design": "d",
    "foto": "hund decke winter",
    "produkte": [
      "Trinkflasche für Hunde unterwegs",
      "Ballschleuder für Hunde",
      "Spielkissen mit Katzenminze",
      "Schnüffelteppich für Hunde",
      "Hundehandtuch aus Mikrofaser",
      "Kratzbrett aus Wellpappe"
    ],
    "foto_id": 633962
  },
  {
    "id": "2026-11-26-wellness-geschenke-frauen-unter-50",
    "datum": "2026-11-26",
    "titel": "Wellness Geschenke für Frauen unter 50 €: Bademantel, Seidenkissenbezug und Mani-Set",
    "beschreibung": "Du suchst ein Wellness-Geschenk für die Freundin, die Schwester oder Mama? Ein flauschiger Bademantel, ein Seidenkissenbezug oder ein Mani- und Pediküre-Set machen aus einem gewöhnlichen Abend einen kleinen Wohlfühlabend zu Hause. Alle Geschenke für Frauen nach Budget findest du auf der Seite. #geschenkefürfrauen #wellness #weihnachtsgeschenke #werbung",
    "emoji": "🛁",
    "seite": "geschenke-fuer-frauen",
    "filter": {
      "category": "beauty",
      "budget": "15to50"
    },
    "design": "c",
    "produkte": [
      "Flauschiger Bademantel",
      "Seidenkissenbezug",
      "Mani- und Pediküre-Set",
      "Wellness-Geschenkset",
      "Aroma-Diffuser"
    ]
  },
  {
    "id": "2026-11-29-geschenke-fuer-katzenbesitzer",
    "datum": "2026-11-29",
    "titel": "Geschenke für Katzenbesitzer: Ideen für Katzenfans und ihre Stubentiger",
    "beschreibung": "Du suchst Geschenke für Katzenbesitzer oder ein Weihnachtsgeschenk für Katzenliebhaber? Eine Kletterwand, ein Trinkbrunnen, ein Fummelbrett oder eine Heizungsliege machen Katze und Mensch glücklich. Alle Ideen nach Budget sortiert findest du auf der Seite. #katzenliebe #geschenkefürkatzenbesitzer #katzen #werbung",
    "emoji": "🐱",
    "seite": "geschenke-fuer-katzenbesitzer",
    "filter": {},
    "design": "d",
    "foto": "katze sofa decke",
    "produkte": [
      "Katzen-Kletterwand-Set",
      "Katzen-Trinkbrunnen",
      "Fummelbrett für Katzen",
      "Heizungsliege für Katzen",
      "Katzen-Fensterliege",
      "Tasse mit Katzenmotiv"
    ],
    "foto_id": 2566613
  },
  {
    "id": "2026-11-29-home-workout-geschenke-ueber-150",
    "datum": "2026-11-29",
    "titel": "Home Workout Geschenke über 150 €: Ideen zum Merken vor dem Cyber Monday",
    "beschreibung": "Du suchst ein großes Fitness-Geschenk für zuhause, vielleicht als Gemeinschaftsgeschenk zu Weihnachten? Ein Rudergerät, ein Heimtrainer-Fahrrad oder ein klappbares Walking Pad bringen das Training ins Wohnzimmer. Alle Home-Workout-Geschenke nach Budget findest du auf der Seite. #homeworkout #fitnessgeschenke #weihnachtsgeschenke #werbung",
    "emoji": "🚣",
    "seite": "home-training-geschenke",
    "filter": {
      "budget": "over150"
    },
    "design": "d",
    "foto": "wohnzimmer sport training",
    "produkte": [
      "Rudergerät",
      "Heimtrainer-Fahrrad",
      "Walking Pad (Laufband klappbar)"
    ],
    "foto_id": 498256
  },
  {
    "id": "2026-11-29-geschenke-fuer-teenager-kreativ",
    "datum": "2026-11-29",
    "titel": "Geschenke für Teenager: kreative Ideen zum Basteln, Malen und Spielen",
    "beschreibung": "Du suchst ein Weihnachtsgeschenk für Teenager, das nicht schon wieder ein Bildschirm ist? Ein Handlettering-Set, ein Bullet-Journal, ein Klemmbaustein-Set oder ein Kartenspiel für Partys bringen kreative Abwechslung. Alle Geschenke für Teenager nach Budget findest du auf der Seite. #geschenkefürteenager #weihnachtsgeschenke #kreativ #werbung",
    "emoji": "🎨",
    "seite": "geschenke-fuer-teenager",
    "filter": {
      "category": "fun"
    },
    "design": "b",
    "produkte": [
      "Handlettering-Set",
      "Bullet-Journal-Notizbuch",
      "Klemmbaustein-Set",
      "Kartenspiel für Partys",
      "Diamond-Painting-Set",
      "Malset im Koffer"
    ]
  },
  {
    "id": "2026-11-29-wichtelgeschenke-fuer-kollegen-lustig",
    "datum": "2026-11-29",
    "titel": "Wichtelgeschenke für Kollegen: lustige Kleinigkeiten unter 15 €",
    "beschreibung": "Die Wichtelrunde im Büro steht an und dir fehlt noch eine Idee? Ein lustiges Wichtelgeschenk für Kollegen wie eine Tasse mit Katzenmotiv, ein Kartenspiel für Partys oder ein Puzzle sorgt für gute Laune. Alle Wichtelgeschenke unter 15 € findest du auf der Seite. #wichteln #wichtelgeschenke #wichtelnimbüro #werbung",
    "emoji": "🎁",
    "seite": "wichtelgeschenke-unter-15-euro",
    "filter": {
      "category": "fun"
    },
    "design": "d",
    "foto": "büro weihnachten",
    "produkte": [
      "Tasse mit Katzenmotiv",
      "Kartenspiel für Partys",
      "Puzzle 1000 Teile",
      "Bullet-Journal-Notizbuch",
      "Gesprächskarten für Paare",
      "Briefpapier-Set"
    ],
    "foto_id": 2887333
  },
  {
    "id": "2026-11-29-weihnachtsgeschenke-kueche-bis-150",
    "datum": "2026-11-29",
    "titel": "Weihnachtsgeschenke für die Küche bis 150 €: Ideen zum Merken in der Black Week",
    "beschreibung": "Du suchst ein Weihnachtsgeschenk für Hobbyköche oder Kaffeeliebhaber, das lange genutzt wird? Ein Gusseisentopf, ein Raclette-Grill oder ein Wasserkocher mit Temperaturwahl passen gut unter den Baum. Alle Weihnachtsgeschenke nach Budget sortiert findest du auf der Seite. #weihnachtsgeschenke #küche #geschenkideen #werbung",
    "emoji": "🍲",
    "seite": "weihnachtsgeschenke",
    "filter": {
      "category": "kitchen",
      "budget": "50to150"
    },
    "design": "c",
    "produkte": [
      "Gusseisentopf mit Deckel",
      "Raclette-Grill",
      "Wasserkocher mit Temperaturwahl",
      "Brotbackautomat",
      "Sous-Vide-Garer",
      "Heißluftfritteuse"
    ]
  },
  {
    "id": "2026-12-01-weihnachtsgeschenke-katzenliebhaber-unter-50",
    "datum": "2026-12-01",
    "titel": "Weihnachtsgeschenke für Katzenliebhaber unter 50 €: Kuschelplätze und Spielideen",
    "beschreibung": "Du suchst ein Weihnachtsgeschenk für Katzenliebhaber, über das sich auch die Katze freut? Eine Heizungsliege, eine Katzenhöhle zum Kuscheln oder ein Fummelbrett sind schöne Geschenke für Katzenbesitzer. Alle Ideen für Katzenfans nach Budget findest du auf der Seite. #katzenliebe #geschenkefürkatzenbesitzer #weihnachtsgeschenke #werbung",
    "emoji": "🐈",
    "seite": "geschenke-fuer-katzenbesitzer",
    "filter": {
      "budget": "15to50"
    },
    "design": "d",
    "foto": "katze weihnachtsbaum",
    "produkte": [
      "Heizungsliege für Katzen",
      "Katzenhöhle zum Kuscheln",
      "Fummelbrett für Katzen",
      "Katzen-Trinkbrunnen",
      "Katzen-Fensterliege",
      "Erhöhter Katzennapf aus Keramik"
    ],
    "foto_id": 3822157
  },
  {
    "id": "2026-12-01-weihnachtsgeschenke-kaffeeliebhaber-eltern",
    "datum": "2026-12-01",
    "titel": "Weihnachtsgeschenke für Kaffeeliebhaber: Ideen für Mama und Papa",
    "beschreibung": "Deine Eltern starten nicht ohne Kaffee in den Tag? Ein Weihnachtsgeschenk für Kaffeeliebhaber wie eine Handkaffeemühle, eine French Press oder ein Milchaufschäumer macht den Morgen gemütlicher. Alle Geschenke für Kaffeeliebhaber findest du auf der Seite. #kaffeeliebe #geschenkefürkaffeeliebhaber #weihnachtsgeschenke #werbung",
    "emoji": "☕",
    "seite": "geschenke-fuer-kaffeeliebhaber",
    "filter": {
      "recipient": "parents"
    },
    "design": "d",
    "foto": "kaffee tasse gemütlich",
    "produkte": [
      "Handkaffeemühle",
      "French Press",
      "Elektrischer Milchaufschäumer",
      "Espressokocher für den Herd",
      "Wasserkocher mit Temperaturwahl",
      "Kaffeevollautomat"
    ],
    "foto_id": 1974841
  },
  {
    "id": "2026-12-01-last-minute-weihnachtsgeschenke-fuer-den-freund",
    "datum": "2026-12-01",
    "titel": "Last-Minute-Weihnachtsgeschenke für den Freund bis 150 €: Ideen, wenn es schnell gehen muss",
    "beschreibung": "Dir fehlt noch ein Weihnachtsgeschenk für den Freund oder für Papa? Eine beheizbare Weste, ein Kurzhantel-Set oder Noise-Cancelling-Kopfhörer sind Geschenke für Männer, die lange genutzt werden. Alle Last-Minute-Ideen nach Budget findest du auf der Seite. #weihnachtsgeschenke #geschenkefürmänner #lastminutegeschenke #werbung",
    "emoji": "🎁",
    "seite": "geschenke-fuer-maenner",
    "filter": {
      "budget": "50to150"
    },
    "design": "d",
    "foto": "wohnzimmer weihnachten kamin",
    "produkte": [
      "Beheizbare Weste",
      "Verstellbares Kurzhantel-Set",
      "Noise-Cancelling-Kopfhörer",
      "Massagepistole",
      "Gusseisentopf mit Deckel",
      "Bestückter Werkzeugkoffer"
    ],
    "foto_id": 558985
  },
  {
    "id": "2026-12-01-weihnachtsgeschenke-home-workout-unter-50",
    "datum": "2026-12-01",
    "titel": "Weihnachtsgeschenke fürs Home Workout unter 50 €: Ideen für den Partner",
    "beschreibung": "Dein Partner trainiert gern zu Hause? Ein Home-Workout-Geschenk wie eine Kettlebell, ein Balance Board oder ein Aerobic-Stepper passt gut unter den Weihnachtsbaum. Alle Fitness-Geschenke für zuhause unter 50 € findest du auf der Seite. #homeworkout #fitnessgeschenke #weihnachtsgeschenke #werbung",
    "emoji": "🏋️",
    "seite": "home-training-geschenke",
    "filter": {
      "budget": "15to50"
    },
    "design": "b",
    "produkte": [
      "Kettlebell",
      "Balance Board aus Holz",
      "Aerobic-Stepper höhenverstellbar",
      "Yogamatte rutschfest",
      "Klimmzugstange für den Türrahmen",
      "Gewichtsmanschetten für Arme und Beine"
    ]
  },
  {
    "id": "2026-12-01-last-minute-weihnachtsgeschenke-oma-opa",
    "datum": "2026-12-01",
    "titel": "Last-Minute-Weihnachtsgeschenke für Oma und Opa: Tee, Teekanne und Rezeptbuch",
    "beschreibung": "Du suchst noch schnell ein Weihnachtsgeschenk für Oma und Opa? Ein Tee-Geschenkset, eine Teekanne aus Glas mit Stövchen oder ein Rezeptbuch zum Selbstschreiben sind Geschenke für Großeltern, die von Herzen kommen. Alle Ideen für Eltern und Großeltern findest du auf der Seite. #weihnachtsgeschenke #geschenkefüroma #geschenkefüropa #werbung",
    "emoji": "🫖",
    "seite": "geschenke-fuer-eltern-und-grosseltern",
    "filter": {
      "category": "kitchen"
    },
    "design": "c",
    "produkte": [
      "Tee-Geschenkset",
      "Teekanne aus Glas mit Stövchen",
      "Rezeptbuch zum Selbstschreiben",
      "Wasserkocher mit Temperaturwahl",
      "Brotbackautomat"
    ]
  },
  {
    "id": "2026-12-03-weihnachtsgeschenke-fuer-hobbybaecker-unter-50",
    "datum": "2026-12-03",
    "titel": "Weihnachtsgeschenke für Hobbybäcker unter 50 €: Ideen für die Weihnachtsbäckerei",
    "beschreibung": "Du suchst Geschenke für Hobbybäcker, die in der Adventszeit am liebsten Plätzchen und Brot backen? Eine Gebäckpresse für Spritzgebäck, ein Gärkörbchen-Set für Brot oder ein Pizzastein sind schöne Weihnachtsgeschenke für die Küche. Alle Küchen-Ideen nach Budget findest du auf der Seite. #weihnachtsbäckerei #geschenkefürbäcker #weihnachtsgeschenke #werbung",
    "emoji": "🍪",
    "seite": "weihnachtsgeschenke",
    "filter": {
      "category": "kitchen",
      "budget": "15to50"
    },
    "design": "d",
    "foto": "plätzchen backen küche",
    "produkte": [
      "Gebäckpresse für Spritzgebäck",
      "Gärkörbchen-Set für Brot",
      "Pizzastein für den Backofen",
      "Waffeleisen",
      "Nudelmaschine",
      "Rezeptbuch zum Selbstschreiben"
    ],
    "foto_id": 6881348
  },
  {
    "id": "2026-12-03-last-minute-weihnachtsgeschenke-hundebesitzer-unter-15",
    "datum": "2026-12-03",
    "titel": "Last-Minute-Weihnachtsgeschenke für Hundebesitzer unter 15 €: Ideen für die Gassirunde",
    "beschreibung": "Du suchst noch schnell ein Weihnachtsgeschenk für Hundebesitzer, das auch dem Hund Freude macht? Eine Hundeleine mit Reflektoren, ein LED-Leuchthalsband oder ein Leckerli-Beutel machen dunkle Winterspaziergänge schöner. Alle Geschenke für Tierfreunde unter 15 € findest du auf der Seite. #hundeliebe #geschenkefürhundebesitzer #weihnachtsgeschenke #werbung",
    "emoji": "🐕",
    "seite": "geschenke-fuer-tierfreunde",
    "filter": {
      "budget": "under15",
      "recipient": "parents"
    },
    "design": "d",
    "foto": "hund decke gemütlich",
    "produkte": [
      "Hundeleine mit Reflektoren",
      "LED-Leuchthalsband für Hunde",
      "Leckerli-Beutel für Spaziergänge",
      "Hundehandtuch aus Mikrofaser",
      "Schnüffelteppich für Hunde",
      "Ballschleuder für Hunde"
    ],
    "foto_id": 4713013
  },
  {
    "id": "2026-12-03-weihnachtsgeschenke-home-workout-eltern-bis-150",
    "datum": "2026-12-03",
    "titel": "Weihnachtsgeschenke fürs Home Workout bis 150 €: Ideen für Mama und Papa",
    "beschreibung": "Du suchst Fitness Geschenke für zu Hause, mit denen Mama oder Papa im Wohnzimmer trainieren können? Ein Fitness-Trampolin, ein Mini-Stepper mit Expanderbändern oder ein verstellbares Kurzhantel-Set brauchen wenig Platz. Alle Home-Workout-Geschenke nach Budget findest du auf der Seite. #homeworkout #fitnessgeschenke #weihnachtsgeschenke #werbung",
    "emoji": "🤸",
    "seite": "home-training-geschenke",
    "filter": {
      "budget": "50to150",
      "recipient": "parents"
    },
    "design": "d",
    "foto": "sport dehnen frau",
    "produkte": [
      "Fitness-Trampolin für zu Hause",
      "Mini-Stepper mit Expanderbändern",
      "Verstellbares Kurzhantel-Set",
      "Klappbare Hantelbank",
      "Soft-Plyo-Box",
      "Beheizbare Weste"
    ],
    "foto_id": 5520348
  },
  {
    "id": "2026-12-03-last-minute-weihnachtsgeschenke-fuer-mama",
    "datum": "2026-12-03",
    "titel": "Last-Minute-Weihnachtsgeschenke für Mama: gemütliche Ideen für zu Hause",
    "beschreibung": "Du suchst noch ein Weihnachtsgeschenk für Mama, wenn es schnell gehen muss? Eine Kuscheldecke mit Ärmeln, ein Duftkerzen-Set oder ein Fotoalbum zum Einkleben sind Geschenke für Frauen, die es gern gemütlich haben. Alle Ideen für Mama findest du auf der Seite. #weihnachtsgeschenke #geschenkfürmama #lastminutegeschenke #werbung",
    "emoji": "🕯️",
    "seite": "geschenke-fuer-frauen",
    "filter": {
      "recipient": "parents",
      "category": "home"
    },
    "design": "c",
    "produkte": [
      "Kuscheldecke mit Ärmeln",
      "Duftkerzen-Set",
      "Fotoalbum zum Einkleben",
      "Elektrische Heizdecke",
      "Plüsch-Hausschuhe",
      "Windlicht-Set aus Glas"
    ]
  },
  {
    "id": "2026-12-03-wichtelgeschenke-kolleginnen-wellness",
    "datum": "2026-12-03",
    "titel": "Wichtelgeschenke für Kolleginnen unter 15 €: Handcreme, Badebomben und Masken",
    "beschreibung": "Du suchst ein Wichtelgeschenk für Kollegen oder eine kleine Aufmerksamkeit fürs Wichteln im Büro? Ein Handcreme-Set, Badebomben oder ein Gesichtsmasken-Set sind neutrale Wichtelgeschenke unter 15 €, die fast jeder gebrauchen kann. Alle Wichtel-Ideen findest du auf der Seite. #wichteln #wichtelgeschenke #wichtelnimbüro #werbung",
    "emoji": "🧴",
    "seite": "wichtelgeschenke-unter-15-euro",
    "filter": {
      "category": "beauty"
    },
    "design": "b",
    "produkte": [
      "Handcreme-Set",
      "Badebomben-Set",
      "Gesichtsmasken-Set"
    ]
  },
  {
    "id": "2026-12-06-weihnachtsgeschenke-hobbybaecker-bis-150",
    "datum": "2026-12-06",
    "titel": "Geschenke für Hobbybäcker bis 150 €: Küchenmaschine, Brotbackautomat, Gusseisentopf zu Weihnachten",
    "beschreibung": "Du suchst ein Weihnachtsgeschenk für Hobbybäcker oder ein Geschenk für jemanden, der gerne Brot backt? Eine Küchenmaschine mit Knethaken, ein Brotbackautomat oder ein Gusseisentopf für knuspriges Brot sind größere Geschenke für Backfans. Alle Ideen für Hobbybäcker findest du auf der Seite. #geschenkefürhobbybäcker #brotbacken #weihnachtsgeschenke #werbung",
    "emoji": "🥖",
    "seite": "geschenke-fuer-hobbybaecker",
    "filter": {
      "budget": "50to150"
    },
    "design": "d",
    "foto": "brot backen küche",
    "produkte": [
      "Küchenmaschine mit Knethaken",
      "Brotbackautomat",
      "Gusseisentopf mit Deckel"
    ],
    "foto_id": 943245
  },
  {
    "id": "2026-12-06-last-minute-weihnachtsgeschenke-katzenliebhaber-unter-15",
    "datum": "2026-12-06",
    "titel": "Last-Minute-Geschenke für Katzenliebhaber unter 15 €: kleine Ideen zu Weihnachten",
    "beschreibung": "Du brauchst noch schnell ein Weihnachtsgeschenk für Katzenliebhaber oder ein kleines Geschenk für Katzenbesitzer unter 15 €? Ein Spielkissen mit Katzenminze, ein Kratzbrett aus Wellpappe oder eine Tasse mit Katzenmotiv machen Katzenfans und ihren Stubentigern Freude. Alle Ideen findest du auf der Seite. #geschenkefürkatzenbesitzer #katzenliebe #weihnachtsgeschenke #werbung",
    "emoji": "🐱",
    "seite": "geschenke-fuer-katzenbesitzer",
    "filter": {
      "budget": "under15"
    },
    "design": "d",
    "foto": "katze kuscheln winter",
    "produkte": [
      "Interaktives Katzenspielzeug",
      "Spielkissen mit Katzenminze",
      "Kratzbrett aus Wellpappe",
      "Tasse mit Katzenmotiv"
    ],
    "foto_id": 2706241
  },
  {
    "id": "2026-12-06-weihnachtsgeschenke-home-workout-sportfans",
    "datum": "2026-12-06",
    "titel": "Weihnachtsgeschenke fürs Home Workout: Ideen für Sportfans, die zu Hause trainieren",
    "beschreibung": "Du suchst Fitness Geschenke zu Weihnachten für jemanden, der lieber zu Hause trainiert? Eine Kettlebell, eine Klimmzugstange für den Türrahmen oder eine Bodenschutzmatte fürs Home-Gym passen gut zu Home Workout Fans – und zu guten Vorsätzen fürs neue Jahr. Alle Ideen findest du auf der Seite. #homeworkout #fitnessgeschenke #weihnachtsgeschenke #werbung",
    "emoji": "🏋️",
    "seite": "weihnachtsgeschenke",
    "filter": {
      "category": "sport"
    },
    "design": "b",
    "produkte": [
      "Kettlebell",
      "Klimmzugstange für den Türrahmen",
      "Bodenschutzmatte für Fitnessgeräte",
      "Verstellbares Kurzhantel-Set",
      "Liegestützgriffe",
      "Fitnessbänder-Set"
    ]
  },
  {
    "id": "2026-12-06-weihnachtsgeschenke-oma-opa-gemuetlich",
    "datum": "2026-12-06",
    "titel": "Weihnachtsgeschenke für Oma und Opa: gemütliche Ideen für zu Hause",
    "beschreibung": "Du suchst noch Weihnachtsgeschenke für Oma und Opa oder ein Geschenk für die Großeltern, das wirklich benutzt wird? Gemütliche Ideen für zu Hause wie eine Kuscheldecke, ein Fotoalbum zum Einkleben oder ein digitaler Bilderrahmen bringen Wärme ins Wohnzimmer. Alle Ideen für Eltern und Großeltern findest du auf der Seite. #geschenkefüroma #geschenkefüropa #weihnachtsgeschenke #werbung",
    "emoji": "🛋️",
    "seite": "geschenke-fuer-eltern-und-grosseltern",
    "filter": {
      "category": "home"
    },
    "design": "d",
    "foto": "großeltern weihnachten wohnzimmer",
    "produkte": [
      "Kuscheldecke mit Ärmeln",
      "Fotoalbum zum Einkleben",
      "Digitaler Bilderrahmen mit WLAN",
      "Elektrische Heizdecke",
      "Wärmflasche mit Strickbezug",
      "Plüsch-Hausschuhe"
    ],
    "foto_id": 932346
  },
  {
    "id": "2026-12-06-wichtelgeschenke-sportliche-kollegen-unter-15",
    "datum": "2026-12-06",
    "titel": "Wichtelgeschenke für sportliche Kollegen unter 15 €: kleine Ideen fürs Training",
    "beschreibung": "Du suchst ein Wichtelgeschenk für Kollegen, die gern Sport machen? Ein Springseil mit Zähler, eine Faszienrolle oder Liegestützgriffe sind Wichtelgeschenke unter 15 €, die beim Training zu Hause wirklich zum Einsatz kommen. Alle Wichtel-Ideen findest du auf der Seite. #wichteln #wichtelgeschenke #wichtelnimbüro #werbung",
    "emoji": "🎽",
    "seite": "wichtelgeschenke-unter-15-euro",
    "filter": {
      "category": "sport"
    },
    "design": "c",
    "produkte": [
      "Fitnessbänder-Set",
      "Springseil mit Zähler",
      "Faszienrolle",
      "Pilates-Ring",
      "Liegestützgriffe",
      "Gleitscheiben für Home-Workout"
    ]
  },
  {
    "id": "2026-12-09-weihnachtsgeschenke-hobbykoeche-eltern",
    "datum": "2026-12-09",
    "titel": "Weihnachtsgeschenke für Hobbyköche bis 150 €: Ideen für Mama und Papa, die gern kochen",
    "beschreibung": "Du suchst ein Weihnachtsgeschenk für Mama oder Papa, die gern kochen? Ein Gusseisentopf, ein gutes Messer oder eine Küchenmaschine sind Geschenke für Hobbyköche, die in der Küche oft zum Einsatz kommen. Alle Ideen nach Budget sortiert findest du auf der Seite. #weihnachtsgeschenke #hobbykoch #geschenkefüreltern #werbung",
    "emoji": "🍲",
    "seite": "geschenke-fuer-hobbykoeche",
    "filter": {
      "recipient": "parents",
      "budget": "50to150"
    },
    "design": "d",
    "foto": "kochen küche familie",
    "foto_id": 1951256
  },
  {
    "id": "2026-12-09-weihnachtsgeschenke-hundebesitzer-zuhause",
    "datum": "2026-12-09",
    "titel": "Weihnachtsgeschenke für Hundebesitzer: gemütliche Ideen für Hund und Halter",
    "beschreibung": "Du suchst noch Weihnachtsgeschenke für Hundebesitzer oder ein kleines Geschenk für Katzenliebhaber? Ein Hundebett mit erhöhtem Rand, ein Hundepullover für den Winter oder ein Intelligenzspielzeug machen Tier und Halter an Weihnachten Freude. Alle Ideen für Tierfreunde findest du auf der Seite. #weihnachtsgeschenke #hundebesitzer #geschenkideen #werbung",
    "emoji": "🐶",
    "seite": "weihnachtsgeschenke",
    "filter": {
      "category": "pets",
      "recipient": "household"
    },
    "design": "d",
    "foto": "hund weihnachten kamin",
    "foto_id": 2037892
  },
  {
    "id": "2026-12-09-last-minute-home-workout-unter-15",
    "datum": "2026-12-09",
    "titel": "Last-Minute-Weihnachtsgeschenke fürs Home Workout unter 15 €: kleine Ideen für Sportfans",
    "beschreibung": "Du brauchst noch schnell ein kleines Weihnachtsgeschenk für jemanden, der zu Hause trainiert? Fitnessbänder, ein Springseil mit Zähler oder eine Faszienrolle sind Home-Workout-Geschenke unter 15 €, die auch gut zu guten Vorsätzen passen. Alle Ideen nach Budget findest du auf der Seite. #homeworkout #weihnachtsgeschenke #lastminutegeschenke #werbung",
    "emoji": "🏋️",
    "seite": "home-training-geschenke",
    "filter": {
      "budget": "under15",
      "recipient": "household"
    },
    "design": "d",
    "foto": "sport wohnzimmer matte",
    "foto_id": 3053489
  },
  {
    "id": "2026-12-09-weihnachtsgeschenke-gamer-bis-150",
    "datum": "2026-12-09",
    "titel": "Weihnachtsgeschenke für Gamer: Headset, Tastatur und Retro-Konsole fürs Gaming-Zimmer",
    "beschreibung": "Du suchst ein Weihnachtsgeschenk für Gamer, egal ob Konsole oder PC? Ein Gaming-Headset, eine mechanische Gaming-Tastatur oder eine Retro-Spielkonsole mit Klassikern bringen Abwechslung ins Gaming-Zimmer. Alle Geschenke für Gamer findest du auf der Seite. #gamer #weihnachtsgeschenke #gaming #werbung",
    "emoji": "🎮",
    "seite": "geschenke-fuer-gamer",
    "filter": {
      "category": "tech"
    },
    "design": "b"
  },
  {
    "id": "2026-12-09-last-minute-weihnachtsgeschenke-teenager-zimmer",
    "datum": "2026-12-09",
    "titel": "Last-Minute-Weihnachtsgeschenke für Teenager: Ideen fürs eigene Zimmer",
    "beschreibung": "Dir fehlt noch ein Weihnachtsgeschenk für Teenager? Ein LED-Neonschild, ein Hängesessel oder eine Kuscheldecke mit Ärmeln machen das eigene Zimmer gemütlicher und kommen bei Jugendlichen gut an. Alle Geschenke für Teenager nach Budget findest du auf der Seite. #geschenkefürteenager #weihnachtsgeschenke #lastminutegeschenke #werbung",
    "emoji": "🛋️",
    "seite": "geschenke-fuer-teenager",
    "filter": {
      "category": "home"
    },
    "design": "c"
  },
  {
    "id": "2026-12-11-weihnachtsgeschenke-mama-backt",
    "datum": "2026-12-11",
    "titel": "Weihnachtsgeschenke für Mama, die gern backt: Ideen für die Weihnachtsbäckerei",
    "beschreibung": "Du suchst ein Weihnachtsgeschenk für Mama, die gerne backt, oder ein Geschenk für Hobbybäcker in der Familie? Eine Gebäckpresse für Spritzgebäck, ein Gärkörbchen-Set für Brot oder ein Rezeptbuch zum Selbstschreiben passen perfekt in die Weihnachtsbäckerei. Alle Geschenke für Hobbybäcker findest du auf der Seite. #hobbybäcker #weihnachtsgeschenke #backen #werbung",
    "emoji": "🍪",
    "seite": "geschenke-fuer-hobbybaecker",
    "filter": {
      "recipient": "parents"
    },
    "design": "d",
    "foto": "plätzchen backen küche",
    "produkte": [
      "Küchenmaschine mit Knethaken",
      "Gebäckpresse für Spritzgebäck",
      "Gärkörbchen-Set für Brot",
      "Rezeptbuch zum Selbstschreiben",
      "Gusseisentopf mit Deckel",
      "Plätzchen-Ausstecher-Set"
    ],
    "foto_id": 6881348
  },
  {
    "id": "2026-12-11-weihnachtsgeschenke-kinder-bis-150",
    "datum": "2026-12-11",
    "titel": "Weihnachtsgeschenke für Kinder bis 150 €: Laufrad, Lernroboter und Magnetbausteine",
    "beschreibung": "Du suchst Weihnachtsgeschenke für Kinder, die lange Freude machen? Magnetbausteine für Kinder, ein Kinder-Laufrad oder ein programmierbarer Lernroboter sind größere Geschenke, gern auch gemeinsam von Eltern und Großeltern – vieles davon ist Spielzeug ohne Bildschirm. Alle Ideen nach Budget sortiert findest du auf der Seite. #weihnachtsgeschenke #geschenkefürkinder #spielzeug #werbung",
    "emoji": "🧸",
    "seite": "weihnachtsgeschenke",
    "filter": {
      "recipient": "kids",
      "budget": "50to150"
    },
    "design": "d",
    "foto": "kinder weihnachtsbaum spielen",
    "produkte": [
      "Magnetbausteine für Kinder",
      "Kinder-Laufrad",
      "Programmierbarer Lernroboter",
      "Kinder-Tablet mit Schutzhülle"
    ],
    "foto_id": 7626238
  },
  {
    "id": "2026-12-11-last-minute-hundebesitzer-unter-50",
    "datum": "2026-12-11",
    "titel": "Last-Minute-Geschenke für Hundebesitzer unter 50 €: Ideen für Mama und Papa mit Hund",
    "beschreibung": "Dir fehlt noch ein Weihnachtsgeschenk für Hundebesitzer in der Familie? Ein Hundebademantel für nasse Gassirunden, ein Hundepullover für den Winter oder ein Intelligenzspielzeug für Hunde freuen Hund und Halter gleichermaßen. Alle Geschenke für Tierfreunde nach Budget findest du auf der Seite. #hundebesitzer #weihnachtsgeschenke #hundeliebe #werbung",
    "emoji": "🐶",
    "seite": "geschenke-fuer-tierfreunde",
    "filter": {
      "budget": "15to50",
      "recipient": "parents"
    },
    "design": "d",
    "foto": "hund decke weihnachten",
    "produkte": [
      "Hundebademantel",
      "Hundepullover für den Winter",
      "Intelligenzspielzeug für Hunde",
      "Hundedecke fürs Auto",
      "Gepolstertes Hundegeschirr",
      "Hunde-Regenmantel"
    ],
    "foto_id": 10024592
  },
  {
    "id": "2026-12-11-home-workout-teenager-unter-50",
    "datum": "2026-12-11",
    "titel": "Last-Minute-Weihnachtsgeschenke fürs Home Workout: Ideen für sportliche Teenager unter 50 €",
    "beschreibung": "Du suchst ein Home Workout Geschenk für Teenager, die gern zu Hause trainieren? Eine Gewichtsweste, eine Klimmzugstange für den Türrahmen oder eine rutschfeste Yogamatte passen auch ins eigene Zimmer – und zu guten Vorsätzen fürs neue Jahr. Alle Fitness-Geschenke nach Budget findest du auf der Seite. #homeworkout #weihnachtsgeschenke #fitness #werbung",
    "emoji": "🏋️",
    "seite": "home-training-geschenke",
    "filter": {
      "recipient": "teenager",
      "budget": "15to50"
    },
    "design": "c",
    "produkte": [
      "Gewichtsweste",
      "Klimmzugstange für den Türrahmen",
      "Yogamatte rutschfest",
      "Kettlebell",
      "Balance Board aus Holz"
    ]
  },
  {
    "id": "2026-12-11-wichtelgeschenke-technik-unter-15",
    "datum": "2026-12-11",
    "titel": "Wichtelgeschenke für Technikfans unter 15 €: kleine Ideen für Schreibtisch und Zimmer",
    "beschreibung": "Du suchst noch ein Wichtelgeschenk für Kollegen oder Freunde, die Technik mögen? Ein LED-Strip mit App-Steuerung, eine Sunset-Lampe oder ein Headset-Ständer für den Schreibtisch sind kleine Wichtelgeschenke unter 15 €, die gern benutzt werden. Alle Ideen findest du auf der Seite. #wichtelgeschenke #wichteln #technik #werbung",
    "emoji": "💡",
    "seite": "wichtelgeschenke-unter-15-euro",
    "filter": {
      "category": "tech"
    },
    "design": "b",
    "produkte": [
      "LED-Strip mit App-Steuerung",
      "Sunset-Lampe",
      "Headset-Ständer für den Schreibtisch",
      "Gaming-Mauspad XXL"
    ]
  },
  {
    "id": "2026-12-14-geschenke-fuer-gartenfreunde",
    "datum": "2026-12-14",
    "titel": "Geschenke für Gartenfreunde: Ideen zu Weihnachten für Hobbygärtner",
    "beschreibung": "Du suchst Geschenke für Gartenfreunde oder ein Weihnachtsgeschenk für Hobbygärtner? Ein Futterhaus für Wildvögel bringt schon im Winter Leben in den Garten, ein Gartenwerkzeug-Set macht Vorfreude auf den Frühling. Alle Ideen für Garten, Balkon und Terrasse findest du auf der Seite. #gartenfreunde #hobbygärtner #weihnachtsgeschenke #werbung",
    "emoji": "🌻",
    "seite": "geschenke-fuer-gartenfreunde",
    "filter": {},
    "design": "d",
    "foto": "vogel futterhaus winter",
    "produkte": [
      "Futterhaus für Wildvögel",
      "Gartenwerkzeug-Set",
      "Kräutergarten-Anzuchtset",
      "Hängematte mit Gestell",
      "Windlicht-Set aus Glas",
      "Hängesessel"
    ],
    "foto_id": 4739268
  },
  {
    "id": "2026-12-14-last-minute-papa-unter-50",
    "datum": "2026-12-14",
    "titel": "Last-Minute-Geschenke für Papa unter 50 €: Weihnachtsideen für Grill, Garten und Werkstatt",
    "beschreibung": "Dir fehlt noch ein Weihnachtsgeschenk für Papa? Ein Multitool, ein Grillbesteck-Set im Koffer oder ein Gartenwerkzeug-Set sind praktische Geschenke für Papa, die er wirklich benutzt. Alle Last-Minute-Geschenke für Eltern nach Budget sortiert findest du auf der Seite. #geschenkefürpapa #weihnachtsgeschenke #lastminutegeschenke #werbung",
    "emoji": "🎁",
    "seite": "",
    "filter": {
      "recipient": "parents",
      "budget": "15to50"
    },
    "design": "d",
    "foto": "vater sohn weihnachten",
    "produkte": [
      "Multitool",
      "Grillbesteck-Set im Koffer",
      "Gartenwerkzeug-Set",
      "Digitales Grillthermometer",
      "Bartpflege-Set",
      "Uhrenbox aus Holz"
    ],
    "foto_id": 557108
  },
  {
    "id": "2026-12-14-weihnachtsgeschenke-eltern-hund-katze-bis-150",
    "datum": "2026-12-14",
    "titel": "Weihnachtsgeschenke für Eltern mit Hund oder Katze: größere Ideen bis 150 €",
    "beschreibung": "Du suchst ein Weihnachtsgeschenk für Hundebesitzer oder Katzenliebhaber in der Familie? Ein Hundebett mit erhöhtem Rand, ein Katzen-Kratzbaum oder ein automatischer Futterspender sind größere Geschenke, die sich Geschwister gut teilen können. Alle Ideen für Tierfreunde findest du auf der Seite. #hundebesitzer #katzenliebhaber #weihnachtsgeschenke #werbung",
    "emoji": "🐾",
    "seite": "geschenke-fuer-tierfreunde",
    "filter": {
      "recipient": "parents",
      "budget": "50to150"
    },
    "design": "d",
    "foto": "hund katze zuhause",
    "produkte": [
      "Hundebett mit erhöhtem Rand",
      "Katzen-Kratzbaum",
      "Automatischer Futterspender"
    ],
    "foto_id": 962215
  },
  {
    "id": "2026-12-14-home-workout-partner-bis-150",
    "datum": "2026-12-14",
    "titel": "Home Workout Geschenke bis 150 €: Ideen für Partner mit guten Vorsätzen",
    "beschreibung": "Du suchst ein Home Workout Geschenk für den Partner oder die Partnerin? Dip-Barren für zu Hause, ein Fitness-Trampolin oder ein Standboxsack passen zu Weihnachten und zu guten Vorsätzen fürs neue Jahr. Alle Fitness-Geschenke nach Budget findest du auf der Seite. #homeworkout #fitnessgeschenke #gutevorsätze #werbung",
    "emoji": "💪",
    "seite": "home-training-geschenke",
    "filter": {
      "recipient": "household",
      "budget": "50to150"
    },
    "design": "c",
    "produkte": [
      "Dip-Barren für zu Hause",
      "Fitness-Trampolin für zu Hause",
      "Standboxsack für zu Hause",
      "Soft-Plyo-Box"
    ]
  },
  {
    "id": "2026-12-14-last-minute-kinder-technik",
    "datum": "2026-12-14",
    "titel": "Last-Minute-Geschenke für Kinder zu Weihnachten: Ideen für kleine Technik-Entdecker",
    "beschreibung": "Du suchst noch ein Weihnachtsgeschenk für Kinder, die alles ausprobieren wollen? Eine digitale Kinderkamera, Walkie-Talkies oder ein programmierbarer Lernroboter laden zum Entdecken ein. Alle Geschenke für Kinder nach Budget findest du auf der Seite. #geschenkefürkinder #weihnachtsgeschenke #lastminutegeschenke #werbung",
    "emoji": "🤖",
    "seite": "geschenke-fuer-kinder",
    "filter": {
      "category": "tech"
    },
    "design": "b"
  },
  {
    "id": "2026-12-15-weihnachtsgeschenke-bruder",
    "datum": "2026-12-15",
    "titel": "Weihnachtsgeschenke für den Bruder: Ideen für Technik, Sport und Spieleabende",
    "beschreibung": "Du suchst ein Weihnachtsgeschenk für den Bruder, der angeblich nichts braucht? Eine Retro-Spielkonsole mit Klassikern, ein wasserdichter Bluetooth-Lautsprecher oder ein Multitool sind Geschenke für Männer und Jugendliche, die im Alltag wirklich genutzt werden. Alle Ideen nach Budget sortiert findest du auf der Seite. #geschenkefürmänner #weihnachtsgeschenke #bruder #werbung",
    "emoji": "🎁",
    "seite": "geschenke-fuer-maenner",
    "filter": {
      "recipient": "teenager"
    },
    "design": "d",
    "foto": "geschenkpapier pakete holz",
    "produkte": [
      "Retro-Spielkonsole mit Klassikern",
      "Bluetooth-Lautsprecher wasserdicht",
      "Multitool",
      "Verstellbares Kurzhantel-Set",
      "Powerbank 20.000 mAh",
      "Aufladbare LED-Taschenlampe"
    ],
    "foto_id": 4659829
  },
  {
    "id": "2026-12-15-kleine-geschenke-oma-opa",
    "datum": "2026-12-15",
    "titel": "Kleine Geschenke für Oma und Opa unter 15 €: Last-Minute-Ideen zu Weihnachten",
    "beschreibung": "Dir fehlt noch ein kleines Weihnachtsgeschenk für Oma und Opa? Eine Wärmflasche mit Strickbezug, ein Puzzle mit 1000 Teilen oder ein Briefpapier-Set sind Last-Minute-Geschenke unter 15 €, über die sich Großeltern freuen können. Alle Ideen nach Budget sortiert findest du auf der Seite. #geschenkefüroma #geschenkefüropa #weihnachtsgeschenke #werbung",
    "emoji": "👵",
    "seite": "geschenke-fuer-eltern-und-grosseltern",
    "filter": {
      "budget": "under15"
    },
    "design": "d",
    "foto": "tee kerzen weihnachten",
    "produkte": [
      "Wärmflasche mit Strickbezug",
      "Puzzle 1000 Teile",
      "Briefpapier-Set",
      "Kräutergarten-Anzuchtset"
    ],
    "foto_id": 4637226
  },
  {
    "id": "2026-12-15-geschenke-katzenbesitzer-eltern",
    "datum": "2026-12-15",
    "titel": "Geschenke für Katzenbesitzer zu Weihnachten: Ideen für Mama und Papa mit Katze",
    "beschreibung": "Du suchst ein Geschenk für Katzenbesitzer in der Familie? Eine Katzen-Fensterliege, ein Fummelbrett für Katzen oder eine Tasse mit Katzenmotiv sind Weihnachtsgeschenke für Katzenliebhaber, von denen Mensch und Tier etwas haben. Alle Ideen nach Budget findest du auf der Seite. #katzenliebhaber #katzenbesitzer #weihnachtsgeschenke #werbung",
    "emoji": "🐱",
    "seite": "geschenke-fuer-katzenbesitzer",
    "filter": {
      "recipient": "parents"
    },
    "design": "d",
    "foto": "katze kerzen gemütlich",
    "produkte": [
      "Katzen-Fensterliege",
      "Fummelbrett für Katzen",
      "Tasse mit Katzenmotiv",
      "Katzen-Trinkbrunnen",
      "Katzenhöhle zum Kuscheln",
      "Kratzbrett aus Wellpappe"
    ],
    "foto_id": 4679798
  },
  {
    "id": "2026-12-15-home-gym-geschenke-teenager-bis-150",
    "datum": "2026-12-15",
    "titel": "Home Gym Geschenke bis 150 €: Weihnachtsideen für sportliche Jugendliche",
    "beschreibung": "Du suchst ein größeres Weihnachtsgeschenk für sportliche Jugendliche? Ein verstellbares Kurzhantel-Set, eine klappbare Hantelbank oder ein Standboxsack sind Home Gym Geschenke, die auch zu guten Vorsätzen fürs neue Jahr passen. Alle Fitness-Geschenke nach Budget findest du auf der Seite. #homegym #weihnachtsgeschenke #fitnessgeschenke #werbung",
    "emoji": "🏋️",
    "seite": "home-training-geschenke",
    "filter": {
      "recipient": "teenager",
      "budget": "50to150"
    },
    "design": "c",
    "produkte": [
      "Verstellbares Kurzhantel-Set",
      "Klappbare Hantelbank",
      "Standboxsack für zu Hause",
      "Dip-Barren für zu Hause",
      "Mini-Stepper mit Expanderbändern"
    ]
  },
  {
    "id": "2026-12-15-geschenke-kaffeeliebhaber-partner",
    "datum": "2026-12-15",
    "titel": "Geschenke für Kaffeeliebhaber: Weihnachtsideen für Partner, Freundin und Freund",
    "beschreibung": "Du suchst ein Geschenk für Kaffeeliebhaber, die ihren Kaffee gern selbst zubereiten? Eine Handkaffeemühle, eine French Press oder ein Espressokocher für den Herd sind Weihnachtsgeschenke für alle, die den Morgen gemütlich beginnen. Alle Ideen nach Budget sortiert findest du auf der Seite. #kaffeeliebhaber #weihnachtsgeschenke #kaffee #werbung",
    "emoji": "☕",
    "seite": "geschenke-fuer-kaffeeliebhaber",
    "filter": {
      "recipient": "household"
    },
    "design": "b",
    "produkte": [
      "Handkaffeemühle",
      "French Press",
      "Espressokocher für den Herd",
      "Elektrischer Milchaufschäumer",
      "Milchkännchen für Latte Art",
      "Wasserkocher mit Temperaturwahl"
    ]
  },
  {
    "id": "2026-12-18-last-minute-geschenke-schwester",
    "datum": "2026-12-18",
    "titel": "Last-Minute-Geschenke für die Schwester zu Weihnachten: Ideen unter 50 €",
    "beschreibung": "Dir fehlt noch ein Weihnachtsgeschenk für die Schwester oder die beste Freundin? Ein flauschiger Bademantel, ein Wellness-Geschenkset oder Plüsch-Hausschuhe sind Last-Minute-Geschenke für Frauen, die gemütliche Abende lieben. Alle Ideen nach Budget sortiert findest du auf der Seite. #geschenkefürfrauen #weihnachtsgeschenke #schwester #werbung",
    "emoji": "🎀",
    "seite": "geschenke-fuer-frauen",
    "filter": {
      "recipient": "household",
      "budget": "15to50"
    },
    "design": "d",
    "foto": "freundinnen tee winter",
    "produkte": [
      "Flauschiger Bademantel",
      "Wellness-Geschenkset",
      "Plüsch-Hausschuhe",
      "Duftkerzen-Set",
      "Kuscheldecke mit Ärmeln",
      "Schmuckkästchen"
    ],
    "foto_id": 1974841
  },
  {
    "id": "2026-12-18-weihnachtsgeschenke-kinder-haustier",
    "datum": "2026-12-18",
    "titel": "Weihnachtsgeschenke für Kinder mit Haustier: Ideen für Katze, Kaninchen und Co.",
    "beschreibung": "Dein Kind wünscht sich etwas für sein Haustier? Eine Katzenhöhle zum Kuscheln, ein Kuschelhaus für Meerschweinchen und Kaninchen oder ein Katzentunnel sind Weihnachtsgeschenke für Tierfreunde, mit denen Kinder und Tiere gemeinsam Spaß haben. Alle Haustier-Geschenke findest du auf der Seite. #haustiere #weihnachtsgeschenke #geschenkefürkinder #werbung",
    "emoji": "🐰",
    "seite": "weihnachtsgeschenke",
    "filter": {
      "category": "pets",
      "recipient": "kids"
    },
    "design": "d",
    "foto": "kind kaninchen",
    "produkte": [
      "Katzenhöhle zum Kuscheln",
      "Kuschelhaus für Meerschweinchen und Kaninchen",
      "Katzentunnel",
      "Knabberspielzeug für Kleintiere",
      "Interaktives Katzenspielzeug",
      "Aquarium-Deko-Set"
    ],
    "foto_id": 9138810
  },
  {
    "id": "2026-12-18-weihnachtsgeschenke-zuhause-bis-150",
    "datum": "2026-12-18",
    "titel": "Weihnachtsgeschenke fürs Zuhause bis 150 €: Ideen für gemütliche Feiertage",
    "beschreibung": "Du suchst ein größeres Weihnachtsgeschenk für die Familie oder den Partner? Ein digitaler Bilderrahmen mit WLAN, eine elektrische Heizdecke oder ein Hängesessel machen das Zuhause im Winter noch gemütlicher. Alle Weihnachtsgeschenke nach Budget sortiert findest du auf der Seite. #weihnachtsgeschenke #gemütlich #geschenkideen #werbung",
    "emoji": "🏡",
    "seite": "weihnachtsgeschenke",
    "filter": {
      "category": "home",
      "budget": "50to150"
    },
    "design": "b",
    "produkte": [
      "Digitaler Bilderrahmen mit WLAN",
      "Elektrische Heizdecke",
      "Hängesessel",
      "Bestückter Werkzeugkoffer"
    ]
  },
  {
    "id": "2026-12-18-gute-vorsaetze-fitness-zu-hause-unter-50",
    "datum": "2026-12-18",
    "titel": "Gute Vorsätze für Fitness zu Hause: Geschenkideen unter 50 € fürs neue Jahr",
    "beschreibung": "Du suchst ein Geschenk für jemanden mit guten Vorsätzen für Fitness zu Hause? Ein Schlingentrainer, ein Balance Board aus Holz oder eine rutschfeste Yogamatte passen zu Home Gym Geschenken, die auch in kleinen Wohnungen Platz finden. Alle Fitness-Geschenke nach Budget findest du auf der Seite. #homeworkout #gutevorsätze #fitnessgeschenke #werbung",
    "emoji": "🧘",
    "seite": "home-training-geschenke",
    "filter": {
      "recipient": "household",
      "budget": "15to50"
    },
    "design": "d",
    "foto": "yoga wohnzimmer",
    "produkte": [
      "Schlingentrainer für zu Hause",
      "Balance Board aus Holz",
      "Yogamatte rutschfest",
      "Gewichtsweste",
      "Gymnastikball",
      "Aerobic-Stepper höhenverstellbar"
    ],
    "foto_id": 1840858
  },
  {
    "id": "2026-12-18-last-minute-geschenke-hobbybaecker-unter-50",
    "datum": "2026-12-18",
    "titel": "Last-Minute-Geschenke für Hobbybäcker zu Weihnachten: Ideen unter 50 €",
    "beschreibung": "Dir fehlt noch ein Weihnachtsgeschenk für jemanden, der gerne backt? Ein Gärkörbchen-Set für Brot, eine Gebäckpresse für Spritzgebäck oder ein Pizzastein für den Backofen sind Geschenke für Hobbybäcker, die nach den Feiertagen weiter Freude machen. Alle Ideen nach Budget findest du auf der Seite. #hobbybäcker #backen #weihnachtsgeschenke #werbung",
    "emoji": "🥖",
    "seite": "geschenke-fuer-hobbybaecker",
    "filter": {
      "budget": "15to50"
    },
    "design": "d",
    "foto": "mehl teig backen",
    "produkte": [
      "Gärkörbchen-Set für Brot",
      "Gebäckpresse für Spritzgebäck",
      "Pizzastein für den Backofen",
      "Waffeleisen",
      "Rezeptbuch zum Selbstschreiben"
    ],
    "foto_id": 599521
  }
];
