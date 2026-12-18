# WERKSTATT-BERICHT – Schaufenster-Go-Live (Lauf 08.12.2026)

> **Nachtrag 08.12.2026, abends (PRÜFEN-Runde):** Alle 17 `[PRÜFEN]`-Stellen sind geprüft und ersetzt, Block A ist leer. Was unten zu den 17 Stellen und zur Meta-Chart-Verlinkung steht, ist damit überholt.
>
> - **Meta-Chart ist ganz aus:** drei Marker `META-CHART-AUS` in `index.html`, ein Marker in `datenschutz.html` (Abschnitt „Interesse am Meta-Chart“) und zwei Zeilen in `_redirects` (`/meta-chart` → 404). Zum Einschalten alle drei Stellen zurücknehmen und vorher die genutzten Online-Dienste in `datenschutz.html` und `meta-chart.html` eintragen.
> - **Beim Einschalten der Kauf-Knöpfe (2.1) zusätzlich:** im Preis-Hinweis (`#preis-hinweis`, `index.html` und `kitchen-buecher.html`) den Satz „Die Preise sind vorläufig, bis der Verkauf startet.“ streichen und die FAQ „Wie bekomme ich das Buch?“ in `kitchen-buecher.html` anpassen. Vorher WKO-Frage 13 (Preise ohne Umsatzsteuer) klären.
> - **Datierte Aussagen:** `datenschutz.html` nennt „Stand: 8. Dezember 2026“ für die DPF-Listung von Netlify, Cloudflare und GitHub. Einmal im Jahr auf dataprivacyframework.gov/list nachsehen.
> - **Offene Rechtsfragen:** Fundament-Mappe, `fragen-wko.md`, Fragen 13–18.
>
> **Nachtrag 18.12.2026 (Paul):** Der Verkauf ist freigegeben — die früheren Einschränkungen zu Kauf-Knöpfen und Gumroad gelten nicht mehr. Neu im Repo: NOBIS23 DSP Suite (GRAVITY/VORTEX/FRACTURE 99 €, MONOLITH 149 €, Complete Suite 249 €, Duos 199/149 €) auf `/plugins` + Gumroad (`f6169ab`). `llms.txt`, `llms-full.txt` und `manifest.webmanifest` wurden am 18.12. ergänzt und mit Deploy `6b24daa6f163a9f5ab3c074c` live gegangen; `/plugins` liefert seither die neue Seite (Title „NOBIS23 DSP Suite & SHIFT23 – 6 VST3-Plugins“). Dieser Bericht bleibt der 08.12-Lauf; aktueller Stand = git log + Netlify-Deploy-Log.

**Stand:** Alle Fixes und der Meta-Chart-Entwurf liegen **uncommittet** im Branch `golive/schaufenster-2026-12` (von `main` @ `2725411`). Nichts committet, gepusht oder deployt.

**Dein nächster Schritt (2 Minuten):** Öffne `datenschutz.html` und lies den ersten `[PRÜFEN]`-Absatz („Übermittlung in die USA“).

> Alle 17 `[PRÜFEN]`-Stellen müssen raus, bevor du deployst. Für alle zusammen rechne mit 30–45 Minuten. Sie stehen absichtlich sichtbar auf der Seite, damit nichts Ungeprüftes unbemerkt live geht.

---

## 1. Offene Entscheidungen (5)

1. **[PRÜFEN]-Texte:** selbst freigeben oder bei der Beratung (WKO/AK) gegenlesen lassen? Bis dahin nicht deployen.
2. **Meta-Chart öffentlich verlinken?** Die Seite ist wie beauftragt von der Startseite verlinkt (Menü, Abschnitt, Fußzeile). Sie hat keinen Preis, steht auf `noindex` und fehlt in der Sitemap. Der Prüf-Agent weist darauf hin, dass nach § 1 Abs. 4 GewO schon das *Anbieten* an einen größeren Personenkreis wie das Ausüben eines Gewerbes zählen kann, auch ohne Preis (**unbelegt**, keine Rechtsberatung). Das gilt ebenso für die Bücher mit Preisen, die schon seit 03.12. live sind. Willst du die Meta-Chart-Links bis zur Behördenklärung wieder herausnehmen?
3. **Gumroad selbst:** Der Schalter wirkt nur auf deiner Seite. Wer die Gumroad-Adressen kennt, kann dort weiter kaufen; laut Inventur gab es schon einen Verkauf. Stellst du die 15 Produkte in Gumroad bis zur Klärung auf „unveröffentlicht“? (Ich habe Gumroad nicht angefasst.)
4. **Projektnamen im JSON-LD:** `alternateName` nennt weiter NOBIS23, Widerspruch23, mentalshift23 (als Projektnamen, nicht als Personenname). Lassen oder streichen?
5. **Deploy-Weg:** Bleibt es bei der Netlify-CLI (Abschnitt 4), oder willst du später automatisches Deployen beim Push einrichten? Das ist eine Netlify-Einstellung; die habe ich nicht angefasst.

