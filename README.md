# SupportHer

Technisch heißt das Projekt weiterhin `lotse` (Repo, Adresse, Datenbankschema, Edge Function).

Web-App für Männer mit Tipps, die zum Zyklus ihrer Partnerin oder einer guten Freundin passen. Sie gibt ihre Daten selbst ein, er sieht Phase, Tipps und ihr Lob. Läuft auf iPhone und Android vom Home-Bildschirm, ohne App Store.

Ohne Server (`config.js` leer) startet eine Vorschau mit Beispieldaten im Browser.

## Aufbau

| Datei | Aufgabe |
|---|---|
| `core.js` | Zyklusrechnung |
| `tips.js` | Phasen, Fragen von 1 bis 10, Lob und alle Tipps. **Texte hier ändern** |
| `api.js` | Freigabelogik: wer was sehen darf, Push-Regeln |
| `app.js`, `style.css` | Oberfläche |
| `store.js`, `memory.js` | Serververbindung und Vorschau |
| `sw.js` | Offline-Start und Push. Bei jeder Änderung `V` erhöhen |
| `supabase/` | Datenbank, Edge Function, Zeitplan |

Tests: `npm test`. Das kopiert auch `core.js`, `tips.js` und `api.js` in die Edge Function.

## In Betrieb nehmen

1. Beide Dateien in `supabase/migrations/` der Reihe nach ausführen (eigenes Schema `lotse`, Region EU).
2. Edge Function `lotse` ohne JWT-Prüfung veröffentlichen. Der Zugang läuft über eigene Codes. Die Schlüssel für Push erzeugt sie selbst. Veröffentlicht ist nur eine Zeile, die `supabase/functions/lotse/index.ts` aus einem festen Commit lädt. Nach Änderungen an `core.js`, `tips.js`, `api.js` oder der Funktion: `npm run sync`, pushen, den neuen Commit eintragen und neu veröffentlichen.
3. `supabase/zeitplan.sql` ausführen.
4. Adresse in `config.js` eintragen und die Dateien auf einen Webserver mit HTTPS legen (hier GitHub Pages).

## Zwei Wege hinein

- **Sie startet:** füllt alles aus, erstellt einen Link, er verbindet sich damit. Das Profil gehört ihr und bleibt bestehen, wenn er geht.
- **Er startet:** legt ein Profil an und schickt ihr den Link, sie füllt alles aus.

Beide Links beginnen mit `#ein=` und gelten einmal.

## Datenschutz

- Es gibt keine Konten, nur zufällige Codes. Gespeichert werden davon nur Prüfsummen.
- Eine Einladung gilt einmal. Beim Annehmen entsteht ein neuer Code, den nur sie kennt.
- Er bekommt vom Server nie ihre Rohdaten. Termine nur, wenn sie das erlaubt.
- Pausieren und Löschen wirken sofort. Push ist ab Werk diskret.
- Zyklusdaten sind Gesundheitsdaten (Art. 9 DSGVO). Vor einer Veröffentlichung für Fremde braucht es Impressum, Datenschutzerklärung und eine rechtliche Prüfung.

Kein Medizinprodukt, nicht zur Verhütung geeignet. Schriften: Barlow, SIL Open Font License.
