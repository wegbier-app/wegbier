Wegbier · Barcelona craft beer map
==================================

Live page (open on your phone):
https://wegbier.eu/

How to use
- Scan "QR code.png" with your phone camera, or open the link above.
- Or open "index.html" in your browser (needs internet for the map).
- "Near me" shows your position as a beer glass and sorts by distance.
  The page asks for your location when it opens; allow it in the browser.
- "Open now" shows only places open right now (Barcelona time).
- "Filters": type of place, serves food, Google rating 4.5+.
- Tap a pin or a list entry for the place page: summary with its source,
  distance, open now, Google rating, beer, food, Google Maps and Untappd (Untappd links to a verified venue page, or to the brewery page with its beers when the place makes its own; otherwise no button).
- The page opens on the city nearest to you when location is allowed. That is the city you are in, or the closest one within 50 km. Further away, or without your location, it shows the list of our cities. Without a location the list is folded into Europe and Latin America, and the device's time zone decides which one starts open. It never picks Barcelona for you.
- "My crawl": tap + to add places (cookie on your device). The crawl is drawn as a route
  on our map (OSM routing by FOSSGIS, walk or bike), each stop timed against its hours from a start
  time you pick, with a Best order button, drag to reorder, and time at each stop. Google Maps opens
  one walk at a time. The walks bend past sights picked automatically from Wikidata
  (tools/sights.py, ranked by how many Wikipedias cover them; text in data/sights-<city>-text.json).
  Hand-picked extras the script misses (streets, districts) live in data/sights-<city>-extra.json.
  My crawl / Favorites: + adds to My crawl, the route (cookie). The heart adds to Favorites, a plain
  list (localStorage wegbier_saved_<city>). A place can be in both. In My crawl, Later takes a stop
  off the route and keeps it in Favorites. From Favorites, up to two suggested routes group places that walk well together (no hop over ~1.6 km
  in a straight line), in the best order, checked against the hours of the chosen day.
  A walk under way resumes only on the same day, and only after Continue.
  Live in every city (Köln, Düsseldorf, Berlin, Barcelona, Hamburg, London, Amsterdam, Porto Alegre; big cities keep their top 50). The detour a sight may cost depends on its fame within its city.
  "Start the crawl" guides you stop by stop on our map: next turn in words (OSRM steps), the sight
  coming up, I'm here to check in, then Next stop. It keeps the screen on while walking.
  The arrow sits on the route while you are within 25 to 50 m of it (more with a weak signal), so it never jumps across the street.
  Two fixes off the route, or walking back along it, and it plans again from where you are, in the direction you walk
  (a point 150 m ahead), unless that is much longer. Turns a few metres apart (changing pavement) count as one.

- "Get the app" (footer, always there until installed): Android/Chrome installs in one tap; iPhone shows the two taps
  (Share, Add to Home Screen); inside WhatsApp, Instagram and other in-app browsers it asks to open the page in the browser first.
  After the first place saved, phones see a short "Take wegbier with you" note once (localStorage wegbier_app_nudge).

Notes
- Düsseldorf: tap the city name at the top, or open https://wegbier.eu/?city=dus
  6 craft beer places (Altbier houses left out on purpose). The app remembers the last city.
- Köln: https://wegbier.eu/?city=koe
  11 places: 7 craft beer bars and shops plus 4 pitstops (shops and kiosks to grab beer on the way).
  "Local breweries" (switch under the list, off by default): 9 traditional Kölsch houses with an info card "Kölsch Tradition". They get rose pins with numbers after the craft places (12 to 20, by distance from the Dom), have their own page and can be added to My crawl.
- 36 places (bars, brewpubs, taprooms, breweries, bottle shops). Places Google
  shows as permanently closed were removed; temporarily closed ones show a warning.
- Images: our own illustration per type of place, our own photos where we have them.
- Map: OpenStreetMap. Hours, ratings and contact come from Google Maps (Dec 2026), so check before going.
- Source code: https://github.com/wegbier-app/wegbier

