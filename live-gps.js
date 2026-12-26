"use strict";
const tracks=[{"name":"Spa-Francorchamps","country":"België","length":7004,"coordinates":[[5.96502,50.444251],[5.963419,50.446033],[5.963402,50.446113],[5.963473,50.446184],[5.963621,50.446217],[5.963786,50.446188],[5.964313,50.446019],[5.965592,50.445628],[5.966207,50.445387],[5.966847,50.445085],[5.967421,50.444779],[5.967876,50.444463],[5.970321,50.442606],[5.970493,50.442502],[5.970788,50.442385],[5.971315,50.442168],[5.971546,50.442022],[5.971741,50.441824],[5.971866,50.441644],[5.971949,50.441442],[5.97202,50.441069],[5.972061,50.440937],[5.972132,50.440815],[5.972268,50.440655],[5.973476,50.439424],[5.974245,50.438642],[5.974458,50.43835],[5.974594,50.438133],[5.974754,50.437784],[5.975719,50.435639],[5.977199,50.432382],[5.977542,50.431599],[5.97756,50.431472],[5.977524,50.431331],[5.977406,50.431218],[5.977234,50.431123],[5.977015,50.431048],[5.976885,50.430968],[5.976796,50.430874],[5.976725,50.430732],[5.976737,50.430591],[5.977033,50.429747],[5.977027,50.429601],[5.97698,50.429469],[5.97682,50.429323],[5.97663,50.429224],[5.973257,50.427739],[5.973044,50.427682],[5.972831,50.427678],[5.972606,50.42772],[5.972422,50.427805],[5.972292,50.427927],[5.972239,50.42805],[5.972227,50.428182],[5.972292,50.428305],[5.97241,50.428432],[5.972582,50.428521],[5.974056,50.429101],[5.974216,50.429205],[5.974304,50.429309],[5.97434,50.429431],[5.974322,50.429582],[5.973712,50.430723],[5.973523,50.431189],[5.973091,50.432627],[5.972878,50.433452],[5.972831,50.433593],[5.972724,50.433744],[5.972582,50.433867],[5.972369,50.433999],[5.972132,50.434098],[5.971872,50.434164],[5.971599,50.434192],[5.970717,50.43423],[5.97038,50.434206],[5.970072,50.43415],[5.969759,50.434065],[5.969504,50.433956],[5.969208,50.433782],[5.969019,50.433608],[5.968812,50.433358],[5.967977,50.432028],[5.967231,50.430845],[5.967071,50.430661],[5.966882,50.430534],[5.966622,50.43044],[5.966361,50.430393],[5.966119,50.430388],[5.965876,50.430421],[5.965669,50.430482],[5.965325,50.430624],[5.9651,50.430685],[5.964828,50.430713],[5.964556,50.430694],[5.964307,50.430643],[5.964094,50.430548],[5.963958,50.43044],[5.963792,50.430294],[5.962425,50.428927],[5.962289,50.428847],[5.962123,50.42879],[5.961922,50.428762],[5.961697,50.428771],[5.961502,50.428828],[5.960578,50.429257],[5.960034,50.429511],[5.959898,50.429624],[5.959756,50.429761],[5.959673,50.429893],[5.959614,50.430049],[5.959602,50.430209],[5.959643,50.430402],[5.959738,50.430567],[5.959862,50.430779],[5.960046,50.4311],[5.960365,50.431463],[5.960715,50.431779],[5.961247,50.43216],[5.962135,50.432712],[5.962656,50.432971],[5.9631,50.433136],[5.965385,50.433895],[5.965716,50.434027],[5.96603,50.434183],[5.96632,50.434357],[5.966568,50.434546],[5.966799,50.434744],[5.967107,50.435106],[5.967356,50.435455],[5.967924,50.436261],[5.968024,50.436436],[5.968084,50.436624],[5.968095,50.43686],[5.968036,50.437072],[5.967699,50.437624],[5.967332,50.438232],[5.966888,50.438991],[5.966775,50.439273],[5.966669,50.439608],[5.966604,50.439919],[5.966562,50.440183],[5.966432,50.441404],[5.966456,50.441484],[5.966533,50.441541],[5.966651,50.44156],[5.966852,50.441541],[5.96706,50.441541],[5.967202,50.44156],[5.967296,50.441626],[5.96732,50.441701],[5.967261,50.4418],[5.966533,50.442559],[5.96502,50.444251]]},{"name":"Zandvoort","country":"Nederland","length":4259,"coordinates":[[4.540491,52.388408],[4.542096,52.390776],[4.542706,52.391645],[4.542844,52.391741],[4.543031,52.391795],[4.543235,52.391811],[4.543424,52.391787],[4.543602,52.391713],[4.543726,52.39162],[4.543792,52.391504],[4.543797,52.391375],[4.54362,52.391124],[4.543111,52.390368],[4.542947,52.390016],[4.542881,52.389649],[4.542916,52.389305],[4.542863,52.389165],[4.542738,52.389071],[4.542488,52.388947],[4.542219,52.388882],[4.541476,52.388705],[4.541285,52.388617],[4.541233,52.388487],[4.541226,52.38837],[4.541303,52.388251],[4.541447,52.388166],[4.541627,52.388121],[4.541903,52.388125],[4.543264,52.38839],[4.543896,52.388462],[4.544441,52.388473],[4.544923,52.388451],[4.545379,52.388404],[4.545704,52.388343],[4.546236,52.388274],[4.546727,52.388248],[4.547075,52.388292],[4.547494,52.388359],[4.547998,52.388514],[4.54859,52.38875],[4.548991,52.388866],[4.549348,52.388929],[4.549819,52.388961],[4.55019,52.388956],[4.551737,52.388898],[4.552094,52.388848],[4.552425,52.388747],[4.55266,52.388624],[4.552811,52.388493],[4.552958,52.388343],[4.553036,52.38817],[4.553061,52.387987],[4.553033,52.387808],[4.552947,52.387626],[4.552761,52.387428],[4.55205,52.386836],[4.551788,52.386573],[4.551194,52.38579],[4.550909,52.385729],[4.550557,52.385704],[4.55022,52.385714],[4.549823,52.385755],[4.549411,52.385841],[4.54897,52.38597],[4.548533,52.38616],[4.548263,52.386343],[4.548214,52.386455],[4.548257,52.386573],[4.548425,52.386721],[4.548665,52.386815],[4.549018,52.386894],[4.549621,52.386952],[4.550202,52.387041],[4.550732,52.387165],[4.551025,52.387291],[4.551136,52.387442],[4.551151,52.387607],[4.551056,52.387771],[4.550811,52.38792],[4.550591,52.387967],[4.549448,52.388052],[4.548297,52.38805],[4.547074,52.38796],[4.54604,52.387801],[4.5454,52.387678],[4.544694,52.387518],[4.544019,52.387343],[4.543469,52.387144],[4.543267,52.387091],[4.543123,52.387108],[4.542988,52.387222],[4.542844,52.387388],[4.542646,52.387463],[4.542392,52.387469],[4.542144,52.387398],[4.542012,52.387289],[4.541951,52.387172],[4.542012,52.386934],[4.542566,52.38496],[4.542578,52.384828],[4.542517,52.384693],[4.542419,52.384579],[4.542324,52.384506],[4.542089,52.384409],[4.541838,52.384374],[4.540774,52.384363],[4.540557,52.38437],[4.540241,52.3844],[4.539914,52.384465],[4.539645,52.38454],[4.539287,52.384712],[4.539054,52.384902],[4.538895,52.385065],[4.538779,52.385285],[4.538742,52.385478],[4.538775,52.385793],[4.538873,52.386017],[4.540408,52.38829],[4.540491,52.388408]]},{"name":"Red Bull Ring","country":"Oostenrijk","length":4318,"coordinates":[[14.765119,47.220023],[14.763977,47.219817],[14.761148,47.219294],[14.760953,47.219284],[14.760823,47.219364],[14.760604,47.219652],[14.759911,47.220288],[14.759159,47.221014],[14.758568,47.221655],[14.758029,47.222287],[14.757147,47.223593],[14.756904,47.223941],[14.756531,47.224351],[14.755957,47.224828],[14.755004,47.225478],[14.754122,47.226077],[14.754069,47.226157],[14.754075,47.226242],[14.754176,47.226284],[14.754407,47.226312],[14.755129,47.226369],[14.755851,47.226388],[14.756597,47.226383],[14.757307,47.226336],[14.75813,47.226246],[14.760645,47.225916],[14.761793,47.225813],[14.764273,47.225742],[14.764475,47.225695],[14.764599,47.225601],[14.764646,47.225497],[14.764634,47.225388],[14.764569,47.225285],[14.764321,47.225044],[14.764125,47.224884],[14.763764,47.224667],[14.763368,47.224521],[14.762888,47.224413],[14.762367,47.224356],[14.761823,47.22438],[14.75971,47.224611],[14.759426,47.224587],[14.759195,47.224531],[14.758994,47.224436],[14.758816,47.224309],[14.758704,47.224158],[14.758644,47.223993],[14.758633,47.223842],[14.758668,47.223677],[14.758733,47.223555],[14.759757,47.222339],[14.759929,47.222211],[14.760201,47.222094],[14.760515,47.222046],[14.760817,47.222065],[14.761136,47.222155],[14.761332,47.222263],[14.761533,47.222433],[14.761722,47.222598],[14.761924,47.222739],[14.762166,47.222852],[14.76245,47.222966],[14.762847,47.223065],[14.763261,47.223126],[14.76654,47.223173],[14.769062,47.223215],[14.769328,47.223211],[14.769588,47.223149],[14.769802,47.223041],[14.769973,47.222895],[14.770103,47.222702],[14.770618,47.221523],[14.770648,47.221415],[14.770618,47.221335],[14.770559,47.221273],[14.770358,47.221165],[14.770092,47.221057],[14.769748,47.220939],[14.769358,47.220826],[14.768896,47.220722],[14.765119,47.220023]]},{"name":"Nürburgring GP","country":"Duitsland","length":5148,"coordinates":[[6.947632,50.335537],[6.943719,50.332988],[6.942907,50.332478],[6.942516,50.332285],[6.942135,50.332104],[6.941286,50.331732],[6.941108,50.331717],[6.940995,50.331756],[6.940938,50.331846],[6.940976,50.331975],[6.941093,50.33226],[6.941281,50.332509],[6.941654,50.332942],[6.941684,50.333045],[6.941675,50.333175],[6.941605,50.333317],[6.941453,50.333449],[6.941298,50.333536],[6.941111,50.333597],[6.940896,50.333625],[6.940748,50.333621],[6.939849,50.333536],[6.93944,50.333465],[6.939077,50.333391],[6.93881,50.333286],[6.938663,50.3332],[6.9386,50.333111],[6.938597,50.332978],[6.93864,50.332849],[6.93882,50.33274],[6.939061,50.332695],[6.939491,50.332709],[6.939728,50.332703],[6.939866,50.332661],[6.939997,50.332565],[6.940023,50.332453],[6.939988,50.332176],[6.939913,50.331765],[6.939732,50.331097],[6.939634,50.330758],[6.939545,50.330467],[6.939461,50.330271],[6.939108,50.32959],[6.938795,50.328934],[6.93869,50.328731],[6.938671,50.328629],[6.938659,50.328532],[6.938704,50.328405],[6.938776,50.328297],[6.938884,50.328187],[6.939042,50.32809],[6.939154,50.328044],[6.939627,50.3279],[6.940192,50.327734],[6.940356,50.327656],[6.940445,50.327566],[6.940487,50.327486],[6.940494,50.327389],[6.94048,50.327335],[6.940426,50.327215],[6.940248,50.327105],[6.939541,50.326866],[6.938607,50.326529],[6.938162,50.326343],[6.937717,50.326141],[6.937029,50.325742],[6.936664,50.325513],[6.936325,50.325246],[6.935997,50.324974],[6.935699,50.324692],[6.935158,50.324106],[6.934986,50.323994],[6.934792,50.323949],[6.934624,50.323947],[6.934439,50.323983],[6.934282,50.324058],[6.934174,50.324159],[6.934135,50.324278],[6.934139,50.324393],[6.934209,50.324508],[6.934495,50.324693],[6.936805,50.326167],[6.937077,50.326341],[6.93718,50.326443],[6.937276,50.326582],[6.937344,50.326745],[6.937358,50.326964],[6.937304,50.327159],[6.937145,50.327463],[6.937105,50.327619],[6.937105,50.327877],[6.937176,50.328086],[6.938193,50.330114],[6.938635,50.330998],[6.938785,50.331344],[6.938757,50.331459],[6.938647,50.331593],[6.938567,50.33165],[6.938462,50.331687],[6.936717,50.33218],[6.936517,50.33229],[6.936409,50.332399],[6.936348,50.332529],[6.936334,50.332709],[6.936377,50.332827],[6.936479,50.332958],[6.936718,50.333154],[6.938202,50.3343],[6.939672,50.335443],[6.939831,50.335524],[6.940034,50.335618],[6.940308,50.335701],[6.941366,50.335895],[6.946036,50.336678],[6.946094,50.336714],[6.946101,50.336772],[6.946059,50.336868],[6.94602,50.336984],[6.946052,50.337066],[6.946251,50.337141],[6.947042,50.337371],[6.947536,50.33746],[6.94923,50.337712],[6.949476,50.337712],[6.949701,50.337641],[6.949868,50.337524],[6.949952,50.337417],[6.949985,50.337315],[6.949983,50.337164],[6.949908,50.337021],[6.947668,50.33556],[6.947668,50.33556],[6.947632,50.335537]]}].map(prep).map(timingGeometry);
function prep(t){const [lon,lat]=t.coordinates[0],xf=111195*Math.cos(lat*Math.PI/180);return {...t,lon,lat,xf,p:t.coordinates.map(([x,y])=>[(x-lon)*xf,-(y-lat)*111195])}}
function timingGeometry(t){
 const d=[0];for(let i=1;i<t.p.length;i++)d.push(d[i-1]+Math.hypot(t.p[i][0]-t.p[i-1][0],t.p[i][1]-t.p[i-1][1]));
 return {...t,d,len:d[d.length-1]};
}
function locateLap(t,p){
 let best={dist:Infinity,s:0};for(let i=1;i<t.p.length;i++){const a=t.p[i-1],b=t.p[i],x=b[0]-a[0],y=b[1]-a[1],q=x*x+y*y;if(!q)continue;const f=Math.max(0,Math.min(1,((p[0]-a[0])*x+(p[1]-a[1])*y)/q)),dist=Math.hypot(p[0]-a[0]-f*x,p[1]-a[1]-f*y);if(dist<best.dist)best={dist,s:(t.d[i-1]+f*Math.sqrt(q))%t.len}}return best;
}
function lapState(){return {prev:null,start:null,progress:0,high:0,next:1}}
function lapStep(state,s,ts,len,accuracy){
 // Pure timing state. A lap is anchored only by a forward reference crossing.
 // Each ordered eighth of the track must be visited, without stale or implausible fixes.
 if(!Number.isFinite(s)||!Number.isFinite(ts)||!Number.isFinite(accuracy)||accuracy>15||accuracy<0)return {state:lapState()};
 const cur={s,ts};if(!state.prev)return {state:{...lapState(),prev:cur}};
 const old=state.prev,dt=(ts-old.ts)/1000;if(dt===0)return {state};
 if(dt<0||dt>3)return {state:{...lapState(),prev:cur}};
 let delta=s-old.s;if(delta>len/2)delta-=len;if(delta< -len/2)delta+=len;
 if(delta>Math.min(len/16,120*dt+25)||delta< -25)return {state:{...lapState(),prev:cur}};
 let n={...state,prev:cur},lap=null;
 const crossing=delta>0&&s<old.s&&old.s>len*.9&&s<len*.1;
 if(crossing){
  const at=old.ts+(ts-old.ts)*(len-old.s)/delta;
  if(n.start!==null&&n.next===8&&n.high>=len*.875&&n.progress+delta>=len-35&&at-n.start>=Math.max(20000,len/100*1000)){
   lap=at-n.start;
  }
  // Tiny repeated crossings while stationary must not restart an armed lap.
  if(n.start===null||lap!==null||n.high>len*.5){n={prev:cur,start:at,progress:s,high:s,next:1};return {state:n,lap}}
 }
 if(n.start!==null){
  n.progress+=delta;n.high=Math.max(n.high,n.progress);
  // A checkpoint counts only if approached in sequence and near its actual arc position.
  if(n.next<8&&delta>0&&n.high>=len*n.next/8&&s>=len*n.next/8&&s<len*n.next/8+Math.min(len/16,delta+30))n.next++;
  if(n.progress< -35||n.high>len*1.1)n={...lapState(),prev:cur};
 }
 return {state:n,lap};
}
function nearest(t,p){let d=Infinity;for(let i=1;i<t.p.length;i++){const a=t.p[i-1],b=t.p[i],x=b[0]-a[0],y=b[1]-a[1],f=Math.max(0,Math.min(1,((p[0]-a[0])*x+(p[1]-a[1])*y)/(x*x+y*y||1)));d=Math.min(d,Math.hypot(p[0]-a[0]-f*x,p[1]-a[1]-f*y))}return d}
function matches(tracks,lon,lat){return tracks.map(t=>{const p=[(lon-t.lon)*t.xf,-(lat-t.lat)*111195];return {t,p,d:nearest(t,p)}}).sort((a,b)=>a.d-b.d)}
function invalid(f,now){if(!f)return "Wachten op locatie";if(!Number.isFinite(f.timestamp)||now-f.timestamp>3000||f.timestamp>now+1000)return "Locatie verouderd";if(!Number.isFinite(f.accuracy)||f.accuracy<0||f.accuracy>15)return "Onvoldoende nauwkeurigheid";return ""}
const $=id=>document.getElementById(id);
let watch=null,session=0,fix=null,lastFix=null,interval=null,view=500,cam=null,target=null,currentTrack=null,lock=null,error="",lastFrame=0;
for(const img of document.querySelectorAll("[data-logo]")){const src=window.GREMMER_BRANDING?.[img.dataset.logo];if(src){img.onload=()=>{img.hidden=false;if(img.nextElementSibling?.classList.contains("fallback"))img.nextElementSibling.hidden=true};img.src=src;}}

