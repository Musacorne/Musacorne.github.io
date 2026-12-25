(()=>{
// opslag van opnames (IndexedDB)
const db=new Promise(res=>{try{const r=indexedDB.open('musette-klank',1);r.onupgradeneeded=()=>r.result.createObjectStore('s');r.onsuccess=()=>res(r.result);r.onerror=()=>res(null)}catch{res(null)}});
const opslag=async(m,f)=>{const d=await db;if(!d)throw 0;return new Promise((res,rej)=>{const t=d.transaction('s',m),r=f(t.objectStore('s'));t.oncomplete=()=>res(r.result);t.onerror=rej})};
const samples={};let eigen=true;try{eigen=localStorage.musetteEigenKlank!='0'}catch{}
// synthetische rietklank: oneven boventonen sterker (cilindrische boring)
let golf,golfAc;const synth=(m,t,d,v)=>{if(golfAc!=ac){golfAc=ac;const im=new Float32Array(24);for(let n=1;n<24;n++)im[n]=(n%2?1:.45)/Math.pow(n,.75)*(n>2&&n<8?1.7:1);golf=ac.createPeriodicWave(new Float32Array(24),im)}
const o=ac.createOscillator(),f=ac.createBiquadFilter();o.setPeriodicWave(golf);o.frequency.value=hz(m);f.type='peaking';f.frequency.value=1500;f.Q.value=1.2;f.gain.value=7;const l=ac.createBiquadFilter();l.type='lowpass';l.frequency.value=Math.min(7000,hz(m)*9);return[o,o.connect(f).connect(l)]};
toon=(m,t,d,v=.18)=>{let bron,uit;const namen=Object.keys(samples),doel=hz(m);
if(eigen&&namen.length&&d>.05&&d<100){const s=namen.map(n=>samples[n]).sort((a,b)=>Math.abs(Math.log(doel/a.f))-Math.abs(Math.log(doel/b.f)))[0];
const buf=ac.createBuffer(1,s.data.length,s.sr);buf.copyToChannel(s.data,0);bron=uit=ac.createBufferSource();bron.buffer=buf;bron.loop=true;bron.playbackRate.value=doel/s.f;v*=1.8}else{[bron,uit]=synth(m,t,d,v);v*=.7}
const g=ac.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.setValueAtTime(v,t+Math.max(.012,d-.015));g.gain.linearRampToValueAtTime(0,t+d);uit.connect(g).connect(ac.destination);bron.start(t);bron.stop(t+d);return bron};
// toonhoogte meten rond de verwachte toon
function meet(x,sr,doel){const van=Math.floor(sr/(doel*1.09)),tot=Math.ceil(sr/(doel/1.09)),N=Math.min(8192,x.length-tot);let best=0,lag=0;const c={};
for(let l=van-1;l<=tot+1;l++){let a=0,b=0,e=0;for(let i=0;i<N;i++){a+=x[i]*x[i+l];b+=x[i]*x[i];e+=x[i+l]*x[i+l]}c[l]=a/Math.sqrt(b*e||1);if(l>=van&&l<=tot&&c[l]>best){best=c[l];lag=l}}
if(best<.8||lag<=van||lag>=tot)return 0;const p=c[lag-1],q=c[lag],r=c[lag+1];return sr/(lag+.5*(p-r)/(p-2*q+r||1))}
async function verwerk(blob){const noot=$('kn').value,melding=t=>$('km').textContent=t;try{const cx=new AudioContext(),a=await cx.decodeAudioData(await blob.arrayBuffer());cx.close();const x=a.getChannelData(0),sr=a.sampleRate;
const top=x.reduce((m,v)=>Math.max(m,Math.abs(v)),0),begin=x.findIndex(v=>Math.abs(v)>top*.3)+Math.floor(sr*.4),n=Math.floor(sr*.05),len=Math.min(sr*2,x.length-begin-Math.floor(sr*.2));
if(top<.01||len<sr*.6)return melding('Te zacht of te kort. Houd de noot minstens 2 seconden aan.');
const data=x.slice(begin,begin+len),doel=hz(midi(noot)),f=meet(data,sr,doel);if(!f)return melding(`Ik vind geen stabiele toon rond ${doel.toFixed(1)} Hz. Controleer de gekozen noot, het instrument en de stemtoon.`);
for(let i=0;i<n;i++){const w=i/n;data[len-n+i]=data[len-n+i]*(1-w)+x[begin-n+i]*w}
for(let i=0;i<len;i++)data[i]*=.9/top;const s={data,sr,f};samples[noot]=s;await opslag('readwrite',o=>o.put(s,noot)).catch(()=>{});toonLijst();
melding(`${noot}: ${f.toFixed(1)} Hz gemeten, ${Math.round(1200*Math.log2(f/doel))} cent t.o.v. ${doel.toFixed(1)} Hz. De speler corrigeert dit.`)}catch{melding('Dit geluid kon ik niet verwerken.')}}
// tabblad
const k=document.createElement('button');k.dataset.t='klk';k.textContent='Klank';k.onclick=()=>tab('klk');document.querySelector('nav').append(k);
const s=document.createElement('section');s.id='klk';s.hidden=true;document.body.insertBefore(s,document.querySelector('script'));
s.innerHTML=`<p>Neem je eigen musette op, met de <b>bourdon dicht</b>, in een stille kamer. Kies de noot, houd ze ongeveer 3 seconden gelijkmatig aan. Een paar noten (bv. sol, ut, sol hoog) volstaan; meer noten klinken natuurlijker.</p>
<p><select id="kn"></select><button id="kop">Neem op (4 s)</button> <label>of bestand <input id="kf" type="file" accept="audio/*"></label></p><p id="km" role="status"></p><div id="kl"></div>
<p><label><input id="ke" type="checkbox"> Speel met mijn opnames</label> <button id="kt">Test toonladder</button></p>`;
const ladder=['G4','A4','B4','C5','D5','E5','F5','G5'];[...ladder,'A5','B5','C6','D6'].forEach(n=>$('kn').add(new Option((G.find(g=>g.noot==n)?.naam||n)+' ('+n+')',n)));
function toonLijst(){$('kl').innerHTML=Object.keys(samples).sort().map(n=>`<p>${n}: opgenomen <button data-weg="${n}">Wis</button></p>`).join('')}
$('kl').onclick=async e=>{const n=e.target.dataset.weg;if(!n)return;delete samples[n];await opslag('readwrite',o=>o.delete(n)).catch(()=>{});toonLijst()};
$('ke').checked=eigen;$('ke').onchange=()=>{eigen=$('ke').checked;try{localStorage.musetteEigenKlank=eigen?'1':'0'}catch{}};
$('kf').onchange=()=>$('kf').files[0]&&verwerk($('kf').files[0]);
$('kop').onclick=async()=>{try{const st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}}),r=new MediaRecorder(st),d=[];r.ondataavailable=e=>d.push(e.data);r.onstop=()=>{st.getTracks().forEach(t=>t.stop());$('kop').disabled=false;verwerk(new Blob(d,{type:r.mimeType}))};r.start();$('kop').disabled=true;$('km').textContent='Opname loopt: speel nu.';setTimeout(()=>r.stop(),4000)}catch{$('km').textContent='Geen toegang tot de microfoon. Gebruik de https-pagina en sta de microfoon toe.'}};
$('kt').onclick=()=>{stop();ac=ac||new AudioContext();ac.resume();ladder.forEach((n,i)=>toon(midi(n),ac.currentTime+.1+i*.5,.45))};
db.then(async d=>{if(!d)return;for(const n of await opslag('readonly',o=>o.getAllKeys()))samples[n]=await opslag('readonly',o=>o.get(n));toonLijst()})})();