Numbering: in each city the places are numbered 1, 2, 3… by distance from the city's zero point (Barcelona: Plaça de Catalunya; Düsseldorf: Burgplatz; Köln: Kölner Dom). New places slot in automatically. The internal id (n) stays the same, so saved crawls and links keep working.

Wording: list header reads "Craft beer in <city>"; open state reads Open / Closed; "Nearby, for your next round" shows places within 1 km only; walking times only inside My crawl.

Types: "Bar-restaurant" shows only where the food is confirmed (the food:{} list). Every other bar says "Bar". The type filter calls both "Bar".

Berlin (ber): 24 places, zero point Brandenburger Tor. Thu/Fri hours for Biererei Bar and Muted Horn inferred from the rest of the week (Google showed only Christmas holiday hours).

Traditional houses (Köln: Kölsch, Düsseldorf: Altbier; intro dates: top-fermented in Cologne since 1603, Kölsch named 1918, Schumacher since 1838, per Wikipedia and schumacher-alt.de): shown as "Local breweries" in their own section below the craft list, with a "Local breweries" switch (on by default) and an info card (Kölsch Tradition / Altbier Tradition). Düsseldorf also lists the Fortuna-Büdchen kiosk there, labelled "Kiosk": not a brewery, but a locals' favourite. They are numbered after the craft places and can be added to My crawl. Pins are rounded squares with the same white edge as the craft pins; orange open, grey closed. Data in trad:{} of each city block; hours from Google Maps (Dec 2026). Where Google only showed Christmas hours for Thu/Fri, the usual weekday pattern was used.

Hamburg (?city=ham): 13 places, zero point Rathaus. The four Ratsherrn houses (Altes Mädchen, the brewery store, Bar Mühlenkamp, Stehausschank Grindel) show each other under Related. Astra St. Pauli is in (own beers, Carlsberg brand). Left out: BrewDog St. Pauli, Omnipollos, Alles Elbe and circle8 (closed), Beercules (Chiemseer Hell only), Drafthouse (night bar), Norderstedt places, Kehrwieder (factory sales only), the traditional Brauhäuser (Gröninger, Joh. Albrecht, Blockbräu). Landgang filed for insolvency in March 2026 and kept brewing; the page says to check. Where Google only showed Christmas hours for Thu–Sat, hours come from the places' sites or Hamburg Tourism. Sights: tools/sights.py with a 5 km radius around the Rathaus, plus hand-picked extras in data/sights-ham-extra.json (Speicherstadt, Reeperbahn, Miniatur Wunderland, HafenCity, Old Elbe Tunnel, Jungfernstieg, Fischauktionshalle).

