"use strict";
const el=id=>document.getElementById(id),mod=(x,n)=>(x%n+n)%n,clamp=(x,l,h)=>Math.max(l,Math.min(x,h)),mix=(a,b,f)=>a+(b-a)*f;
const blend=(a,b,f)=>[mix(a[0],b[0],f),mix(a[1],b[1],f)],shift=(p,n,d)=>[p[0]+n[0]*d,p[1]+n[1]*d],ang=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0]);
const fmt=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
const map=el("road"),ctx=map.getContext("2d"),layer=document.createElement("canvas"),back=layer.getContext("2d");
let widths;let frameId;let t,n,step,pts,norm,offset,bends,ci=0,whole=false,trail=false,marks=true,lo,hi,span,pos=0,playing=false,last=0,goal,pace,begin,end,project,width,height,roadW,dpr,route,mid,labels,clockStart;
const idx=i=>mod(i,n),circle=(i,j)=>mod(i-j+n/2,n)-n/2;
function pointAt(arr,i){const j=Math.floor(i);return blend(arr[idx(j)],arr[idx(j+1)],i-j)}
function makeLine(){
 n=Math.round(t.len/2);step=t.len/n;
 // Resample the existing centreline in equal distance steps before estimating curvature.
 let j=1;const raw=Array.from({length:n},(_,i)=>{const s=i*step;while(j<t.d.length-1&&t.d[j]<s)j++;return blend(t.p[j-1],t.p[j],(s-t.d[j-1])/(t.d[j]-t.d[j-1]||1))});
 const smooth=(a,k)=>a.map((v,i)=>{let x=0,y=0,z=0;for(let h=-k;h<=k;h++){const w=k+1-Math.abs(h),p=a[idx(i+h)];x+=p[0]*w;y+=p[1]*w;z+=w}return [x/z,y/z]});
 pts=smooth(smooth(raw,5),5);
 norm=pts.map((p,i)=>{const a=ang(pts[idx(i-2)],pts[idx(i+2)]);return [-Math.sin(a),Math.cos(a)]});
 const turn=pts.map((p,i)=>{const a=ang(p,pts[idx(i+10)])-ang(pts[idx(i-10)],p);return Math.atan2(Math.sin(a),Math.cos(a))});
 const refs=t.corners.map(c=>Math.round(c.dist/step));
 bends=t.corners.map((c,m)=>{
  const ref=refs[m],prev=refs[m-1]??refs.at(-1)-n,next=refs[m+1]??refs[0]+n;
  let peak=ref,max=-1;
  for(let i=ref-Math.min(38,Math.floor((ref-prev)*.42));i<=ref+Math.min(38,Math.floor((next-ref)*.42));i++){
   const score=Math.abs(turn[idx(i)])*Math.exp(-((i-ref)**2)/1100);
   if(score>max){peak=i;max=score}
  }
  return {...c,peak,sign:turn[idx(peak)]>=0?1:-1};
 });
 // Interpolate lateral positions inside the drawing. Link nearby opposite turns
 // directly so the route crosses the track once between their apexes.
 const knots=[];
 bends.forEach((c,m)=>{
  let p=bends[m-1]||bends.at(-1),q=bends[m+1]||bends[0];
  const a=mod(c.peak-p.peak,n),b=mod(q.peak-c.peak,n);
  c.in=c.peak-Math.min(36,Math.round(a*(p.sign===c.sign?.5:.31)));
  c.out=c.peak+Math.min(40,Math.round(b*(q.sign===c.sign?.5:.31)));
  c.start=c.in-12;c.end=c.out+12;
  knots.push([c.peak,.72*c.sign]);
  if(b>89||c.sign===q.sign){knots.push([c.out,-.72*c.sign]);if(b>89)knots.push([c.peak+b-(q.sign===c.sign?Math.min(36,Math.round(b*.5)):Math.min(36,Math.round(b*.31))),-.72*q.sign])}
 });
 for(const knot of knots)knot[0]=idx(knot[0]);
 knots.sort((a,b)=>a[0]-b[0]);knots.unshift([knots.at(-1)[0]-n,knots.at(-1)[1]]);knots.push([knots[1][0]+n,knots[1][1]]);
 let k=1;offset=pts.map((p,i)=>{while(knots[k][0]<i)k++;const [a,x]=knots[k-1],[b,y]=knots[k];return mix(x,y,.5-.5*Math.cos(Math.PI*(i-a)/(b-a)))});
}
function line(g,arr,color,size,dash=[]){
 g.beginPath();arr.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle=color;g.lineWidth=size;g.lineJoin="round";g.lineCap=dash.length?"butt":"round";g.setLineDash(dash);g.stroke();g.setLineDash([]);
}
let cornerZoom="all",hairline=false;
function syncCornerZoom(){
 const values=new Set([350,...Array.from({length:17},(_,i)=>400+i*100)]);
 if(cornerZoom!=="all")values.add(Number(cornerZoom));
 el("cornerZoomSelect").replaceChildren(...[...values].sort((a,b)=>a-b).map(v=>new Option(v.toLocaleString("nl-NL")+" m",String(v))),new Option("Hele baan","all"));
 el("cornerZoomSelect").value=cornerZoom;el("cornerZoomOut").disabled=cornerZoom==="all";el("cornerZoomIn").disabled=cornerZoom==="350";
}
function setCornerZoom(v){cornerZoom=v;syncCornerZoom();layout()}
function stepCornerZoom(dir){setCornerZoom(cornerZoom==="all"?(dir<0?"2000":"all"):dir>0&&+cornerZoom>=2000?"all":String(Math.max(350,Math.min(2000,+cornerZoom+dir*100))))}
el("cornerZoomOut").onclick=()=>stepCornerZoom(1);el("cornerZoomIn").onclick=()=>stepCornerZoom(-1);el("cornerZoomSelect").onchange=e=>setCornerZoom(e.target.value);
el("hairline").onclick=()=>{hairline=!hairline;el("hairline").setAttribute("aria-pressed",hairline);draw()};
syncCornerZoom();
function layout(){
 width=map.clientWidth;height=map.clientHeight;if(!width||!height)return;
 dpr=Math.min(devicePixelRatio||1,2);
 for(let c of [map,layer]){c.width=Math.round(width*dpr);c.height=Math.round(height*dpr);c.getContext("2d").setTransform(dpr,0,0,dpr,0,0)}
 const big=document.body.classList.contains('big'),small=height<440;
 let top=small?62:76,bottom=(big?95:0)+(small?72:90),pad=width<500?35:76;
 if(big&&whole){top=44;bottom=12;pad=20;}else if(big){bottom=Math.max(bottom,Math.ceil(height-el('bend').getBoundingClientRect().top)+16);if(small)bottom=Math.min(bottom,height*.45)}
 const region=whole?pts:Array.from({length:span+1},(_,i)=>t.p[idx(lo+i)]);
 const xs=region.map(p=>p[0]),ys=region.map(p=>p[1]),a=Math.min(...xs),b=Math.max(...xs),c=Math.min(...ys),d=Math.max(...ys);
 const scale=cornerZoom==='all'?Math.min((width-2*pad)/Math.max(1,b-a),Math.max(50,height-bottom-top)/Math.max(1,d-c)):Math.min(width,Math.max(50,height-bottom-top))/Number(cornerZoom);
 project=([x,y])=>[width/2+(x-(a+b)/2)*scale,(height+top-bottom)/2+(y-(c+d)/2)*scale];
 roadW=whole?clamp(scale*16,6,14):clamp(scale*14,14,65);
 mid=pts.map(project);

 const g=back;
 RaceRoad.paint(g,t,width,height,project,scale,whole);
 route=t.p.slice(0,n).map(project);
 const half=i=>Math.max(4,scale*widths[idx(i)]);
 g.save();g.translate(...mid[0]);g.rotate(ang(mid.at(-1),mid[1]));let tile=half(0)/4;
 for(let i=0;i<8;i++)for(let j=0;j<2;j++){g.fillStyle=(i+j)%2?"#fafafa":"#17191a";g.fillRect((j-1)*tile,(i-4)*tile,tile+.25,tile+.25)}g.restore();
 const nearby=mid.filter(([x,y])=>x>-100&&x<width+100&&y>-100&&y<height+100);labels=[];if(!whole){const bend=bends[ci];for(const [i,name] of [[bend.peak,"Apex"],[bend.in,"Insturen"],[bend.out,"Uitkomen"]]){
  const p=route[idx(i)];let w=name.length*7.6+18,h=26,best=null,score=Infinity;
  for(let r of [roadW*.6+25,roadW*.6+48,roadW*.6+75,roadW*.6+104])for(let u=0;u<20;u++){
   const dx=Math.cos(u*Math.PI/10),dy=Math.sin(u*Math.PI/10);
   let x=clamp(p[0]+r*dx-w/2,4,width-4-w),y=clamp(p[1]+r*dy-h/2,small?50:56,height-bottom-8);
   let cost=r;
   if(big&&small&&y+h>height-150&&x<width*.44)cost+=8000;
   for(const a of labels)if(x+w>a.x-4&&x<a.x+a.w+4&&y+h>a.y-4&&y<a.y+a.h+4)cost+=10000;
   for(const [sx,sy] of nearby)if(Math.abs(sx-x-w/2)<w/2+roadW*.53&&Math.abs(sy-y-h/2)<h/2+roadW*.53)cost+=250;
   if(cost<score){score=cost;best={x,y,p,name,w,h}}
  }
  labels.push(best)
 }}
 draw();
}
function dot(p,r,color,outline){ctx.beginPath();ctx.arc(...p,r,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();ctx.strokeStyle=outline;ctx.lineWidth=Math.min(2,r*.35);ctx.stroke()}
function draw(){
 if(!route)return;
 ctx.drawImage(layer,0,0,width,height);
 const now=begin+pos*(end-begin),i=interp(now,pace.time,pace.d)/step;
 const lastPoint=trail?i:hi;
 const segment=[];for(let j=lo;j<=Math.floor(lastPoint);j++)segment.push(route[idx(j)]);segment.push(pointAt(route,lastPoint));
 const lw=hairline?0.8:whole?1.35:clamp(roadW*.088,2.4,5);
 if(trail){const ahead=[];for(let j=lo;j<=hi;j++)ahead.push(route[idx(j)]);line(ctx,ahead,"#ffcf384d",lw*.8)}
 line(ctx,segment,"#201902bf",lw+(hairline?0:1.9));line(ctx,segment,"#ffcc0e",lw);
 if(whole&&marks)for(const bend of bends)dot(route[idx(bend.peak)],2.1,"#ffcd1b","#131719");
 if(!whole&&marks)for(const {x,y,p,name,w,h} of labels){
  const apex=name==="Apex",color=apex?"#ffcd1b":"#fff";
  line(ctx,[p,[x+w/2,y+h/2]],"#11171b",3);line(ctx,[p,[x+w/2,y+h/2]],color,1.3);
  dot(p,4.2,color,"#131719");ctx.fillStyle=apex?"#ffcd1b":"#10171bf7";ctx.beginPath();ctx.roundRect(x,y,w,h,6);ctx.fill();
  ctx.fillStyle=apex?"#151820":"white";ctx.font="bold 13px system-ui";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(name,x+w/2,y+h/2)
 }
 const p=pointAt(route,i),q=pointAt(route,i+1);
 ctx.save();ctx.translate(...p);ctx.rotate(ang(p,q));let r=whole?2.2:clamp(roadW*.085,2.5,4);
 dot([0,0],r,"#008af5","#fff");ctx.beginPath();ctx.moveTo(r*.65,0);ctx.lineTo(-r*.34,-r*.49);ctx.lineTo(-r*.34,r*.49);ctx.closePath();ctx.fillStyle="white";ctx.fill();ctx.restore();
 el("pos").value=Math.round(pos*1000);el("passed").textContent=fmt(now-begin);el("duration").textContent=fmt(Math.round(end-begin));
 el("clock").textContent=fmt(now)+','+Math.floor(now*10+1e-6)%10;
 if(whole){let next=bends.findIndex(c=>c.peak>=i);el("bend").value=next<0?0:next}
}
function pause(){cancelAnimationFrame(frameId);playing=false;last=0;el("play").textContent=pos>=1?"↺ Opnieuw":"▶ Start"}
function frame(time){
 if(!playing)return;
 const dt=last?(time-last)/1000:0;last=time;
 pos=Math.min(1,pos+dt*Number(el("rate").value)/(end-begin));draw();
 if(pos>=1)pause();else frameId=requestAnimationFrame(frame)
}
function updateButtons(){
 el("focusMode").setAttribute("aria-pressed",!whole);el("lapMode").setAttribute("aria-pressed",whole);
 el("marks").setAttribute("aria-pressed",marks);el("marks").disabled=false;el("marks").style.opacity="1";
 el("trace").textContent=trail?"Opbouw":"Hele lijn";el("bend").value=ci;

}
function times(){begin=interp(lo*step,pace.d,pace.time);end=interp(hi*step,pace.d,pace.time)}
function choose(m,newMode=false){
 pos=0;pause();ci=mod(m,bends.length);
 if(whole!==newMode){trail=false;el("rate").value=newMode?"1":"0.5"}
 whole=newMode;document.body.classList.toggle('overview',whole);
 lo=whole?0:Math.max(0,bends[ci].start);hi=whole?n:Math.min(n,bends[ci].end);span=hi-lo;
 times();updateButtons();layout()
}
function loadTrack(same=false){
 const id=Number(el("track").value);
 el("wideTrack").value=id;
 el("navigator").href='../index.html?baan='+RaceRoad.tracks[id].id;
 if(same!==true)el('sourceMode').value=id<4?'model':'basic';
 if(id<4&&el('sourceMode').value==='basic'){
  t=tracks[id];makeLine();
  const points=pts.map((p,i)=>[...p,...shift(p,norm[i],7*offset[i]),...shift(p,norm[i],-7),...shift(p,norm[i],7)]);
  t=RaceRoad.finish({id:RaceRoad.tracks[id].id,key:id,n,points,step,len:t.len,name:t.name,variant:'Alternatieve oefenkaart',source:'https://github.com/bacinger/f1-circuits',turns:bends.map(b=>[b.peak,b.n,b.name])});
 }else t=RaceRoad.tracks[id];
 n=t.n;step=t.step;bends=t.corners;pts=t.points.map(p=>p.slice(0,2));widths=t.points.map(p=>Math.hypot(p[6]-p[4],p[7]-p[5])/2);
 sources(id);el("setTime").setAttribute("aria-pressed","false");el("target").setCustomValidity("");
 goal=id===4?105:Math.round(t.len/150*3.6);
 try{const saved=JSON.parse(localStorage.getItem('gremmer-tempo:'+t.name));if(Number.isInteger(saved?.goal)&&saved.goal>=20&&saved.goal<3600)goal=saved.goal}catch{}
 try{const v=Number(localStorage.getItem('demo18-'+t.name));if(v>=20&&v<3600){goal=v;el("setTime").setAttribute("aria-pressed","true")}}catch{}
 pace=buildPace(t,goal);el('target').value=fmt(goal);
 el("bend").replaceChildren(...bends.map((c,m)=>new Option((id>=5?"Punt ":"T")+c.n+(c.name?" · "+c.name:""),m)));
 choose(same===true?ci:0,whole)
}
el("logo").src=window.GREMMER_BRANDING.gremmer;el("nr").src=window.GREMMER_BRANDING.nummer18;
const params=new URLSearchParams(location.search);
for(const field of ['track','wideTrack'])RaceRoad.tracks.forEach((v,i)=>el(field).add(new Option(v.name,i)));
const requested=RaceRoad.tracks.findIndex(t=>t.id===params.get('baan'));
el('track').value=requested>=0?requested:4;el('rate').value='0.5';
el('wideTrack').onchange=e=>{el('track').value=e.target.value;loadTrack()};
el("sourceMode").onchange=()=>loadTrack(true);el("track").onchange=()=>loadTrack();el("bend").onchange=e=>choose(+e.target.value);
el("prev").onclick=()=>choose(+el("bend").value-1);el("next").onclick=()=>choose(+el("bend").value+1);
el("focusMode").onclick=()=>choose(+el("bend").value);el("lapMode").onclick=()=>choose(0,true);
el("restart").onclick=()=>{pos=0;pause();draw()};
el("play").onclick=()=>{if(playing){pause();return}if(pos>=1)pos=0;playing=true;last=0;el("play").textContent="Ⅱ Pauze";frameId=requestAnimationFrame(frame)};
el("trace").onclick=()=>{trail=!trail;updateButtons();draw()};el("marks").onclick=()=>{marks=!marks;updateButtons();draw()};
el("pos").oninput=e=>{pos=+e.target.value/1000;pause();draw()};
el("setTime").onclick=()=>{
 const field=el('target'),match=field.value.trim().match(/^(\d{1,2}):([0-5]\d)$/),v=match&&Number(match[1])*60+Number(match[2]);
 if(!match||v<20||v>=3600){field.setCustomValidity("Gebruik m:ss tussen 0:20 en 59:59.");field.reportValidity();return}
 pause();goal=v;field.value=fmt(v);pace=buildPace(t,goal);times();draw();el("setTime").setAttribute("aria-pressed","true");
 try{localStorage.setItem('demo18-'+t.name,String(goal))}catch{}
};
el("target").oninput=e=>{e.target.setCustomValidity("");el("setTime").setAttribute("aria-pressed","false")};
function full(on){document.body.classList.toggle("big",on);el('expand').setAttribute('aria-pressed',on);el('expand').setAttribute('aria-label',on?'Volledig scherm sluiten':'Volledig scherm');layout()}
el("expand").onclick=()=>full(!document.body.classList.contains('big'));
document.addEventListener("keydown",e=>{if(e.key==="Escape")full(false)});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
const horizontal=matchMedia("(orientation:landscape) and (max-height:520px)");horizontal.addEventListener("change",e=>full(e.matches));document.body.classList.toggle("big",horizontal.matches);
let resizer;window.addEventListener("resize",()=>{clearTimeout(resizer);resizer=setTimeout(layout,100)});
loadTrack();

const initialBend=Number(params.get('bocht'));if(initialBend>0&&initialBend<=bends.length)choose(initialBend-1);