const recordsKey="gremmer-gps-reference-records-v1";
let records={};try{const saved=JSON.parse(localStorage.getItem(recordsKey)||"{}");for(const t of tracks){const v=saved?.[t.name];if(Number.isFinite(v)&&v>=20000&&v<86400000)records[t.name]=v}}catch(_){}
let timedTrack=null,timing=lapState(),lastTimed=null,sessionLaps=0,storageFailed=false;
function fmtLap(ms){if(!Number.isFinite(ms))return "—";const q=Math.round(ms/100),m=Math.floor(q/600),sec=Math.floor(q%600/10);return m+":"+String(sec).padStart(2,"0")+"."+q%10}
function renderRecords(){const root=$("recordList");root.replaceChildren();for(const t of tracks){const row=document.createElement("div"),name=document.createElement("span"),val=document.createElement("strong");row.className="record-row";name.textContent=t.name;val.textContent=fmtLap(records[t.name]);row.append(name,val);root.append(row)}$("recordNote").textContent=storageFailed?"Opslaan op dit apparaat niet gelukt; tijden blijven alleen deze sessie beschikbaar.":"Beste GPS-tijden worden alleen op dit apparaat bewaard."}
function resetTiming(){timing=lapState();$("lapState").textContent="Wachten op volledige ronde";}
function updateTiming(best,f){
 if(timedTrack!==best.t.name){timedTrack=best.t.name;timing=lapState();lastTimed=null;sessionLaps=0;}
 const loc=locateLap(best.t,best.p),result=lapStep(timing,loc.s,f.timestamp,best.t.len,f.accuracy);timing=result.state;
 if(result.lap&&result.lap<86400000){lastTimed=result.lap;sessionLaps++;const old=records[timedTrack];if(!old||result.lap<old){records[timedTrack]=result.lap;try{localStorage.setItem(recordsKey,JSON.stringify(records))}catch(_){storageFailed=true}renderRecords()}}
 $("lastLap").textContent=fmtLap(lastTimed);$("bestLap").textContent=fmtLap(records[timedTrack]);$("lapCount").textContent=String(sessionLaps);
 $("lapState").textContent=timing.start===null?"Wachten op referentielijn":"Ronde wordt gemeten";
}
renderRecords();

