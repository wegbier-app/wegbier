#!/usr/bin/env node
/* Builds the pages search engines and AI assistants read: one per city and language, one list of cities per language, sitemap.xml and robots.txt.
     node tools/pages.js
   Run it after adding a place or changing a text. Names, addresses and summaries come from index.html and i18n/; only the short city intros live here.
   The intros name the breweries with the best Untappd averages among the city's places (read Dec 2026), without mentioning Untappd (Carol).
   Voice (Carol): wegbier is not "a map". It is a way to get to know cities and find new places through beer, where you travel or where you live. Same words as the home page and the coasters.
   Texts and look follow the brand guide (link in CLAUDE.md). The intro (we) is option B, approved by Carol on Dec 24 2026: do not reword it.
   Getting around is always on foot, by bike or by public transport, never only on foot (Carol). */
const fs=require('fs'),path=require('path'),vm=require('vm');
const ROOT=path.join(__dirname,'..'),OUT=process.argv[2]||ROOT,SITE='https://wegbier.eu/';
const h=fs.readFileSync(path.join(ROOT,'index.html'),'utf8');
const from=(a,b)=>{const i=h.indexOf(a),j=h.indexOf(b,i);if(i<0||j<0)throw new Error('not found in index.html: '+a);return h.slice(i,j)};
const line=a=>h.split('\n').filter(l=>l.startsWith(a)).join('\n');
function data(id){
  const x={location:{search:'?city='+id},localStorage:{getItem(){},setItem(){}},WB:{lang:'en'},tr:s=>s};vm.createContext(x);
  vm.runInContext(from('var CITIES={','var css=function')+from('var SUM={','function tagsOf')+line('if(CD){TEMP_CLOSED'),x);return x;
}
const {dict}=require('./i18n.js');
const LANGS=['pt','en','de'];
const SLUG={
  bcn:'barcelona',ber:{pt:'berlim',en:'berlin',de:'berlin'},ham:{pt:'hamburgo',en:'hamburg',de:'hamburg'},koe:{pt:'colonia',en:'cologne',de:'koeln'},
  dus:{pt:'dusseldorf',en:'dusseldorf',de:'duesseldorf'},dui:'duisburg',lon:{pt:'londres',en:'london',de:'london'},ams:{pt:'amsterda',en:'amsterdam',de:'amsterdam'},
  poa:'porto-alegre',sao:'sao-paulo',cps:'campinas',bue:'buenos-aires',dub:'dublin',bru:{pt:'bruxelas',en:'brussels',de:'bruessel'},prg:{pt:'praga',en:'prague',de:'prag'},muc:{pt:'munique',en:'munich',de:'muenchen'},cph:{pt:'copenhague',en:'copenhagen',de:'kopenhagen'},vie:{pt:'viena',en:'vienna',de:'wien'},par:{pt:'paris',en:'paris',de:'paris'},mad:{pt:'madri',en:'madrid',de:'madrid'},lis:{pt:'lisboa',en:'lisbon',de:'lissabon'},rom:{pt:'roma',en:'rome',de:'rom'}};
