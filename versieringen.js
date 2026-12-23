// stap = [geopend, tijd in tellen, uitleg]. '' = sol (pink open), 'x' = alles dicht (fa). Cijfers = gaten, J = klep.
const VERSIERINGEN=(()=>{const V=[],add=(soort,noot,bron,stappen,extra)=>V.push({soort,noot,bron,stappen,...extra});
// tremblement: [noot, hoofdgreep, trilgat, bron]
for(const[n,hoofd,tril,b]of[['fa laag','x','8','H VII, bp. 21'],['sol (vanaf la)','','7','H VII, bp. 21'],['si (vanaf ut)','6','5','H VII, bp. 22'],['ut (vanaf ré)','5','4','H V, bp. 18'],['ré (vanaf mi)','4','3','H IV, bp. 16'],['mi (vanaf fa)','3','2','H IV, bp. 16'],['fa hoog (vanaf sol)','2','1','H VII, bp. 23'],['sol hoog (klep J)','1','J','H VII, bp. 24']]){
const boven=tril=='8'?'':tril,samen=tril=='8'?'':(tril+' '+hoofd).trim(),s=[[boven,1,'voorbereiding op de bovennoot']];
for(let i=0;i<5;i++)s.push([hoofd,.12,'trillen'],[samen,.12,'trillen']);s.push([hoofd,1,'eindigen']);add('Tremblement',n,b,s)}
for(const[n,onder,main]of[['la','','7'],['si','7','6'],['ut','6','5'],['ré','5','4'],['mi','4','3'],['fa','3','2'],['sol hoog','2','1']]){const tik=onder?'':'x';add('Port-de-voix',n,'H XV, bp. 41–42',[[onder,.8,'ondernoot'],[tik,.1,'één tik ter voorbereiding'],[onder,.4,'ondernoot'],[main,.15,'open de hoofdnoot'],[onder,.1,'battement'],[main,.15,'battement'],[onder,.1,'battement'],[main,1,'eindigen, gat open']])}
for(const[n,main,laag]of[['sol','','x'],['la','7',''],['ut','5','6']])add('Battement',n,'H XV, bp. 42',[[main,.6,'de noot'],[laag,.1,'slag'],[main,.1,'slag'],[laag,.1,'slag'],[main,1,'eindigen']]);
for(const[n,g,waar]of[['sol','','naast gat 8, met de pink'],['la','7','naast gat 7'],['si','6','naast gat 6'],['ut','5','naast gat 5 (of op gat 6, dat dicht eindigt)'],['ré','4','op het volle 8e gat, open eindigen'],['mi','3','op het volle 8e gat, open eindigen'],['fa','2','op het volle 8e gat, open eindigen'],['sol hoog','1','op gat 2 of 5, dicht eindigen']])add('Flattement',n,'H XV, bp. 42–43',[[g,3,'zacht hameren '+waar]],{vibrato:1});
for(const[n,a,b]of[['mi → ré','3','4'],['ré → ut','4','5'],['ut → si','5','6'],['si → la','6','7']])add('Coulé',n,'H XIII, bp. 37',[[a,1,'eerste noot'],[a+' '+b,.25,'volgend gat al openen'],[b,1,'nu pas het vorige sluiten']]);
return V})();
