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

// tun: was in der Phase allgemein hilft (Seite Wissen) · fakten: täglich wechselndes Wissen auf „Heute“
const MEHR = {
  periode: { tun: ['Wärme, Tee und warmes Essen bereitstellen', 'Eine Aufgabe übernehmen, ohne zu fragen', 'Absagen ohne Unterton annehmen', 'Starke Schmerzen ernst nehmen und zum Arztbesuch ermutigen'],
    fakten: ['Der Blutverlust liegt meist unter 80 Millilitern. Gefühlt ist es mehr, weil auch Schleimhaut und Sekret dabei sind.', 'Prostaglandine wirken auch auf den Darm. Deshalb haben manche während der Periode Durchfall.', 'Schmerzmittel wie Ibuprofen bremsen die Bildung der Prostaglandine. Früh genommen wirken sie besser als spät.', 'Sport während der Periode ist erlaubt. Leichte Bewegung kann Krämpfe sogar lindern.', 'Bei vielen lässt die Anspannung mit dem ersten Tag der Blutung spürbar nach.'] },
  aufbau: { tun: ['Gemeinsam etwas Neues unternehmen', 'Offene Themen in Ruhe klären', 'Übernommene Aufgaben behalten', 'Fragen, was beim letzten Mal geholfen hat'],
    fakten: ['Mehrere Eibläschen beginnen zu reifen, meist setzt sich nur eines durch.', 'Diese Phase dauert im Schnitt knapp 17 Tage ab Beginn der Periode, kann aber stark schwanken.', 'Stress, Krankheit oder Reisen können den Eisprung verschieben. Dann kommt auch die Periode später.', 'Nur etwa jeder achte Zyklus dauert genau 28 Tage.', 'Bewegung in dieser Zeit zahlt sich aus: Wer regelmäßig aktiv ist, hat oft schwächere Regelschmerzen.'] },
  mitte: { tun: ['Etwas planen und die Organisation übernehmen', 'Ehrliche, konkrete Komplimente machen', 'Verantwortung bei der Verhütung mittragen', 'Ihr Zeit mit anderen gönnen'],
    fakten: ['Die Eizelle lässt sich nach dem Eisprung höchstens etwa einen Tag befruchten.', 'Der Eisprung selbst dauert nur Minuten. Gesteuert wird er vom Gehirn aus.', 'Zervixschleim wird jetzt klar und dehnbar. Das ist ein normales Zeichen von Fruchtbarkeit.', 'Der Appetit ist um den Eisprung bei vielen etwas geringer als später im Zyklus.', 'Der Eisprung kann auch bei regelmäßigem Zyklus um Tage wandern.'] },
  ruhig: { tun: ['Einkaufen und Vorräte auffüllen', 'Anstrengende Termine vorziehen', 'Ruhige Abende einplanen', 'Früh schlafen gehen, ohne es zu kommentieren'],
    fakten: ['Nach dem Eisprung steigt die Körpertemperatur um etwa 0,3 bis 0,7 Grad.', 'Aus der Hülle der Eizelle entsteht der Gelbkörper. Er bildet Progesteron und löst sich nach knapp zwei Wochen wieder auf.', 'In der zweiten Zyklushälfte essen Frauen im Schnitt rund 170 Kilokalorien mehr am Tag.', 'Progesteron macht den Darm träger. Blähungen und Verstopfung können die Folge sein.', 'Der Ruhepuls liegt in dieser Phase oft ein paar Schläge höher.'] },
  vor: { tun: ['Geduldig bleiben und nicht zurückschießen', 'Zuhören, ohne sofort Lösungen anzubieten', 'Snacks, Schlaf und Entlastung sichern', 'Ärger ernst nehmen, nie auf Hormone schieben'],
    fakten: ['Die Hormonwerte sind bei Frauen mit und ohne PMS meist gleich. Unterschiedlich ist, wie empfindlich das Gehirn auf den Abfall reagiert.', 'Verständnis hilft messbar: In einer Studie profitierten Frauen mit starkem PMS davon, wenn der Partner in die Therapie einbezogen war.', 'Kaffee und Alkohol am Abend stören den Schlaf, der jetzt oft ohnehin schlechter ist.', 'Migräneanfälle häufen sich von zwei Tagen vor bis drei Tage nach Beginn der Periode.', 'Es sind über 100 verschiedene Beschwerden beschrieben. Kaum eine Frau hat dieselbe Mischung wie die andere.'] },
  gleich: { tun: ['Nachfragen statt raten', 'Verhütung gemeinsam tragen', 'Eine Aufgabe dauerhaft übernehmen', 'Berichtete Nebenwirkungen ernst nehmen'],
    fakten: ['Die Pille verhindert in der Regel den Eisprung. Bei der Hormonspirale findet er oft trotzdem statt.', 'Die Blutung in der Pillenpause ist medizinisch nicht nötig.', 'Durchfall, Erbrechen und manche Medikamente können die Wirkung der Pille schwächen.', 'Stimmung und Lust können sich unter hormoneller Verhütung verändern, in beide Richtungen.'] }
};
for (const k in MEHR) Object.assign(PHASES[k], MEHR[k]);
export const factOfDay = (phase, dayNumber) => PHASES[phase].fakten[dayNumber % PHASES[phase].fakten.length];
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

