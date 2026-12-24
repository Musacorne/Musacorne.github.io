(()=>{let vt=[];const halt=()=>{vt.forEach(clearTimeout);vt=[]};
document.querySelectorAll('[data-t]').forEach(b=>b.addEventListener('click',halt));
const hoogte=s=>{const k=['J','1','2','3','4','5','6','7'].find(k=>s.split(' ').includes(k));return k?{J:'A5',1:'G5',2:'F5',3:'E5',4:'D5',5:'C5',6:'B4',7:'A4'}[k]:s=='x'?'F4':'G4'};
const toonStap=s=>greep($('greep3'),{open:s.split(' '),gat8:s=='x'?'dicht':'open'});
const soort=$('soort'),vn=$('vn');[...new Set(VERSIERINGEN.map(v=>v.soort))].forEach(s=>soort.add(new Option(s)));
const lijst=()=>VERSIERINGEN.filter(v=>v.soort==soort.value);
const kies=()=>{halt();const v=lijst()[vn.value];$('vbron').textContent='Hotteterre: '+v.bron;$('stappen').textContent=[...new Set(v.stappen.map(s=>s[2]))].join(' → ');toonStap(v.stappen[0][0])};
soort.onchange=()=>{vn.length=0;lijst().forEach((v,i)=>vn.add(new Option(v.noot,i)));kies()};vn.onchange=kies;soort.onchange();
$('hoor').onclick=()=>{halt();ac=ac||new AudioContext();ac.resume();const v=lijst()[vn.value],tel=+$('traag').value;let t=ac.currentTime+.1;
for(const[s,d,u]of v.stappen){const o=toon(midi(hoogte(s)),t,d*tel);if(v.vibrato){const l=ac.createOscillator(),g=ac.createGain();l.frequency.value=5/tel+1;g.gain.value=25;l.connect(g).connect(o.detune);l.start(t);l.stop(t+d*tel)}vt.push(setTimeout(()=>{toonStap(s);$('nu').textContent=u},(t-ac.currentTime)*1000));t+=d*tel}};
// dagboek
const lees=()=>{try{return JSON.parse(localStorage.musetteDagboek||'[]')}catch{return[]}};
const punten=['Lange tonen','Toonladder','Wind en blaasbalg','Tremblement','Port-de-voix en battement','Flattement','Coulé','Inégalité','Airs','Petit chalumeau','Kleppen: mollen en kruisen','Rusten'];const vanaf=[1,1,1,1,10,10,1,2,1,5,6,8];
$('punten').innerHTML=punten.map((p,i)=>`<p data-r="${i}"><select data-p="${i}"><option value="">–</option><option value="1">zwak</option><option value="2">matig</option><option value="3">goed</option></select> ${p}</p>`).join('');
function toonDagboek(){const d=lees(),laatst={};let ok={};try{ok=JSON.parse(localStorage.musette||'{}')}catch{}const nu=huidigeLes(ok),alles=nu==LESSEN.length-1&&LESSEN[nu].toets.every((_,j)=>ok[nu+'-'+j]),nr=alles?10:nu+1;$('punten').querySelectorAll('[data-r]').forEach(e=>e.hidden=vanaf[e.dataset.r]>nr);d.forEach(s=>Object.assign(laatst,s.punten));
const zwak=punten.map((p,i)=>[p,laatst[i]||1.5,i]).filter(x=>x[2]&&vanaf[x[2]]<=nr).sort((a,b)=>a[1]-b[1]).slice(0,2).map(x=>x[0]);
const les=LESSEN[nu];const m=+$('duur').value;
$('plan').innerHTML=`<li>${Math.round(m*.2)} min: lange tonen</li><li>${Math.round(m*.3)} min: ${zwak.join(' en ').toLowerCase()}</li><li>${Math.round(m*.3)} min: ${les.titel}</li><li>${Math.round(m*.2)} min: een air uit les 1${nu?' t/m '+(nu+1):''}</li>`;
$('sessies').textContent='';d.slice(-10).reverse().forEach(s=>{const li=document.createElement('li');li.textContent=`${s.datum}: ${s.min} min. ${s.nota}`;$('sessies').append(li)});$('totaal').textContent=`${d.length} sessies, ${d.reduce((a,s)=>a+s.min,0)} minuten`}
$('duur').onchange=toonDagboek;
$('bewaar').onclick=()=>{const d=lees(),p={};$('punten').querySelectorAll('select').forEach(s=>{if(s.value)p[s.dataset.p]=+s.value;s.value=''});d.push({datum:new Date().toLocaleDateString('nl-BE'),min:+$('min').value,nota:$('nota').value,punten:p});try{localStorage.musetteDagboek=JSON.stringify(d);$('nota').value=''}catch{$('fout').textContent='Bewaren is niet gelukt.'}toonDagboek()};
const sleutels=['musette','musetteAirs','musetteDagboek','musetteNiveau','musetteOnderhoud'];
$('uit_').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(Object.fromEntries(sleutels.map(k=>[k,localStorage[k]])))]));a.download='musette-gegevens.json';a.click()};
$('in_').onchange=async()=>{try{const o=JSON.parse(await $('in_').files[0].text());sleutels.forEach(k=>{if(o[k])localStorage[k]=o[k]});location.reload()}catch{$('fout').textContent='Dit bestand kon ik niet inlezen.'}};
document.querySelector('[data-t=dag]').addEventListener('click',toonDagboek)})();
