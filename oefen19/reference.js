const inRaceIDs=["aa8c71a7-0264-4a50-9b6e-81e246d42e69","b5bbd523-5978-4503-9b1c-d25499d821a4","b5da88d6-a3a2-437e-8695-7029b55a8aff","dca444c4-6b26-48ce-b6e0-40a8846c6a67","4d31e284-4dbb-4a1f-be78-14f5aa2480e8","695560ed-30f6-438a-99a7-6ef63dab6a5a","b43ab908-2daa-4ffa-8c71-e29410512f03","f9e4a5f0-e0e7-4268-a7b5-e390f876850c","50ca414a-b286-4655-b47b-077584c0648f","280aea45-0fc8-4936-8d68-6a84f893fb84","2adc31af-f7d5-41bc-a37a-25b85b4eb1e6"];
const groups=[
 ["Spa-Francorchamps",[[1,"BMW E36 M3","2:44.349"],[0,"Porsche GT3 RS","2:35.502"]],[["8_0iCbtBJGw","992 GT3 Cup · Dirk Schouten"]]],
 ["Zandvoort",[[2,"BMW M3","1:58.717"],[3,"BMW E30 M3","2:02.517"],[4,"BMW E36","2:08.282"]],[["8KqJ9PR7Fpo","992 GT3 Cup · Dirk Schouten"]]],
 ["Red Bull Ring",[[5,"Porsche GT3 991.2","1:45.927"]],[["0Fi5YJZCuyY","992 GT3 Cup · Dirk Schouten"]]],
 ["Nürburgring GP",[[8,"Porsche GT3 RS","2:19.142"],[9,"BMW M4 Competition","2:16.589"]],[["5j_6iAV-XoM","992 GT3 Cup · Sebastian Linder"]]],
 ["TT Circuit Assen",[[10,"BMW E46 330ci","1:52.923"]],[["e-V9X9fqufU","992 GT3 Cup · Cédric Chassang"],["5WUu7azclBc","992 GT3 Cup · Dirk Schouten"],["Phy1lL2uid4","E36 M3 · Carlo Nijenhuis"],["BRXjSy7ZMyE","M2 CS Racing · Daan Arrow"]]],
 ["Zolder",[[6,"BMW M2 N55","1:58.340"]],[["kTs5dp9d0fA","992 GT3 Cup · Dirk Schouten"]]],
 ["Lausitzring",[[7,"Porsche 991.1 GT3","2:02.655"]],[["YzAVCzZeMeE","911 GT3 Cup · Jeffrey Schmidt"]]],
 ["Dijon-Prenois",[],[["-XGrFqW83wo","Porsche 992 GT3 · Evan Spenle"]]]
];
function addRefs(target,id){
 const [name,runs,films]=groups[id],box=document.createElement('section');
 const h=document.createElement('h3');h.textContent=name;box.append(h);
 function link(url,tag,text,time='↗'){
  const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';
  const badge=document.createElement('b'),title=document.createElement('span'),end=document.createElement('strong');
  badge.textContent=tag;title.textContent=text;end.textContent=time; a.append(badge,title,end);
  a.addEventListener('click',pause);box.append(a)
 }
 for(const [key,car,time] of runs)link('https://inrace.net/power/result/'+inRaceIDs[key],'GPS',car,time);
 for(const [v,driver] of films)link('https://www.youtube.com/watch?v='+v,'Video',driver);
 if(!id)link("https://driver61.com/circuit-guide/spa/","Gids","Bocht voor bocht · Driver61");
 target.append(box)
}

function sources(i){
 el('sourceMode').hidden=i>=4;
 const tag=i===1||i===3?'DTM':'F1';
 el('modelChoice').textContent='TU München · '+tag;
 el('kind').textContent=t.model?'TUM · '+tag+'-model':'Oefenschets';
 el('trackRefs').replaceChildren();addRefs(el('trackRefs'),i);
 const note=el('note');
 note.textContent=t.variant+' · '+(t.model?'Berekende lijn. ':'Geschatte lijn. ')+(t.kerbs?'Kerbs van T'+t.kerbs.turn+' zijn nagetekend. Overige kerbs zijn geschat. ':'Kerbs en uitloop zijn geschat. ')+'Alleen voor thuis. ';
 for(const [text,url] of [['Baanbron',t.source],['Beeldreferentie',t.kerbs?.source]]){
  if(!url?.startsWith('https://'))continue;const a=document.createElement('a');a.textContent=text;a.href=url;a.target='_blank';a.rel='noopener';note.append(a,' ');
 }
}
