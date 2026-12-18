# Barcelona Craft Beer Map – Projektnotizen

Lade diesen Ordner in einen neuen Claude-Chat (oder ein Claude-Projekt) hoch und sag z. B.:
"Das ist eine interaktive Craft-Beer-Karte für Barcelona. Lies die Notizen und hilf mir, sie weiterzuentwickeln."

## Was es ist
- Eine einzelne HTML-Datei (`index.html`) mit Leaflet und OpenStreetMap.
- 38 Lokale aus einem gedruckten Barcelona-Craft-Beer-Prospekt, nummeriert wie im Prospekt:
  Bar-Restaurant 1–20, Brewpub 21–24, Taproom 25–28, Brauerei 29–30, Shop 31–38.
- Pro Lokal: Adresse, Zapfhähne, Flaschen, Öffnungszeiten, Bierstile, Essen und Extras, Bewertung, Telefon, Web, Links zu Untappd und RateBeer.
- Live-Seite: https://wegbier-app.github.io/wegbier/ (GitHub Pages, Repo `wegbier-app/wegbier`, Organisation von Carol und Yves). Ursprünglich: https://yvesitz.github.io/Beerieeee/ (Repo `yvesitz/Beerieeee`).

## Funktionen
- Karte oben, Liste darunter (auf großen Bildschirmen nebeneinander).
- Filter nach Kategorie, Suche, Sortierung (auch "Nearest").
- "Near me": Standort als kleines Bierglas 🍺, wird live aktualisiert.
- "My crawl": Favoriten mit Stern, Liste zum Kopieren.
- Info-Karten bleiben offen, bis man das x oder die Karte antippt.
- Espiga #35: Fotos (antippen zum Vergrößern) und Zapfliste.

## Wichtige technische Punkte
- Pin-Positionen starten als Schätzung und werden im Browser über Nominatim (OpenStreetMap) an die Adresse angepasst, Ergebnisse im localStorage (`bcn-beer-geo-v2`).
- In der Claude-Artefakt-Vorschau sind Bilder von außen blockiert: dort erscheint eine gezeichnete Ersatzkarte. Die echte OSM-Karte gibt es nur in der heruntergeladenen Datei oder auf der Live-Seite.
- Öffnungszeiten, Bewertungen und Kontakt stammen von Google Maps (Dez 2026), Bierstile von Untappd, RateBeer und anderen. Vor einem Besuch prüfen.
- Koordinaten sollen nur aus OpenStreetMap kommen (Entscheidung des Nutzers).
- Einige Lokale sind evtl. geschlossen (#7, #25, #21, #38), siehe Warnhinweise in den Info-Karten.
- #29 und #30: Zapfhähne und Flaschen waren im Druck nicht lesbar.

## Arbeitsregel
Nichts auf GitHub hochladen, ohne vorher zu fragen.

## Offene Ideen
- Filter "Jetzt geöffnet".
- Mehr Fotos und Zapflisten für weitere Lokale.
