/* Service page heroes. Each block runs only where its element exists. */
(()=>{
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,sb=$('.stp');
let play=!calm;const subs=[];
if(sb){if(calm)sb.remove();else sb.addEventListener('click',()=>{play=!play;sb.setAttribute('aria-pressed',!play);sb.setAttribute('aria-label',play?'Mozgás megállítása':'Mozgás indítása');subs.forEach(f=>f())})}
/* clock that only runs while the hero is visible and not paused; gives ms since start */
const clock=(el,fn)=>{let seen=false,raf=0,last=0,t=0;const go=()=>{if(!raf&&seen&&play){last=0;raf=requestAnimationFrame(tick)}},tick=n=>{raf=0;t+=last?Math.min(60,n-last):0;last=n;fn(t,n);if(seen&&play)raf=requestAnimationFrame(tick)};
  new IntersectionObserver(([e])=>{seen=e.isIntersecting;go()}).observe(el);subs.push(go)};

/* before / after */
const ba=$('.ba');
if(ba){const r=$('input',ba),set=v=>{ba.style.setProperty('--x',v+'%');r.value=v};let hand=false,drag=false;
  const at=e=>{const b=ba.getBoundingClientRect();set(Math.max(0,Math.min(100,(e.clientX-b.left)/b.width*100)))};
  ba.addEventListener('pointerdown',e=>{if(e.button)return;hand=true;drag=true;ba.setPointerCapture(e.pointerId);if(e.pointerType==='mouse'){e.preventDefault();r.focus({preventScroll:true})}at(e)});
  ba.addEventListener('pointermove',e=>{if(drag)at(e)});
  ['pointerup','pointercancel'].forEach(n=>ba.addEventListener(n,()=>{drag=false}));
  r.addEventListener('input',()=>{hand=true;set(+r.value)});
  const end=matchMedia('(max-width:820px)').matches?42:33;
  if(calm)set(end);else{const im=$$('img',ba);Promise.all(im.map(i=>i.decode().catch(()=>{}))).then(()=>{new IntersectionObserver(([e],o)=>{if(!e.isIntersecting)return;o.disconnect();let t0=0;
    const f=n=>{if(hand)return;t0=t0||n;const q=Math.min(1,Math.max(0,(n-t0-900)/1900)),k=q<.5?8*q**4:1-(-2*q+2)**4/2;set(100-(100-end)*k);if(q<1)requestAnimationFrame(f)};requestAnimationFrame(f)},{threshold:.2}).observe(ba)})}}

/* numbers made of dots */
const dc=$('.dots');
if(dc){const cx=dc.getContext('2d'),host=dc.parentElement,box=$('.num'),cap=$$('.num li'),T=cap.map(l=>$('b',l).textContent.replace(/\u00a0/g,' '));
  let W=0,H=0,P=[],sets=[],step=8,rad=3,cur=-1,mx=-999,my=-999;
  const rnd=(a,b)=>a+Math.random()*(b-a);
  const build=()=>{const r=host.getBoundingClientRect(),b=box.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;dc.width=W*d;dc.height=H*d;cx.setTransform(d,0,0,d,0,0);
    const bw=b.width,bh=b.height,ox=b.left-r.left,oy=b.top-r.top,o=document.createElement('canvas').getContext('2d',{willReadFrequently:true});
    step=Math.max(4.6,Math.min(10,bw/150));rad=step*.4;
    sets=T.map(t=>{o.canvas.width=Math.ceil(bw);o.canvas.height=Math.ceil(bh);let f=bh*1.12;o.font=`600 ${f}px "Host Grotesk",Arial`;const m=o.measureText(t).width;if(m>bw){f*=bw/m;o.font=`600 ${f}px "Host Grotesk",Arial`}
      o.textBaseline='alphabetic';o.fillText(t,-f*.03,bh*.5+f*.355);const D=o.getImageData(0,0,o.canvas.width,o.canvas.height).data,pt=[];
      for(let y=step/2;y<bh;y+=step)for(let x=step/2;x<bw;x+=step)if(D[((y|0)*o.canvas.width+(x|0))*4+3]>120)pt.push([x+ox,y+oy]);
      for(let i=pt.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[pt[i],pt[j]]=[pt[j],pt[i]]}return pt});
    const n=Math.max(...sets.map(s=>s.length));
    P=Array.from({length:n},()=>{const x=rnd(0,W),y=rnd(oy-bh*.1,H);return{x,y,vx:0,vy:0,hx:rnd(0,W),hy:rnd(oy-10,H),r:0,a:rnd(0,6.28),s:rnd(.05,.11)}})};
  const PER=4600;
  const frame=t=>{const i=Math.floor(t/PER)%sets.length,loose=t%PER>PER-650;if(i!==cur){cur=i;cap.forEach((l,j)=>l.classList.toggle('on',j===i))}
    const S=sets[i];cx.clearRect(0,0,W,H);cx.fillStyle=i===1?'#FFF8EE':'#141615';cx.beginPath();
    for(let k=0;k<P.length;k++){const p=P[k],q=S[k],free=loose||!q;const tx=free?p.hx+Math.cos(p.a+t*.0004)*16:q[0],ty=free?p.hy+Math.sin(p.a+t*.0005)*16:q[1];
      const s=free?p.s*.35:p.s;p.vx+=(tx-p.x)*s*.16;p.vy+=(ty-p.y)*s*.16;
      const dx=p.x-mx,dy=p.y-my,d2=dx*dx+dy*dy;if(d2<9000){const f=(1-d2/9000)*1.5,l=Math.sqrt(d2)||1;p.vx+=dx/l*f;p.vy+=dy/l*f}
      p.vx*=.84;p.vy*=.84;p.x+=p.vx;p.y+=p.vy;p.r+=((free?rad*.42:rad)-p.r)*.08;cx.moveTo(p.x+p.r,p.y);cx.arc(p.x,p.y,p.r,0,6.283)}
    cx.fill()};
  const still=()=>{cur=1;cap.forEach((l,j)=>l.classList.toggle('on',j===1));cx.clearRect(0,0,W,H);cx.fillStyle='#FFF8EE';cx.beginPath();sets[1].forEach(([x,y])=>{cx.moveTo(x+rad,y);cx.arc(x,y,rad,0,6.283)});cx.fill()};
  if(matchMedia('(hover:hover)').matches){host.addEventListener('pointermove',e=>{const r=host.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});host.addEventListener('pointerleave',()=>{mx=my=-999})}
  host.classList.add('js');
  Promise.race([document.fonts.load('600 100px "Host Grotesk"','0123456789 Ft'),new Promise(r=>setTimeout(r,1500))]).then(()=>{build();if(calm)still();else clock(host,frame);
    let w=innerWidth;addEventListener('resize',()=>{if(innerWidth===w)return;w=innerWidth;build();if(calm)still()})})}

/* one enquiry running through the connected tools */
const fl=$('.flow');
if(fl){const sv=$('svg',fl),[bg,fg]=$$('path',sv),dot=$('circle',sv),li=$$('li',fl);let L=1,at=[];
  const lay=()=>{const r=sv.getBoundingClientRect(),c=li.map(l=>{const b=l.getBoundingClientRect();return[b.left-r.left+b.width/2,b.top-r.top+b.height/2]}),v=r.width<821;
    sv.setAttribute('viewBox',`0 0 ${r.width} ${r.height}`);
    const pts=v?[[c[0][0],-20],...c,[c[5][0],r.height+20]]:[[-40,c[1][1]],...c,[r.width+40,c[4][1]]];let d='M'+pts[0];
    for(let i=1;i<pts.length;i++){const[a,b]=pts[i-1],[x,y]=pts[i];d+=v?`L${x} ${y}`:`C${(a+x)/2} ${b} ${(a+x)/2} ${y} ${x} ${y}`}
    bg.setAttribute('d',d);fg.setAttribute('d',d);L=bg.getTotalLength();fg.style.strokeDasharray=L;
    let k=0;at=c.map(([x,y])=>{let best=1e9,bi=k;for(let s=k;s<=L;s+=4){const q=bg.getPointAtLength(s),e=(q.x-x)**2+(q.y-y)**2;if(e<best){best=e;bi=s}}k=bi;return bi})};
  const T=15000,RUN=.84;
  const show=s=>{fg.style.strokeDashoffset=L-s;const q=bg.getPointAtLength(s);dot.setAttribute('cx',q.x);dot.setAttribute('cy',q.y);
    let now=-1;at.forEach((a,i)=>{if(s>=a-50)now=i});li.forEach((l,i)=>{l.classList.toggle('on',i===now&&s<L-4);l.classList.toggle('ok',i<now||(i===now&&s>=L-4))})};
  const start=()=>{lay();if(calm)show(L);else clock(fl,t=>show(Math.min(1,(t%T)/(T*RUN))*L));let w=innerWidth;addEventListener('resize',()=>{if(innerWidth!==w){w=innerWidth;lay();if(calm)show(L)}})};
  (document.fonts?document.fonts.ready:Promise.resolve()).then(start)}

/* loose notes that settle into the board, then keep moving along it */
const kb=$('.kb');
if(kb){const ul=$$('ul',kb),cnt=()=>ul.forEach(u=>{$('.kh span',u.parentElement).textContent=u.children.length});
  const box=kb.closest('.brd'),cards=$$('li',kb),small=innerWidth<821;
  if(!calm&&kb.animate){const wide=innerWidth>=1100,hr=(wide?kb.closest('.hx'):box).getBoundingClientRect();
    /* start positions as fractions of the hero (wide) or of the board (small): never over the text or the button */
    const R=wide?[[.735,.1,-8],[.02,.66,7],[.3,.83,-11],[.86,.17,10],[.47,.64,-6],[.71,.25,6],[.6,.8,12],[.84,.7,-9],[.15,.84,-5]]:small?[[.04,.03,-9],[.3,.2,8],[.02,.42,6],[.45,.05,11],[.1,.66,-7],[.5,.5,-12],[.35,.72,9],[.55,.3,5],[.2,.34,-5]]:[[0,.05,-8],[.3,.2,7],[.1,.6,6],[.55,.05,10],[.4,.66,-7],[.75,.3,-10],[.62,.7,8],[.2,.35,5],[.8,.6,-5]];
    cards.forEach((c,i)=>{const q=c.getBoundingClientRect(),[fx,fy,r]=R[i%9],x=hr.left+Math.min(fx*hr.width,hr.width-q.width-20)-q.left,y=hr.top+fy*hr.height-q.top;c.style.zIndex=5;
      c.animate([{transform:`translate(${x}px,${y}px) rotate(${r}deg)`,boxShadow:'0 24px 40px -14px rgba(40,28,16,.4)'},{transform:`translate(${x}px,${y-10}px) rotate(${r+2}deg)`,boxShadow:'0 24px 40px -14px rgba(40,28,16,.4)',offset:.42,easing:'cubic-bezier(.7,0,.15,1)'},{transform:'none',boxShadow:'0 1px 2px rgba(40,28,16,.08)'}],{duration:3000,delay:i*70,fill:'backwards'}).onfinish=()=>{c.style.zIndex=''}});
    $$('.lane',kb).forEach((l,i)=>{const o={duration:1900,delay:i*110,fill:'backwards'};l.animate([{backgroundColor:'rgba(221,210,191,0)'},{backgroundColor:'rgba(221,210,191,0)',offset:.5},{backgroundColor:'#DDD2BF'}],o);$('.kh',l).animate([{opacity:0},{opacity:0,offset:.55},{opacity:1}],o)});
    /* afterwards one card at a time steps to the next column; a finished one returns as a new enquiry */
    let lt=0,n=0;const seq=[2,1,0,3];
    clock(box,t=>{if(t<5200||t-lt<2600)return;lt=t;const from=seq[n++%4],to=(from+1)%4,c=ul[from].lastElementChild;if(!c)return;
      const all=$$('li',kb),was=new Map(all.map(x=>[x,x.getBoundingClientRect()]));ul[to].prepend(c);cnt();
      all.forEach(x=>{const a=was.get(x),b=x.getBoundingClientRect(),dx=a.left-b.left,dy=a.top-b.top;if(!dx&&!dy)return;
        x.style.zIndex=x===c?6:'';x.animate(x===c?[{transform:`translate(${dx}px,${dy}px)`},{transform:`translate(${dx*.5}px,${dy*.5-26}px) rotate(3deg) scale(1.05)`,boxShadow:'0 24px 40px -14px rgba(40,28,16,.4)'},{transform:'none'}]:[{transform:`translate(${dx}px,${dy}px)`},{transform:'none'}],{duration:x===c?950:650,easing:'cubic-bezier(.5,0,.2,1)'}).onfinish=()=>{x.style.zIndex=''}})})}
}
})();
