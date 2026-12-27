// Inhalte: Phasen, Fragen an sie, Lob und die Tipps für ihn.

export const PHASES = {
  periode: {
    name: 'Periode', kurz: 'Ihr Körper arbeitet. Mach den Tag leichter.',
    koerper: 'Östrogen und Progesteron sind auf dem Tiefstand. Die Gebärmutter stößt ihre Schleimhaut ab und zieht sich dafür zusammen. Botenstoffe, die Prostaglandine, lösen diese Krämpfe aus. Sie können auch Durchfall, Übelkeit und Kopfschmerzen machen.',
    spuerbar: 'Am stärksten sind Schmerzen und Blutung meist an den ersten zwei bis drei Tagen. Viele sind müde, manche fühlen sich nach der Anspannung davor auch erleichtert.',
    fakt: 'Eine Blutung dauert meist zwei bis sieben Tage. Der erste Blutungstag ist Tag 1 des Zyklus.'
  },
  aufbau: {
    name: 'Aufbauphase', kurz: 'Die Energie kommt zurück. Gute Zeit für Pläne.',
    koerper: 'Im Eierstock reift eine Eizelle heran, das Östrogen steigt. Die Gebärmutter baut neue Schleimhaut auf.',
    spuerbar: 'Viele fühlen sich wacher, belastbarer und ausgeglichener. Das ist ein Durchschnitt, kein Versprechen.',
    fakt: 'Diese Phase schwankt am meisten. Ist ein Zyklus mal länger oder kürzer, liegt es meistens an ihr.'
  },
  mitte: {
    name: 'Zyklusmitte', kurz: 'Rund um den Eisprung. Oft die lebhafteste Zeit.',
    koerper: 'Das Östrogen erreicht seinen Höchstwert, ein kurzer Hormonschub löst den Eisprung aus. Die Eizelle ist danach höchstens etwa einen Tag befruchtbar, Spermien überleben bis zu fünf Tage.',
    spuerbar: 'Im Durchschnitt steigen Unternehmungslust und Lust auf Nähe. Manche spüren den Eisprung als kurzes Ziehen auf einer Seite, den Mittelschmerz.',
    fakt: 'Der Eisprung liegt nicht automatisch an Tag 14. Die App schätzt ihn nur und taugt nicht zur Verhütung.'
  },
  ruhig: {
    name: 'Ruhige Phase', kurz: 'Es wird gleichmäßiger. Jetzt lässt sich gut vorsorgen.',
    koerper: 'Nach dem Eisprung bildet der Gelbkörper Progesteron. Die Körpertemperatur steigt um einige Zehntel Grad.',
    spuerbar: 'Viele werden ruhiger und schneller müde, manche merken gar nichts. Der Appetit kann etwas zunehmen.',
    fakt: 'Vom Eisprung bis zur nächsten Periode vergehen im Schnitt zwölf bis dreizehn Tage.'
  },
  vor: {
    name: 'Vor den Tagen', kurz: 'Weniger Reserven als sonst. Geduld zahlt sich aus.',
    koerper: 'Progesteron und Östrogen fallen ab. Bei PMS reagiert das Gehirn empfindlicher auf diese normale Umstellung. Sie bildet sich die Beschwerden also nicht ein.',
    spuerbar: 'Möglich sind Reizbarkeit, Traurigkeit, Heißhunger, Brustspannen, Blähbauch, Kopfschmerzen und schlechter Schlaf. Wie stark, ist von Frau zu Frau sehr verschieden.',
    fakt: 'Die Beschwerden lassen meist in den ersten Tagen der Periode nach.'
  },
  gleich: {
    name: 'Gleichmäßige Phase', kurz: 'Keine große Umstellung. Verlass dich auf das, was sie sagt.',
    koerper: 'Hormonelle Verhütung ersetzt die natürlichen Hormonschwankungen ganz oder teilweise. Bei der Pille bleibt der Eisprung in der Regel aus.',
    spuerbar: 'Die typischen Zyklusphasen fallen weg oder sind schwächer. Stimmungsschwankungen kann es trotzdem geben.',
    fakt: 'Die Blutung in der Pillenpause ist keine echte Periode, sondern eine Reaktion auf den Hormonentzug. Krämpfe kann sie trotzdem machen.'
  }
};
export const ORDER = ['periode', 'aufbau', 'mitte', 'ruhig', 'vor'];