const slug=(c,l)=>typeof SLUG[c]==='string'?SLUG[c]:SLUG[c][l];
const NAME={koe:{en:'Cologne'}}; /* the app says Köln in English; people search for Cologne */
const INTRO={
bcn:{pt:'Tem a linha completa da Garage Beer Co direto da torneira, das lupuladas às sours, a hazy IPA Supernova e a imperial stout Antracita da Maresme Brewery, a cerveja nova de toda sexta-feira da Espiga e a Czech lager escura da La Sitgetana x Orient Street.',
 en:'There’s the full Garage Beer Co range straight from the tap, from hoppy beers to sours, the Supernova hazy IPA and Antracita imperial stout from Maresme Brewery, a new Espiga beer every Friday, and the dark Czech lager at La Sitgetana x Orient Street.',
 de:'Es gibt das ganze Sortiment von Garage Beer Co frisch vom Hahn, von hopfig bis sauer, das Hazy IPA Supernova und das Imperial Stout Antracita der Maresme Brewery, jeden Freitag ein neues Bier von Espiga und das dunkle tschechische Lager bei La Sitgetana x Orient Street.'},
ber:{pt:'Tem as Pilsner e Dunkel não filtradas da Hops & Barley, a cerveja nova de cada mês da Straßenbräu, as sazonais servidas pelo próprio mestre-cervejeiro na Eschenbräu e as 15 torneiras direto da adega da Heidenpeters.',
 en:'There’s unfiltered Pilsner and Dunkel at Hops & Barley, a new beer of the month at Straßenbräu, seasonals tapped by the brewmaster in person at Eschenbräu, and 15 taps straight from the cellar at Heidenpeters.',
 de:'Es gibt unfiltriertes Pilsner und Dunkel bei Hops & Barley, jeden Monat ein neues Bier bei Straßenbräu, Saisonbiere, die der Braumeister bei Eschenbräu selbst anzapft, und 15 Hähne direkt aus dem Keller bei Heidenpeters.'},
ham:{pt:'Tem as cervejas não filtradas da Buddelship no Bar Oorlam, as cinco da casa com pizza napolitana na ÜberQuell, de frente para o porto, a IPA Amerikanischer Traum na Landgang e a linha inteira da Ratsherrn na Schanze.',
 en:'There’s unfiltered Buddelship beer at Bar Oorlam, five house beers with Neapolitan pizza at ÜberQuell, facing the harbour, the Amerikanischer Traum IPA at Landgang, and the whole Ratsherrn range in the Schanze.',
 de:'Es gibt unfiltriertes Buddelship in der Bar Oorlam, fünf Hausbiere mit neapolitanischer Pizza bei ÜberQuell mit Blick auf den Hafen, das IPA Amerikanischer Traum bei Landgang und das ganze Ratsherrn-Sortiment in der Schanze.'},
koe:{pt:'Tem as hazy pale ales e a New England IPA da Lieber Waldi, a Kölsch não filtrada Helios e a Pink Panther com hibisco da Braustelle, 14 torneiras que mudam sempre no Craftbeer Corner e outras 30 no Tipsy Monk.',
 en:'There’s hazy pale ale and New England IPA from Lieber Waldi, the unfiltered Helios Kölsch and hibiscus-pink Pink Panther at Braustelle, 14 ever-changing taps at Craftbeer Corner, and 30 more at Tipsy Monk.',
 de:'Es gibt Hazy Pale Ales und New England IPA von Lieber Waldi, das unfiltrierte Helios Kölsch und den Pink Panther mit Hibiskus in der Braustelle, 14 ständig wechselnde Hähne im Craftbeer Corner und 30 weitere im Tipsy Monk.'},
dus:{pt:'Tem as cervejas orgânicas da Strandhase, a ALTfred e a Czech Mate que só saem das torneiras do Hitchcoq, 12 torneiras rotativas no Holy Craft Beer Bar e mais de 400 rótulos na BrauArt.',
 en:'There’s organic beer from Strandhase, ALTfred and Czech Mate, poured only at Hitchcoq, 12 rotating taps at Holy Craft Beer Bar, and more than 400 labels at BrauArt.',
 de:'Es gibt Biobiere von Strandhase, ALTfred und Czech Mate, die nur im Hitchcoq aus dem Hahn kommen, 12 wechselnde Hähne in der Holy Craft Beer Bar und über 400 Sorten bei BrauArt.'},
dui:{pt:'Tem 209 cervejas de 34 estilos na Bierbude Duisburg, loja e bar ao mesmo tempo, e 38 chopes no Finkenkrug, o bar de estudantes que existe desde 1975.',
 en:'There are 209 beers in 34 styles at Bierbude Duisburg, a shop and bar in one, and 38 beers on draught at Finkenkrug, the student pub that has been pouring since 1975.',
 de:'Es gibt 209 Biere aus 34 Stilen in der Bierbude Duisburg, Laden und Bar in einem, und 38 Fassbiere im Finkenkrug, der Studentenkneipe seit 1975.'},
lon:{pt:'Tem as sazonais da Cloudwater em 20 torneiras, as pale ales e stouts da The Kernel frescas da fábrica, as cervejas da Pressure Drop servidas ao lado de onde são feitas e as da Howling Hops direto dos tanques.',
 en:'There are Cloudwater’s seasonals on 20 taps, The Kernel’s pale ales and stouts fresh from the brewery, Pressure Drop poured right where it’s made, and Howling Hops straight from the tanks.',
 de:'Es gibt Saisonbiere von Cloudwater an 20 Hähnen, Pale Ales und Stouts von The Kernel frisch aus der Brauerei, Pressure Drop direkt dort, wo es gebraut wird, und Howling Hops direkt aus den Tanks.'},
ams:{pt:'Tem a IPA Katzwijm e a tripel Kielzog da Homeland, a tripel Zatte da Brouwerij ’t IJ ao lado do moinho, a brut IPA Fizzy Frog da Two Chefs e a pale ale Mama da Oedipus.',
 en:'There’s the Katzwijm IPA and Kielzog Tripel at Homeland, the Zatte tripel at Brouwerij ’t IJ next to the windmill, the Fizzy Frog brut IPA from Two Chefs, and the Mama pale ale at Oedipus.',
 de:'Es gibt das Katzwijm IPA und das Kielzog Tripel bei Homeland, das Zatte Tripel bei der Brouwerij ’t IJ neben der Windmühle, das Brut IPA Fizzy Frog von Two Chefs und das Pale Ale Mama bei Oedipus.'},
poa:{pt:'Tem o chope self-service com música ao vivo da Fora da Lei, as IPAs feitas ali mesmo na Levedura, as cervejas da casa do Hidden BrewPub, na zona sul, e os mais de dez rótulos da Steilen Berg, de Weiss a Strong Ale.',
 en:'There’s self-serve draught beer and live music at Fora da Lei, IPAs brewed on the spot at Levedura, house beers at Hidden BrewPub in the south zone, and more than ten labels at Steilen Berg, from Weiss to Strong Ale.',
 de:'Es gibt Fassbier zum Selbstzapfen und Livemusik bei Fora da Lei, vor Ort gebraute IPAs bei Levedura, Hausbiere im Hidden BrewPub in der Südzone und über zehn Sorten bei Steilen Berg, von Weiss bis Strong Ale.'},
sao:{pt:'Tem as lupuladas da Croma, feitas e enlatadas no mesmo prédio, as hazy IPAs e stouts da Dogma, as juicy IPAs da Trilha e cerca de 15 torneiras da carioca Hocus Pocus.',
 en:'There are Croma’s hoppy beers, brewed and canned in the same building, hazy IPAs and stouts from Dogma, juicy IPAs from Trilha, and about 15 taps from Rio’s Hocus Pocus.',
 de:'Es gibt die hopfigen Biere von Croma, im selben Gebäude gebraut und abgefüllt, Hazy IPAs und Stouts von Dogma, Juicy IPAs von Trilha und rund 15 Hähne von Hocus Pocus aus Rio.'},
cps:{pt:'Tem as New England IPAs, sours e imperial stouts da Tábuas, a barley wine Terminus da Daoravida, envelhecida em barril, as experimentais da Cervejaria Campinas e as dez torneiras da Landel, a mais antiga em atividade na cidade.',
 en:'There are New England IPAs, sours and imperial stouts at Tábuas, Daoravida’s barrel-aged Terminus barley wine, experimental releases from Cervejaria Campinas, and ten taps at Landel, the city’s oldest working brewery.',
 de:'Es gibt New England IPAs, Sours und Imperial Stouts bei Tábuas, den fassgereiften Barley Wine Terminus von Daoravida, Experimentelles von der Cervejaria Campinas und zehn Hähne bei Landel, der ältesten aktiven Brauerei der Stadt.'},
bue:{pt:'Tem as NEIPAs, sours e saisons da Strange Brewing, feitas no próprio prédio, as envelhecidas em barril da DaLí, as premiadas da Charlone numa casa de cem anos e as da Baum, que vem de Mar del Plata.',
 en:'There are NEIPAs, sours and saisons brewed in the building at Strange Brewing, barrel-aged beers at DaLí, award-winners at Charlone in a hundred-year-old house, and Baum, all the way from Mar del Plata.',
 de:'Es gibt NEIPAs, Sours und Saisons, im Haus gebraut bei Strange Brewing, Fassgereiftes bei DaLí, Preisgekröntes bei Charlone in einem hundert Jahre alten Haus und Baum aus Mar del Plata.'},
dub:{pt:'Tem Whiplash fresca no Fidelity e no The Big Romance, doze torneiras da Rascals ao lado de onde a cerveja é feita, as IPAs e lagers da Third Barrel no The Christchurch e as cervejas que a Urban Brewing faz nas antigas docas.',
 en:'There’s fresh Whiplash at Fidelity and The Big Romance, twelve taps of Rascals right next to where it’s brewed, Third Barrel’s IPAs and lagers at The Christchurch, and the beers Urban Brewing makes in the old docks.',
 de:'Es gibt frisches Whiplash bei Fidelity und The Big Romance, zwölf Hähne mit Rascals direkt neben der Brauerei, IPAs und Lager von Third Barrel bei The Christchurch und die Biere, die Urban Brewing in den alten Docks braut.'},
bru:{pt:'Tem lambic e gueuze na Cantillon, que faz cerveja em Anderlecht desde 1900, a Taras Boulba e a Zinnebir da Brasserie de la Senne no Zennebar, as IPAs e sours da La Source direto do tanque e as IPAs da Brasserie Surréaliste num antigo armazém de bananas.',
 en:'There’s lambic and gueuze at Cantillon, brewing in Anderlecht since 1900, Taras Boulba and Zinnebir from Brasserie de la Senne at Zennebar, La Source’s IPAs and sours straight from the tank, and Brasserie Surréaliste’s IPAs in an old banana warehouse.',
 de:'Es gibt Lambic und Geuze bei Cantillon, das seit 1900 in Anderlecht braut, Taras Boulba und Zinnebir der Brasserie de la Senne im Zennebar, IPAs und Sours von La Source direkt aus dem Tank und die IPAs der Brasserie Surréaliste in einem alten Bananenlager.'},
prg:{pt:'Tem as lagers da Břevnov, feitas num mosteiro fundado em 993, a cerveja de trigo premiada da Bašta, a Raptor IPA da Matuška no Automat e as lagers da Dva kohouti, servidas ao lado dos tanques em Karlín.',
 en:'There are Břevnov’s lagers, brewed at a monastery founded in 993, Bašta’s award-winning wheat beer, Matuška’s Raptor IPA at Automat, and the lagers at Dva kohouti, poured next to the tanks in Karlín.',
 de:'Es gibt die Lagerbiere von Břevnov, gebraut in einem Kloster aus dem Jahr 993, das prämierte Weizen von Bašta, das Raptor IPA von Matuška im Automat und die Lagerbiere von Dva kohouti, gezapft neben den Tanks in Karlín.'},
muc:{pt:'Tem as cervejas da Giesinger, que começou numa garagem, a Top Notch da BrewsLi, feita ali mesmo no bairro de Au, as hazy IPAs da Higgins e umas 40 torneiras na Tap House.',
 en:'There are the beers from Giesinger, which started in a garage, BrewsLi’s Top Notch, brewed on the spot in the Au, hazy IPAs at Higgins and around 40 taps at Tap House.',
 de:'Es gibt die Biere von Giesinger, das in einer Garage anfing, das Top Notch von BrewsLi, direkt in der Au gebraut, Hazy IPAs bei Higgins und rund 40 Hähne im Tap House.'},
cph:{pt:'Tem o primeiro bar da Mikkeller, as 61 torneiras da Taphouse, as cervejas da To Øl na BRUS, numa antiga fundição, e as lagers e IPAs da ÅBEN no bairro dos frigoríficos.',
 en:'There’s the very first Mikkeller bar, 61 taps at Taphouse, To Øl’s beers at BRUS, in an old iron foundry, and lagers and IPAs from ÅBEN in the Meatpacking District.',
 de:'Es gibt die allererste Mikkeller-Bar, 61 Hähne im Taphouse, die Biere von To Øl im BRUS, in einer alten Eisengießerei, und Lager und IPAs von ÅBEN im Fleischerviertel.'},
vie:{pt:'Tem as 12 torneiras da AmmutsØn, que vão mudando, as cervejas da Beaver, feitas ali mesmo no 9º distrito, a 1516, um dos primeiros brewpubs a ir além dos estilos clássicos, e umas 1.500 cervejas na BeerLovers.',
 en:'There are 12 rotating taps at AmmutsØn, Beaver’s beers, brewed on the spot in the 9th district, 1516, one of the first brewpubs to go beyond the classic styles, and around 1,500 beers at BeerLovers.',
 de:'Es gibt 12 wechselnde Hähne im AmmutsØn, die Biere von Beaver, direkt im 9. Bezirk gebraut, das 1516, einen der ersten Brewpubs jenseits der klassischen Stile, und rund 1.500 Biere bei BeerLovers.'},
par:{pt:'Tem as 16 torneiras da Fauve, ligadas direto nos tanques, a Paname, com terraço na beira do canal, o Hoppy Corner, pertinho da rue Montorgueil, e o O’Neil, que faz a própria cerveja em Saint-Germain desde 1991.',
 en:'There are 16 taps at Fauve, straight from the tanks, Paname with its terrace on the canal, Hoppy Corner, just off rue Montorgueil, and O’Neil, which has brewed its own beer in Saint-Germain since 1991.',
 de:'Es gibt 16 Hähne bei Fauve, direkt aus den Tanks, Paname mit seiner Terrasse am Kanal, das Hoppy Corner gleich bei der Rue Montorgueil und das O’Neil, das in Saint-Germain seit 1991 selbst braut.'},
mad:{pt:'Tem a Fábrica Excepcional, que faz cerveja no meio de Malasaña desde 2012, a Oso Brew na Cava Baja, a rua das tapas, as pizzas da Brew Wild com as cervejas da La Quince e as 200 garrafas do Oldenburg, em Chamberí.',
 en:'There’s Fábrica Excepcional, brewing in the middle of Malasaña since 2012, Oso Brew on Cava Baja, the tapas street, pizza at Brew Wild with beers from La Quince, and about 200 bottles at Oldenburg in Chamberí.',
 de:'Es gibt die Fábrica Excepcional, die seit 2012 mitten in Malasaña braut, Oso Brew in der Tapas-Straße Cava Baja, Pizza bei Brew Wild mit Bieren von La Quince und rund 200 Flaschen im Oldenburg in Chamberí.'},
lis:{pt:'Marvila é o bairro das cervejarias: Dois Corvos, Musa e Fermentage ficam pertinho uma da outra. Tem também a Quimera, dentro de um túnel de 1740, e as mais de 300 garrafas e latas do Outro Lado, em Alfama.',
 en:'Marvila is the brewery district, with Dois Corvos, Musa and Fermentage close to each other. There’s also Quimera, inside a tunnel from 1740, and more than 300 bottles and cans at Outro Lado in Alfama.',
 de:'Marvila ist das Brauereiviertel: Dois Corvos, Musa und Fermentage liegen nah beieinander. Dazu kommen Quimera in einem Tunnel von 1740 und mehr als 300 Flaschen und Dosen im Outro Lado in der Alfama.'},
rom:{pt:'Tem o Ma Che Siete Venuti a Fà, com 16 torneiras em Trastevere desde 2001, o Open Baladin, com 40 pertinho do Campo de’ Fiori, a Jungle Juice, ao lado do aqueduto do Mandrione, e a L’Oasi della Birra, em Testaccio.',
 en:'There’s Ma Che Siete Venuti a Fà, with 16 taps in Trastevere since 2001, Open Baladin, with 40 near Campo de’ Fiori, Jungle Juice, next to the Mandrione aqueduct, and L’Oasi della Birra in Testaccio.',
 de:'Es gibt das Ma Che Siete Venuti a Fà mit 16 Hähnen in Trastevere seit 2001, das Open Baladin mit 40 nahe dem Campo de’ Fiori, Jungle Juice neben dem Aquädukt am Mandrione und L’Oasi della Birra in Testaccio.'}
};
const L={
pt:{html:'pt-BR',name:'Português',h1:'Cerveja artesanal em {c}',title:'Cerveja artesanal em {c}: {n} lugares para conhecer | wegbier',
  desc:'Explore {c} através da cerveja: {n} lugares com a nossa curadoria, bairro por bairro, para quem está de visita e para quem mora na cidade.',
  we:'<b>Dos pontos turísticos você já ouviu falar. Das cervejarias, a gente te conta.</b></p>\n<p class="we">A gente junta tudo na mesma rota, e você vai descobrir ruas em que não entraria sem a gente.</p>\n<p class="we">Isso é <b>wegbier</b>: um jeito novo de explorar a cidade através de lugares de cerveja craft. A curadoria é nossa.',cities:'Cidades',resp:'Beba com moderação.',
  count:'Em {c} são {n} bares, cervejarias e lojas.',two:'Em {c} são {n} endereços.',open:'Começar a explorar',see:'Explorar {c}',
  endH:'Monte a sua rota',end:'Veja o que está aberto agora, escolha as paradas e siga do seu jeito: a pé, de bicicleta ou de transporte público, passando pelo que vale a pena ver. É grátis e não precisa de cadastro.',plan:'Montar minha rota',
  checked:'Informações conferidas em dezembro de 2026. Beba com moderação e nunca dirija depois de beber.',all:'Todas as cidades',
  hubT:'Cerveja artesanal cidade por cidade | wegbier',hubH:'Cerveja artesanal, cidade por cidade',hubD:'Bares, taprooms, cervejarias e lojas de cerveja artesanal em 22 cidades. A curadoria é nossa.',places:'lugares',
  cat:{bar:'Bar',brewpub:'Cervejaria com bar',taproom:'Taproom',fabrica:'Cervejaria',shop:'Loja de cervejas'}},
en:{html:'en',name:'English',h1:'Craft beer in {c}',title:'Craft beer in {c}: {n} places to try | wegbier',
  desc:'Explore {c} through beer: {n} hand-picked places, neighbourhood by neighbourhood, for visitors and for locals.',
  we:'<b>You’ve heard about the sights. Let us tell you about the beer spots.</b></p>\n<p class="we">We put it all on one route, and you’ll discover streets you’d never have turned into without us.</p>\n<p class="we">That’s <b>wegbier</b>: a new way to explore the city through its craft beer spots. All hand-picked.',cities:'Cities',resp:'Taste, don’t chase.',
  count:'In {c} that’s {n} bars, breweries and shops.',two:'In {c} that’s {n} addresses.',open:'Start exploring',see:'Explore {c}',
  endH:'Plan your crawl',end:'See what’s open now, pick your stops and go your way: on foot, by bike or by public transport, past the sights worth seeing. It’s free and there’s no sign-up.',plan:'Plan my crawl',
  checked:'Checked in December 2026. Taste, don’t chase, and never drink and drive.',all:'All cities',
  hubT:'Craft beer, city by city | wegbier',hubH:'Craft beer, city by city',hubD:'Hand-picked craft beer bars, taprooms, breweries and bottle shops in 22 cities.',places:'places',
  cat:{bar:'Bar',brewpub:'Brewpub',taproom:'Taproom',fabrica:'Brewery',shop:'Bottle shop'}},
de:{html:'de',name:'Deutsch',h1:'Craft Beer in {c}',title:'Craft Beer in {c}: {n} Orte zum Entdecken | wegbier',
  desc:'Entdecke {c} durch Bier: {n} handverlesene Orte, Viertel für Viertel, für Gäste und für alle, die hier wohnen.',
  we:'<b>Von den Sehenswürdigkeiten hast du schon gehört. Von den guten Bieradressen erzählen wir dir.</b></p>\n<p class="we">Wir packen alles in eine Route, und du entdeckst Straßen, in die du ohne uns nie eingebogen wärst.</p>\n<p class="we">Das ist <b>wegbier</b>: eine neue Art, die Stadt über ihre Craft-Beer-Adressen kennenzulernen. Alle handverlesen.',cities:'Städte',resp:'Genießen statt kippen.',
  count:'In {c} sind es {n} Bars, Brauereien und Läden.',two:'In {c} sind es {n} Adressen.',open:'Stadt entdecken',see:'{c} entdecken',
  endH:'Plane deine Tour',end:'Schau, was gerade offen hat, wähl deine Stopps und zieh los, wie du magst: zu Fuß, mit dem Rad oder mit Bus und Bahn, vorbei an allem, was sehenswert ist. Kostenlos und ohne Anmeldung.',plan:'Meine Tour planen',
  checked:'Geprüft im Dezember 2026. Genießen statt kippen, und nie nach dem Trinken fahren.',all:'Alle Städte',
  hubT:'Craft Beer, Stadt für Stadt | wegbier',hubH:'Craft Beer, Stadt für Stadt',hubD:'Handverlesene Craft-Beer-Bars, Taprooms, Brauereien und Bierläden in 22 Städten.',places:'Orte',
  cat:{bar:'Bar',brewpub:'Brauerei mit Bar',taproom:'Taproom',fabrica:'Brauerei',shop:'Bierladen'}}};
