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
function toonUitleg(pack,haal){
  let [naam,delen]=UITLEG[pack.game];
  if(VARIANT[pack.variant]){delen=[VARIANT[pack.variant],...delen];naam+=' '+VARIANT[pack.variant][0]}
  const o=document.createElement('div');o.className='uitleg';
  o.innerHTML=`<div class="ukop"><button data-tab="kort" class="on">Spelregels</button><button data-tab="video">🎬 Filmpje</button><button data-tab="blad">Bladzijden</button><button class="dicht" aria-label="Sluiten">✕</button></div>
  <div class="utekst"><h2>${naam}</h2><div class="kolommen">${delen.map(([t,l])=>`<section><h3>${t}</h3>${Array.isArray(l)?`<ul>${l.map(r=>`<li>${r}</li>`).join('')}</ul>`:`<p>${l}</p>`}</section>`).join('')}</div></div>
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