London (?city=lon): 72 places, zero point Trafalgar Square. Central bars plus the Bermondsey Beer Mile, Hackney, Walthamstow/Tottenham, Peckham and Deptford taprooms (far ones kept on purpose: the bars matter more than being central). The Harp and The Market Porter are real-ale (cask) pubs and their summary says so. Left out: places that closed since the 2018 lists (see the review sheet). Hiver, Five Points, Small Beer, Exale and Pressure Drop showed no regular hours on Google over Christmas 2026; their pages say to check. Double check (Dec 22 2026, Carol's ok): 29 pubs from London beer guides added as ids 39–67 (Southampton Arms, Wenlock Arms, Tapping the Admiral, White Horse, Hop Burns & Black and others); real-ale pubs among them say so in the summary.

Amsterdam (?city=ams): 23 places, zero point Dam. Mikkeller at Morebeer added on Carol's request (Dec 2026), appended as id 16 so earlier ids keep working; Brouwerij De 7 Deugden added as id 17 after the double check. The two Troost brewpubs show each other under Related.

Porto Alegre (?city=poa): 30 places, zero point Mercado Público. The 4Beer houses show each other under Related. Left out: Horst&Biermann (Google shows it closed every day).

Pins for these three: the exact Google Maps position of each place (Carol, Dec 2026: always use Google Maps for the location). They carry flag 'fix', so the browser does not re-geocode them. Hours: Google's regular hours; where Google only showed Christmas hours for a day, it is filled from the other days or the place's website, and the page says so. Sights: tools/sights.py with 2 km (London, Amsterdam) and 4 km (Porto Alegre) radius plus extras in data/sights-*-extra.json.

Buenos Aires (?city=bue): 60 places, zero point Obelisco (Dec 2026). Brewery-run bars show each other under Related (Strange, Blest, Baum, Glück, Hormiga Negra, Temple, On Tap). Only two Temple bars are in (Soho and Temple Lab); the rest of that chain, burger chains and industrial brands are out, and so are breweries outside the city limits. Errantes has no hours (Google's look wrong), and Perro Negro, Prinston and Krämer say to check. Pins, hours and Christmas gaps as for the cities above. Sights: tools/sights.py with a 7 km radius (data/sights-bue.json), texts in data/sights-bue-text.json, extras in data/sights-bue-extra.json. In the city menu Argentina has its own "+" group below Brazil (cc 'ar'; see FOLDED in index.html).

Dublin (?city=dub): 34 places, zero point The Spire (Dec 2026). The four Galway Bay pubs show each other under Related. Guinness Open Gate Brewery is in, and its page says it belongs to Diageo. Left out: places that closed (Against the Grain, Underdog, The Lighthouse, 57 The Headline), BrewDog, breweries without a taproom (Whiplash, Hope, Hopkins & Hopkins) and breweries outside the city (Rye River, Wicklow Wolf, Trouble). The Christchurch hours come from its own site, since Google disagrees. Pins, hours and Christmas gaps as for the cities above. Sights: tools/sights.py with a 5 km radius (data/sights-dub.json), texts in data/sights-dub-text.json, extras in data/sights-dub-extra.json.

Brussels (?city=bru): 32 places, zero point Grand-Place (Dec 2026). L’Ermitage (Saint-Gilles bar, shop) and the Et l’Amère Fût bars (two L’Amère à Boire, L’Impasse) show each other under Related. Left out: Brasserie de la Mule, the Ermitage brewery and Beer Planet (temporarily closed on Google over Christmas 2026; ids 7, 8 and 35 are free for them, texts in PR #28), BBP Dansaert (taproom closed for good on Dec 12 2026), BBP Port Sud and Les Fleurs du Malt (temporarily closed), Beerstorming, Bier Circus and En Stoemelings (closed), breweries without regular bar hours (Taymans, Vandekelder, La Jungle, L’Annexe), and the Little Delirium Café. Classics: Delirium Café, À la Mort Subite, À la Bécasse, Poechenellekelder and the museum Belgian Beer World (lab:'Beer museum', food:false takes off the Serves food tag; its rooftop bar is in the text) sit in their own section, like the Kölsch houses (trad in BRU, with classics:true). Pins, hours and Christmas gaps as for the cities above. Sights: tools/sights.py with a 5 km radius (data/sights-bru.json), texts in data/sights-bru-text.json, extras in data/sights-bru-extra.json.
Rome (?city=rom): 34 places, zero point Piazza Venezia (Dec 2026).
Lisbon (?city=lis): 24 places, zero point Rossio (Dec 2026).
Madrid (?city=mad): 24 places, zero point Puerta del Sol (Dec 2026).
Paris (?city=par): 26 places, zero point Notre-Dame (Dec 2026).
Vienna (?city=vie): 21 places, zero point Stephansplatz (Dec 2026).
Copenhagen (?city=cph): 52 places, zero point Rådhuspladsen (Dec 2026). The Bootleggers bars are separate entries.
Munich (?city=muc): 20 places, zero point Marienplatz (Dec 2026). The Giesinger bars share one house.
Prague (?city=prg): 78 places, zero point Old Town Square (Dec 2026). The three Bad Flash bars, the two Automat Matuška, the two Hostivar breweries and the two FREŠ BEER shops show each other under Related. Eight classics (trad with classics:true). Hours for Christmas week marked in good to know are deduced from the other days.

Sharing, feedback, install, stats (Dec 2026)
- Links: ?city=koe&place=7 opens that place page (the address bar follows the open place);
  ?city=koe&crawl=7.3 opens that crawl in that order. The crawl's Share button and the Share button
  on each place page send these links. If the person already has a different crawl in that city,
  a note asks before replacing it.
- Share shows a QR code of the link first (dialog #qdlg), so a friend can scan the phone screen at the bar;
  from there "Send the link" (the phone's share sheet) or "Copy link". "Share wegbier" in the footer
  does the same for the app itself. The QR is drawn in the browser with qrcode-generator (cdnjs, cached
  by sw.js for offline). Events: share-app, and -send / -copy after any share event.
- Share on a crawl, at the last stop and on a place page opens a picture first (dialog #idlg): 1080 x 1920 for a story, drawn in
  the browser on a canvas (pic... functions). On top: a photo or the map. Below: the tap board with the city and the stops, in navy or stone. "Photo and map" puts the small map on the board, beside the stops. The logo and its line stand alone; the address and the reminder are the quiet last line. Nothing goes below 596 of 640, because Instagram writes there. The person can drag and zoom the photo on the preview (picCrop, picTool).
  One place on a photo is the exception: the name sits on the photo, in the letter colours people can read there. A photo the person picks stays on their phone. "Share the picture" opens the phone's share
  list with the image (Instagram, WhatsApp...); a website can't open Instagram Stories directly. Computers save the file.
  "Send the link" opens the QR code and link as before. The line on the picture goes straight from bar to bar.
  Events: share-crawl or share-place, with -pic (shared) or -save (saved). Keep the OpenStreetMap credit on the map, the licence asks for it.
- Link previews (WhatsApp etc.) use img/og.jpg and the og: tags in the head.
- Feedback: set FEEDBACK_URL in index.html to the Tally form. Each place page then shows
  "Something wrong here?" and the footer shows "Suggest it". The link fills hidden fields
  kind (correction or suggestion), city and place. Empty FEEDBACK_URL hides both.
- Install and offline: manifest.webmanifest and sw.js. The page loads from the network first
  and falls back to the last copy; images, libraries and the map tiles you have seen are cached.
  Routing, geocoding and Wikidata still need a connection. Bump V in sw.js when a cached file changes name.
- Stats: set GOATCOUNTER in index.html to the GoatCounter code. It counts one visit per city
  (/koe, /ber…), "/" when no city is chosen yet, and /about. Events: place-<city>-<id> (place page opened),
  crawl-add-<city>-<id>, crawl-start-<city>, crawl-done-<city>, crawl-first-<city>, crawl-again-<city>, share-crawl, share-place, feedback and suggest. No cookies.
  A link with ?ref=name (printed QR codes, a post) shows up under that name in the referrers.
  Shared links carry ref=share-place, share-crawl or share-app by themselves, so their visits show up there too.
  Events for sharing: share-<app|place|crawl> (Share tapped), then -pic (picture shared), -save (picture saved), -send (link sent), -copy (link copied).
  Names in the dashboard start with the group: Page (visits), Place, Crawl, Share, App, Language, Feedback (events).
  In its filter box, is:pageview shows only visits, is:event only events, and a group name only that group.

Düsseldorf, Dec 21 2026 (Carol asked): added Sutton’s Irish Pub (Altstadt, Hunsrückenstraße 5; not on Untappd as verified), Markthalle Weinhalle Bankstraße 43 and Roßstraße 6 (market halls, beer range not listed online), and Carlsplatz Market. Labels via v.lab: Irish pub, Market hall, Market.

Languages (Dec 2026)
- English, Brazilian Portuguese and German. The app follows the phone's language (not the location), anything else gets
  English. The EN / PT / DE button at the top changes it (localStorage wegbier_lang). ?lang=pt opens a link in that language.
- English lives in index.html and data/sights-<city>-text.json, as before. The English text is the key of the translation:
  i18n/pt.js and i18n/de.js (buttons, menus, messages), i18n/pt-<city>.js and i18n/de-<city>.js (places and sights).
  A text without a translation shows in English, nothing breaks.
- After adding a place or changing an English text, run: node tools/i18n.js
  It lists per language and city what is missing or no longer used. "node tools/i18n.js pt koe" prints the missing texts.
- In the code, new interface texts go through tr('…') (with {x} for values) or pl(n,'one','many').

Barcelona, Dec 22 2026 (double check, Carol's ok): added Ølgod Brewpub, Kælderkold, La Cervecita Nuestra de Cada Día, Homo Sibaris and Cervecería 2D2Dspuma as ids 39–43 (38 stays unused, it was a removed place). Pins, ratings and hours from Google Maps, flag 'fix'. Mikkeller Bar, BlackLab and Il Birrino in Barcelona have closed.

City pages for search engines and AI assistants (Dec 2026)
- /pt/, /en/ and /de/ list the cities; /pt/berlim/, /en/berlin/, /de/berlin/ and so on are plain pages with every place as text.
  They are made by "node tools/pages.js" (also sitemap.xml and robots.txt). Never edit them by hand: run it again after adding a place
  or changing a text. A new city needs an intro and an address (INTRO, SLUG) in that file.
- The app only links to them from the small "Cities" link in the footer.
- google2cfab1dec33f9f52.html proves to Google Search Console that the site is ours. Never delete or rename it.
- Each intro names the breweries with the best Untappd averages among our places, without mentioning Untappd.

Voice (Carol): the brand guide linked in CLAUDE.md is the source of truth
- wegbier is not "a map": it is a way to get to know cities and find new places through beer, where you travel or where you live.
- Exploring is not always on foot (also bike and public transport), and a crawl is not always at night.

Berlin and Hamburg, Dec 22 2026 (double check): added Vagabund Brauerei Kesselhaus (Berlin, id 15) and Q21 Gasthaus (Hamburg, id 14). Pins, ratings and hours from Google Maps, flag 'fix'. Left out for now: HOME Bar and The Castle (Berlin) and House of Superfreunde (Norderstedt, outside Hamburg).

Berlin, Dec 30 2026 (Carol asked): added BRLO Charlottenburg (id 16). The three BRLO houses show each other under Related. Pin, rating and phone from Google Maps, flag 'fix'; the full week’s hours from brlo.de, the review count from a restaurant site that copies Google’s.

Fifteen cities, Dec 30 2026 (Carol's pick from the list of missing places): added 41 places. Pins, ratings, phones and most hours from Google Maps, flag 'fix'.
Berlin 17-24 (Das Lemke, Biermeisterei by Lemke, Schoppe Bräu Taproom, Straßenbräu Ausschank 2, Dolden Mädel, HERMAN, Mauerwerk, BRLO Chicken & Beer in KaDeWe), Düsseldorf 11, Amsterdam 18-23, Barcelona 44, Buenos Aires 60, Campinas 21, Copenhagen 52, Lisbon 22-24, London 68-72, Madrid 25, Paris 24-26, Porto Alegre 27-30, Rome 35, São Paulo 35-38, Vienna 21.
- Related: brand:{id:'Name'} in a city block groups bars and shops of one name that don't brew (Gollem, The Craft Beer Co., Bee Beer, Beer4U, À la bière comme à la bière, Johnny's Off License). house stays for breweries, because it shows the Brewery label.
- Medals added for Lemke, Pravda (European Beer Star), Orbit and 3 Locks (SIBA South East).
- Left out: HiB HierBier (Köln), mostly big brands; Taproom Madrid Ópera (Carol, look again in January 2027: two reviews say nobody was at the bar). Biergarten and seasonal hours need a new look in spring.

Test link: https://wegbier.eu/test/ shows a version we are still trying out, to look at before it goes live. It is a copy of
  the app in the folder test/, with its own saved data, no statistics and noindex, so the real app stays untouched.
  Build it with: python3 tools/testlink.py <folder with the new version> test . Delete the folder when nobody is testing.