## 2. Was geändert wurde (25 Dateien)

| Auftrag | Ergebnis |
|---|---|
| 1 Domain | In (c) stand schon fast überall `https://nobis23.com`. Einziger Rest: `datenschutz.html:37`, ersetzt. `_redirects:6` behält die Netlify-Adresse als Weiterleitungsquelle (nötig). `mentalshift23.netlify.app` ist eine andere Seite, unverändert. |
| 2 Portal Gun | Abschnitt, Teaser, Menüpunkt „Spiel“, Fußzeilen-Links, JSON-LD und Beschreibungen sind raus aus `index`, `kitchen-buecher`, `plugins`, `manifest`, `sitemap`, `llms.txt`. In `anomalien.html` sind nur Menü- und Fußzeilen-Link raus; die inhaltliche Erwähnung in Akte 005 ist geblieben (keine Verkaufsstelle). `portal-gun.html` hat einen Hinweis „Nicht-kommerzielle Bearbeitung von emollick/ai-portals“ und keine Shop-Links mehr. |
| 3 Preise | USt-Hinweis unter den Büchern (`#preis-hinweis`) in `index` und `kitchen-buecher`. „Sofort zum Download“ ist neutraler formuliert. |
| 4 Kauf-Knöpfe | Schalter `data-kaufen`, Standard **aus**: „Bald erhältlich“ statt „Kaufen →“, Gumroad-Links ohne Ziel. Dazu: JSON-LD meldet `OutOfStock`, und `llms.txt` verlinkt die Bücherseite statt Gumroad. Bedienung siehe 2.1. |
| 5 Datenschutz | Entwürfe zu USA-Übermittlung, Log-Dauer, Cloudflare (Wonder Engine/APK), lokalem Entwurfsspeicher /anomalien, Gmail, Geburtsdaten und Widerruf. Der Satz „Es gibt keine Formulare“ ist korrigiert. |
| 6 Name | siehe 2.2 |
| Meta-Chart | `meta-chart.html` neu (Entwurf, `noindex`). Startseite verlinkt sie in Menü, Abschnitt und Fußzeile. |
| Testkreis | `docs/testkreis/einladung.md`, `fragebogen.md`, `ablauf.md`. Nirgends verlinkt. |
| Schutz | `_redirects`: `/docs/*` und `/WERKSTATT-BERICHT.md` liefern 404 (`404!`). `_headers`: `noindex` für `/docs/*` und `/*.md`. Nötig, weil `publish = "."` den ganzen Ordner veröffentlicht. |
| Audit-Fix | Audio-Fix `playSeq` aus (a) (schneller Wechsel Hörprobe ↔ Song). Der Rest des Audits passt nicht auf (c) und ist nicht übernommen, siehe Anhang. |

### 2.1 Kauf-Schalter einschalten (nach der Behördenklärung)

```powershell
cd C:\Users\paulf\Documents\nobis23-site
foreach ($f in "index.html","kitchen-buecher.html") {
  (Get-Content $f -Raw -Encoding utf8) -replace 'data-kaufen="aus"','data-kaufen="an"' -replace 'schema.org/OutOfStock','schema.org/InStock' | Set-Content $f -NoNewline -Encoding utf8
}
```

Danach in `llms.txt` die Bücher-Links wieder auf Gumroad stellen, falls gewünscht. Nur der Wert `an` schaltet den Shop ein; fehlt das Attribut oder ist es falsch geschrieben, bleibt er aus.

### 2.2 Name: jede geänderte Stelle

