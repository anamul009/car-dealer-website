{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],root=document.documentElement;
const save=(k,v)=>{try{localStorage.setItem(k,v)}catch{}},load=k=>{try{return localStorage.getItem(k)}catch{return null}};

// language
const lang=l=>{root.lang=l;$('.lang').textContent=l==='ja'?'English':'日本語'};
lang(root.lang);
$('.lang').onclick=()=>{lang(root.lang==='ja'?'en':'ja');save('site-lang',root.lang)};

// mobile menu
const top=$('.top'),b=$('.burger');
const menu=o=>{top.classList.toggle('open',o);b.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''};
b.onclick=()=>menu(!top.classList.contains('open'));
addEventListener('keydown',e=>e.key==='Escape'&&menu(false));
$$('.nav a').forEach(a=>a.addEventListener('click',()=>menu(false)));
matchMedia('(min-width:1021px)').addEventListener('change',()=>menu(false));

// hero wipe
const w=$('.wipe');
if(w)$('input',w).addEventListener('input',e=>{w.classList.add('touched');w.style.setProperty('--x',e.target.value+'%')});

// car comes apart with scroll
const boom=$('.boom');
if(boom){
  const parts=$$('[data-m]',boom).map(g=>[g,...g.dataset.m.split(',').map(Number)]),labels=$$('.lb',boom);
  const still=matchMedia('(prefers-reduced-motion:reduce)');
  let due=false;
  const draw=()=>{due=false;
    const r=boom.getBoundingClientRect(),run=Math.max(1,r.height-innerHeight);
    let p=still.matches?1:Math.min(1,Math.max(0,(-r.top+innerHeight*.12)/(run*.75)));
    p=p*p*(3-2*p);
    for(const [g,x,y] of parts)g.setAttribute('transform',`translate(${x*p} ${y*p})`);
    for(const l of labels)l.style.opacity=Math.max(0,p*3-2);
  };
  const ask=()=>{if(!due){due=true;requestAnimationFrame(draw)}};
  addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);draw();
}

// stock filter
$$('.flt button').forEach(x=>x.onclick=()=>{
  const go=()=>{$$('.flt button').forEach(y=>y.setAttribute('aria-pressed',y===x));$$('.car-c').forEach(c=>c.hidden=x.dataset.f!=='all'&&c.dataset.k!==x.dataset.f)};
  document.startViewTransition&&!matchMedia('(prefers-reduced-motion:reduce)').matches?document.startViewTransition(go):go();
});

{const b=$(`.flt [data-f="${CSS.escape(location.hash.slice(1))}"]`);if(b)b.click()}

// enquiry form
const f=$('form');
if(f){
  const F=[...f.elements].filter(e=>e.id);
  let d={};try{d=JSON.parse(load('enquiry')||'{}')}catch{}
  F.forEach(e=>{if(d[e.id])e.value=d[e.id]});
  const keep=()=>save('enquiry',JSON.stringify(Object.fromEntries(F.map(e=>[e.id,e.value]))));
  f.addEventListener('input',keep);
  const h=decodeURIComponent(location.hash.slice(1));
  if([...$('#kind').options].some(o=>o.value===h))$('#kind').value=h;
  if(h.startsWith('car-')){$('#kind').value='buy';$('#vehicle').value=h.slice(4).replaceAll('-',' ')}
  f.addEventListener('submit',async e=>{
    e.preventDefault();
    const body=F.filter(x=>x.value.trim()).map(x=>`${x.dataset.n}: ${x.tagName==='SELECT'?x.selectedOptions[0].text:x.value.trim()}`).join('\n');
    const say=k=>{$('#out').hidden=false;$$('#out [data-s]').forEach(n=>n.hidden=n.dataset.s!==k);$('#out pre').textContent=body;$('#out').scrollIntoView({block:'nearest'})};
    if(f.dataset.endpoint){
      try{const r=await fetch(f.dataset.endpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(Object.fromEntries(F.map(x=>[x.id,x.value])))});
        if(!r.ok)throw 0;f.reset();save('enquiry','{}');say('sent')}catch{say('fail')}
    }else if(f.dataset.email){say('mail');location.href=`mailto:${f.dataset.email}?subject=${encodeURIComponent('ウェブサイトからのお問い合わせ')}&body=${encodeURIComponent(body)}`}
    else say('none');
  });
  $('#copy').onclick=async()=>{try{await navigator.clipboard.writeText($('#out pre').textContent);$('#copy').textContent='✓'}catch{getSelection().selectAllChildren($('#out pre'))}};
}
}