function status(s){$("status").textContent=s}
function clearMap(){resetTiming();headingSample=null;cam=null;target=null;currentTrack=null;$("mapbox").hidden=true;document.body.classList.remove("live-wide");}
function stop(msg="GPS uitgeschakeld"){session++;if(watch!==null){navigator.geolocation.clearWatch(watch);watch=null}screenAwake.set(false);fix=null;lastFix=null;interval=null;error="";$("start").disabled=false;$("stop").disabled=true;for(const id of ["accuracy","age","speed","interval","circuit"])$(id).textContent="—";clearMap();status(msg)}

function createScreenAwake(){
 let wanted=false,held=null,pending=false,epoch=0;
 const info=document.getElementById("wakeInfo");
 function report(msg){info.textContent=msg;}
 function release(){
  epoch++;const old=held;held=null;
  if(old&&!old.released)old.release().catch(()=>{});
 }
 async function request(){
  if(!wanted||document.hidden||pending||(held&&!held.released))return;
  if(!navigator.wakeLock){report("Scherm aanhouden niet ondersteund · stel automatisch slot zo nodig in op Nooit.");return}
  pending=true;const token=epoch;report("Scherm aanhouden aanvragen…");
  try{
   const next=await navigator.wakeLock.request("screen");
   if(token!==epoch||!wanted||document.hidden){await next.release().catch(()=>{});return}
   held=next;
   if(next.released){held=null;report("Scherm aanhouden niet actief · tik om opnieuw te proberen.");return}
   report("Scherm aanhouden: actief");
   next.addEventListener("release",()=>{if(held!==next)return;held=null;if(wanted&&!document.hidden)report("Scherm aanhouden onderbroken · tik om opnieuw te proberen.");});
  }catch(_){if(token===epoch&&wanted&&!document.hidden)report("Scherm aanhouden niet actief · tik om opnieuw te proberen of stel automatisch slot in op Nooit.")}
  finally{pending=false;if(token!==epoch&&wanted&&!document.hidden)request();}
 }
 function set(on){wanted=on;if(on){request()}else{release();report("Scherm aanhouden: uit")}}
 document.addEventListener("visibilitychange",()=>{if(document.hidden)release();else if(wanted)request()});
 document.addEventListener("pointerup",()=>{if(wanted)request()});
 window.addEventListener("pagehide",()=>set(false));
 window.addEventListener("pageshow",()=>{if(wanted)request()});
 return {set};
}
const screenAwake=createScreenAwake();