| Datei:Zeile | vorher → nachher |
|---|---|
| `index.html:82`, `kitchen-buecher.html:84`, `plugins.html:84`, `portal-gun.html:84` (JSON-LD) | Alt-Name (mit Zweitname/Pseudonym) → Paul Feichtinger |
| `llms.txt:5` | Alt-Name (mit Zweitname/Pseudonym) → Paul Feichtinger |
| `privacy-agyhq.html:38`, `privacy-oracle2035.html:38`, `privacy-wonder-engine.html:38` | Alt-Name (mit Zweitname) → Paul Feichtinger (Paul Solutions) |
| `terms-agyhq.html:39`, `terms-oracle2035.html:39` | Alt-Name (mit Zweitname, Paul Solutions) → Paul Feichtinger (Paul Solutions) |
| `privacy-kesselmass.html:50+66`, `privacy-orbitpuls.html:50+66`, `privacy-taktwerk.html:50+66` | Paul Feichtinger → Paul Feichtinger (Paul Solutions) |

Schon richtig und unverändert: `impressum.html:39`, `datenschutz.html:41`. Der alte Zweitname kommt im gesamten Repo nicht mehr vor.

## 3. Tests

| Prüfung | Ergebnis |
|---|---|
| Interne Links + Sprungmarken (18 Seiten, 343 Verweise) | **0 kaputt**. Gegentest mit 3 eingebauten Fehlern: alle 3 gefunden |
| 17 Hörproben, alle Cover (per Skript erzeugte Pfade) | 0 fehlend |
| 375 px und 360 px, alle 17 Seiten (Chrome headless) | **0 px seitlicher Überlauf**, 0 JS-Fehler |
| Kauf-Schalter aus / an | aus: 0 aktive Gumroad-Links, 16× „Bald erhältlich“ · an: 17 Links, 15× „Kaufen →“ |
| JSON-LD, Manifest, Sitemap | gültig |
| Geheimnis-Scan (Keys, Tokens, Private Keys, Passwörter, Kartennummern) | **0 Treffer**. Einzige E-Mail ist die bestehende Kontaktadresse |
| Externe Links (46) | **unbelegt**: nicht geprüft, weil `curl` gesperrt war |
| `404!`-Sperre für `/docs/*` | **unbelegt**: wirkt erst auf Netlify, nach dem Deploy prüfen (Block D) |

Die Prüfskripte liegen außerhalb des Repos in `Opus-Sprint\werkstatt-golive\skripte\` (`linkcheck.py`, `mobilcheck.mjs`).

## 4. Committen, pushen, deployen

**Wie (c) bisher deployt wurde:**
- `netlify.toml`: statisch, `publish = "."`, kein Build (**belegt**).
- Das GitHub-Repo hat keine Netlify-Statusmeldungen, Check-Runs, Deployments oder Webhooks (**belegt**, `gh api`, 08.12.). Ein Push allein bringt also nichts live.
- Der Live-Stand vom 03.12. ist älter als das Repo (Commit `5ba1ff2` = „Ausgangsstand: Live-Stand …“, **belegt**). Die CLI-Verknüpfung zur Site nobis23.com liegt in (a) unter `.netlify\state.json` (laut Audit).
- Ob am 03.12. per CLI oder per Drag-and-drop deployt wurde: **unbelegt**.

Jeden Block einzeln einfügen. Weiter nur, wenn die Stopp-Bedingung erfüllt ist.

**Block A: Prüfen**
```powershell
cd C:\Users\paulf\Documents\nobis23-site
git switch golive/schaufenster-2026-12
Select-String -Path *.html -Pattern "PRÜFEN"
```
STOPP, wenn irgendetwas ausgegeben wird. In `docs/` darf `[PRÜFEN]` bleiben.

**Block B: Committen und pushen**
```powershell
git add -A
git commit -m "Schaufenster-Go-Live: Domain, Portal Gun, USt-Hinweis, Kauf-Schalter, Datenschutz, Name, Meta-Chart-Entwurf"
git switch main
git merge --ff-only golive/schaufenster-2026-12
git push origin main
```

**Block C: Netlify verbinden und Vorschau bauen**
```powershell
New-Item -ItemType Directory -Force .netlify | Out-Null
Copy-Item ..\ai-agents-factory\apps\nobis23-werkstatt\.netlify\state.json .netlify\
netlify status
netlify deploy --dir .
```
STOPP, wenn `netlify status` nicht nobis23.com zeigt. Bei „Not logged in“ zuerst `netlify login`. Dann die ausgegebene Vorschau-Adresse im Browser öffnen, auch am Handy.

**Block D: Live schalten (nur nach Sichtprüfung der Vorschau)**
```powershell
netlify deploy --dir . --prod
```
Danach im Browser prüfen:
- `https://nobis23.com/` zeigt „Bald erhältlich“ und keinen Portal-Gun-Abschnitt.
- `https://nobis23.com/privacy-kesselmass` lädt (war bisher 404).
- `https://nobis23.com/docs/testkreis/ablauf.md` muss **404** sein.

