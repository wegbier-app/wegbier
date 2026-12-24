# Barcelona Craft Beer Map – Projektnotizen

Lade diesen Ordner in einen neuen Claude-Chat (oder ein Claude-Projekt) hoch und sag z. B.:
"Das ist eine interaktive Craft-Beer-Karte für Barcelona. Lies die Notizen und hilf mir, sie weiterzuentwickeln."

## Was es ist
- Eine einzelne HTML-Datei (`index.html`) mit Leaflet und OpenStreetMap.
- 36 Lokale aus einem gedruckten Barcelona-Craft-Beer-Prospekt, nummeriert wie im Prospekt:
  Bar-Restaurant 1–20, Brewpub 21–24, Taproom 25–28, Brauerei 29–30, Shop 31–38.
  #7 und #25 wurden entfernt (laut Google dauerhaft geschlossen). #21 und #38 sind vorübergehend geschlossen und zeigen einen Hinweis.
- Pro Lokal: Adresse, Zapfhähne, Flaschen, Öffnungszeiten, Bierstile, Essen und Extras, Bewertung, Telefon, Web, Link zu Untappd (RateBeer ist 2025 geschlossen, Links entfernt).
- Live-Seite: https://wegbier.eu/ (seit 21.12.2026 eigene Domain: DNS bei united-domains, A-Einträge auf GitHub Pages, www als CNAME, Datei `CNAME` im Repo; vorher https://wegbier-app.github.io/wegbier/, das jetzt dorthin weiterleitet) (GitHub Pages, Repo `wegbier-app/wegbier`, Organisation von Carol und Yves). Ursprünglich: https://yvesitz.github.io/Beerieeee/ (Repo `yvesitz/Beerieeee`).