const fill=(s,v)=>s.replace(/\{(\w+)\}/g,(m,k)=>v[k]);
const e=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const CSS=`:root{--board:#2B2927;--ink:#EDE6DA;--mut:#B5AEA6;--line:#3A3735;--dots:#5A5653;--amber:#D98A2B;--rosa:#E3A7A1;--mono:'Chivo Mono',ui-monospace,monospace}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:var(--board);color:var(--ink);font:17px/1.5 Chivo,system-ui,sans-serif;overflow-wrap:break-word}
a{color:inherit}.dot{color:var(--rosa)}
.wrap{max-width:1080px;margin:0 auto;padding:0 20px}
.bar{border-bottom:1px solid var(--line)}.bar .wrap{display:flex;align-items:center;justify-content:space-between;height:64px}
.logo{font-weight:900;font-size:26px;letter-spacing:-.045em;text-decoration:none}
.bar .wrap>a:last-child{font-weight:800;font-size:15px;padding:11px 0;text-underline-offset:4px}
.top{padding:56px 0 64px}
h1{font-size:clamp(36px,8vw,50px);font-weight:900;letter-spacing:-.045em;line-height:1;margin:0 0 22px;max-width:16ch}
.top p{max-width:58ch;margin:0 0 24px;color:var(--mut)}.top .we{color:var(--ink);font-size:20px;line-height:1.45;margin-bottom:12px}.we b{font-weight:900}.we+p:not(.we){margin-top:24px}
.top .resp{font-size:15px;margin:14px 0 0}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:0 24px;border-radius:3px;background:var(--amber);color:var(--board);font-weight:800;font-size:16px;text-decoration:none}
.btn.out{background:none;color:var(--ink);border:1.5px solid var(--ink)}
section{padding:0 0 48px}
.label{display:flex;justify-content:space-between;gap:16px;margin:0;padding-bottom:8px;border-bottom:1.5px solid var(--rosa);font:500 12px/1.5 var(--mono);letter-spacing:.12em;text-transform:uppercase}.label span{color:var(--mut)}
article{display:grid;grid-template-columns:30px minmax(0,1fr) minmax(0,1.5fr);column-gap:0;border-bottom:1px solid var(--line);padding:16px 0}
.n{font:500 12px/26px var(--mono);color:var(--rosa)}
h3{font-size:20px;font-weight:900;letter-spacing:-.02em;line-height:26px;margin:0}h3 a{text-decoration-color:var(--dots);text-underline-offset:4px;text-decoration-thickness:1.5px}h3 a:hover{text-decoration-color:var(--ink)}
.m{font:12px/1.5 var(--mono);letter-spacing:.06em;text-transform:uppercase;color:var(--mut);margin:4px 0 0}
.t{margin:0;padding-left:32px;color:var(--ink)}
.end{padding:16px 0 64px}.end h2{font-size:32px;font-weight:900;letter-spacing:-.04em;line-height:1.05;margin:0}.end p{max-width:56ch;color:var(--mut);margin:12px 0 24px}
.cl{list-style:none;margin:0 0 64px;padding:0}.cl li{border-bottom:1px solid var(--line)}
.cl a{display:flex;align-items:baseline;gap:8px;padding:14px 0;text-decoration:none;font-size:20px;font-weight:900;letter-spacing:-.02em}.cl a:hover{background:#332F2D}
.cl i{flex:1;min-width:12px;border-bottom:1.5px dotted var(--dots)}.cl span{font:500 12px var(--mono);letter-spacing:0;white-space:nowrap}
footer{border-top:1px solid var(--line);padding:22px 0 40px;font-size:15px;color:var(--mut)}footer nav{display:flex;flex-wrap:wrap;gap:4px 22px;margin-top:8px}footer nav a{padding:11px 0}
:focus-visible{outline:2px solid var(--rosa);outline-offset:2px}
@media(max-width:760px){.top{padding:36px 0 48px}article{grid-template-columns:30px minmax(0,1fr)}.t{grid-column:2;padding:8px 0 0}.btn{width:100%}}`;
function page({l,title,desc,url,alts,up,ld,open,body}){const t=L[l];return`<!DOCTYPE html>
<!-- made by tools/pages.js, do not edit by hand -->
<html lang="${t.html}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${e(title)}</title>
<meta name="description" content="${e(desc)}">
<link rel="canonical" href="${SITE+url}">
${LANGS.map(k=>`<link rel="alternate" hreflang="${L[k].html}" href="${SITE+alts[k]}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${SITE+alts.en}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="wegbier">
<meta property="og:title" content="${e(title.replace(' | wegbier',''))}">
<meta property="og:description" content="${e(desc)}">
<meta property="og:image" content="${SITE}img/og.jpg">
<meta property="og:url" content="${SITE+url}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#2B2927">
<link rel="icon" type="image/png" href="${up}img/icon-192.png">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Chivo:wght@400;800;900&family=Chivo+Mono:wght@400;500&display=swap" rel="stylesheet">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g,'\\u003c')}</script>
<style>
${CSS}
</style>
</head>
<body>
<div class="bar"><div class="wrap"><a class="logo" href="${up}">wegbier<span class="dot">.</span></a><a href="${open}">${t.open}</a></div></div>
<main class="wrap">
${body}
</main>
<footer><div class="wrap">${t.checked}<nav>${alts.city?`<a href="../">${t.all}</a>`:''}${LANGS.filter(k=>k!==l).map(k=>`<a href="${up+alts[k]}" lang="${L[k].html}" hreflang="${L[k].html}">${L[k].name}</a>`).join('')}</nav></div></footer>
<!-- visitor stats: GoatCounter, no cookies -->
<script data-goatcounter="https://wegbier.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>
</body>
</html>
`}
const write=(f,s)=>{f=path.join(OUT,f);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,s)};
const ids=Object.keys(data('bcn').CITIES),urls=[],sum={};
for(const l of LANGS){
  const t=L[l],ui=l==='en'?{}:dict(l),cities=[];
  for(const c of ids){
    if(!INTRO[c]||!SLUG[c])throw new Error('new city '+c+': add INTRO and SLUG in tools/pages.js');
    const x=data(c),C=x.CITIES[c],vs=x.VENUES,d=l==='en'?null:dict(l+'-'+c),name=(NAME[c]||{})[l]||ui[C.name]||C.name,n=vs.length;
    /* same numbers as the app: counted from the city's centre point */
    const z=C.zero,far=v=>((v.lat-z[0])*111.32)**2+((v.lng-z[1])*111.32*Math.cos(z[0]*Math.PI/180))**2,num={};
    vs.slice().sort((a,b)=>far(a)-far(b)||a.n-b.n).forEach((v,i)=>num[v.n]=i+1);
    const text=s=>{if(!d)return s;if(!(s in d))throw new Error(l+' '+c+' has no translation: '+s);return d[s]};
    const url=l+'/'+slug(c,l)+'/',alts={city:1};LANGS.forEach(k=>alts[k]=k+'/'+slug(c,k)+'/');
    const app='../../?city='+c+'&amp;lang='+l,v0={c:name,n};
    const by={};vs.sort((a,b)=>num[a.n]-num[b.n]).forEach(v=>(by[v.hood]=by[v.hood]||[]).push(v));const hoods=Object.entries(by).sort((a,b)=>b[1].length-a[1].length);
    const ld={'@context':'https://schema.org','@type':'ItemList',name:fill(t.h1,v0),url:SITE+url,numberOfItems:n,itemListElement:hoods.flatMap(q=>q[1]).map((v,i)=>({'@type':'ListItem',position:i+1,item:{'@type':v.cat==='shop'?'LiquorStore':v.cat==='bar'?'BarOrPub':'Brewery',name:v.name,address:{'@type':'PostalAddress',streetAddress:v.addr,addressLocality:C.name,addressCountry:C.cc.toUpperCase()},geo:{'@type':'GeoCoordinates',latitude:v.lat,longitude:v.lng}}}))};
    write(url+'index.html',page({l,title:fill(t.title,v0),desc:fill(t.desc,v0),url,alts,up:'../../',ld,open:app+'&amp;go=1',body:`<div class="top"><h1>${e(fill(t.h1,v0))}<span class="dot">.</span></h1>
<p class="we">${t.we}</p>
<p>${e(fill(n<5?t.two:t.count,v0))} ${e(INTRO[c][l])}</p>
<a class="btn" href="${app}&amp;go=1">${e(fill(t.see,v0))}</a><p class="resp">${t.resp}</p></div>
${hoods.map(([q,ps])=>`<section><h2 class="label">${e(q)}<span>${ps.length}</span></h2>
${ps.map(v=>`<article><span class="n">${String(num[v.n]).padStart(2,'0')}</span><div><h3><a href="${app}&amp;place=${v.n}">${e(v.name)}</a></h3><p class="m">${t.cat[v.cat]} · ${e(v.addr)}</p></div><p class="t">${e(text(x.SUM[v.n]||v.note))}</p></article>`).join('\n')}
</section>`).join('\n')}
<div class="end"><h2>${t.endH}</h2><p>${t.end}</p><a class="btn out" href="${app}&amp;go=1">${t.plan}</a></div>`}));
    urls.push([url,alts]);cities.push([name,slug(c,l),n]);sum[c]=n;
  }
  const alts={pt:'pt/',en:'en/',de:'de/'};
  write(l+'/index.html',page({l,title:t.hubT,desc:t.hubD.replace('12',ids.length),url:l+'/',alts,up:'../',open:'../?lang='+l,
    ld:{'@context':'https://schema.org','@type':'WebSite',name:'wegbier',url:SITE,inLanguage:LANGS.map(k=>L[k].html),description:t.hubD.replace('12',ids.length)},
    body:`<div class="top"><h1>${t.hubH}<span class="dot">.</span></h1><p class="we">${t.we}</p><p class="resp">${t.resp}</p></div>
<h2 class="label">${t.cities}<span>${ids.length}</span></h2>
<ul class="cl">${cities.map(([a,b,n])=>`<li><a href="${b}/">${e(a)}<i></i><span>${n} ${t.places}</span></a></li>`).join('')}</ul>`}));
  urls.push([l+'/',alts]);
}
const alt=a=>LANGS.map(k=>`<xhtml:link rel="alternate" hreflang="${L[k].html}" href="${SITE+a[k]}"/>`).join('');
write('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
<url><loc>${SITE}</loc></url>
<url><loc>${SITE}about/</loc></url>
${urls.map(([u,a])=>`<url><loc>${SITE+u}</loc>${alt(a)}</url>`).join('\n')}
</urlset>
`);
write('robots.txt','User-agent: *\nAllow: /\n\nSitemap: '+SITE+'sitemap.xml\n');
console.log(urls.length+' pages',JSON.stringify(sum),Object.values(sum).reduce((a,b)=>a+b));
