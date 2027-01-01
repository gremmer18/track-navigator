// Shared renderer for the lap navigator and the corner analysis view.
const RaceRoad=(()=>{
 const red='#cf352f',white='#faf7eb',blue='#118cc9';
 const configs=[
  [[red,'#ffcb18'],'#1c865d','#708349','#bfb49d',2.45],
  [[red,white],'#277e65','#929261','#c8b590',2.85],
  [[red,white],'#234786','#83964e','#beb59f',2.15],
  [[red,white],'#208b73','#758846','#cabda6',2.35],
  [[red,white,blue,white],'#07996c','#839051','#c9b797',3.65],
  [[red,white],'#178c6a','#657e48','#b9ac92',2.2],
  [[red,white,blue,white],'#526878','#8b8b51','#bca98c',1.65],
  [[red,white],'#787966','#778447','#d4c2a2',2.5]
 ];
 const cycle=(i,n)=>(i%n+n)%n;
 function prepare(row,id){
  const buf=Uint8Array.from(atob(row.deltas),c=>c.charCodeAt(0)),v=new DataView(buf.buffer),a=row.first.slice();
  const n=1+buf.length/16,step=row.len/n,points=[];
  for(let i=0;i<n;i++){
   if(i)for(let k=0;k<8;k++)a[k]+=v.getInt16(16*(i-1)+k*2,true);
   points.push(a.map(x=>x/1000))
  }
  return finish({...row,id:row.id,key:id,n,step,points,schematic:!row.model})
 }
 function finish(t){
  const {points,n,step,turns}=t,at=i=>points[cycle(i,n)];
  const p=points.map(a=>[a[2],a[3]]);p.push(p[0]);t.p=p;t.d=p.map((_,i)=>i*step);
  t.corners=turns.map(([i,num,name],j)=>{
   const a=at(i-9),b=at(i),c=at(i+9),cross=(b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]);
   const prev=cycle(i-turns[cycle(j-1,turns.length)][0],n),next=cycle(turns[(j+1)%turns.length][0]-i,n);
   return {i,peak:i,n:num,name,dist:i*step,sign:cross>=0?1:-1,prev,next}
  });
  const [colors,,, ,block]=configs[t.key],profiles=[],fans=[];
  const isFilm=j=>t.kerbs?.turn===j+1;
  const filmAnchor=t.kerbs?t.corners[t.kerbs.turn-1].i:null;
  for(let [j,c] of t.corners.entries()){
   const {i,sign,prev,next}=c;
   let before=Math.min(36,Math.round(prev*(sign===t.corners[cycle(j-1,turns.length)].sign?.50:.31)));
   let after=Math.min(40,Math.round(next*(sign===t.corners[(j+1)%turns.length].sign?.50:.31)));
   c.in=i-before;c.out=i+after;c.start=c.in-12;c.end=c.out+12;
   const angle=m=>{const u=at(m-4),w=at(m+4);return Math.atan2(w[1]-u[1],w[0]-u[0])};
   const delta=angle(i+14)-angle(i-14),turn=Math.abs(Math.atan2(Math.sin(delta),Math.cos(delta)));
   const inner=Math.min(29,9+12*turn),outer=Math.min(65,25+turn*19);
   fans.push({side:-sign,a:i-Math.min(prev*.42,outer/step),b:i+Math.min(next*.60,(outer+44)/step),width:Math.min(37,8+turn*14)});
   if(isFilm(j)){
    for(const obj of t.kerbs.profiles)profiles.push({...obj,a:i+obj.start/step,b:i+obj.end/step,side:obj.side==='left'?-1:1,film:true});
    continue
   }
   function add(side,a,b,w){
    if(filmAnchor!=null){
     for(const run of t.kerbs.profiles){
      if((run.side==='left'?-1:1)!==side)continue;
      const l=filmAnchor+run.start/step,h=filmAnchor+run.end/step;
      if(a<h&&b>l){if(i>filmAnchor)a=Math.max(a,h+1);else b=Math.min(b,l-1)}
     }
    }
    if(b-a>2)profiles.push({side,a,b,width:w,colors,block});
   }
   add(sign,i-Math.min(.34*prev,inner/step),i+Math.min(.38*next,(inner+5)/step),1.45);
   // Limit entry/exit paint to the available space and the side used by the line.
   const lateral=j=>{const a=at(j),dx=a[6]-a[4],dy=a[7]-a[5];return 2*((a[2]-a[0])*dx+(a[3]-a[1])*dy)/(dx*dx+dy*dy)};
   if(prev>38&&turn>.34&&-sign*lateral(c.in)>.15)add(-sign,i-Math.min(prev*.49,(outer+50)/step),i-inner/step,1.35);
   if(next>32&&turn>.22&&-sign*lateral(c.out)>.05)add(-sign,i+inner*.65/step,i+Math.min(next*.54,(outer+46)/step),1.56)
  }
  profiles.sort((a,b)=>a.a-b.a);
  t.profiles=[];
  for(const item of profiles){
   const last=t.profiles.slice().reverse().find(x=>x.side===item.side);
   if(last&&!last.film&&!item.film&&item.a<=last.b+2){last.b=Math.max(last.b,item.b);continue}
   t.profiles.push(item)
  }
  t.fans=fans;
  return t
 }
 function paint(g,t,w,h,project,k,overview=false){
  const [colors,green,turf,gravel]=configs[t.key],n=t.n,z=Math.max(k,overview?.62:.44);
  const pts=t.points.map(p=>{
   const m=project(p),l=project([p[4],p[5]]),r=project([p[6],p[7]]),dx=(r[0]-l[0])/2,dy=(r[1]-l[1])/2,len=Math.hypot(dx,dy)||1;
   return [m[0],m[1],dx/len,dy/len,Math.max(len,overview?4:2.9)]
  });
  const at=i=>pts[cycle(i,n)],shift=(p,s,d)=>[p[0]+p[2]*s*(p[4]+d*z),p[1]+p[3]*s*(p[4]+d*z)];
  function edge(s,a,b,d){
   const arr=[];
   function push(i){
    const j=Math.floor(i),f=i-j,val=typeof d==='function'?d((i-a)/(b-a)):d;
    const u=shift(at(j),s,val),v=shift(at(j+1),s,val);
    arr.push([u[0]+(v[0]-u[0])*f,u[1]+(v[1]-u[1])*f])
   }
   push(a);for(let i=Math.floor(a)+1;i<b;i++)push(i);push(b);return arr
  }
  function path(ps){g.beginPath();for(let i=0;i<ps.length;i++){const p=ps[i];if(i)g.lineTo(...p);else g.moveTo(...p)}}
  function line(ps,c,size,dash=[],phase=0){
   path(ps);g.strokeStyle=c;g.lineWidth=size;g.lineCap='butt';g.lineJoin='round';g.setLineDash(dash);g.lineDashOffset=phase;g.stroke();g.lineDashOffset=0;g.setLineDash([])
  }
  function area(ps,c){path(ps);g.closePath();g.fillStyle=c;g.fill()}
  const visible=(a,b)=>{for(let i=Math.floor(a);i<=b;i+=3){const p=at(i);if(p[0]>-90*z&&p[0]<w+90*z&&p[1]>-90*z&&p[1]<h+90*z)return true}return false};
  g.fillStyle=overview?'#171c22':turf;g.fillRect(0,0,w,h);
  if(!overview){g.save();g.fillStyle='#fffdba0c';g.rotate(-.25);const band=Math.max(26,z*18);for(let x=-h;x<w+h;x+=band*2)g.fillRect(x,-h,band,3*h);g.restore();}
  const ls=edge(-1,0,n,0),rs=edge(1,0,n,0);
  if(!overview)for(const a of [ls,rs])line(a,'#636d47',z*9);
  if(!overview)for(const {a,b,side:s,width} of t.fans){
   if(!visible(a,b))continue;
   const spread=f=>4+(overview?width*.38:width)*Math.pow(Math.max(0,Math.sin(Math.PI*f)),1.12);
   const inner=edge(s,a,b,0),outside=edge(s,a,b,spread);
   if(!overview){
    const road=edge(s,a,b,f=>spread(f)+5.5);
    line(road,'#5d6555',3.65*z);line(road,'#85877b',3.15*z);
    line(road,'#e1dfc754',.18*z,[1.6*z,2.4*z])
   }
   area(inner.concat(outside.slice().reverse()),gravel);
   line(outside,'#333b32aa',2*z);line(outside,'#bfc4b9',1.1*z);line(outside,'#faf8ed',.85*z,[2*z,9*z]);
   const runoff=edge(s,a,b,f=>Math.min(spread(f),3.3+Math.sin(Math.PI*f)*(t.key===2?10:4)));
   area(inner.concat(runoff.reverse()),t.key===2?'#218d82':'#777b77');
  }
  if(!overview&&t.kerbs){
   const c=t.corners[t.kerbs.turn-1].peak;
   if(t.key===4){
    const pit=edge(1,c-112,c-24,10.6);
    line(pit,'#727778',7.4*z);line(pit,'#e7e8e0',.26*z);
    const fence=edge(1,c-115,c-26,15);
    line(fence,'#393e3d',1.8*z);line(fence,'#d7dcde',1.1*z);line(fence,'#315789',1.1*z,[8*z,8*z]);
    line(edge(1,c-36,c+68,5.25),'#0289c5',4.8*z);
    line(edge(1,c-28,c+68,7.8),'#c4b498',2*z)
   }
   if(t.key===0){
    const pit=edge(1,c+10,c+92,8);
    line(pit,'#696c6c',7*z);
    for(const d of [5,10.9])line(edge(1,c+10,c+92,d),'#e7e4d6',.21*z);
    const fence=edge(1,c+18,c+92,12.5);
    line(fence,'#202425',1.65*z);line(fence,'#d4d7d4',1.3*z,[7*z,7*z])
   }
   if(t.key===1){
    const outer=edge(1,c-23,c+55,4);
    line(outer,'#242932',1.9*z);line(outer,'#e5e3d8',1.03*z);line(outer,'#686d72',.8*z,[z,4*z])
   }
  }
  for(const a of [ls,rs])line(a,'#777a71',3.6*z);
  for(const {a,b,side:s,width,block,colors} of t.profiles){
   if(!visible(a,b))continue;
   g.save();if(overview)g.globalAlpha=.55;const edgeLine=edge(s,a,b,width/2),unit=Math.max(1.7,z*block);
   line(edge(s,a,b,width+1),t.key===4&&s>0?'#089bca':green,2.1*z);
   const wide=Math.max(1.1,width*z);
   line(edgeLine,colors[1],wide);
   for(let j=0;j<colors.length;j+=2)line(edgeLine,colors[j],wide,[unit,unit*(colors.length-1)],-j*unit);
   if(t.key===2&&s<0)line(edge(s,a,b,.2),'#55ccff',z*.33);
   if(z>1.3)line(edgeLine,'#0e111e33',wide,[.08*z,unit-.08*z]);g.restore()
  }
  g.beginPath();for(const arr of [ls,rs]){g.moveTo(...arr[0]);for(const p of arr)g.lineTo(...p);g.closePath()}
  g.fillStyle='#575e62';g.fill('evenodd');
  if(t.key===1&&t.kerbs&&!overview){
   const c=t.corners[2].i;
   for(let j=0;j<7;j++)line(edge(1,c-20,c+51,-(j+.5)*.62),'rgba(8,19,32,'+(.34-.045*j)+')',.68*z)
  }
  for(const a of [ls,rs]){line(a,'#22272a48',Math.max(1.35,z*.75));line(a,'#f8f6ea',Math.max(.7,z*.235))}
  if(!overview){
   for(const side of [-1,1]){
    const rub=t.p.map((p,i)=>{const a=at(i),[x,y]=project(p);return [x+side*a[2]*.91*k,y+side*a[3]*.91*k]});
    line(rub,'#11192317',k*1.35);line(rub,'#141a252a',k*.43)
   }
  }
  // Stable fine grain cached with the map, never re-generated per animation frame.
  if(!overview&&k>.55){
   if(!paint.texture){let c=document.createElement('canvas');c.width=c.height=160;const d=c.getContext('2d'),im=d.createImageData(160,160);let seed=84;
    for(let i=0;i<im.data.length;i+=4){seed=(Math.imul(seed,1664525)+1013904223)>>>0;im.data[i]=im.data[i+1]=im.data[i+2]=seed&128?255:0;im.data[i+3]=seed>>>28}d.putImageData(im,0,0);paint.texture=c}
   g.fillStyle=g.createPattern(paint.texture,'repeat');g.fillRect(0,0,w,h)
  }
 }
 return {tracks:grCircuits.map(prepare),paint,finish}
})();
