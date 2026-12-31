/* Facetta website.
   CHECKOUT_URL: the payment page of your payment provider (for example a Stripe Payment Link). Empty = not set up yet.
   LAUNCH_DATE: the day Facetta goes public, as 'YYYY-MM-DD'. The launch price applies for 3 months from that day.
   Empty = not launched yet, so the launch price is shown without an end date. */
const CHECKOUT_URL='';
const LAUNCH_DATE='';
(()=>{
 const d=document,html=d.documentElement;html.classList.add('js');
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const hd=d.querySelector('.hd');const sc=()=>hd&&hd.classList.toggle('sc',scrollY>8);addEventListener('scroll',sc,{passive:true});sc();
 /* launch price */
 const lang=html.lang||'nl';
 if(LAUNCH_DATE){const st=new Date(LAUNCH_DATE+'T00:00:00'),end=new Date(st);end.setMonth(end.getMonth()+3);
  const fmt=x=>x.toLocaleDateString(lang,{day:'numeric',month:'long',year:'numeric'});
  if(Date.now()>=end){d.querySelectorAll('[data-launch]').forEach(e=>e.hidden=true);d.querySelectorAll('[data-regular]').forEach(e=>e.hidden=false)}
  else d.querySelectorAll('[data-until]').forEach(e=>{e.textContent=e.dataset.until.replace('{d}',fmt(new Date(end-864e5)));e.hidden=false})}
 /* buy dialog */
 const dlg=d.getElementById('buyDlg');
 d.querySelectorAll('[data-buy]').forEach(a=>a.addEventListener('click',e=>{if(CHECKOUT_URL){a.href=CHECKOUT_URL;return}e.preventDefault();if(dlg&&dlg.showModal)dlg.showModal()}));
 dlg&&dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('[data-close]'))dlg.close()});
 const IO=('IntersectionObserver' in window);
 /* reveal on scroll */
 const rev=[...d.querySelectorAll('[data-r]')];
 if(!IO||reduce)rev.forEach(e=>e.classList.add('in'));
 else{const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});rev.forEach(e=>io.observe(e))}
 const once=(el,fn,th=.35)=>{if(!el)return;if(!IO||reduce){fn();return}const o=new IntersectionObserver(es=>{if(es[0].isIntersecting){o.disconnect();fn()}},{threshold:th});o.observe(el)};
 /* videos play only when visible */
 d.querySelectorAll('video[data-auto]').forEach(v=>{if(reduce){v.controls=true;return}
  if(!IO){v.play().catch(()=>{});return}
  new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting)v.play().catch(()=>{});else v.pause()}),{threshold:.25}).observe(v)});
 /* hero tilt: flattens while scrolling */
 const stage=d.querySelector('[data-tilt]');
 if(stage&&!reduce){let raf=0;const f=()=>{raf=0;const r=stage.getBoundingClientRect(),k=Math.min(1,Math.max(0,(innerHeight-r.top)/(innerHeight*.9)));stage.style.setProperty('--rx',(14*(1-k)).toFixed(2)+'deg');stage.style.setProperty('--sc',(.94+.06*k).toFixed(3))};addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(f)},{passive:true});f()}
 /* counters */
 d.querySelectorAll('[data-count]').forEach(el=>{const n=+el.dataset.count,pre=el.textContent.replace(/[0-9]/g,'');once(el,()=>{if(reduce)return;const t0=performance.now(),dur=1200;const step=t=>{const p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=pre+Math.round(n*e);if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)},.6)});
 /* nav: highlight the section in view */
 const links=[...d.querySelectorAll('.nav a')],secs=links.map(a=>d.getElementById(a.getAttribute('href').slice(1))).filter(Boolean);
 if(IO&&secs.length){const so=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+x.target.id))}}),{rootMargin:'-45% 0px -50% 0px'});secs.forEach(s=>so.observe(s))}
 /* workspace tabs: keyboard, auto-advance with progress, pause */
 d.querySelectorAll('[data-tabs]').forEach(box=>{const tabs=[...box.querySelectorAll('[role=tab]')],btn=box.querySelector('.tabplay');let timer=0,paused=reduce,hover=false;const DUR=7000;
  const pick=(t,focus)=>{tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;d.getElementById(x.getAttribute('aria-controls')).hidden=!on});if(focus)t.focus();arm()};
  const next=()=>{const i=tabs.findIndex(x=>x.getAttribute('aria-selected')==='true');pick(tabs[(i+1)%tabs.length])};
  const arm=()=>{clearTimeout(timer);box.classList.toggle('auto',!reduce);box.classList.toggle('paused',paused||hover);const a=box.querySelector('[aria-selected=true] .prog');if(a){a.style.display='none';a.offsetWidth;a.style.display=''}if(!paused&&!hover)timer=setTimeout(next,DUR)};
  tabs.forEach((t,i)=>{t.addEventListener('click',()=>{paused=true;pick(t);upd()});t.addEventListener('keydown',e=>{const n={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:tabs.length-1}[e.key];if(n===undefined)return;e.preventDefault();paused=true;pick(tabs[(n+tabs.length)%tabs.length],true);upd()})});
  const upd=()=>{if(btn){btn.setAttribute('aria-label',paused?btn.dataset.play:btn.dataset.pause)}arm()};
  btn&&btn.addEventListener('click',()=>{paused=!paused;upd()});
  box.addEventListener('mouseenter',()=>{hover=true;clearTimeout(timer);box.classList.add('paused')});box.addEventListener('mouseleave',()=>{hover=false;arm()});
  if(reduce&&btn)btn.hidden=true;
  once(box,()=>upd(),.3)});
 /* before / after slider */
 d.querySelectorAll('.ba').forEach(b=>{const r=b.querySelector('input');const set=v=>b.style.setProperty('--p',v+'%');r.addEventListener('input',()=>set(r.value));
  once(b,()=>{if(reduce)return;let t0=performance.now();const anim=t=>{const p=Math.min(1,(t-t0)/1600),v=50+Math.sin(p*Math.PI*2)*-22*(1-p);set(v.toFixed(1));if(p<1)requestAnimationFrame(anim);else set(r.value)};requestAnimationFrame(anim)},.6)});
 /* pen drawing */
 d.querySelectorAll('[data-pen]').forEach(p=>once(p,()=>{p.classList.add('in');setTimeout(()=>p.classList.add('done'),5200)},.45));
 /* preflight checklist */
 d.querySelectorAll('[data-pf]').forEach(pf=>{const items=[...pf.querySelectorAll('li')],s=pf.querySelector('.pf-s');once(pf,()=>{items.forEach((li,i)=>setTimeout(()=>{li.classList.add('ok');s.textContent=(i+1)+'/'+items.length},reduce?0:350+i*420))},.5)});
 /* CMYK separations, simple approximation */
 d.querySelectorAll('[data-sep]').forEach(box=>{const c=box.querySelector('canvas'),x=c.getContext('2d'),btns=[...box.querySelectorAll('[data-ch]')];let src=null,ch=0;
  const draw=()=>{if(!src)return;const W=c.width,H=c.height,o=x.createImageData(W,H),a=src.data,b=o.data,ink=[[0,163,224],[230,0,126],[255,229,0],[29,29,27]];
   for(let i=0;i<a.length;i+=4){if(ch===0){b[i]=a[i];b[i+1]=a[i+1];b[i+2]=a[i+2];b[i+3]=255;continue}
    const r=a[i]/255,g=a[i+1]/255,bl=a[i+2]/255,k=1-Math.max(r,g,bl),kk=k*.85,dn=1-kk||1,cy=(1-r-kk)/dn,m=(1-g-kk)/dn,y=(1-bl-kk)/dn,v=Math.max(0,Math.min(1,[cy,m,y,kk][ch-1])),t=ink[ch-1];
    b[i]=255-(255-t[0])*v;b[i+1]=255-(255-t[1])*v;b[i+2]=255-(255-t[2])*v;b[i+3]=255}
   x.putImageData(o,0,0)};
  btns.forEach(bt=>bt.addEventListener('click',()=>{ch=+bt.dataset.ch;btns.forEach(z=>z.setAttribute('aria-pressed',z===bt));draw()}));
  once(box,()=>{const im=new Image();im.decoding='async';im.onload=()=>{c.width=500;c.height=Math.round(500*im.naturalHeight/im.naturalWidth);x.drawImage(im,0,0,c.width,c.height);try{src=x.getImageData(0,0,c.width,c.height)}catch(e){return}draw();
    if(!reduce){let i=0;const tour=setInterval(()=>{if(box.dataset.touched){clearInterval(tour);return}i++;if(i>4){clearInterval(tour);ch=0;btns.forEach((z,j)=>z.setAttribute('aria-pressed',j===0));draw();return}ch=i;btns.forEach((z,j)=>z.setAttribute('aria-pressed',j===i));draw()},1100)}};im.src=box.dataset.sep},.3);
  box.addEventListener('pointerdown',()=>box.dataset.touched=1)});
})();