function begin(){if(watch!==null)return;mapHeading=null;headingTarget=null;headingSample=null;headingTrack=null;timedTrack=null;lastTimed=null;sessionLaps=0;resetTiming();$("lastLap").textContent="—";$("bestLap").textContent="—";$("lapCount").textContent="0";if(!window.isSecureContext||!navigator.geolocation){status("Locatie niet beschikbaar. Open via HTTPS in Safari.");return}const token=++session;status("Wachten op locatie…");$("start").disabled=true;$("stop").disabled=false;try{watch=navigator.geolocation.watchPosition(pos=>{if(token!==session||document.hidden)return;const c=pos.coords;if(!Number.isFinite(c.latitude)||!Number.isFinite(c.longitude)||Math.abs(c.latitude)>90||Math.abs(c.longitude)>180){fix=null;error="Ongeldige locatie";clearMap();return}if(lastFix!==null&&pos.timestamp<=lastFix)return;interval=lastFix===null?null:pos.timestamp-lastFix;lastFix=pos.timestamp;fix={timestamp:pos.timestamp,accuracy:c.accuracy,speed:c.speed,heading:c.heading,lat:c.latitude,lon:c.longitude};error=""},e=>{if(token!==session)return;fix=null;clearMap();error=e.code===1?"Locatietoestemming geweigerd. Controleer Safari-instellingen.":e.code===2?"Locatie niet beschikbaar.":"Locatie-time-out.";if(e.code===1)stop(error)},{enableHighAccuracy:true,maximumAge:0,timeout:10000});screenAwake.set(true)}catch(e){stop("Locatie kon niet worden gestart")}}
function update(now){if(watch===null)return;if(error){status(error);clearMap();return}if(!fix){status("Wachten op locatie…");clearMap();return}
$("accuracy").textContent=Number.isFinite(fix.accuracy)?"± "+Math.round(fix.accuracy)+" m":"—";$("age").textContent=(Math.max(0,now-fix.timestamp)/1000).toFixed(1)+" s";$("speed").textContent=Number.isFinite(fix.speed)?Math.round(fix.speed*3.6)+" km/u":"Onbekend";$("interval").textContent=interval===null?"—":Math.round(interval)+" ms";const why=invalid(fix,now);
if(why){status(why);$("circuit").textContent="—";clearMap();return}
const hits=matches(tracks,fix.lon,fix.lat),best=hits[0];if(best.d>25||hits[1].d<best.d+30){status("Geen betrouwbare overeenkomst met een beschikbare circuitkaart");$("circuit").textContent="—";clearMap();return}
$("circuit").textContent=best.t.name;updateHeading(best,fix);status(headingTarget===null?"Locatie zichtbaar · rijrichting nog onbekend":"Locatie zichtbaar · rijrichting boven");$("mapbox").hidden=false;
updateTiming(best,fix);
return best}

