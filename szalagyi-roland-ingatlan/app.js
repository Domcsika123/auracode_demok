{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const TEL='+436502104994',MAIL='szalagyiroland@gmail.com';
const mb=$('#mb'),nav=$('nav');
const menu=o=>{nav.classList.toggle('on',o);mb.setAttribute('aria-expanded',o);mb.textContent=o?'Bezárás':'Menü';document.body.style.overflow=o?'hidden':''};
mb.onclick=()=>menu(!nav.classList.contains('on'));
addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
matchMedia('(min-width:761px)').addEventListener('change',()=>menu(false));
// képsor: lapozás és jelzők
const gal=$('.gal');
if(gal){const f=$$('figure',gal),d=$('.dots');d.innerHTML=f.map(()=>'<i></i>').join('');let cur=0;const vis=new Set();
 const io=new IntersectionObserver(es=>{for(const e of es)e.isIntersecting?vis.add(e.target):vis.delete(e.target);const n=f.findIndex(x=>vis.has(x));if(n>=0)cur=n;[...d.children].forEach((x,i)=>x.classList.toggle('on',i===cur))},{root:gal,threshold:.7});
 f.forEach(x=>io.observe(x));
 const go=n=>gal.scrollTo({left:f[Math.max(0,Math.min(f.length-1,n))].offsetLeft-f[0].offsetLeft,behavior:'smooth'});
 const [a,b]=$$('.gb button');a.onclick=()=>go(cur-1);b.onclick=()=>go(cur+1)}
// kínálat szűrése
$$('.flt button').forEach(b=>b.onclick=()=>{$$('.flt button').forEach(x=>x.setAttribute('aria-pressed',x===b));$$('.card').forEach(c=>c.hidden=!!b.dataset.t&&c.dataset.t!==b.dataset.t)});
// űrlapok: kitöltött e-mail vagy SMS
$$('form').forEach(f=>{
 const el=[...f.elements].filter(e=>e.name),val=n=>(f.elements[n]?.value||'').trim(),msg=$('.msg',f);
 const text=()=>el.filter(e=>e.type!=='radio'&&e.value.trim()).map(e=>e.dataset.l+': '+e.value.trim()).join('\n');
 const subj=()=>f.id==='sell'?'Eladnám az otthonomat'+(val('nev')?': '+val('nev'):''):'Megtekintés: '+(val('otthon')||'érdeklődés');
 const ok=()=>{const bad=el.find(e=>e.required&&!e.value.trim());if(bad){msg.textContent='Ezt még kérem: '+bad.dataset.l+'.';bad.focus();return false}return true};
 f.noValidate=true;
 f.onsubmit=e=>{e.preventDefault();if(!ok())return;msg.textContent='Megnyílt a levelezője a kitöltött üzenettel. Onnan tudja elküldeni.';location.href=`mailto:${MAIL}?subject=${encodeURIComponent(subj())}&body=${encodeURIComponent(text())}`};
 $('.sms',f).onclick=()=>{if(!ok())return;msg.textContent='Megnyílt az SMS a kitöltött szöveggel. Onnan tudja elküldeni.';location.href=`sms:${TEL}${/iP(hone|ad|od)/.test(navigator.userAgent)?'&':'?'}body=${encodeURIComponent(subj()+'\n'+text())}`};
 f.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT'&&e.target.type!=='radio'){const n=el[el.indexOf(e.target)+1];if(n&&n.type!=='submit'){e.preventDefault();n.focus()}}});
 if(f.id==='sell'){const L=$('.live'),put=()=>{$('#lN').textContent=val('nev')||'Az Ön otthona';$('#lH').textContent=val('hely')||'Település';$('#lT').textContent=val('tipus');$('#lM').textContent=val('m2')?val('m2')+' m²':'Alapterület'};
  f.addEventListener('input',put);f.addEventListener('change',e=>{if(e.target.type==='radio'){L.style.setProperty('--c',e.target.value);navigator.vibrate?.(8)}});
  const r=f.querySelector('[name=szin]:checked');L.style.setProperty('--c',r.value);put()}
 else{const pick=()=>{const o=[...f.otthon.options].find(o=>o.dataset.id===location.hash.slice(1));if(o){f.otthon.value=o.value;document.documentElement.style.setProperty('--c',o.dataset.c)}};pick();addEventListener('hashchange',pick);
  f.otthon.onchange=()=>{const c=f.otthon.selectedOptions[0].dataset.c;if(c)document.documentElement.style.setProperty('--c',c)}}
});
// e-mail-cím másolása
$$('[data-copy]').forEach(b=>b.onclick=async e=>{e.preventDefault();const s=$('.cp',b);try{await navigator.clipboard.writeText(MAIL);s.textContent='Kimásolva'}catch{location.href=b.href}setTimeout(()=>s.textContent='Másolás',2200)});
}
