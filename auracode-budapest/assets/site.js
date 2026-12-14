(()=>{
const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
const mob=()=>document.documentElement.clientWidth<=760;
const buzz=()=>{try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}};
const toast=(t)=>{const el=$('#toast');if(!el)return;$('span',el).textContent=t;el.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('show'),2200)};
$$('.btn,.bar a,.bar button,.c-acts a,.c-acts button,.seg button,.rail button,.prail a,.chip span,.sheet a').forEach(b=>b.addEventListener('click',buzz,{passive:true}));
const navOff=()=>(mob()?($('.prail')?126:72):92);
const goTo=(el)=>{if(!el)return;scrollTo({top:el.getBoundingClientRect().top+scrollY-navOff(),behavior:'smooth'})};

/* nav border via sentinel (no scroll listener) */
const top=$('#top'); if(top) new IntersectionObserver(([e])=>$('#nav').classList.toggle('scrolled',!e.isIntersecting)).observe(top);

/* desktop services dropdown */
const dd=$('.dd');
if(dd){const b=$('.dd-btn',dd);
  b.addEventListener('click',e=>{e.stopPropagation();const o=dd.classList.toggle('open');b.setAttribute('aria-expanded',o)});
  document.addEventListener('click',e=>{if(!dd.contains(e.target)){dd.classList.remove('open');b.setAttribute('aria-expanded','false')}});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){dd.classList.remove('open');b.setAttribute('aria-expanded','false')}});}

/* mobile services sheet */
const sheet=$('#sheet'), sbg=$('#sheetBg');
const sheetSet=o=>{if(!sheet)return;sheet.classList.toggle('open',o);sbg.classList.toggle('open',o);sheet.setAttribute('aria-hidden',!o)};
$$('[data-sheet]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();sheetSet(true)}));
$$('[data-sheet-close]').forEach(b=>b.addEventListener('click',()=>sheetSet(false)));
document.addEventListener('keydown',e=>{if(e.key==='Escape')sheetSet(false)});

/* active section highlighting (home) */
const secIds=$$('[data-spy]').map(s=>s.id);
const links=$$('.nav-links a[href*="#"]'), barLinks=$$('.bar [data-sec]');
if(secIds.length){
  const io=new IntersectionObserver(es=>{es.forEach(e=>{if(!e.isIntersecting)return;const id=e.target.id;
    links.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+id));
    barLinks.forEach(a=>a.classList.toggle('on',a.dataset.sec===id));
    $$('.prail a').forEach(a=>{const on=a.getAttribute('href')==='#'+id;a.classList.toggle('on',on);if(on&&mob())a.parentNode.scrollTo({left:a.offsetLeft-20,behavior:'smooth'})});
  })},{rootMargin:'-40% 0px -55% 0px'});
  secIds.forEach(id=>io.observe(document.getElementById(id)));
}
$$('.prail a').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();goTo($(a.getAttribute('href')))}));

/* swipe strips + dots */
$$('.dots').forEach(d=>{
  const strip=document.getElementById(d.dataset.for); if(!strip)return;
  const items=[...strip.children];
  d.innerHTML=items.map(()=>'<i></i>').join('');
  const dots=[...d.children];
  const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting&&e.intersectionRatio>=.6){const i=items.indexOf(e.target);dots.forEach((x,j)=>x.classList.toggle('on',j===i))}})},{root:strip,threshold:[.6]});
  items.forEach(it=>io.observe(it)); dots[0]&&dots[0].classList.add('on');
});