// Einschätzung 1 bis 10. partner: nur in Partnerschaften gefragt.
export const RATINGS = [
  { group: 'Vor den Tagen', items: [
    ['reiz', 'Reizbarkeit', 'ausgeglichen', 'kurze Zündschnur'],
    ['traurig', 'Traurigkeit, dünne Haut', 'kaum', 'sehr stark'],
    ['spannen', 'Brustspannen, Blähbauch', 'kaum', 'sehr stark'],
    ['schlaf', 'Schlechter Schlaf, Müdigkeit', 'kaum', 'sehr stark'] ] },
  { group: 'Vor und während der Periode', items: [
    ['hunger', 'Heißhunger', 'kaum', 'heftige Attacken'],
    ['kopf', 'Kopfschmerzen, Migräne', 'kaum', 'sehr stark'] ] },
  { group: 'Während der Periode', items: [
    ['krampf', 'Krämpfe, Unterleibsschmerzen', 'kaum', 'sehr stark'],
    ['matt', 'Erschöpfung', 'kaum', 'völlig platt'],
    ['ruhe', 'Wunsch nach Ruhe', 'gern Gesellschaft', 'lieber allein'] ] },
  { group: 'Zyklusmitte', items: [
    ['aktiv', 'Unternehmungslust', 'wie immer', 'voller Energie'],
    ['lust', 'Lust auf Nähe', 'wie immer', 'deutlich mehr', 'partner'],
    ['ziehen', 'Mittelschmerz', 'kaum', 'sehr stark'] ] }
];
export const RATING_KEYS = RATINGS.flatMap(g => g.items.map(i => i[0]));

export const CRAVE = { schoko: 'Schokolade', obst: 'Obst', gemuese: 'Gemüse', salzig: 'Salziges', eis: 'Eis', herzhaft: 'Warmes, Herzhaftes', suess: 'Süßes, Gebäck' };
export const HELP = { waerme: 'Wärmflasche', tee: 'Tee', massage: 'Massage', umarmung: 'Umarmung', spazieren: 'Spaziergang', haushalt: 'Haushalt abnehmen', serie: 'Film oder Serie', reden: 'Reden', stille: 'Ruhe' };
export const NOGO = { tage: '„Hast du deine Tage?“', ratschlag: 'Ungefragte Ratschläge', witze: 'Witze über PMS', draengen: 'Drängen zu Unternehmungen', beruhig: '„Beruhig dich“', anfassen: 'Ungefragt anfassen' };

// Lob: tag verbindet es mit den Tipps, die danach öfter kommen.
export const PRAISE = { denken: 'Hat mitgedacht', hoeren: 'Hat zugehört', raum: 'Hat Freiraum gelassen', sorgen: 'Hat gut für mich gesorgt', packen: 'Hat mit angepackt', naehe: 'War einfach da', lachen: 'Hat mich zum Lachen gebracht' };

export const RELATIONS = { zusammen: 'Partnerin, wir wohnen zusammen', getrennt: 'Partnerin, getrennte Wohnungen', freundin: 'Gute Freundin' };

const SHOP = { schoko: 'ihre Lieblingsschokolade', obst: 'frisches Obst', gemuese: 'Gemüse zum Knabbern', salzig: 'etwas Salziges', eis: 'Eis', herzhaft: 'Zutaten für etwas Warmes, Herzhaftes', suess: 'süßes Gebäck' };
const DOES = { waerme: 'eine Wärmflasche', tee: 'eine Kanne Tee', umarmung: 'eine Umarmung', spazieren: 'ein kurzer Spaziergang', serie: 'ein Film auf dem Sofa', reden: 'ein offenes Ohr', stille: 'Ruhe', massage: 'eine Massage', haushalt: 'weniger Haushalt' };
const list = (a, w = 'und') => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ` ${w} ` + a[a.length - 1];
const hi = v => v >= 7, mid = v => v >= 4;

