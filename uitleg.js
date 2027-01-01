// speluitleg in eigen woorden; past zich aan elk scherm aan
const UITLEG={
kok:['Keer op Keer',[
['Doel','Kruis vakjes aan en maak kolommen en kleuren vol. De meeste punten wint.'],
['Gooien',['De actieve speler gooit 3 kleurstenen en 3 cijferstenen.','Die kiest eerst één kleur en één cijfer. De anderen kiezen uit de vier overgebleven stenen.','De eerste 3 worpen kiest iedereen uit alle zes.','Passen mag altijd. Past de actieve speler, dan mogen de anderen uit alle zes kiezen.']],
['Aankruisen',['Kruis precies zoveel vakjes aan als het cijfer, in de gekozen kleur.','De nieuwe kruisjes zitten aan elkaar (schuin telt niet) en in één kleurblok.','Minstens één ervan ligt in kolom H of naast een eerder kruisje. Je begint dus in kolom H.','Nooit meer dan 5 vakjes per worp.']],
['Jokers',['Zwart kruis: kies zelf een kleur. Vraagteken: kies zelf een cijfer van 1 t/m 5.','Elke joker kost één uitroepteken. Zijn ze op, dan kun je geen joker meer kiezen.']],
['Punten',['Volle kolom: de eerste krijgt het bovenste getal, latere spelers het onderste.','Alle vakjes van een kleur: de eerste krijgt 5 punten, latere spelers 3.','Elk uitroepteken dat over is: 1 punt.','Elke ster die niet is aangekruist: 2 minpunten.']],
['Einde','Zodra iemand 2 kleuren vol heeft, maakt iedereen de worp af. Bij gelijke stand wint wie de meeste uitroeptekens over heeft.'],
['Alleen spelen','Je gooit 2 kleurstenen en 2 cijferstenen, 30 worpen lang.']]],
kids:['Keer op Keer Kids',[
['Doel','Voer de dieren in hun verblijven en maak kolommen en diersoorten vol.'],
['Gooien',['De speler aan de beurt gooit 3 kleurstenen en kiest er eerst één.','De anderen kiezen daarna uit de twee overgebleven stenen.']],
['Aankruisen',['Je kruist altijd een heel verblijf aan (1 t/m 4 vakjes) in de gekozen kleur.','Het verblijf heeft een ster, of grenst met een zijde aan een verblijf dat je al hebt.','Kun je met geen enkele steen iets, dan sla je de worp over.']],
['Paars en de kameleon',['Bij paars kruis je een uitroepteken aan.','Bij elk tweede uitroepteken komt de kameleon: kies direct een verblijf in een kleur naar keuze (met ster of aansluitend).']],
['Punten',['Volle kolom: omcirkel de emmers eronder. De eerste omcirkelt ook de bezoeker erboven.','Alle vakjes van één diersoort: omcirkel de twee voervakjes.','Elke cirkel is 1 punt.']],
['Einde','Zodra iemand 2 diersoorten vol heeft, is het spel na die worp afgelopen. Bij gelijke stand wint ieder met het hoogste aantal.']]],
clever:['Clever',[
['Doel','Vul vijf kleurgebieden slim in en verzamel bonussen en vossen.'],
['Rondes','6 rondes met 1 of 2 spelers, 5 met 3 spelers, 4 met 4 spelers. Ronde 1 en 3 geven een herworp, ronde 2 een +1-actie, ronde 4 een gratis kruis of een 6.'],
['Jouw beurt',['Je gooit tot 3 keer en kiest na elke worp één steen, die je direct invult.','Alle stenen met een lagere waarde gaan naar het zilveren dienblad.','Past geen enkele steen, dan vul je die worp niets in.']],
['Dienblad','Daarna kiest elke andere speler één steen van het dienblad. Overslaan mag niet; past daar niets, dan neem je een steen van de actieve speler.'],
['De kleuren',['Wit is een joker en mag voor elke kleur.','Geel: kruis een vak met hetzelfde getal aan.','Blauw: tel blauw en wit op en kruis die som aan.','Groen: van links naar rechts; de worp is minstens zo hoog als het vak vraagt.','Oranje: van links naar rechts; schrijf de waarde op (×2 of ×3 op speciale vakken).','Paars: van links naar rechts; steeds hoger dan de vorige, na een 6 mag alles.']],
['Bonussen en acties',['Een bonus gebruik je direct en kan weer een nieuwe bonus opleveren.','Herworp: alleen de actieve speler, gooit alle geworpen stenen opnieuw.','+1: aan het einde van je beurt een extra steen kiezen, elke steen hooguit één keer.','Na de laatste ronde mag je overgebleven +1-acties nog gebruiken.']],
['Punten',['Geel: punten per volle kolom. Blauw en groen: meer vakken is meer punten.','Oranje en paars: tel de getallen op.','Elke vos is zoveel waard als je laagste kleur.','Bij gelijke stand wint de hoogste score in één kleur.']]]]};
UITLEG.qwixx=['Qwixx',[
['Doel','Zet zoveel mogelijk kruisjes in de vier kleurrijen. Meer kruisjes in een rij is veel meer punten.'],
['Van links naar rechts',['Je mag getallen overslaan, maar daarna niet meer terug.','Rood en geel lopen van 2 naar 12, groen en blauw van 12 naar 2.']],
['Een beurt',['De speler aan de beurt gooit 2 witte en 4 gekleurde stenen.','Actie 1: iedereen mag de som van de twee witte stenen in één kleur aankruisen.','Actie 2: alleen de gooier mag één witte + één gekleurde steen aankruisen, in die kleur.','Zet de gooier in beide acties niets, dan is het een mislukte worp: 5 minpunten.']],
['Rij sluiten',['Het meest rechtse getal mag pas als je al 5 kruisjes in die rij hebt.','Je krijgt dan ook het slot als kruisje. De rij gaat voor iedereen dicht en die dobbelsteen doet niet meer mee.']],
['Einde','Meteen als twee rijen gesloten zijn, of als iemand 4 mislukte worpen heeft.'],
['Punten','1, 3, 6, 10, 15, 21, 28, 36, 45, 55, 66, 78 … bij 1, 2, 3 en meer kruisjes per rij.']]];
// extra regels per versie
const VARIANT={
big:['Big Points',['Tussen rood/geel en groen/blauw liggen tweekleurige bonusvelden.','Een bonusveld mag als je het getal ernaast al in een eerdere beurt hebt aangekruist en dat getal opnieuw wordt gegooid (met wit samen, of als gooier met wit + die kleur).','Ook bonusvelden gaan van links naar rechts. Ze tellen mee voor beide kleuren (maximaal 15 per kleur).','Ze tellen niet mee om een rij te mogen sluiten.']],
bonusA:['Bonus variant A',['Kruis je een omkaderd getal aan, dan kruis je ook het volgende vakje van het bonusspoor aan.','Daarna krijg je verplicht een kruisje in het eerste vrije vak van die kleur. Zo ontstaan kettingreacties.','Sluit een kleur, dan vervallen de vakjes van die kleur op ieders bonusspoor.']],
bonusB:['Bonus variant B',['Er zijn 5 soorten bonusvakken, van elk twee. Heb je beide van een soort, dan krijg je de bonus.','Rondje: 2 kruisjes in je kortste rij. Ruit: 1 kruisje in elke rij.','Vierkant: dubbele punten voor je kortste rij. Achthoek: 13 punten. Kartel: mislukte worpen kosten niets.']]};
UITLEG.junior=['Clever Junior',[
['Doel','Verzamel de meeste regenboogsterren.'],
['Een beurt',['De speler aan de beurt gooit 5 stenen en kiest één achtergrondkleur.','Daarmee gebruikt hij stenen van die kleur plus jokers, en kruist in dat kleurvak aan. Past er niets, dan gooit hij opnieuw.','Daarna kiezen de anderen één kleur uit de stenen die niet gebruikt zijn.']],
['Aankruisen',['Ballonnen en kaarsen: van links naar rechts, niets overslaan. Een wagon met 2 of 3 kaarsen vraagt evenveel kaarsstenen tegelijk.','Cadeautjes: vrije keuze.','Zoetigheid: per rij van links naar rechts, altijd 2 dezelfde tegelijk.']],
['Joker','Kleur en plaatje kies je zelf. Per beurt toch maar in één kleurvak.'],
['Bonuscirkels',['Een omcirkeld plaatje, of de 2e, 3e of 4e cadeaukolom vol, geeft een extra kruis in de kleur van de cirkel.','Zo’n bonuskruis vult altijd een heel vakje.']],
['Sterren','Sterren op aangekruiste plaatjes, 1 per volle rij cadeautjes en 1 voor de volle linkerkolom.'],
['Einde','Zodra iemand een kleurvak vol heeft, wordt de beurt afgemaakt. Meeste sterren wint.']]];
// uitlegfilmpjes van (of met) 999 Games
const VIDEO={kok:'0RANeMxM68o',kids:'aXjy-6Dvu7I',clever:'rO09XJU2ztE',qwixx:'92J-fjzk5RM',junior:'B2GLIt0NhN0'};
/* ---------- voorbeelden bij elke regel (eigen tekeningetjes) ---------- */
const VBK={g:'#7ab82e',y:'#f4c20d',b:'#4fa8dc',p:'#e0457b',o:'#f28a1c',r:'#c4213c',G:'#17934a',B:'#2a4f8f',w:'#f4f1ea',k:'#222',v:'#7b3fe4',n:'#9aa3a8'};
// vakje: kleur, dan tekst, dan tekens: x = stond al, + = nieuw kruisje, ! = mag niet, o = omcirkeld
const vk=s=>{const [k,t='',m='']=s.split(':');
  return `<i class="vk${m.includes('+')?' nw':''}${m.includes('!')?' nee':''}${m.includes('o')?' rond':''}${k==='w'||k==='y'?' licht':''}" style="background:${VBK[k]}">${t}${/[x+!]/.test(m)?'<u></u>':''}</i>`};