---

## Anhang

**Quelle (c) und warum:** Du hast am 08.12. entschieden: Der Live-Titel „NOBIS23 Werkstatt | Tekno-Plugins, KI-Tools & Kitchen-Bücher“ steht so in `index.html` von (c). Live läuft der Deploy vom 03.12. (`6b118d36`); das Repo ist einen Commit weiter (`2725411`, 06.12., Rechtsseiten der Android-Apps, u. a. `privacy-kesselmass.html`, live noch 404). (a) und (b) habe ich nur gelesen.

**Alle [PRÜFEN]-Stellen (17):**

| Datei | Stellen |
|---|---|
| `datenschutz.html` (9) | Eingabefelder /anomalien · USA-Übermittlung · Log-Dauer 30 Tage · Cloudflare · lokaler Entwurfsspeicher · Gmail beim E-Mail-Kontakt · Geburtsdaten · Online-/KI-Dienste · Widerruf |
| `index.html`, `kitchen-buecher.html` (je 1) | USt-Hinweis Gumroad |
| `meta-chart.html` (3) | Kodex-Wortlaut (HTML-Kommentar; stammt aus der Wiki-Kurzfassung, nicht aus Band III S. 5) · Online-/KI-Dienste · Löschfrist |
| `docs/testkreis/einladung.md` (2) | Dienste/Weitergabe · Löschfrist |
| `docs/testkreis/ablauf.md` (1) | Löschfrist |

**Quellen** (Websuche, abgerufen 08.12.2026; die Originalseiten habe ich nicht vollständig gelesen):
- Netlify Trust Center (DPF-Zertifizierung): https://www.netlify.com/trust-center.md
- Netlify DPA (Standardvertragsklauseln): https://www.netlify.com/pdf/netlify-dpa.pdf
- Netlify-Forum, Logs „less than 30 days“ (Stand 2021, aktuell **unbelegt**): https://answers.netlify.com/t/can-access-logs-be-turned-off/34557
- Cloudflare Trust Hub DSGVO (DPF): https://www.cloudflare.com/trust-hub/gdpr/
- Angemessenheitsbeschluss EU-US DPF vom 10.07.2023: https://eur-lex.europa.eu/eli/dec_impl/2023/1795

**Aus dem Audit (a) nicht übernommen, weil (c) anders gebaut ist:**
- Cover-Maße und Lazy-Load: Cover laufen in (c) über `/.netlify/images`.
- Video-Poster: Das Spielvideo ist von der Startseite weg.
- Zeilenhöhen und Mobil-Menü: 375 px ist in (c) ohnehin grün.
- Sitemap-Datum.

Weiter offen aus dem Audit, hängt an der Behördenklärung: zweiter Kontaktweg im Impressum, Gewerbe-Angaben, AGB/EULA für SHIFT23.

**Bekannte Restlücke:** Ohne JavaScript sind die deaktivierten Buch-Links per Tastatur (Tab + Enter) noch erreichbar. Die Maus ist per CSS gesperrt. Das betrifft nur Besucher mit abgeschaltetem JavaScript.

**Kleinkram:**
- Das GitHub-Repo ist **privat** (`gh api`). Bericht und `docs/` werden beim Push also nicht öffentlich.
- Die Git-Warnungen „LF will be replaced by CRLF“ sind harmlos.
- `meta-chart.html` und `docs/` habe ich mit `git add -N` vorgemerkt, damit `git diff` sie zeigt. Das ist kein Commit.

---

## Entscheidungen Paul (08.12.2026, nach dem Lauf)

1. **[PRÜFEN]-Stellen:** gehen wir gemeinsam in einem neuen Chat durch (Übergabe: `Opus-Sprint\_uebergabe\NEUER-CHAT-PRUEFEN.md`).
2. **Meta-Chart:** Links vorerst raus. In `index.html` sind Menüpunkt, Abschnitt und Fußzeilen-Link auskommentiert (Marker `META-CHART-AUS`). Die Seite `meta-chart.html` bleibt (noindex, nicht in der Sitemap). Wieder einschalten: Kommentarzeichen um die drei Marker entfernen.
3. **Gumroad:** bleibt veröffentlicht.
4. **Projektnamen im JSON-LD:** offen (Empfehlung: lassen).
5. **Deploy:** Netlify-CLI wie bisher (Blöcke A–D).