// ph Phasen · k Kategorie · tag Lob-Bezug · w Gewicht (0 = passt nicht) · t Tipp · y Hintergrund
const T = [
  // Vorsorgen
  { id: 'einkauf', ph: ['ruhig', 'vor', 'periode'], k: 'Besorgen', tag: 'denken',
    w: c => mid(c.r.hunger) ? c.r.hunger + (c.p === 'ruhig' ? -1 : 1) : 0,
    t: c => {
      const what = list(c.crave.length ? c.crave.map(x => SHOP[x]) : ['frisches Obst', 'Gemüse zum Knabbern', 'gute Schokolade']);
      return c.home ? (c.p === 'ruhig' ? `Kauf schon mal ein: ${what}. Bald kann der Heißhunger kommen.` : `Schau, ob genug im Haus ist: ${what}.`)
        : `Bring beim nächsten Treffen etwas mit: ${what}.`;
    },
    y: c => `Heißhunger hat ${c.n} mit ${c.r.hunger} von 10 angegeben. Kommentare zu Menge oder Kalorien lässt du weg.` },
  { id: 'vorrat', ph: ['ruhig', 'vor'], k: 'Besorgen', tag: 'denken',
    w: c => c.home ? (mid(c.r.krampf) || mid(c.r.kopf) ? 6 : 3) : 0,
    t: c => `Prüf den Vorrat: Binden oder Tampons${mid(c.r.krampf) || mid(c.r.kopf) ? ' und das Schmerzmittel, das sie verträgt' : ''}. Frag nach der Marke, wenn du unsicher bist.`,
    y: () => 'Nichts nervt am ersten Tag mehr als eine leere Packung.' },
  { id: 'planung', ph: ['ruhig'], k: 'Anpacken', tag: 'denken',
    w: c => Math.max(c.r.reiz, c.r.matt, c.r.krampf, c.r.schlaf) >= 6 ? 6 : 3,
    t: c => c.home ? 'Zieh vor, was Kraft kostet: Großeinkauf, Papierkram, Termine. Die nächste Woche darf leerer sein.' : 'Plant für die nächsten Tage lieber etwas Kleines, das man auch absagen kann.',
    y: () => 'Entlastung wirkt am besten, bevor sie gebraucht wird.' },
  { id: 'ruhigabend', ph: ['ruhig'], k: 'Vorschlagen', tag: 'naehe', w: () => 4,
    t: c => c.friend ? 'Schlag etwas Gemütliches vor: zusammen kochen, ein Kaffee, ein Spaziergang.' : 'Ein ruhiger Abend zu zweit passt jetzt oft besser als volles Programm.',
    y: () => 'Progesteron kann müde und ruhiger machen.' },
  { id: 'fragen', ph: ['ruhig', 'aufbau'], k: 'Sagen', tag: 'hoeren', w: () => 4,
    t: () => 'Frag jetzt in Ruhe: „Was hat dir letztes Mal gutgetan, was hat genervt?“',
    y: () => 'An entspannten Tagen redet es sich leichter darüber als mitten im Tief.' },

  // Vor den Tagen
  { id: 'zuendschnur', ph: ['vor'], k: 'Lassen', tag: 'raum', w: c => hi(c.r.reiz) ? c.r.reiz + 1 : 0,
    t: () => 'Kommt eine scharfe Antwort, atme durch und schieß nicht zurück. Bleib freundlich und sprich es später an, wenn es dich getroffen hat.',
    y: c => `Reizbarkeit steht bei ${c.r.reiz} von 10. Geduld heißt aber nicht, dass du dir alles gefallen lassen musst.` },
  { id: 'grundsatz', ph: ['vor'], k: 'Lassen', tag: 'raum', w: c => mid(c.r.reiz) ? c.r.reiz : 0,
    t: () => 'Verschiebe Grundsatzdebatten um ein paar Tage, wenn nichts anbrennt.',
    y: () => 'Mit wenig Schlaf und dünnen Nerven löst niemand Probleme gut.' },
  { id: 'ernst', ph: ['vor'], k: 'Lassen', tag: 'hoeren', w: () => 7,
    t: () => 'Schieb ihren Ärger nie auf die Hormone. Wenn sie etwas stört, nimm den Inhalt ernst.',
    y: () => 'Oft fehlt vor den Tagen nur die Kraft, etwas herunterzuschlucken, das auch sonst stört.' },
  { id: 'zuhoeren', ph: ['vor'], k: 'Sagen', tag: 'hoeren', w: c => mid(c.r.traurig) ? c.r.traurig + .5 : 0,
    t: () => 'Hör zu, ohne zu reparieren. „Das klingt anstrengend. Magst du erzählen oder lieber Ablenkung?“ reicht völlig.',
    y: c => `Traurigkeit steht bei ${c.r.traurig} von 10. Trost braucht jetzt keine Lösung.` },
  { id: 'nett', ph: ['vor'], k: 'Sagen', tag: 'naehe', w: c => mid(c.r.traurig) || mid(c.r.spannen) ? 6 : 3,
    t: c => c.friend ? 'Schick ihr eine kurze, ehrliche Nachricht. Etwas, das du an ihr schätzt, ohne eine Antwort zu erwarten.' : 'Sag ihr etwas Ehrliches, das du an ihr magst. Konkret und ohne Hintergedanken.',
    y: () => 'Viele sind vor den Tagen strenger mit sich selbst als sonst.' },
  { id: 'spannen', ph: ['vor'], k: 'Lassen', tag: 'raum', w: c => !c.friend && mid(c.r.spannen) ? c.r.spannen : 0,
    t: () => 'Umarme sie sanft und frag vorher. Die Brust kann gerade richtig wehtun.',
    y: c => `Brustspannen und Blähbauch stehen bei ${c.r.spannen} von 10. Bemerkungen zur Figur sind tabu.` },
  { id: 'schlaf', ph: ['vor'], k: 'Anpacken', tag: 'packen', w: c => c.home && mid(c.r.schlaf) ? c.r.schlaf : 0,
    t: () => 'Verschaff ihr Schlaf: Schlafzimmer kühl lüften, leise sein und morgens die erste Runde übernehmen.',
    y: c => `Schlechter Schlaf steht bei ${c.r.schlaf} von 10. Müdigkeit verstärkt fast alles andere.` },
  { id: 'schlaf2', ph: ['vor'], k: 'Vorschlagen', tag: 'raum', w: c => !c.home && mid(c.r.schlaf) ? c.r.schlaf - .5 : 0,
    t: () => 'Macht es heute nicht spät. Ein frühes Ende ist kein schlechtes Zeichen.',
    y: c => `Schlechter Schlaf steht bei ${c.r.schlaf} von 10.` },
  { id: 'bewegung', ph: ['vor'], k: 'Vorschlagen', tag: 'naehe', w: c => c.help.includes('spazieren') ? 7 : 4,
    t: () => 'Lade sie zu einer Runde an der frischen Luft ein. Als Angebot, nicht als Therapie.',
    y: () => 'Leichte Bewegung tut vielen gut. Ein Nein ist völlig in Ordnung.' },
  { id: 'stark', ph: ['vor'], k: 'Wissen', tag: 'hoeren', w: c => c.r.reiz >= 9 || c.r.traurig >= 9 ? 6.5 : 0,
    t: () => 'Wenn es sie jeden Monat aus der Bahn wirft, gibt es Hilfe. Sprich es an einem guten Tag an und biete an mitzukommen.',
    y: () => 'Eine schwere Form heißt PMDS. Sie betrifft einige Prozent der Frauen und ist behandelbar.' },
  { id: 'milde', ph: ['vor'], k: 'Vorschlagen', tag: 'naehe', w: c => Math.max(c.r.reiz, c.r.traurig, c.r.spannen, c.r.schlaf) < 4 ? 7 : 0,
    t: c => `Kein Sonderprogramm nötig. ${c.n} merkt vor den Tagen meist wenig, also sei einfach wie immer.`,
    y: () => 'Übertriebene Vorsicht kann genauso nerven wie Ignoranz.' },

  // Periode
  { id: 'waerme', ph: ['periode'], k: 'Anpacken', tag: 'sorgen', w: c => mid(c.r.krampf) ? c.r.krampf + 1 : 0,
    t: c => c.home ? 'Mach ihr eine Wärmflasche und stell sie einfach hin.' : 'Bring ein Wärmepflaster mit, das hält stundenlang und passt unter jede Kleidung.',
    y: c => `Krämpfe stehen bei ${c.r.krampf} von 10. Wärme lindert Regelschmerzen in Studien ähnlich gut wie Schmerzmittel.` },
  { id: 'arzt', ph: ['periode'], k: 'Wissen', tag: 'hoeren', w: c => c.r.krampf >= 8 ? 7 : 0,
    t: () => 'So starke Schmerzen muss niemand einfach aushalten. Biete an, einen Termin mit ihr auszumachen oder mitzukommen.',
    y: () => 'Dahinter kann zum Beispiel Endometriose stecken. Bis zur Diagnose vergehen oft Jahre, weil Schmerzen abgetan werden.' },
  { id: 'haushalt', ph: ['periode', 'vor'], k: 'Anpacken', tag: 'packen', w: c => c.home ? (c.p === 'periode' ? Math.max(c.r.matt, c.r.krampf, 4) : 4.5) + (c.help.includes('haushalt') ? 2 : 0) : 0,
    t: () => 'Übernimm heute Küche, Wäsche oder Müll, ohne zu fragen und ohne es zu erwähnen.',
    y: () => '„Sag, wenn ich helfen soll“ schiebt ihr die Planung zu. Sehen und machen ist die eigentliche Entlastung.' },
  { id: 'essen', ph: ['periode'], k: 'Anpacken', tag: 'sorgen', w: c => mid(c.r.matt) ? c.r.matt : 3,
    t: c => c.home ? 'Koch etwas Warmes. Mit Linsen, Haferflocken, Fleisch oder grünem Gemüse kommt auch Eisen auf den Teller.' : 'Bring ihr etwas zu essen vorbei oder lad sie ein. Unkompliziert und warm.',
    y: () => 'Mit dem Blut geht Eisen verloren. Paprika oder Zitrone dazu hilft dem Körper, pflanzliches Eisen aufzunehmen.' },
  { id: 'absagen', ph: ['periode'], k: 'Lassen', tag: 'raum', w: c => mid(c.r.matt) || mid(c.r.krampf) ? Math.max(c.r.matt, c.r.krampf) - .5 : 0,
    t: () => 'Wenn sie absagt, sag „Kein Problem, ruh dich aus“ und meine es auch so.',
    y: c => `Erschöpfung steht bei ${c.r.matt || 1} von 10. Mit schlechtem Gewissen erholt sich niemand.` },
  { id: 'allein', ph: ['periode'], k: 'Lassen', tag: 'raum', w: c => hi(c.r.ruhe) ? c.r.ruhe : 0,
    t: c => c.home ? 'Gib ihr Raum. Sag kurz, dass du nebenan bist, und beschäftige dich selbst.' : 'Melde dich einmal kurz und lass ihr dann Zeit. Keine Antwort ist keine Absage an dich.',
    y: c => `Ihr Wunsch nach Ruhe steht bei ${c.r.ruhe} von 10.` },
  { id: 'gesellschaft', ph: ['periode'], k: 'Vorschlagen', tag: 'naehe', w: c => c.r.ruhe && c.r.ruhe <= 4 ? 6 : 0,
    t: c => c.friend ? 'Frag, ob sie Gesellschaft möchte. Film, Tee und keine Erwartungen.' : 'Sei einfach da. Sofa, Decke, ein Film, den sie aussucht.',
    y: c => `${c.n} hat angegeben, dass sie in dieser Zeit gern Gesellschaft hat.` },
  { id: 'fragkurz', ph: ['periode'], k: 'Sagen', tag: 'hoeren', w: () => 5,
    t: () => 'Frag einmal: „Brauchst du etwas, oder willst du einfach deine Ruhe?“ Und halte dich an die Antwort.',
    y: () => 'Eine klare Frage ist besser als Rätselraten.' },
  { id: 'kopf', ph: ['vor', 'periode'], k: 'Anpacken', tag: 'sorgen', w: c => mid(c.r.kopf) ? c.r.kopf : 0,
    t: c => c.home ? 'Bei Kopfweh: Licht dimmen, Geräusche runter, ein Glas Wasser hinstellen.' : 'Wählt heute lieber einen ruhigen Ort. Lärm und grelles Licht können Kopfschmerzen verschlimmern.',
    y: c => `Kopfschmerzen stehen bei ${c.r.kopf} von 10. Der Östrogenabfall kann Migräne auslösen.` },

  // Aufbau
  { id: 'aktivplan', ph: ['aufbau'], k: 'Vorschlagen', tag: 'lachen', w: c => mid(c.r.aktiv) ? 7 : 5,
    t: c => c.friend ? 'Schlag etwas vor, das ihr schon lange machen wolltet: Klettern, Konzert, Tagesausflug.' : 'Plan etwas Besonderes für die nächsten Tage: Ausflug, Tanzen, ein neues Restaurant.',
    y: () => 'Mit dem Östrogen steigt bei vielen auch die Lust auf Neues.' },
  { id: 'gespraech', ph: ['aufbau'], k: 'Sagen', tag: 'hoeren', w: () => 5.5,
    t: () => 'Liegt etwas an, das ihr klären wolltet? Jetzt ist oft ein guter Moment dafür.',
    y: () => 'Viele fühlen sich in dieser Phase belastbarer. Frag trotzdem, ob es gerade passt.' },
  { id: 'danke', ph: ['aufbau', 'gleich'], k: 'Sagen', tag: 'naehe', w: () => 4.5,
    t: () => 'Bedank dich für etwas Alltägliches, das sonst untergeht.',
    y: () => 'Aufmerksamkeit zählt auch an guten Tagen. Sonst wirkt sie wie Krisenmanagement.' },
  { id: 'dranbleiben', ph: ['aufbau', 'mitte'], k: 'Anpacken', tag: 'packen', w: c => c.home ? 5 : 0,
    t: () => 'Bleib bei den Aufgaben, die du zuletzt übernommen hast.',
    y: () => 'Dass sie wieder Energie hat, ist kein Grund, ihr alles zurückzugeben.' },
  { id: 'sport', ph: ['aufbau'], k: 'Vorschlagen', tag: 'lachen', w: () => 4,
    t: () => 'Frag, ob sie Lust auf gemeinsame Bewegung hat: Rad, Laufen, Schwimmen.',
    y: () => 'Sport geht in jeder Phase. Jetzt fühlt er sich für viele besonders leicht an.' },

  // Mitte
  { id: 'raus', ph: ['mitte'], k: 'Vorschlagen', tag: 'lachen', w: c => mid(c.r.aktiv) ? c.r.aktiv + 1 : 0,
    t: c => hi(c.r.aktiv) ? 'Heute nicht nur Sofa. Schlag etwas mit Bewegung oder Leuten vor und kümmere dich um die Planung.' : 'Frag, worauf sie Lust hat, und mach dann direkt einen Plan daraus.',
    y: c => `Unternehmungslust steht bei ${c.r.aktiv} von 10.` },
  { id: 'kompliment', ph: ['mitte'], k: 'Sagen', tag: 'naehe', w: () => 5.5,
    t: c => c.friend ? 'Sag ihr, was sie gerade richtig gut macht. Im Job, im Sport, im Leben.' : 'Mach ihr ein Kompliment, das nichts mit dem Aussehen zu tun hat. Und dann gern eins, das damit zu tun hat.',
    y: () => 'Ehrliche Komplimente sind konkret.' },
  { id: 'lust', ph: ['mitte'], k: 'Wissen', tag: 'naehe', w: c => !c.friend && mid(c.r.lust) ? c.r.lust : 0,
    t: () => 'Nimm dir Zeit für Nähe, wenn ihr beide wollt. Flirten ist ein guter Anfang.',
    y: c => `Lust auf Nähe steht bei ${c.r.lust} von 10. Das ist eine Tendenz und keine Zusage. Was zählt, ist, was sie heute möchte.` },
  { id: 'verhuetung', ph: ['mitte'], k: 'Wissen', tag: 'denken', w: c => c.friend ? 0 : 5,
    t: () => 'Verhütung ist auch deine Sache. In diesen Tagen ist eine Schwangerschaft am wahrscheinlichsten.',
    y: () => 'Die Schätzung kann um Tage danebenliegen. Verlass dich nie auf die App, um eine Schwangerschaft zu vermeiden.' },
  { id: 'ziehen', ph: ['mitte'], k: 'Wissen', tag: 'sorgen', w: c => mid(c.r.ziehen) ? c.r.ziehen : 0,
    t: () => 'Zieht es bei ihr im Unterleib, kann das der Eisprung sein. Wärme und eine Pause helfen oft.',
    y: () => 'Mittelschmerz dauert Minuten bis etwa zwei Tage. Plötzliche, sehr starke Schmerzen gehören sofort ärztlich abgeklärt.' },
  { id: 'freunde', ph: ['mitte'], k: 'Lassen', tag: 'raum', w: () => 4,
    t: c => c.friend ? 'Sei nicht enttäuscht, wenn sie viel vorhat. Häng dich einfach dran.' : 'Gönn ihr auch den Abend mit anderen und halte ihr den Rücken frei.',
    y: () => 'Viele haben jetzt Lust auf Menschen.' },

  // Gleichmäßig
  { id: 'gleich1', ph: ['gleich'], k: 'Sagen', tag: 'hoeren', w: () => 6,
    t: () => 'Frag, wie ihr Tag war, und stell danach noch eine zweite Frage.',
    y: () => 'Bei hormoneller Verhütung sagen Phasen wenig aus. Nachfragen sagt viel.' },
  { id: 'gleich2', ph: ['gleich'], k: 'Vorschlagen', tag: 'lachen', w: () => 5,
    t: () => 'Plan diese Woche eine Sache, auf die sie sich freuen kann.', y: () => 'Vorfreude funktioniert ohne Hormone.' },
  { id: 'gleich3', ph: ['gleich'], k: 'Anpacken', tag: 'packen', w: c => c.home ? 5 : 0,
    t: () => 'Such dir eine Aufgabe, die sonst immer an ihr hängen bleibt, und behalte sie.', y: () => 'Fest übernommen entlastet mehr als einmal geholfen.' },

  // Aus ihren Angaben
  { id: 'hilft', ph: ['vor', 'periode'], k: 'Anpacken', tag: 'sorgen',
    w: c => c.help.filter(x => x !== 'haushalt' && (!c.friend || x !== 'massage')).length ? 7.5 : 0,
    t: c => `Das tut ihr gut: ${list(c.help.filter(x => x !== 'haushalt' && (!c.friend || x !== 'massage')).map(x => DOES[x]))}. Such dir eins aus und biete es an.`,
    y: c => `Das hat ${c.n} selbst angekreuzt.` },
  { id: 'nogo', ph: ['vor', 'periode'], k: 'Lassen', tag: 'raum', w: c => c.nogo.length ? 7.2 : 0,
    t: c => `Lass das heute bleiben: ${list(c.nogo.map(x => NOGO[x]))}.`,
    y: c => `Das hat ${c.n} selbst angekreuzt.` }
];