// rij(en) vakjes, rijen gescheiden door /
const rv=s=>`<span class="raster">${s.split('/').map(r=>`<span>${r.trim().split(/\s+/).map(vk).join('')}</span>`).join('')}</span>`;
// dobbelstenen: kleur:waarde, met ! = niet te gebruiken
const st=s=>`<span class="stenen">${s.split(/\s+/).map(d=>{const [k,t='',m='']=d.split(':');return `<i class="st${m?' weg':''}${k==='w'||k==='y'?' licht':''}" style="background:${VBK[k]}">${t}</i>`}).join('')}</span>`;
const ic=(k,i,m='')=>`<i class="vk plaat${m.includes('+')?' nw':''}${m.includes('!')?' nee':''}${m.includes('R')?' rondrood':m.includes('o')?' rond':''}" style="background:${VBK[k]}">${i===null?'★':Regels.EXTRA.junior.icoon(i)}${/[x+!]/.test(m)?'<u></u>':''}</i>`;
const irij=(...l)=>`<span class="raster"><span>${l.map(a=>ic(...a)).join('')}</span></span>`;
// per spel en kopje: één voorbeeld per regel
function voorbeelden(spel){ return ({
kok:{
'Doel':[['Een volle kolom van 7 vakjes levert punten op.',rv('g::x / g::x / y::x / b::x / b::x / p::x / o::x')]],
'Gooien':[
 ['Jij gooit blauw, geel, roze en 2, 4, 5.',st('b y p w:2 w:4 w:5')],
 ['Jij neemt blauw + 4. De anderen kiezen uit de rest.',st('b:×:! y p w:2 w:4:! w:5')],
 ['Bij worp 1, 2 en 3 mag iedereen ook jouw blauw en 4 nemen.',st('b y p w:2 w:4 w:5')],
 ['Sla je als actieve speler over, dan blijven alle zes stenen liggen voor de anderen.']],
'Aankruisen':[
 ['Blauw + 3: precies drie blauwe vakjes.',rv('b::+ b::+ b::+ b')+st('b w:3')],
 ['Naast elkaar mag: de vakjes raken elkaar met een zijde. Schuin (rood kader) telt niet.',rv('g::+ g::+ y y / y y g::! y')],
 ['Je eerste kruisje ligt in kolom H. Een los groepje verderop mag niet.',rv('y:H:+ y:I:+ g:J b:K:! b:L:!')],
 ['Ook al is er een blok van 6, je kruist er hooguit 5 aan.',rv('p::+ p::+ p::+ p::+ p::+ p')]],
'Jokers':[
 ['Zwart kruis + 2: jij kiest de kleur, bijvoorbeeld twee roze vakjes.',st('k:× w:2')+rv('p::+ p::+')],
 ['Blauw + vraagteken én zwart kruis + ? kost 2 uitroeptekens.',st('k:× w:?')+rv('w:!:x w:!:x w:! w:!')]],
'Punten':[
 ['Kolom A vol: de eerste krijgt 5, wie later komt 3.',rv('w:A / w:5:o / w:3')],
 ['Alle groene vakjes: eerst 5 punten, later 3.',rv('g::x g::x g::x g::x w:=5')],
 ['Nog 4 uitroeptekens over is 4 punten.',rv('w:!:x w:!:x w:!:x w:!:x w:! w:! w:! w:!')],
 ['Twee sterren niet aangekruist is −4.',rv('g:★ p:★ y:★:x')]],
'Einde':[['Anna heeft groen en geel vol: deze worp maakt iedereen nog af.',rv('g::x g::x g::x / y::x y::x y::x')]],
'Alleen spelen':[['Na worp 30 tel je je punten op.',st('b y w:1 w:4')]]},
kids:{
'Doel':[['Drie vakjes van één kleur zijn samen één verblijf.',rv('o::+ o::+ o::+')]],
'Gooien':[
 ['Jij gooit blauw, geel en groen en kiest blauw.',st('b y G')],
 ['De anderen kiezen uit geel en groen.',st('b::! y G')]],
'Aankruisen':[
 ['Een geel verblijf van 3 kruis je in zijn geheel aan, niet maar 2 vakjes.',rv('y::+ y::+ y::+ b')],
 ['Naast je blauwe verblijf mag geel. Verderop zonder ster mag niet.',rv('b::x b::x y::+ y::+ g p::! p::!')],
 ['Geen enkele steen past: je slaat de worp over.',st('b::! y::! G::!')]],
'Paars en de kameleon':[
 ['Je gooit paars en kruist een uitroepteken aan.',st('v')+rv('w:!:+ w:!')],
 ['Bij je 2e uitroepteken mag je meteen ook een roze verblijf kiezen.',rv('w:!:x w:!:+ p::+ p::+')]],
'Punten':[
 ['Jij hebt kolom 1 als eerste vol: emmer én bezoeker omcirkelen, 2 punten.',rv('w:🧍:o / g::x / y::x / b::x / w:🪣:o')],
 ['Alle vakjes van de groene diersoort: beide voervakjes, 2 punten.',rv('g::x g::x g::x w:🍎:o w:🍎:o')],
 ['3 cirkels zijn 3 punten.',rv('w::o w::o w::o w:=3')]],
'Einde':[['Groen en geel vol: de worp afmaken en tellen.',rv('g::x g::x g::x / y::x y::x y::x')]]},
clever:{
'Doel':[['Een kruis in geel kan een bonus geven, bijvoorbeeld een vos.',rv('y:3:x y:6:x y:5:+ w:🦊')]],
'Rondes':[['Met 2 spelers speel je 6 rondes. Aan het begin van ronde 1 krijg je een herworp.',rv('w:1:o w:2 w:3 w:4 w:5 w:6')]],
'Jouw beurt':[
 ['Worp 1: kies oranje 4. Daarna gooi je de rest opnieuw.',st('w:3 y:5 b:2 G:6 o:4 v:1')],
 ['Je kiest oranje 4: wit 3, blauw 2 en paars 1 gaan naar het dienblad.',st('w:3:! y:5 b:2:! G:6 o:4 v:1:!')],
 ['Niets past meer op je blad: die worp vul je niets in.']],
'Dienblad':[['Op het dienblad liggen wit 3, blauw 2 en paars 1. Jij kiest er één.',st('w:3 b:2 v:1')]],
'De kleuren':[
 ['Wit 5 mag je gebruiken als oranje 5.',st('w:5')+'→'+rv('o:5:+')],
 ['Geel 4: kruis een 4 aan.',st('y:4')+rv('y:3 y:6 y:4:+ y:2')],
 ['Blauw 3 + wit 4 = 7.',st('b:3 w:4')+rv('b:5 b:6 b:7:+ b:8')],
 ['Het vak vraagt ≥3. Met een 2 kan het niet, met een 3 of hoger wel.',rv('G:≥1:x G:≥2:x G:≥3')+st('G:2:! G:3')],
 ['Een 4 op een ×2-vak schrijf je als 8.',st('o:4')+rv('o:3 o:6 o:8 o:×2')],
 ['Na een 3 moet je hoger. Na een 6 mag alles.',rv('v:3 v:5 v:6 v:2 v::')]],
'Bonussen en acties':[
 ['Maakt je bonuskruis een gele rij vol, dan krijg je die bonus er meteen bij.',rv('y::x y::x y::+ w:★')],
 ['Slechte worp? Met een herworp gooi je de geworpen stenen nog eens.',st('y:1 b:1 G:1')+'→'+st('y:5 b:4 G:6')],
 ['Met +1 neem je na je beurt nog een steen, bijvoorbeeld paars 6.',rv('w:+1:o')+st('v:6')],
 ['Na ronde 6 heb je nog één +1: je mag hem nog gebruiken.']],
'Punten':[
 ['Een volle gele kolom levert het getal eronder op.',rv('y:3:x / y:2:x / y:1:x / w:10:o')],
 ['6 groene kruisjes zijn meer waard dan 3.',rv('G::x G::x G::x G::x G::x G::x')],
 ['Oranje 4 + 8 + 5 = 17 punten.',rv('o:4 o:8 o:5 w:=17')],
 ['2 vossen en je laagste kleur is 14: 28 punten.',rv('w:🦊 w:🦊 w:=28')],
 ['Gelijk op 180: wie de hoogste losse kleur heeft, bijvoorbeeld 66, wint.']]},
qwixx:{
'Doel':[['5 kruisjes in een rij is 15 punten, 8 kruisjes is al 36.',rv('r:2:x r:3:x r:5:x r:6:x r:8:x w:=15')]],
'Van links naar rechts':[
 ['Na de 6 mag de 4 niet meer, de 9 wel.',rv('r:2:x r:3 r:4:! r:5 r:6:x r:7 r:8 r:9:+')],
 ['Groen en blauw beginnen bij 12.',rv('G:12 G:11 G:10 G:9 G:8 / B:12 B:11 B:10 B:9 B:8')]],
'Een beurt':[
 ['Wit 3 en 4, plus rood, geel, groen en blauw.',st('w:3 w:4 r:2 y:5 G:6 B:1')],
 ['Wit samen is 7: iedereen mag één 7 aankruisen.',st('w:3 w:4')+rv('y:6 y:7:+ y:8')],
 ['Alleen de gooier: wit 4 + blauw 1 = 5 in de blauwe rij.',st('w:4 B:1')+rv('B:7 B:6 B:5:+ B:4')],
 ['Kan of wil de gooier niets: een vakje mislukte worp, −5.',rv('w:−5:+ w w w')]],
'Rij sluiten':[
 ['Met 4 kruisjes mag de 12 nog niet.',rv('r:3:x r:5:x r:7:x r:9:x r:10 r:11 r:12:!')],
 ['Met 5 kruisjes wel: 12 én slot, samen 7 kruisjes, 28 punten.',rv('r:3:x r:5:x r:7:x r:9:x r:11:x r:12:+ r:🔒:+')]],
'Einde':[['Rood en groen zijn dicht, of Bo heeft 4 mislukte worpen.',rv('r:🔒:x G:🔒:x')+rv('w:−5:x w:−5:x w:−5:x w:−5:x')]],
'Punten':[['Rood 4 kruisjes (10) + geel 2 (3) − 1 mislukte worp (5) = 8.',rv('r:10 y:3 w:−5 w:=8')]],
'Big Points':[
 ['Tussen de 5 van rood en geel ligt een bonusveld.',rv('r:4 r:5 r:6 / w:4 w:5 w:6 / y:4 y:5 y:6')],
 ['Rode 5 had je al. Later wordt weer 5 gegooid: kruis het bonusveld aan.',rv('r:5:x / w:5:+ / y:5')],
 ['Na bonusveld 5 mag bonusveld 3 niet meer.',rv('w:2 w:3:! w:4 w:5:x w:6')],
 ['4 rode kruisjes + 2 bonusvelden tellen als 6 bij rood.',rv('r::x r::x r::x r::x w::x w::x w:=6')]],
'Bonus variant A':[
 ['Jij kruist de omkaderde rode 6 aan: op het bonusspoor volgt een rood vakje.',rv('r:5 r:6:o+ r:7')+rv('r::+ y G B')],
 ['Dus moet ook de volgende rode: de 7.',rv('r:6:ox r:7:+ r:8')],
 ['Is groen gesloten, dan zet iedereen de groene spoorvakjes dicht.',rv('r::x y G::x B y G::x')]],
'Bonus variant B':[
 ['Gele 11 en groene 9 hebben een rondje: samen krijg je die bonus.',rv('y:11:o+')+rv('G:9:o+')],
 ['Gele 7 + blauwe 7 (ruit): in elke rij een kruisje erbij.',rv('r::+ / y::+ / G::+ / B::+')],
 ['Rode 8 + blauwe 10 (vierkant): je kortste rij met 6 punten telt 12.',rv('w:6 w:×2 w:=12')]]},
junior:{
'Doel':[['Vijf sterren verslaan er vier.',rv('w:★ w:★ w:★ w:★ w:★')]],
'Een beurt':[
 ['Jij gooit en kiest geel: de twee ballonnen.',irij(['y',0],['y',1],['r',4],['g',5],['b',9])],
 ['Met een joker erbij kruis je drie ballonnen aan.',irij(['y',0,'+'],['y',1,'+'],['y',2,'+'])+st('w:J')],
 ['Gebruikte jij geel, dan kiezen de anderen uit rood, groen en blauw.',irij(['y',0,'!'],['r',4],['g',5],['b',9])]],
'Aankruisen':[
 ['Eerst het hart, dan paars, dan groen. Overslaan mag niet.',irij(['y',0,'+'],['y',1,'+'],['y',2],['y',3,'!'])],
 ['Cadeautjes kies je vrij.',irij(['g',5],['g',6,'+'],['g',7],['g',8,'+'])],
 ['Voor de eerste donuts heb je twee donutstenen nodig.',irij(['b',9,'+'],['b',9])+'←'+irij(['b',9],['b',9])]],
'Joker':[['De joker mag kaars zijn, of een ballon, maar alle kruisjes in één kleurvak.',irij(['r',4,'+'],['y',0,'!'])]],
'Bonuscirkels':[
 ['Een rood omcirkelde ballon geeft een gratis kruis bij de kaarsen.',irij(['y',3,'R+'])+'→'+irij(['r',4,'+'])],
 ['Is de eerstvolgende wagon er een met 2 kaarsen, dan zijn ze allebei raak.',rv('r:🕯🕯:+')]],
'Sterren':[['Volle rij cadeautjes: 1 ster extra.',irij(['g',5,'x'],['g',6,'x'],['g',7,'x'],['g',8,'x'],['g',null])]],
'Einde':[['Alle 12 ballonnen geknald: de beurt afmaken en sterren tellen.',irij(['y',0,'x'],['y',1,'x'],['y',2,'x'],['y',3,'+'])]]}
})[spel]||{}; }
function toonUitleg(pack,haal){
  let [naam,delen]=UITLEG[pack.game];
  if(VARIANT[pack.variant]){delen=[VARIANT[pack.variant],...delen];naam+=' '+VARIANT[pack.variant][0]}
  const o=document.createElement('div');o.className='uitleg';
  const vb=voorbeelden(pack.game);
  const een=x=>x?`<div class="vb">${x[1]||''}<span><b>Bijv.</b> ${x[0]}</span></div>`:'';
  const sectie=([t,l])=>`<section><h3>${t}</h3>${Array.isArray(l)?`<ul>${l.map((r,i)=>`<li>${r}${een(vb[t]?.[i])}</li>`).join('')}</ul>`:`<p>${l}</p>${(vb[t]||[]).map(een).join('')}`}</section>`;
  o.innerHTML=`<div class="ukop"><button data-tab="kort" class="on">Spelregels</button><button data-tab="video">🎬 Filmpje</button><button data-tab="blad">Bladzijden</button><button class="dicht" aria-label="Sluiten">✕</button></div>
  <div class="utekst"><h2>${naam}</h2><p class="legenda">${rv('w::+')} nieuw kruisje &nbsp; ${rv('w::x')} stond er al &nbsp; ${rv('w::!')} mag niet</p><div class="kolommen">${delen.map(sectie).join('')}</div></div>
  <div class="uvideo hide"></div>
  <div class="ublad hide"></div>`;
  const blad=o.querySelector('.ublad');let gevraagd=false;
  const paginas=(lijst,totaal)=>{
    const klaar=lijst.filter(Boolean);
    blad.innerHTML=(klaar.length<totaal?`<p>Bladzijden laden… ${klaar.length}/${totaal}</p>`:totaal?'<p>Tik op een bladzijde om te vergroten.</p>':'<p>Bij deze kaart zitten geen originele bladzijden.</p>')+`<div class="bladen">${klaar.map((u,i)=>`<div class="blz"><img src="${u}" alt="Speluitleg bladzijde ${i+1}"></div>`).join('')}</div>`;
  };
  o.onclick=e=>{
    const tab=e.target.dataset.tab;
    if(tab){
      o.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('on',b.dataset.tab===tab));
      o.querySelector('.utekst').classList.toggle('hide',tab!=='kort');blad.classList.toggle('hide',tab!=='blad');
      o.scrollTop=0;
      // het filmpje pas laden als erom gevraagd wordt, en stoppen als je wegklikt
      const v=o.querySelector('.uvideo'),id=VIDEO[pack.game];
      v.classList.toggle('hide',tab!=='video');
      v.innerHTML=tab!=='video'?'':`<div class="beeld"><iframe src="https://www.youtube-nocookie.com/embed/${id}?playsinline=1&rel=0" title="Uitlegfilmpje ${naam}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div><p><a href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">Speelt het niet? Open het in YouTube</a></p>`;
      if(tab==='blad'&&!gevraagd){gevraagd=true;if(pack.uitleg||!haal)paginas(pack.uitleg||[],pack.uitleg?.length||0);else{blad.innerHTML='<p>Bladzijden laden…</p>';gevraagd=haal(paginas)!==false;}}
    }
    else if(e.target.tagName==='IMG') e.target.parentNode.classList.toggle('groot');
    else if(e.target.classList.contains('dicht')) sluit();
  };
  const toets=e=>{if(e.key==='Escape')sluit()};
  const sluit=()=>{o.remove();removeEventListener('keydown',toets)};
  addEventListener('keydown',toets);
  document.body.append(o);
}
