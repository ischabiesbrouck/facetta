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
})();
