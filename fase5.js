(()=>{const b=document.createElement('button');b.dataset.t='srt';b.textContent='Soorten versieringen';b.onclick=()=>tab('srt');document.querySelector('nav').append(b);
const s=document.createElement('section');s.id='srt';s.hidden=true;document.body.insertBefore(s,document.querySelector('script'));
// [naam, wat, wanneer, bron, soort in het oefentabblad]
const V=[
['Tremblement (cadence)','Een triller die je voorbereidt op de bovennoot; daarna sla je op het gat van die noot en eindig je met het gat dicht.','Bijna altijd op toevallige kruisen, behalve op heel korte noten. De voorbereiding duurt hoogstens ongeveer de helft van de noot.','Hotteterre IV en IX; fluitvoorwoord, geciteerd in het moderne hoofdstuk, p. 229–230','Tremblement'],
['Port-de-voix','Van onderen naar de noot: de ondernoot twee keer articuleren en de hoofdnoot gebonden nemen.','Bijna altijd samen met een battement.','Hotteterre XV, bp. 41–42','Port-de-voix'],
['Battement','Eerst de noot, dan heel snel een slag naar de lagere noot; beide vloeien in elkaar.','Niet op elke noot even goed; kies op smaak.','Hotteterre XV, bp. 42','Battement'],
['Flattement','Een vingervibrato: zacht hameren naast of op een vast gat.','Alleen op lange noten, sneller of trager naar tempo en karakter.','Hotteterre XV, bp. 42–43','Flattement'],
['Coulé (coulement)','Noten binden: open het volgende gat voor je het vorige sluit.','Bijna altijd in dalende tertsen.','Hotteterre XIII; p. 230 van het moderne hoofdstuk','Coulé'],
['Double cadence','Twee korte noten na een tremblement.','Wanneer je na de triller een trap stijgt.','Hotteterre XI; p. 230 van het moderne hoofdstuk'],
['Accent','Een versiering op het uiteinde van een gepunteerde noot.','Bij een gepunteerde noot gevolgd door een achtste op dezelfde trap, in maten met ongelijke achtsten.','Fluitvoorwoord, p. 230 van het moderne hoofdstuk']];
s.innerHTML=V.map((v,i)=>`<details><summary><b>${v[0]}</b></summary><p>${v[1]}</p><p><i>Wanneer:</i> ${v[2]}</p><p><small>${v[3]}</small></p>${v[4]?`<button data-v="${i}">Hoor en zie</button>`:''}</details>`).join('')+
'<details><summary><b>Alleen bij naam bekend</b></summary><p>Port de voix double, demi cadence appuyée, tour de gosier, double cadence coupée, tour de chant. De uitleg staat in muziekvoorbeelden die niet in de projectbestanden zitten (modern hoofdstuk).</p></details>';
s.onclick=e=>{const i=e.target.dataset.v;if(i==null)return;tab('ver');$('soort').value=V[i][4];$('soort').onchange()}})();
// musette à ravalment: extra profiel en drie lage grepen (werkt ook met een oudere instrumenten.js)
(()=>{const ins=$('ins'),naam='Musette à ravalment in do';
if(!I.profielen.some(p=>/ravalm|ravalem/i.test(p.naam))){I.profielen.push({naam,transpositie:0});ins.add(new Option(naam,I.profielen.length-1))}
const oud=greep;greep=(el,g)=>{oud(el,g);const o=g?g.open:[];if(!/raval/i.test(ins.selectedOptions[0]?.text||'')&&!o.some(k=>'MNO'.includes(k)))return;
el.querySelector('svg').insertAdjacentHTML('beforeend','<text x="180" y="245">ravalment (duim)</text>'+['M','N','O'].map((k,i)=>`<g data-k="${k}" style="cursor:pointer"><rect x="${185+i*44}" y="258" width="36" height="32" rx="14" style="fill:${o.includes(k)?'var(--acc)':'var(--vlak)'}"/><text x="${198+i*44}" y="279">${k}</text></g>`).join(''))};
for(const[noot,nm,open]of[['E4','mi laag',['M']],['D4','ré laag',['N','M']],['C4','ut laag',['O','M','N']]]){
const g={noot,naam:nm+' (ravalment)',chalumeau:'groot',open,gat8:'dicht',bron:'alle gaten dicht, klep(pen) indrukken: Hotteterre VII, bp. 24; Bagpipe Society, Chanter zomer 2022',status:'klepletters nog na te kijken'};G.push(g);
const b=document.createElement('button');b.textContent=g.naam;b.onclick=()=>{greep($('greep2'),g);$('info').textContent=`${g.naam}: ${g.bron}`;ac=ac||new AudioContext();ac.resume();toon(midi(noot),ac.currentTime,.8)};$('noten').append(b)}
ins.addEventListener('change',()=>greep($('greep2')))})();
