/* Facetta website. Fill in the payment page of your payment provider below (for example a Stripe Payment Link or a Mollie payment link). Empty = not set up yet. */
const CHECKOUT_URL='';
(()=>{
 const hd=document.querySelector('.hd');const sc=()=>hd&&hd.classList.toggle('sc',scrollY>8);addEventListener('scroll',sc,{passive:true});sc();
 const dlg=document.getElementById('buyDlg');
 document.querySelectorAll('[data-buy]').forEach(a=>a.addEventListener('click',e=>{if(CHECKOUT_URL){a.href=CHECKOUT_URL;return}e.preventDefault();if(dlg&&dlg.showModal)dlg.showModal()}));
 dlg&&dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('[data-close]'))dlg.close()});
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 document.querySelectorAll('video[data-auto]').forEach(v=>{if(reduce){v.controls=true;return}
  if(!('IntersectionObserver' in window)){v.play().catch(()=>{});return}
  new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting)v.play().catch(()=>{});else v.pause()}),{threshold:.25}).observe(v)});
 // Workspace tabs (keyboard: arrow keys, Home, End)
 document.querySelectorAll('[data-tabs]').forEach(box=>{const tabs=[...box.querySelectorAll('[role=tab]')];
  const pick=(t,focus)=>{tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on});if(focus)t.focus()};
  tabs.forEach((t,i)=>{t.addEventListener('click',()=>pick(t));t.addEventListener('keydown',e=>{const n={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:tabs.length-1}[e.key];if(n===undefined)return;e.preventDefault();pick(tabs[(n+tabs.length)%tabs.length],true)})})});
})();