const jitter = s => { let h = 7; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return (h % 100) / 100; };

export function context(data, phase, relation, name) {
  return { p: phase, n: name, home: relation === 'zusammen', friend: relation === 'freundin',
    r: Object.fromEntries(RATING_KEYS.map(k => [k, data.ratings?.[k] || 0])),
    crave: data.crave || [], help: data.help || [], nogo: data.nogo || [] };
}

// Bis zu fünf Tipps: nach Gewicht, höchstens zwei je Kategorie, täglich leicht gemischt.
export function pickTips(data, phase, relation, name, today, praise = [], max = 5) {
  const c = context(data, phase, relation, name);
  const liked = new Set(praise.filter(p => p.phase === phase).flatMap(p => p.kinds));
  const per = {}, out = [];
  T.filter(t => t.ph.includes(phase)).map(t => ({ t, w: t.w(c) })).filter(x => x.w > 0)
    .map(x => ({ ...x, w: x.w + (liked.has(x.t.tag) ? 1.5 : 0) + 1.4 * jitter(x.t.id + today) }))
    .sort((a, b) => b.w - a.w)
    .forEach(({ t }) => {
      if (out.length >= max || (per[t.k] || 0) >= 2) return;
      per[t.k] = (per[t.k] || 0) + 1;
      out.push({ id: t.id, k: t.k, t: t.t(c), y: t.y(c), liked: liked.has(t.tag) });
    });
  return out;
}
export const ALL_TIPS = T;