let markerColor="blue";
try{if(localStorage.getItem("gremmer-marker-color")==="red")markerColor="red"}catch(_){}
function syncMarker(){for(const b of document.querySelectorAll("[data-marker]"))b.setAttribute("aria-pressed",String(b.dataset.marker===markerColor))}
for(const b of document.querySelectorAll("[data-marker]"))b.onclick=()=>{markerColor=b.dataset.marker==="red"?"red":"blue";try{localStorage.setItem("gremmer-marker-color",markerColor)}catch(_){}syncMarker()};
syncMarker();
let zoom="all",mapHeading=null;
function validZoom(v){return v==="all"||(/^\d+$/.test(v)&&Number(v)>=350&&Number(v)<=2000&&Number(v)%50===0)}
try{const saved=localStorage.getItem("gremmer-live-zoom");if(saved&&validZoom(saved))zoom=saved}catch(_){}
function nextZoom(current,dir){
 if(current==="all")return dir<0?"2000":"all";
 const n=Number(current);
 if(dir>0&&n>=2000)return "all";
 return String(Math.max(350,Math.min(2000,n+dir*100)));
}
function syncZoom(){
 const el=$("zoomSelect"),values=new Set([350, ...Array.from({length:17},(_,i)=>400+i*100)]);
 if(zoom!=="all")values.add(Number(zoom));
 el.replaceChildren();
 for(const v of [...values].sort((a,b)=>a-b).map(String).concat("all")){const opt=document.createElement("option");opt.value=v;opt.textContent=v==="all"?"Hele baan":Number(v).toLocaleString("nl-NL")+" m";el.append(opt)}
 el.value=zoom;$("zoomOut").disabled=zoom==="all";$("zoomIn").disabled=zoom==="350";
}
function setZoom(v){if(!validZoom(v))return;zoom=v;try{localStorage.setItem("gremmer-live-zoom",zoom)}catch(_){}syncZoom()}
$("zoomSelect").onchange=()=>setZoom($("zoomSelect").value);
$("zoomOut").onclick=()=>setZoom(nextZoom(zoom,1));
$("zoomIn").onclick=()=>setZoom(nextZoom(zoom,-1));
syncZoom();
function smoothHeading(current,target,dt){
 if(!Number.isFinite(target))return Number.isFinite(current)?current:0;
 if(!Number.isFinite(current))return target;
 const diff=Math.atan2(Math.sin(target-current),Math.cos(target-current));
 return current+Math.sign(diff)*Math.min(Math.abs(diff)*(1-Math.exp(-Math.max(0,Math.min(.1,dt))*5)),Math.max(0,Math.min(.1,dt))*2.2);
}
function headingProjection(points,w,h,position,heading,zoom,mx,top,bottom){
 const co=Math.cos(heading),si=Math.sin(heading),rot=p=>[p[0]*co+p[1]*si,-p[0]*si+p[1]*co];
 if(zoom!=="all"){const k=Math.min(w,h)/Number(zoom),c=rot(position);return {k,project:p=>{const q=rot(p);return [w/2+(q[0]-c[0])*k,h*.60+(q[1]-c[1])*k]}}}
 const pts=points.map(rot),xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),a=Math.min(...xs),b=Math.max(...xs),c=Math.min(...ys),d=Math.max(...ys);
 const k=Math.min(Math.max(1,w-2*mx)/Math.max(1,b-a),Math.max(1,h-top-bottom)/Math.max(1,d-c));
 return {k,project:p=>{const q=rot(p);return [w/2+(q[0]-(a+b)/2)*k,(top+h-bottom)/2+(q[1]-(c+d)/2)*k]}};
}
function fixedProjection(points,w,h,wide,position){
 const mx=wide?Math.min(70,w*.1):25,top=wide?25:25,bottom=wide?65:25;
 return headingProjection(points,w,h,position,mapHeading??0,zoom,mx,top,bottom);
}
function renderFixed(ctx,w,h,points,position,wide,accuracy){
 ctx.fillStyle="#0b0e12";ctx.fillRect(0,0,w,h);
 ctx.strokeStyle="#202830";ctx.lineWidth=.6;
 for(let x=20;x<w;x+=45){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,h);ctx.stroke()}
 for(let y=20;y<h;y+=45){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke()}
 const {k,project}=fixedProjection(points,w,h,wide,position);
 ctx.beginPath();points.forEach((v,i)=>{const a=project(v);i?ctx.lineTo(...a):ctx.moveTo(...a)});
 ctx.strokeStyle="#ffffff";ctx.lineWidth=wide?6:5;ctx.lineJoin="round";ctx.lineCap="round";ctx.stroke();
 const pos=project(position),r=wide?11:10,color=markerColor==="red"?"#ff243d":"#008fff";
 ctx.beginPath();ctx.arc(...pos,Math.max(r+6,Number.isFinite(accuracy)?accuracy*k:0),0,Math.PI*2);ctx.fillStyle=color+"38";ctx.fill();
 ctx.beginPath();ctx.arc(...pos,r,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();ctx.strokeStyle="#ffffff";ctx.lineWidth=2.5;ctx.stroke();
}
function measuredHeading(previous,current,fallback){
 if(!current||!Number.isFinite(current.ts))return fallback;
 const moving=Number.isFinite(current.speed)&&current.speed>=2.5;
 if(moving&&Number.isFinite(current.heading)&&current.heading>=0&&current.heading<360)return current.heading*Math.PI/180;
 if(previous&&current.ts>previous.ts&&current.ts-previous.ts<=3000){const dx=current.p[0]-previous.p[0],dy=current.p[1]-previous.p[1],dist=Math.hypot(dx,dy);if(dist>=Math.max(5,previous.accuracy+current.accuracy)&&dist/((current.ts-previous.ts)/1000)>=2.5)return Math.atan2(dx,-dy)}
 return fallback;
}
let headingTarget=null,headingSample=null,headingTrack=null;
function updateHeading(best,f){
 if(headingTrack!==best.t.name){headingTrack=best.t.name;headingSample=null;headingTarget=null;mapHeading=null}
 if(headingSample&&headingSample.ts===f.timestamp)return;
 const current={p:best.p,ts:f.timestamp,accuracy:f.accuracy,speed:f.speed,heading:f.heading};
 headingTarget=measuredHeading(headingSample,current,headingTarget);headingSample=current;
}
function draw(best,dt){if(!best||!fix)return;if(headingTarget!==null)mapHeading=smoothHeading(mapHeading,headingTarget,dt);const wide=window.innerWidth>window.innerHeight&&!$("mapbox").hidden;document.body.classList.toggle("live-wide",wide);const c=$("map"),w=c.clientWidth,h=c.clientHeight;if(!w||!h)return;const dpr=Math.min(2,window.devicePixelRatio||1);if(c.width!==Math.round(w*dpr)||c.height!==Math.round(h*dpr)){c.width=Math.round(w*dpr);c.height=Math.round(h*dpr)}const ctx=c.getContext("2d");ctx.setTransform(dpr,0,0,dpr,0,0);renderFixed(ctx,w,h,best.t.p,best.p,wide,fix.accuracy)}
let best=null,lastUi=0;function frame(ts){const dt=lastFrame?Math.min(.1,(ts-lastFrame)/1000):0;lastFrame=ts;if(ts-lastUi>=150){best=update(Date.now());lastUi=ts}if(best&&fix&&watch!==null&&!$("mapbox").hidden&&!invalid(fix,Date.now()))draw(best,dt);else if(fix&&invalid(fix,Date.now()))clearMap();requestAnimationFrame(frame)}
$("start").onclick=begin;$("stop").onclick=()=>stop();
document.addEventListener("visibilitychange",()=>{if(document.hidden)stop("GPS gestopt – app was op de achtergrond")});window.addEventListener("pagehide",()=>stop());requestAnimationFrame(frame);