## Funktionen (MVP, Dez 2026, nach dem Canvas "Wegbier: MVP wireframes")
- Karte oben, Liste darunter (auf großen Bildschirmen nebeneinander).
- Oben: "Near me" (fragt beim Öffnen nach dem Standort), "Open now", "Filters" (Typ, Essen, Google 4.5+), "My crawl", Suche.
- "Open now" wird aus den Google-Öffnungszeiten berechnet (Zeitzone Europe/Madrid). Geschlossene Lokale sind auf der Karte grau.
- Lokalseite: Illustration je Typ (oder eigene Fotos, z. B. Espiga #35), Zusammenfassung mit Quelle, Entfernung, offen/geschlossen, Google-Bewertung mit Datum, Bier, "House beer", Essen, "Directions", "View on Untappd".
- "My crawl": Favoriten mit Stern, im Cookie `wegbier_crawl` gespeichert (kein Login).
- Daten für "House beer" (HOUSE), "Serves food" (FOOD) und vorübergehend geschlossen (TEMP_CLOSED) stehen oben im Script.

## Wichtige technische Punkte
- Pin-Positionen starten als Schätzung und werden im Browser über Nominatim (OpenStreetMap) an die Adresse angepasst, Ergebnisse im localStorage (`bcn-beer-geo-v2`).
- In der Claude-Artefakt-Vorschau sind Bilder von außen blockiert: dort erscheint eine gezeichnete Ersatzkarte. Die echte OSM-Karte gibt es nur in der heruntergeladenen Datei oder auf der Live-Seite.
- Öffnungszeiten, Bewertungen und Kontakt stammen von Google Maps (Dez 2026), Bierstile von Untappd, RateBeer und anderen. Vor einem Besuch prüfen.
- Koordinaten: immer die genaue Position aus Google Maps verwenden (Entscheidung von Carol, Dez 2026; ersetzt die frühere Regel "nur OpenStreetMap"). Solche Pins bekommen das Flag 'fix', damit der Browser sie nicht per Nominatim verschiebt.
- #29 und #30: Zapfhähne und Flaschen waren im Druck nicht lesbar.

## Arbeitsregel
Nichts auf GitHub hochladen, ohne vorher zu fragen.

## Offene Ideen (Phase 2)
- Fotos der Bars (Google Places Photos API), Login, eigene Bewertungen, Zapflisten.
- Mehr eigene Fotos für weitere Lokale.

## App-Layout auf dem Handy (seit 23.12.2026 auf main)
- Bis 899px Breite: Karte füllt den Bildschirm, Liste als Ziehleiste (schmal, halb, voll), unten eine Navigationsleiste mit Entdecken, Tour, Gemerkt, Mehr. Ab 900px bleibt alles wie vorher.
- Styles: Block "Phone: app shell" am Ende von `<style>`. Code: Block "phone: navigation bar and pull-up list". `state.sv` = Reiter Gemerkt, `setTab`, `setSnap`, `fitPad` (hält Pins frei von Suche und Liste).
- Unterwegs: große Richtung oben, Karte mit dem nächsten Stopp unten.
- Aussehen bleibt Identität 01b (dunkle Zapftafel, Chivo Mono, Rosa und Bernstein, eckige Kanten). Die helle, runde Variante wurde getestet und verworfen: Yves will das eigene, craftbierige Design behalten, nur mit der neuen Leiste und Navigation.
- Navi (23.12.2026): vier Reiter Entdecken, Tour, Navi, Favoriten; Menü (Sprache, Teilen) als Knopf neben der Stadt. `state.nav` = Weg läuft und Navi offen, `state.nv` = Navi ohne laufenden Weg.
- Gehmodus auf dem Handy: zweite, gekippte Nachtkarte (`#navmap`, MapLibre), dreht sich mit dem Handykompass (Code-Block "navigation mode"). Reihenfolge der Richtung: Kompass, GPS-Kurs, Verlauf der Route. iPhone gibt den Kompass erst nach einem Tipp frei (`askCompass`).

## Stopps löschen, Namen auf der Karte, Fotoseite (Dez 2026)
- Tour: × löscht einen Stopp (`dropStop`, auch während der Tour), "Alle löschen" fragt einmal nach (`.clrall`).
- Gewählter Ort: Name steht neben dem Pin (`<em>` in `mkIcon`), im Navi unter dem Ziel.
- Handy: Pin antippen öffnet eine kleine Karte unten (`openPeek`/`closePeek`, `#peek`), die Landkarte bleibt. Karte oder Listeneintrag antippen öffnet die ganze Seite mit weich auslaufendem Foto (`heroHtml`, `#sheet.page`), ohne Landkarte.
- `mobMap*` (Landkarte im Ortsblatt) wird auf dem Handy nicht mehr benutzt und kann später entfernt werden.
- Untere Leiste entschieden (23.12.): vier gleich große Rechtecke, immer Symbol + Name, nie verkleinert, auf jeder Seite gleich. Die drei Test-Leisten und die Auswahl im Menü sind entfernt.
- Animation: die kleine Karte wächst zur ganzen Seite und schrumpft beim Schließen zurück (`growSheet`, `growFrom`, `stopGrow`). Vom Seitenanfang nach unten wischen schließt. Bei "Bewegung reduzieren" ohne Animation.
- Start (23.12.): Die App öffnet immer mit der Startseite (`#intro`, Tab "Home", auch über das Logo). Ausnahmen: Link zu einem Ort oder einer Tour, Stadt-/Sprachwechsel in der App (Links tragen `&go=1`, nicht im Browser-Speicher, weil manche Browser den sperren), Stadt-Link von /about/, laufende Tour.
- Handy: oben feste Kopfzeile mit Wortmarke links, Stadt und Menü rechts (`--bar`), nur in der laufenden Navigation ausgeblendet. Die untere Leiste hat jetzt fünf Tabs, die Startseite liegt über der Karte, die Leiste bleibt sichtbar.

## Homepage (/about/): nur noch für Barbesitzer (23.12.2026)
- Die App verlinkt bewusst nicht auf die Homepage (24.12.). Sie ist nur über wegbier.eu/about/ erreichbar.
- Der Name wird auf der Homepage immer klein geschrieben: wegbier.
- Aufbau: Film, `#bars` (zwei echte Seiten aus der App, Tipsy Monk `img/app-bar-*.jpg` und Brunne vun Kölle `img/app-bar2-*.jpg`), `#form` (drei Schritte und Tally). Listen nach der Markenanleitung: die drei Vorteile ohne Nummern, die Schritte auf der Tafel mit 01, 02, 03 in Rosa; Bernstein-Kreise nur für Pins auf der Karte. Wort-Erklärung, "So geht's" und die Städteliste sind auf Wunsch raus, ebenso "Stopp für Stopp" und "Genießen statt jagen".
- Der Abschnitt mit Caros Türschild, Bierdeckeln und Stickern ist auf Wunsch wieder raus (liegt in Commit bb47e67, Bilder dort in `img/bar/`).

## Unterstützen: feste Beträge (24.12.2026)
- Gäste: "Gib uns ein Bier aus." mit 3, 5 und 10 € ganz unten auf der Startseite der App (`#in-sup`). Der Satz "Unser Ziel ist es ..." ist dort auf Wunsch raus, im Menü steht er weiter.
- Bars: 10, 20 und 50 € auf /about/ nach dem Formular (`#sup`). Auf beiden Seiten derselbe Satz: "Wenn du magst, was wir machen, kannst du uns unterstützen." Umriss-Knöpfe, damit Amber der Hauptschritt bleibt.
- Link und Beträge: `SUPPORT_URL` (mit `{n}` für den Betrag) und `SUPPORT_EUR`, einmal in `index.html`, einmal in `about/index.html`. Solange der Link leer ist, ist der Block auf wegbier.eu unsichtbar und nur auf Testadressen zu sehen.
- Bewusst nicht "Spenden" genannt: steuerlich sind es normale Einnahmen, es gibt keine Spendenquittung.
