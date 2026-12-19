#!/usr/bin/env python3
"""Pick walking-tour sights for a city from Wikidata, automatically.

Usage: python3 -I tools/sights.py <lng> <lat> <radius_km> > sights-<city>.json

Rule, the same for every city:
- anything with coordinates inside the radius that is a building or structure,
  museum, park, square, monument, archaeological site, zoo or garden;
- not a settlement, station, stadium, road or airport, not closed down,
  and not just a part of another candidate (a window of a cathedral);
- ranked by how many Wikipedias have an article on it (sitelinks),
  which keeps the landmarks and drops the noise. 5+ sitelinks to enter
  (4 or 3 in a city less covered by Wikipedia, so there are still ~30 to walk past),
  20+ makes it a city icon (worth a longer detour).
The one-line text for each sight is written in our own voice afterwards.
"""
import json, sys, urllib.parse, urllib.request

lng, lat, radius = sys.argv[1], sys.argv[2], sys.argv[3]
Q = """
SELECT DISTINCT ?item ?itemLabel ?coord ?links ?desc ?whole WHERE {
  SERVICE wikibase:around { ?item wdt:P625 ?coord .
    bd:serviceParam wikibase:center "Point(%s %s)"^^geo:wktLiteral .
    bd:serviceParam wikibase:radius "%s" . }
  ?item wikibase:sitelinks ?links . FILTER(?links >= 3)
  VALUES ?cls { wd:Q811979 wd:Q33506 wd:Q22698 wd:Q174782 wd:Q4989906 wd:Q839954 wd:Q1107656 wd:Q41176 wd:Q330284 }
  ?item wdt:P31/wdt:P279* ?cls .
  MINUS { ?item wdt:P31/wdt:P279* wd:Q486972 }   # settlement
  MINUS { ?item wdt:P31/wdt:P279* wd:Q55488 }    # railway station
  MINUS { ?item wdt:P31/wdt:P279* wd:Q483110 }   # stadium
  MINUS { ?item wdt:P31/wdt:P279* wd:Q34442 }    # road
  MINUS { ?item wdt:P31/wdt:P279* wd:Q1248784 }  # airport
  MINUS { ?item wdt:P31/wdt:P279* wd:Q641226 }   # arena
  FILTER NOT EXISTS { ?item wdt:P576 ?gone }
  OPTIONAL { ?item wdt:P361 ?whole }
  OPTIONAL { ?item schema:description ?desc FILTER(lang(?desc)="en") }
  SERVICE wikibase:label { bd:serviceParam wikibase:language "en,de,es,ca". }
}""" % (lng, lat, radius)
url = 'https://query.wikidata.org/sparql?' + urllib.parse.urlencode({'query': Q})
req = urllib.request.Request(url, headers={'Accept': 'application/sparql-results+json', 'User-Agent': 'wegbier-sights/0.1'})
rows = json.load(urllib.request.urlopen(req, timeout=120))['results']['bindings']
items, parts = {}, {}
for r in rows:
    q = r['item']['value'].rsplit('/', 1)[1]
    x, y = r['coord']['value'][6:-1].split()
    items.setdefault(q, {'q': q, 'name': r['itemLabel']['value'], 'lat': round(float(y), 5), 'lng': round(float(x), 5),
                         'links': int(r['links']['value']), 'desc': r.get('desc', {}).get('value', '')})
    if 'whole' in r: parts.setdefault(q, set()).add(r['whole']['value'].rsplit('/', 1)[1])
import math, re
def m(a, b): return 111000 * math.hypot(a['lat'] - b['lat'], (a['lng'] - b['lng']) * math.cos(math.radians(a['lat'])))
# not something you walk past and look at: networks, motorways, tracks, old airfields, and breweries (our beer list covers those)
SKIP = re.compile(r'\b(system|freeway|motorway|racecourse|racing track|race track|airport|airbase|brewery|station|subway|tunnel|hospital|railway bridge|hotel|shopping)\b', re.I)
out = [v for q, v in items.items() if not (parts.get(q, set()) & set(items)) and not SKIP.search(v['desc'])]
out.sort(key=lambda v: -v['links'])
keep = []
for v in out:  # two entries for one spot (a church and the museum inside it): keep the better known
    if all(m(v, k) > 60 for k in keep): keep.append(v)
out = keep
for floor in (5, 4, 3):  # the highest bar that still leaves ~30 sights
    if sum(v['links'] >= floor for v in out) >= 30 or floor == 3: break
out = [v for v in out if v['links'] >= floor]
json.dump(out, sys.stdout, ensure_ascii=False, indent=1)