// ph Phasen · k Kategorie · tag Lob-Bezug · w Gewicht (0 = passt nicht)
// t Tipp · s So machst du es (Schritte) · y Was dahintersteckt (Wissen)
const T = [
  // Vorsorgen
  { id: 'einkauf', ph: ['ruhig', 'vor', 'periode'], k: 'Besorgen', tag: 'denken',
    w: c => mid(c.r.hunger) ? c.r.hunger + (c.p === 'ruhig' ? -1 : 1) : 0,
    t: c => {
      const what = list(c.crave.length ? c.crave.map(x => SHOP[x]) : ['frisches Obst', 'Gemüse zum Knabbern', 'gute Schokolade']);
      return c.home ? (c.p === 'ruhig' ? `Kauf schon mal ein: ${what}. Bald kann der Heißhunger kommen.` : `Schau, ob genug im Haus ist: ${what}.`)
        : `Bring beim nächsten Treffen etwas mit: ${what}.`;
    },
    s: c => c.home ? ['Leg alles sichtbar hin, damit sie nicht danach suchen oder fragen muss.', 'Kauf auch etwas, das satt macht: Vollkornbrot, Nüsse, Joghurt oder Hummus.', 'Iss mit. Niemand nascht gern unter Beobachtung.'] : ['Frag vorher kurz, worauf sie gerade Lust hat.', 'Pack etwas dazu, das satt macht, zum Beispiel Nüsse.', 'Überreich es ohne großen Auftritt.'],
    y: c => `Heißhunger steht bei ${c.r.hunger} von 10. In der zweiten Zyklushälfte essen Frauen im Schnitt rund 170 Kilokalorien mehr am Tag. Der Appetit ist also echt und keine fehlende Disziplin. Kommentare zu Menge oder Kalorien lässt du weg.` },
  { id: 'vorrat', ph: ['ruhig', 'vor'], k: 'Besorgen', tag: 'denken',
    w: c => c.home ? (mid(c.r.krampf) || mid(c.r.kopf) ? 6 : 3) : 0,
    t: c => `Prüf den Vorrat: Binden oder Tampons${mid(c.r.krampf) || mid(c.r.kopf) ? ' und das Schmerzmittel, das sie verträgt' : ''}. Frag nach der Marke, wenn du unsicher bist.`,
    s: () => ['Schau im Bad nach, welche Marke und Größe sie benutzt, und mach ein Foto.', 'Kauf eine Packung mehr als nötig und leg sie an denselben Platz.', 'Prüf bei Schmerzmitteln das Ablaufdatum.'],
    y: c => `Stärke und Beginn der Blutung lassen sich nicht auf den Tag genau vorhersagen. ${mid(c.r.krampf) ? 'Schmerzmittel wie Ibuprofen bremsen die Botenstoffe, die Krämpfe auslösen, und wirken am besten gleich zu Beginn. Was sie verträgt, weiß sie selbst oder die Apotheke.' : 'Ein gefüllter Schrank nimmt ihr am ersten Tag einen Weg ab.'}` },
  { id: 'planung', ph: ['ruhig'], k: 'Anpacken', tag: 'denken',
    w: c => Math.max(c.r.reiz, c.r.matt, c.r.krampf, c.r.schlaf) >= 6 ? 6 : 3,
    t: c => c.home ? 'Zieh vor, was Kraft kostet: Großeinkauf, Papierkram, Termine. Die nächste Woche darf leerer sein.' : 'Plant für die nächsten Tage lieber etwas Kleines, das man auch absagen kann.',
    s: c => c.home ? ['Geht zusammen fünf Minuten den Kalender durch.', 'Übernimm zwei Dinge komplett, von der Planung bis zum Abhaken.', 'Halt einen Abend frei, ohne ihn zu verplanen.'] : ['Such etwas aus, das ohne Tickets und Anfahrt geht.', 'Sag gleich dazu, dass eine Absage kein Problem ist.'],
    y: () => 'Nach dem Eisprung steigt das Progesteron, kurz vor der Periode fällt es steil ab. Bei Frauen mit Beschwerden beginnen sie meist in diesem Abfall. Wer jetzt Luft schafft, muss später nicht retten.' },
  { id: 'ruhigabend', ph: ['ruhig'], k: 'Vorschlagen', tag: 'naehe', w: () => 4,
    t: c => c.friend ? 'Schlag etwas Gemütliches vor: zusammen kochen, ein Kaffee, ein Spaziergang.' : 'Ein ruhiger Abend zu zweit passt jetzt oft besser als volles Programm.',
    s: c => c.friend ? ['Mach einen konkreten Vorschlag mit Uhrzeit statt „Wir müssten mal wieder“.', 'Plan ein frühes Ende ein.'] : ['Kümmere dich ums Essen, damit der Abend für sie wirklich frei ist.', 'Leg beide Handys weg.', 'Lass offen, ob ihr redet oder einfach nebeneinander liegt.'],
    y: () => 'Ein Abbauprodukt des Progesterons wirkt auf dieselben Stellen im Gehirn wie Beruhigungsmittel. Viele werden deshalb jetzt ruhiger und früher müde. Mit Desinteresse an dir hat das nichts zu tun.' },
  { id: 'fragen', ph: ['ruhig', 'aufbau'], k: 'Sagen', tag: 'hoeren', w: () => 4,
    t: () => 'Frag jetzt in Ruhe: „Was hat dir letztes Mal gutgetan, was hat genervt?“',
    s: () => ['Such einen entspannten Moment, etwa beim Spazieren oder Autofahren.', 'Frag nach einer Sache, die du beibehalten sollst, und einer, die du lassen sollst.', 'Schreib es dir auf und verteidige dich nicht.'],
    y: () => 'In einer Studie mit Frauen, die stark unter PMS litten, half eine Therapie gemeinsam mit dem Partner beim Umgang mit den Beschwerden besser als eine allein. Verständnis ist also mehr als eine nette Geste.' },

  // Vor den Tagen
  { id: 'zuendschnur', ph: ['vor'], k: 'Lassen', tag: 'raum', w: c => hi(c.r.reiz) ? c.r.reiz + 1 : 0,
    t: () => 'Kommt eine scharfe Antwort, atme durch und schieß nicht zurück. Bleib freundlich und sprich es später an, wenn es dich getroffen hat.',
    s: () => ['Zähl innerlich bis fünf, bevor du antwortest.', 'Sag: „Ich merke, das nervt dich gerade. Was brauchst du?“', 'Hat es dich verletzt, sprich es in ein paar Tagen in Ruhe an.'],
    y: c => `Reizbarkeit steht bei ${c.r.reiz} von 10. Vor der Periode sinken Östrogen und Progesteron. Das beeinflusst auch den Botenstoff Serotonin, der die Stimmung stabilisiert. Geduld heißt trotzdem nicht, dass du dir alles gefallen lassen musst.` },
  { id: 'grundsatz', ph: ['vor'], k: 'Lassen', tag: 'raum', w: c => mid(c.r.reiz) ? c.r.reiz : 0,
    t: () => 'Verschiebe Grundsatzdebatten um ein paar Tage, wenn nichts anbrennt.',
    s: () => ['Schreib dir das Thema auf, dann geht es nicht verloren.', 'Schlag einen festen Termin in ein paar Tagen vor.', 'Will sie es jetzt klären, dann bleib da und hör zu.'],
    y: () => 'Die Beschwerden lassen meist in den ersten Tagen der Periode nach. Dasselbe Gespräch läuft danach oft leichter. Verschieben ist aber dein Angebot und keine Entscheidung über ihren Kopf hinweg.' },
  { id: 'ernst', ph: ['vor'], k: 'Lassen', tag: 'hoeren', w: () => 7,
    t: () => 'Schieb ihren Ärger nie auf die Hormone. Wenn sie etwas stört, nimm den Inhalt ernst.',
    s: () => ['Streich den Satz „Du bekommst wohl deine Tage“ komplett.', 'Wiederhol in eigenen Worten, was sie stört.', 'Ändere eine Kleinigkeit noch heute.'],
    y: () => 'PMS erfindet keine Probleme, es dreht eher die Lautstärke hoch. Oft fehlt vor den Tagen nur die Kraft, etwas herunterzuschlucken, das auch sonst stört. Wer dann auf Hormone verweist, macht aus einem Ärger zwei.' },
  { id: 'zuhoeren', ph: ['vor'], k: 'Sagen', tag: 'hoeren', w: c => mid(c.r.traurig) ? c.r.traurig + .5 : 0,
    t: () => 'Hör zu, ohne zu reparieren. „Das klingt anstrengend. Magst du erzählen oder lieber Ablenkung?“ reicht völlig.',
    s: () => ['Dreh dich zu ihr und leg das Handy weg.', 'Lass Pausen zu. Du musst sie nicht füllen.', 'Frag am Ende: „Soll ich etwas tun, oder reicht es, dass ich da bin?“'],
    y: c => `Traurigkeit steht bei ${c.r.traurig} von 10. Bei PMS reagiert das Gehirn empfindlicher auf den normalen Hormonabfall. Die Gefühle sind echt, auch wenn es keinen klaren Anlass gibt. Lösungsvorschläge wirken dann schnell wie „Stell dich nicht so an“.` },
  { id: 'nett', ph: ['vor'], k: 'Sagen', tag: 'naehe', w: c => mid(c.r.traurig) || mid(c.r.spannen) ? 6 : 3,
    t: c => c.friend ? 'Schick ihr eine kurze, ehrliche Nachricht. Etwas, das du an ihr schätzt, ohne eine Antwort zu erwarten.' : 'Sag ihr etwas Ehrliches, das du an ihr magst. Konkret und ohne Hintergedanken.',
    s: c => c.friend ? ['Nenn etwas Bestimmtes, zum Beispiel einen Moment, in dem sie dir geholfen hat.', 'Schreib dazu: „Musst nicht antworten.“'] : ['Nenn etwas Bestimmtes: was sie getan hat und was es dir bedeutet.', 'Sag es nebenbei, ohne Bühne.', 'Erwarte keine Reaktion.'],
    y: () => 'Viele gehen vor den Tagen härter mit sich ins Gericht und fühlen sich im eigenen Körper unwohl. Wassereinlagerungen und ein geblähter Bauch verstärken das. Ein ehrlicher Satz kann viel davon auffangen.' },
  { id: 'spannen', ph: ['vor'], k: 'Lassen', tag: 'raum', w: c => !c.friend && mid(c.r.spannen) ? c.r.spannen : 0,
    t: () => 'Umarme sie sanft und frag vorher. Die Brust kann gerade richtig wehtun.',
    s: () => ['Frag: „Darf ich dich drücken, oder tut es weh?“', 'Biete Alternativen an: Hand halten, Füße massieren, Rücken kraulen.', 'Kein Wort über Bauch, Gewicht oder Kleidung.'],
    y: c => `Brustspannen und Blähbauch stehen bei ${c.r.spannen} von 10. Unter dem Einfluss der Hormone lagert das Gewebe Wasser ein, die Brust wird schwerer und druckempfindlich. Mit der Periode geht das meist von selbst zurück.` },
  { id: 'schlaf', ph: ['vor'], k: 'Anpacken', tag: 'packen', w: c => c.home && mid(c.r.schlaf) ? c.r.schlaf : 0,
    t: () => 'Verschaff ihr Schlaf: Schlafzimmer kühl lüften, leise sein und morgens die erste Runde übernehmen.',
    s: () => ['Lüfte vor dem Schlafen und stell das Schlafzimmer kühl.', 'Übernimm Kinder, Hund oder Frühstück, bevor ihr Wecker klingelt.', 'Schnarchst du? Dann schlaf heute woanders.'],
    y: c => `Schlechter Schlaf steht bei ${c.r.schlaf} von 10. In der zweiten Zyklushälfte liegt die Körpertemperatur etwa 0,3 bis 0,7 Grad höher und sinkt nachts weniger ab. Zum Einschlafen hilft aber gerade das Abkühlen.` },
  { id: 'schlaf2', ph: ['vor'], k: 'Vorschlagen', tag: 'raum', w: c => !c.home && mid(c.r.schlaf) ? c.r.schlaf - .5 : 0,
    t: () => 'Macht es heute nicht spät. Ein frühes Ende ist kein schlechtes Zeichen.',
    s: () => ['Trefft euch früher am Abend oder am Nachmittag.', 'Sag von dir aus, dass du bald losmusst.'],
    y: c => `Schlechter Schlaf steht bei ${c.r.schlaf} von 10. In der zweiten Zyklushälfte ist die Körpertemperatur leicht erhöht, das kann das Einschlafen stören. Müdigkeit verstärkt fast alles andere.` },
  { id: 'bewegung', ph: ['vor'], k: 'Vorschlagen', tag: 'naehe', w: c => c.help.includes('spazieren') ? 7 : 4,
    t: () => 'Lade sie zu einer Runde an der frischen Luft ein. Als Angebot, nicht als Therapie.',
    s: () => ['Sag: „Ich geh kurz raus, magst du mit?“ statt „Bewegung würde dir guttun“.', 'Zwanzig Minuten reichen. Sie bestimmt das Tempo.', 'Bei einem Nein gehst du allein und bringst etwas mit.'],
    y: () => 'Bewegung, frische Luft und Tageslicht heben bei vielen die Stimmung und fördern den Schlaf. Regelmäßig gilt das auch gegen Regelschmerzen als hilfreich. Unter Druck verpufft der Effekt.' },
  { id: 'stark', ph: ['vor'], k: 'Wissen', tag: 'hoeren', w: c => c.r.reiz >= 9 || c.r.traurig >= 9 ? 6.5 : 0,
    t: () => 'Wenn es sie jeden Monat aus der Bahn wirft, gibt es Hilfe. Sprich es an einem guten Tag an und biete an mitzukommen.',
    s: () => ['Warte auf einen guten Tag, am besten nach der Periode.', 'Sag: „Mir ist aufgefallen, wie sehr dich das jeden Monat trifft. Sollen wir dir Hilfe suchen?“', 'Zwei Monate Notizen zu den Beschwerden helfen in der Praxis bei der Diagnose.'],
    y: () => 'Die schwere Form heißt PMDS und betrifft einige Prozent der Frauen. Verhaltenstherapie und bestimmte Medikamente helfen nachweislich. Sprich sie an, wenn sie von Verzweiflung oder Suizidgedanken redet, und hol sofort Hilfe: 112 oder TelefonSeelsorge 0800 1110111.' },
  { id: 'milde', ph: ['vor'], k: 'Vorschlagen', tag: 'naehe', w: c => Math.max(c.r.reiz, c.r.traurig, c.r.spannen, c.r.schlaf) < 4 ? 7 : 0,
    t: c => `Kein Sonderprogramm nötig. ${c.n} merkt vor den Tagen meist wenig, also sei einfach wie immer.`,
    s: () => ['Bleib bei euren normalen Plänen.', 'Frag einmal beiläufig, wie es ihr geht, und glaub der Antwort.'],
    y: () => 'Fast alle Frauen kennen einzelne Zeichen vor der Periode, aber nur ein Teil leidet darunter. Übertriebene Vorsicht kann genauso nerven wie Ignoranz.' },

  // Periode
  { id: 'waerme', ph: ['periode'], k: 'Anpacken', tag: 'sorgen', w: c => mid(c.r.krampf) ? c.r.krampf + 1 : 0,
    t: c => c.home ? 'Mach ihr eine Wärmflasche und stell sie einfach hin.' : 'Bring ein Wärmepflaster mit, das hält stundenlang und passt unter jede Kleidung.',
    s: c => c.home ? ['Füll die Wärmflasche mit heißem, nicht kochendem Wasser und wickle ein Tuch darum.', 'Unterbauch oder unterer Rücken: Frag, wo es zieht.', 'Füll sie nach einer Stunde ungefragt nach.'] : ['Wärmepflaster gibt es in Apotheke und Drogerie.', 'Es gehört auf die Kleidung oder die Haut, je nach Packung.', 'Gib es ihr unauffällig, nicht vor allen Leuten.'],
    y: c => `Krämpfe stehen bei ${c.r.krampf} von 10. Botenstoffe, die Prostaglandine, ziehen die Gebärmutter so fest zusammen, dass sie zeitweise schlechter durchblutet wird. Das tut weh. Wärme entspannt den Muskel und lindert in Studien ähnlich gut wie Schmerzmittel.` },
  { id: 'arzt', ph: ['periode'], k: 'Wissen', tag: 'hoeren', w: c => c.r.krampf >= 8 ? 7 : 0,
    t: () => 'So starke Schmerzen muss niemand einfach aushalten. Biete an, einen Termin mit ihr auszumachen oder mitzukommen.',
    s: () => ['Frag: „Ist das jeden Monat so schlimm?“ Und glaub ihr.', 'Biete an, einen Termin zu suchen und mitzukommen.', 'Schreibt vorher auf: seit wann, wie stark, was hilft, was fällt aus.'],
    y: () => 'Dahinter kann Endometriose stecken. Dabei wächst Gewebe, das der Gebärmutterschleimhaut ähnelt, auch außerhalb der Gebärmutter. Schätzungen gehen von bis zu 13 Prozent der Frauen aus. Bis zur Diagnose vergehen im Mittel mehrere Jahre, auch weil Schmerzen als normal abgetan werden.' },
  { id: 'haushalt', ph: ['periode', 'vor'], k: 'Anpacken', tag: 'packen', w: c => c.home ? (c.p === 'periode' ? Math.max(c.r.matt, c.r.krampf, 4) : 4.5) + (c.help.includes('haushalt') ? 2 : 0) : 0,
    t: () => 'Übernimm heute Küche, Wäsche oder Müll, ohne zu fragen und ohne es zu erwähnen.',
    s: () => ['Such dir eine Aufgabe, die sie sonst macht, und erledige sie ganz.', 'Dazu gehört das Drumherum: Müll raus heißt auch neue Tüte rein.', 'Melde keinen Vollzug und erwarte keinen Dank.'],
    y: c => `${c.p === 'periode' ? 'Schmerzen, Blutverlust und schlechter Schlaf kosten Kraft, und der Alltag läuft trotzdem weiter.' : 'Vor der Periode sind Schlaf und Nerven bei vielen dünner als sonst.'} „Sag, wenn ich helfen soll“ schiebt ihr die Planung zu. Sehen und machen ist die eigentliche Entlastung.` },
  { id: 'essen', ph: ['periode'], k: 'Anpacken', tag: 'sorgen', w: c => mid(c.r.matt) ? c.r.matt : 3,
    t: c => c.home ? 'Koch etwas Warmes. Mit Linsen, Haferflocken, Fleisch oder grünem Gemüse kommt auch Eisen auf den Teller.' : 'Bring ihr etwas zu essen vorbei oder lad sie ein. Unkompliziert und warm.',
    s: c => c.home ? ['Einfach und gut: Linsensuppe, Chili oder Haferbrei mit Beeren.', 'Gib Paprika, Zitrone oder Orangensaft dazu.', 'Koch gleich für morgen mit und räum danach auf.'] : ['Suppe oder Eintopf lässt sich gut mitbringen und aufwärmen.', 'Frag vorher, ob ihr gerade etwas auf den Magen schlägt.'],
    y: () => 'Mit dem Blut geht Eisen verloren, und Eisen transportiert den Sauerstoff im Körper. Vitamin C hilft, pflanzliches Eisen aufzunehmen, Kaffee und Tee zum Essen bremsen es. Ist sie dauerhaft erschöpft und blutet stark, lohnt sich ein Bluttest auf Ferritin.' },
  { id: 'absagen', ph: ['periode'], k: 'Lassen', tag: 'raum', w: c => mid(c.r.matt) || mid(c.r.krampf) ? Math.max(c.r.matt, c.r.krampf) - .5 : 0,
    t: () => 'Wenn sie absagt, sag „Kein Problem, ruh dich aus“ und meine es auch so.',
    s: () => ['Antworte sofort und ohne Unterton.', 'Schlag gleich einen lockeren neuen Termin vor.', 'Sag gemeinsame Verabredungen für sie mit ab, wenn sie das möchte.'],
    y: c => `Erschöpfung steht bei ${c.r.matt || 1} von 10. Die ersten zwei bis drei Tage sind meist die schwersten. Dieselben Botenstoffe, die Krämpfe machen, können auch Übelkeit, Durchfall und Kopfschmerzen auslösen. Mit schlechtem Gewissen erholt sich niemand.` },
  { id: 'allein', ph: ['periode'], k: 'Lassen', tag: 'raum', w: c => hi(c.r.ruhe) ? c.r.ruhe : 0,
    t: c => c.home ? 'Gib ihr Raum. Sag kurz, dass du nebenan bist, und beschäftige dich selbst.' : 'Melde dich einmal kurz und lass ihr dann Zeit. Keine Antwort ist keine Absage an dich.',
    s: c => c.home ? ['Sag: „Ich bin nebenan, ruf einfach.“', 'Halte ihr Kinder, Besuch und Anrufe vom Leib.', 'Schau nach ein, zwei Stunden kurz vorbei, mit Tee statt Fragen.'] : ['Schreib: „Denk an dich, meld dich, wann du magst.“', 'Frag nicht nach, wenn die Antwort dauert.'],
    y: c => `Ihr Wunsch nach Ruhe steht bei ${c.r.ruhe} von 10. Schmerz und Müdigkeit machen Reize anstrengender. Rückzug ist dann Erholung und sagt nichts über eure Beziehung.` },
  { id: 'gesellschaft', ph: ['periode'], k: 'Vorschlagen', tag: 'naehe', w: c => c.r.ruhe && c.r.ruhe <= 4 ? 6 : 0,
    t: c => c.friend ? 'Frag, ob sie Gesellschaft möchte. Film, Tee und keine Erwartungen.' : 'Sei einfach da. Sofa, Decke, ein Film, den sie aussucht.',
    s: c => c.friend ? ['Bring Snacks mit und lass sie den Film aussuchen.', 'Geh, bevor sie müde wird.'] : ['Räum das Sofa frei, leg Decke und Wärmflasche bereit.', 'Sie wählt den Film, du holst die Snacks.', 'Kuscheln ohne Hintergedanken.'],
    y: c => `${c.n} hat angegeben, dass sie in dieser Zeit gern Gesellschaft hat. Nähe und Ablenkung können Schmerz erträglicher machen, weil das Gehirn ihm weniger Aufmerksamkeit schenkt.` },
  { id: 'fragkurz', ph: ['periode'], k: 'Sagen', tag: 'hoeren', w: () => 5,
    t: () => 'Frag einmal: „Brauchst du etwas, oder willst du einfach deine Ruhe?“ Und halte dich an die Antwort.',
    s: () => ['Stell die Frage einmal, nicht alle zehn Minuten.', 'Biete zwei konkrete Dinge zur Wahl an, etwa Tee oder Wärmflasche.', 'Merk dir die Antwort für den nächsten Monat.'],
    y: () => 'Jede Periode kann anders sein, selbst bei derselben Frau. Stress, Schlaf und Krankheit verändern Schmerzen und Blutung. Was letzten Monat geholfen hat, ist deshalb ein guter Vorschlag, aber keine Garantie.' },
  { id: 'kopf', ph: ['vor', 'periode'], k: 'Anpacken', tag: 'sorgen', w: c => mid(c.r.kopf) ? c.r.kopf : 0,
    t: c => c.home ? 'Bei Kopfweh: Licht dimmen, Geräusche runter, ein Glas Wasser hinstellen.' : 'Wählt heute lieber einen ruhigen Ort. Lärm und grelles Licht können Kopfschmerzen verschlimmern.',
    s: c => c.home ? ['Vorhänge zu, Fernseher leise, keine starken Gerüche in der Küche.', 'Stell Wasser und eine Kleinigkeit zu essen hin.', 'Übernimm, was an Bildschirm oder Telefon zu erledigen ist.'] : ['Kein grelles Licht, keine laute Musik, kein starkes Parfüm.', 'Sorg dafür, dass sie genug trinkt und isst.', 'Biete an, sie nach Hause zu bringen.'],
    y: c => `Kopfschmerzen stehen bei ${c.r.kopf} von 10. Von zwei Tagen vor bis drei Tage nach Beginn der Periode häufen sich Migräneanfälle, vermutlich weil das Östrogen abfällt. Diese Anfälle dauern oft länger und sind stärker als andere.` },

  // Aufbau
  { id: 'aktivplan', ph: ['aufbau'], k: 'Vorschlagen', tag: 'lachen', w: c => mid(c.r.aktiv) ? 7 : 5,
    t: c => c.friend ? 'Schlag etwas vor, das ihr schon lange machen wolltet: Klettern, Konzert, Tagesausflug.' : 'Plan etwas Besonderes für die nächsten Tage: Ausflug, Tanzen, ein neues Restaurant.',
    s: () => ['Such zwei Ideen aus und lass sie wählen.', 'Kümmere dich um Tickets, Tisch oder Route.', 'Leg den Termin in die nächsten Tage, nicht irgendwann.'],
    y: () => 'Mit dem Ende der Periode steigt das Östrogen wieder. Viele fühlen sich wacher, zuversichtlicher und haben mehr Lust auf Neues. Das ist ein Durchschnitt, also frag, ob es bei ihr gerade passt.' },
  { id: 'gespraech', ph: ['aufbau'], k: 'Sagen', tag: 'hoeren', w: () => 5.5,
    t: () => 'Liegt etwas an, das ihr klären wolltet? Jetzt ist oft ein guter Moment dafür.',
    s: () => ['Kündige das Thema an, statt sie damit zu überfallen.', 'Sprich von dir: „Ich wünsche mir …“ statt „Du machst immer …“.', 'Beendet es mit einer konkreten Abmachung.'],
    y: () => 'Schmerzen sind meist vorbei, der Schlaf ist oft besser und die Stimmung stabiler. Gute Voraussetzungen, um Dinge zu klären, die vor den Tagen schnell eskaliert wären.' },
  { id: 'danke', ph: ['aufbau', 'gleich'], k: 'Sagen', tag: 'naehe', w: () => 4.5,
    t: () => 'Bedank dich für etwas Alltägliches, das sonst untergeht.',
    s: () => ['Nenn die Aufgabe beim Namen: Termine, Geschenke, Wäsche, an alles denken.', 'Sag, was es dir erspart.', 'Übernimm sie danach einmal selbst.'],
    y: () => 'Vieles, was Kraft kostet, ist unsichtbar: planen, erinnern, vorausdenken. Aufmerksamkeit zählt gerade an guten Tagen. Kommt sie nur vor der Periode, wirkt sie wie Krisenmanagement.' },
  { id: 'dranbleiben', ph: ['aufbau', 'mitte'], k: 'Anpacken', tag: 'packen', w: c => c.home ? 5 : 0,
    t: () => 'Bleib bei den Aufgaben, die du zuletzt übernommen hast.',
    s: () => ['Behalte mindestens eine Aufgabe dauerhaft.', 'Mach sie nach deinem eigenen Plan, ohne Erinnerung.'],
    y: () => 'Dass sie wieder mehr Energie hat, ist kein Grund, ihr alles zurückzugeben. Wer im ganzen Monat entlastet wird, startet ausgeruhter in die Tage vor der nächsten Periode.' },
  { id: 'sport', ph: ['aufbau'], k: 'Vorschlagen', tag: 'lachen', w: () => 4,
    t: () => 'Frag, ob sie Lust auf gemeinsame Bewegung hat: Rad, Laufen, Schwimmen.',
    s: () => ['Schlag etwas vor, das ihr beide könnt, ohne Wettkampf.', 'Mach daraus einen festen Termin in der Woche.', 'Sie gibt Tempo und Dauer vor.'],
    y: () => 'Regelmäßige Bewegung zahlt auf die nächste Periode ein: In Studien hatten Frauen, die etwa dreimal pro Woche 45 bis 60 Minuten aktiv waren, deutlich schwächere Regelschmerzen. Auch Yoga und Dehnen zählen.' },

  // Mitte
  { id: 'raus', ph: ['mitte'], k: 'Vorschlagen', tag: 'lachen', w: c => mid(c.r.aktiv) ? c.r.aktiv + 1 : 0,
    t: c => hi(c.r.aktiv) ? 'Heute nicht nur Sofa. Schlag etwas mit Bewegung oder Leuten vor und kümmere dich um die Planung.' : 'Frag, worauf sie Lust hat, und mach dann direkt einen Plan daraus.',
    s: () => ['Frag: „Raus unter Leute oder lieber nur wir?“', 'Übernimm Reservierung und Anfahrt.', 'Halt dir den Abend ohne frühes Ende frei.'],
    y: c => `Unternehmungslust steht bei ${c.r.aktiv} von 10. Rund um den Eisprung erreicht das Östrogen seinen Höchstwert. Viele fühlen sich jetzt energiegeladen, kontaktfreudig und selbstsicher.` },
  { id: 'kompliment', ph: ['mitte'], k: 'Sagen', tag: 'naehe', w: () => 5.5,
    t: c => c.friend ? 'Sag ihr, was sie gerade richtig gut macht. Im Job, im Sport, im Leben.' : 'Mach ihr ein Kompliment, das nichts mit dem Aussehen zu tun hat. Und dann gern eins, das damit zu tun hat.',
    s: c => c.friend ? ['Bezieh dich auf etwas, das du selbst gesehen hast.', 'Sag es auch mal vor anderen.'] : ['Lob zuerst etwas, das sie entschieden oder geschafft hat.', 'Sei genau: „Wie du das geregelt hast“ statt „Du bist toll“.', 'Sag es, während du sie ansiehst.'],
    y: () => 'Rund um den Eisprung fühlen sich viele Frauen attraktiver und selbstbewusster. Ehrliche Komplimente bleiben hängen, wenn sie konkret sind. Floskeln fallen auf.' },
  { id: 'lust', ph: ['mitte'], k: 'Wissen', tag: 'naehe', w: c => !c.friend && mid(c.r.lust) ? c.r.lust : 0,
    t: () => 'Nimm dir Zeit für Nähe, wenn ihr beide wollt. Flirten ist ein guter Anfang.',
    s: () => ['Nimm Druck raus: Zeit zu zweit ohne festes Ziel.', 'Flirte schon tagsüber, eine Nachricht reicht.', 'Frag, worauf sie Lust hat, und nimm ein Nein freundlich an.'],
    y: c => `Lust auf Nähe steht bei ${c.r.lust} von 10. Im Durchschnitt steigt das Verlangen um den Eisprung herum, Stress und Müdigkeit wiegen aber oft schwerer als Hormone. Es ist eine Tendenz und keine Zusage. Was zählt, ist, was sie heute möchte.` },
  { id: 'verhuetung', ph: ['mitte'], k: 'Wissen', tag: 'denken', w: c => c.friend ? 0 : 5,
    t: () => 'Verhütung ist auch deine Sache. In diesen Tagen ist eine Schwangerschaft am wahrscheinlichsten.',
    s: () => ['Sprecht offen darüber, wer sich um was kümmert.', 'Hab selbst Kondome da und prüf das Ablaufdatum.', 'Teilt euch Kosten und Termine.'],
    y: () => 'Spermien überleben bis zu fünf Tage, die Eizelle höchstens etwa einen. Fruchtbar sind daher vor allem die fünf Tage vor dem Eisprung und der Tag selbst. Die Schätzung der App kann um Tage danebenliegen und taugt nie zur Verhütung.' },
  { id: 'ziehen', ph: ['mitte'], k: 'Wissen', tag: 'sorgen', w: c => mid(c.r.ziehen) ? c.r.ziehen : 0,
    t: () => 'Zieht es bei ihr im Unterleib, kann das der Eisprung sein. Wärme und eine Pause helfen oft.',
    s: () => ['Frag, ob es ein kurzes Ziehen oder ein starker Schmerz ist.', 'Biete Wärme und eine Pause an.', 'Bei plötzlichem, sehr starkem Schmerz oder Fieber fahrt ihr sofort in die Klinik.'],
    y: c => `Mittelschmerz steht bei ${c.r.ziehen} von 10. Beim Eisprung platzt ein Bläschen am Eierstock auf und gibt die Eizelle frei. Das kann man auf einer Seite spüren, für Minuten bis etwa zwei Tage. Im nächsten Zyklus ist es manchmal die andere Seite.` },
  { id: 'freunde', ph: ['mitte'], k: 'Lassen', tag: 'raum', w: () => 4,
    t: c => c.friend ? 'Sei nicht enttäuscht, wenn sie viel vorhat. Häng dich einfach dran.' : 'Gönn ihr auch den Abend mit anderen und halte ihr den Rücken frei.',
    s: c => c.friend ? ['Frag, ob du mitkommen kannst.', 'Schlag sonst einen Termin nächste Woche vor.'] : ['Übernimm an dem Abend Kinder, Haushalt oder Fahrdienst.', 'Wünsch ihr viel Spaß und meine es so.', 'Schreib nicht alle halbe Stunde.'],
    y: () => 'Viele haben jetzt mehr Lust auf Menschen und Trubel. Gute Freundschaften sind außerdem ein echter Schutz gegen Stress. Davon habt ihr beide etwas.' },

  // Gleichmäßig
  { id: 'gleich1', ph: ['gleich'], k: 'Sagen', tag: 'hoeren', w: () => 6,
    t: () => 'Frag, wie ihr Tag war, und stell danach noch eine zweite Frage.',
    s: () => ['Frag nach etwas Bestimmtem, das heute anstand.', 'Hak nach: „Und wie ging es dir damit?“', 'Erzähl danach auch von dir.'],
    y: () => 'Hormonelle Verhütung dämpft die natürlichen Schwankungen, deshalb sagen Phasen hier wenig aus. Nachfragen sagt viel. Manche bemerken unter der Pille Veränderungen von Stimmung oder Lust. Erwähnt sie das, nimm es ernst.' },
  { id: 'gleich2', ph: ['gleich'], k: 'Vorschlagen', tag: 'lachen', w: () => 5,
    t: () => 'Plan diese Woche eine Sache, auf die sie sich freuen kann.',
    s: () => ['Klein reicht: Frühstück außerhalb, ein Konzert, ein Film.', 'Verrat ihr den Termin, aber nicht unbedingt den Inhalt.'],
    y: () => 'Vorfreude hebt die Stimmung schon Tage vorher. Dafür braucht es weder einen Anlass noch die passende Zyklusphase.' },
  { id: 'gleich3', ph: ['gleich'], k: 'Anpacken', tag: 'packen', w: c => c.home ? 5 : 0,
    t: () => 'Such dir eine Aufgabe, die sonst immer an ihr hängen bleibt, und behalte sie.',
    s: () => ['Frag, welche Aufgabe sie am meisten nervt.', 'Übernimm sie ganz, mit Planung und Einkauf.', 'Trag sie dir fest in den Kalender ein.'],
    y: () => 'Fest übernommen entlastet mehr als einmal geholfen. Dann muss sie nicht mehr daran denken, und genau das kostet oft die meiste Kraft.' },

  // Aus ihren Angaben
  { id: 'hilft', ph: ['vor', 'periode'], k: 'Anpacken', tag: 'sorgen',
    w: c => c.help.filter(x => x !== 'haushalt' && (!c.friend || x !== 'massage')).length ? 7.5 : 0,
    t: c => `Das tut ihr gut: ${list(c.help.filter(x => x !== 'haushalt' && (!c.friend || x !== 'massage')).map(x => DOES[x]))}. Such dir eins aus und biete es an.`,
    s: () => ['Biete eine Sache konkret an: „Ich mach dir das jetzt, okay?“', 'Merk dir, was heute am besten ankam.'],
    y: c => `Das hat ${c.n} selbst angekreuzt. Was guttut, ist sehr persönlich, deshalb schlägt ihre eigene Liste jeden allgemeinen Ratgeber.` },
  { id: 'nogo', ph: ['vor', 'periode'], k: 'Lassen', tag: 'raum', w: c => c.nogo.length ? 7.2 : 0,
    t: c => `Lass das heute bleiben: ${list(c.nogo.map(x => NOGO[x]))}.`,
    s: () => ['Rutscht es dir doch raus, sag kurz Entschuldigung und lass es gut sein.', 'Keine Rechtfertigung, kein „War doch nur Spaß“.'],
    y: c => `Das hat ${c.n} selbst angekreuzt. An dünnhäutigen Tagen trifft ein Satz stärker, den sie sonst weglächelt.` }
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
      out.push({ id: t.id, k: t.k, t: t.t(c), s: t.s(c), y: t.y(c), liked: liked.has(t.tag) });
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