/* work: desktop/mobile toggle */
$$('.seg button').forEach(b=>b.addEventListener('click',()=>{
  $$('.seg button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  $('#munkak').classList.toggle('mode-m',b.dataset.mode==='m');
}));
if(matchMedia('(hover:none)').matches){
  $$('.work').forEach(w=>w.addEventListener('click',e=>{if(!w.classList.contains('tap')){e.preventDefault();$$('.work.tap').forEach(x=>x.classList.remove('tap'));w.classList.add('tap')}}));
}

/* services accordion (home) – only one open */
const svcs=$$('.svc'), railBtns=$$('#rail button');
const openSvc=(i,force)=>{const close=!force&&svcs[i].classList.contains('open');
  svcs.forEach((s,j)=>{const on=!close&&j===i;s.classList.toggle('open',on);$('.svc-btn',s).setAttribute('aria-expanded',on)});
  railBtns.forEach((b,j)=>b.classList.toggle('on',j===i));
  if(force)goTo(svcs[i]);};
svcs.forEach((s,i)=>$('.svc-btn',s).addEventListener('click',()=>openSvc(i,false)));
railBtns.forEach((b,i)=>b.addEventListener('click',()=>{openSvc(i,true);b.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'})}));

/* faq – only one open */
const qas=$$('.qa');
qas.forEach(q=>$('button',q).addEventListener('click',()=>{const was=q.classList.contains('open');qas.forEach(x=>{x.classList.remove('open');$('button',x).setAttribute('aria-expanded','false')});if(!was){q.classList.add('open');$('button',q).setAttribute('aria-expanded','true')}}));

/* form */
const form=$('#form');
if(form){
const goForm=()=>{goTo(form);setTimeout(()=>{if(matchMedia('(hover:hover)').matches)form.nev.focus({preventScroll:true})},700)};
const check=v=>{const c=$(`input[name=szolg][value="${v}"]`,form);if(c)c.checked=true};
if(form.dataset.pre)check(form.dataset.pre);
$$('[data-want]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();check(b.dataset.want);
  if(b.dataset.note&&!form.leiras.value.trim())form.leiras.value=b.dataset.note+' ';
  else if(!form.leiras.value.trim())form.leiras.value=`Érdekel: ${b.dataset.want}. `;
  progress();goForm();toast(`${b.dataset.label||b.dataset.want} – előtöltve`)}));
$$('[data-prefill="demo"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();check('Ingyenes demóoldal');progress();goForm()}));
$$('a[href="#kapcsolat"]:not([data-want]):not([data-prefill])').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();goForm()}));

const order=[form.nev,form.email,form.tel,form.leiras];
order.slice(0,3).forEach((el,i)=>el.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();order[i+1].focus()}}));
const req=[form.nev,form.email,form.leiras,form.ok];
const filled=()=>req.filter(el=>el.type==='checkbox'?el.checked:(el.type==='email'?/\S+@\S+\.\S+/.test(el.value):el.value.trim().length>1)).length;
function progress(){const n=filled(),p=Math.round(n/req.length*100);const fg=$('#ringFg');if(!fg)return;
  fg.style.strokeDashoffset=106.8*(1-n/req.length);$('#ringTxt').textContent=p+'%';
  $('#barSub').textContent=n===req.length?'Minden kész, küldheted':`Még ${req.length-n} mező`;}
form.addEventListener('input',progress);form.addEventListener('change',progress);
function send(){
  let ok=true;
  [form.nev,form.email,form.leiras].forEach(el=>{const bad=el.type==='email'?!/\S+@\S+\.\S+/.test(el.value):!el.value.trim();el.closest('.f').classList.toggle('err',bad);if(bad)ok=false});
  $('#consentWrap').classList.toggle('err',!form.ok.checked);if(!form.ok.checked)ok=false;
  if(!ok){toast('Kérlek, töltsd ki a jelölt mezőket');const first=$('.err input,.err textarea',form)||form.ok;first.focus();return}
  const sz=$$('input[name=szolg]:checked',form).map(c=>c.value).join(', ')||'–';
  const body=`Név: ${form.nev.value}\nE-mail: ${form.email.value}\nTelefon: ${form.tel.value||'–'}\nÉrdeklődés: ${sz}\nOldal: ${document.title}\n\n${form.leiras.value}`;
  location.href=`mailto:info@auracode.hu?subject=${encodeURIComponent('Ajánlatkérés – '+form.nev.value)}&body=${encodeURIComponent(body)}`;
  toast('Megnyitottuk a levelezőt');
}
form.addEventListener('submit',e=>{e.preventDefault();send()});
const bs=$('#barSend'); if(bs) bs.addEventListener('click',send);
$$('.f input,.f textarea').forEach(el=>el.addEventListener('input',()=>el.closest('.f').classList.remove('err')));
form.ok.addEventListener('change',()=>$('#consentWrap').classList.remove('err'));
const bar=$('#bar'); if(bar) new IntersectionObserver(([e])=>bar.classList.toggle('form',e.isIntersecting),{threshold:.25}).observe(form);
progress();
}

/* copy e-mail */
const cm=$('#copyMail');
if(cm) cm.addEventListener('click',async()=>{try{await navigator.clipboard.writeText('info@auracode.hu')}catch(e){const t=document.createElement('textarea');t.value='info@auracode.hu';document.body.appendChild(t);t.select();document.execCommand('copy');t.remove()}toast('E-mail-cím kimásolva')});

/* prefilled sms */
const sl=$('#smsLink');
if(sl){const ios=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  sl.href=`sms:+36306489678${ios?'&':'?'}body=${encodeURIComponent(sl.dataset.body||'Szia! Érdekelne egy ingyenes demóoldal a cégemnek. ')}`;}
/* pair flip, price more, tap-to-color photos */
$$('.flip').forEach(b=>b.addEventListener('click',()=>{const p=b.closest('.pair');const on=p.classList.toggle('on');b.setAttribute('aria-expanded',on);buzz()}));
$$('.price .more').forEach(b=>b.addEventListener('click',()=>{const p=b.closest('.price');const on=p.classList.toggle('all');b.setAttribute('aria-expanded',on);buzz()}));
if(matchMedia('(hover:none)').matches){$$('.tapc').forEach(t=>t.addEventListener('click',()=>t.classList.toggle('on'),{passive:true}));}
})();