// Eine Zeile, die zu ihrer stärksten Angabe passt
export function headline(data, phase, relation) {
  const r = data.ratings || {};
  const top = keys => keys.map(k => [k, r[k] || 0]).sort((a, b) => b[1] - a[1])[0];
  const H = {
    vor: { reiz: 'Kurze Zündschnur möglich. Bleib gelassen.', traurig: 'Dünne Haut. Hör zu und sei sanft.', spannen: 'Der Körper spannt. Sei rücksichtsvoll.', schlaf: 'Wenig Schlaf, wenig Reserven. Nimm ihr etwas ab.', hunger: 'Heißhungerzeit. Sorg für Nachschub.', kopf: 'Kopfschmerzen möglich. Halte es ruhig.' },
    periode: { krampf: 'Krämpfe möglich. Wärme und Ruhe helfen.', matt: 'Sie braucht Kraft. Nimm ihr etwas ab.', hunger: 'Heißhungerzeit. Sorg für Nachschub.', kopf: 'Kopfschmerzen möglich. Halte es ruhig.' },
    mitte: { aktiv: 'Viel Energie. Unternehmt etwas.', ...(relation === 'freundin' ? {} : { lust: 'Gute Zeit für Nähe. Nimm dir Zeit.' }) }
  }[phase];
  if (H) { const [k, v] = top(Object.keys(H)); if (v >= 5) return H[k]; }
  return PHASES[phase].kurz;
}
