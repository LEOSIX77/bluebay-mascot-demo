const imgs=['pup','1','jump','3','rest'].map(n=>{let i=new Image;i.src=n+'.webp';return i})
function mascot(dog){let visible=true;const ctx=dog.getContext('2d');const ob=new IntersectionObserver(es=>visible=es[0].isIntersecting);ob.observe(dog);
let start=performance.now(),state='hello',last=0,aim=0,tilt=0,navy='#1b336b',reduce=matchMedia('(prefers-reduced-motion:reduce)')
function rotate(x,y,r,fn){ctx.save();ctx.translate(x,y);ctx.rotate(r);ctx.translate(-x,-y);fn();ctx.restore()}
function oval(x,y,w,h,f){ctx.fillStyle=f;ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,7);ctx.fill()}
function stroke(d,w,col){ctx.lineCap='round';ctx.strokeStyle=col;ctx.lineWidth=w;ctx.stroke(new Path2D(d))}
function draw(k){ctx.drawImage(imgs[k],0,0,512,512)}
function clip(d,fn){ctx.save();ctx.clip(new Path2D(d));fn();ctx.restore()}
function word(s,x,y,size,color){ctx.fillStyle=color;ctx.font='bold '+size+'px Arial';ctx.textAlign='center';ctx.fillText(s,x,y)}
const S=Math.sin,pi=Math.PI
function sit(t,u){
let excited=state==='hello'&&u<1.8
rotate(125,404,(excited?.51:.32)*S(t*(excited?21:12)),()=>clip('M0 305H115L116 417H0Z',()=>draw(0)))
ctx.fillStyle='white';ctx.fill(new Path2D('M130 376Q158 319 177 299L264 292Q287 309 300 372Z'))
clip('M108 416L112 374L160 321L283 312L360 345V480H108Z',()=>draw(0))
stroke('M116 385Q124 360 169 319',8,navy);let a=.05*S(t*2)+tilt+(excited?.22*S(u*5):0)
rotate(227,310,a,()=>{
ctx.translate(0,4*S(t*3))
clip('M0 40H380V282L280 316L187 326L133 306H0Z',()=>{clip('M0 0H512V512H0V302L138 262L171 194L0 177Z',()=>draw(0));rotate(163,217,.095*S(t*5)+.06*S(t*9),()=>clip('M0 185L175 194L164 251L125 305H0Z',()=>draw(0)))})
for(let [x,y] of [[219,253],[262,237]]){
oval(x,y,8,8,'white')
if(t%3.2<.14||excited&&u>.6&&u<.87)stroke('M'+(x-6)+' '+y+'q6 -6 12 0',4,navy)
else oval(x+tilt*18,y-1,5.4,5.6,navy)
}
if(state==='help'||state==='客服入口預覽'){stroke('M139 255C108 98 293 87 303 211',13,'#ffb329');oval(145,255,24,33,navy);oval(145,255,14,24,'#ffd05d');stroke('M147 270Q164 313 219 306',7,navy);oval(216,306,14,8,navy)}
})
}
function frame(now){requestAnimationFrame(frame);if(!visible||document.hidden||now-last<33||!imgs.every(i=>i.naturalWidth))return;last=now
let t=reduce.matches?1:now/1000,u=reduce.matches?5:(now-start)/1000
tilt+=(aim-tilt)*.13
ctx.setTransform(.5,0,0,.5,0,0);ctx.clearRect(0,0,800,720)
let jump=['ticket','fetch'].includes(state)&&u<2.45, air=jump?Math.max(0,Math.min(1,(u-.38)/1.15)):0,h=168*S(pi*air)
oval(390,638,176-h*.43,15,'#17326424')
ctx.save();ctx.translate(396,637);ctx.scale(1.13,1.13);ctx.translate(-216,-450)
if(state==='sleep'){
ctx.translate(-24,0);ctx.translate(0,450);ctx.scale(1,.99+.025*S(3*t));ctx.translate(0,-450);draw(4)
for(let i=0;i<2;i++){let z=(t*.55+i*.5)%1;ctx.globalAlpha=S(pi*z);word('Z',390+48*z,240-104*z,33+26*z,navy)}
}else if(jump&&u<1.78){
if(u<.38){ctx.translate(-20,42*S(u*8));draw(1)}
else if(u<1.53){ctx.translate(-85+116*air,28-h*.86);rotate(240,260,-.18+.32*air,()=>draw(state==='fetch'&&air>.56?3:2))}
else{ctx.translate(-15,0);draw(1)}
}else{let wob=jump?.13*S((u-1.78)*14)*Math.exp(-4*(u-1.78)):0;ctx.translate(0,450);ctx.scale(1+wob,1-wob+.013*S(3*t));ctx.translate(0,-450);sit(t,u)}
ctx.restore()
if(jump){
let ticket=state==='ticket',progress=Math.min(1,u/1.1),x=680-100*progress,y=370-223*S(progress*pi*.68)
if(u>1.1){x-=Math.min(1,(u-1.1)*1.6)*142;y-=Math.min(1,(u-1.1)*1.6)*125}
ctx.save();ctx.globalAlpha=Math.min(1,u*6,Math.max(0,(1.82-u)*3));ctx.translate(x,y);ctx.rotate(-.32+.2*S(u*7));ctx.fillStyle='#ffcd50';ctx.strokeStyle=navy;ctx.lineWidth=8;ctx.beginPath();ctx.roundRect(-94,-50,188,100,16);ctx.fill();ctx.stroke();word(ticket?'$50':'✓',0,22,62,navy);ctx.restore()
if(u>1.13){let v=(u-1.13)/1.32;for(let i=0;i<16;i++){let a=i*2.4;ctx.save();ctx.globalAlpha=1-v;ctx.translate(392+S(a)*(65+290*v),183+Math.cos(a)*140*v+300*v*v);ctx.rotate(a+v*6);ctx.fillStyle=['#ffb826','#49b9b1','#fa775c'][i%3];ctx.fillRect(-7,-16,14,32);ctx.restore()}}
}
}

requestAnimationFrame(frame);return next=>{state=next;start=performance.now()}}