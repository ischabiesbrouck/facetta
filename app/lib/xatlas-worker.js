/* Facetta: starts xatlas (UV unwrapping) in this worker.
   The library is only run after its SHA-384 fingerprint matches, also when it comes from the CDN.
   It runs in its own worker because the library compiles code at runtime, which the strict
   security policy of the main page does not allow. */
const SHA={'xatlas.js':['sha384-L89V4L3SBCZbS0o3psKgWTFGVXL9+IEPSgFGM3quv1emwUW+Lizv0qRY6EyvrJUy','sha384-pVVLlKcg9w82eA3FO3JB9Jh1nNqm9B75NOnleXLKmKbcQxVvr6IazSvXDmGvCLrq'],'xatlas.wasm':['sha384-lMdK7WrqbwoBS+kvJAPX4HM/z/FwoOWUVPa9Usb4FgeFJL8z4vghboq2v664fA2n']};
const CDN={'xatlas.js':'https://cdn.jsdelivr.net/npm/xatlasjs@0.2.0/dist/xatlas.js','xatlas.wasm':'https://cdn.jsdelivr.net/npm/xatlasjs@0.2.0/dist/xatlas.wasm'};
const b64=u=>{let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s)};
async function get(f,type){
 for(const u of [new URL(f,self.location.href).href,CDN[f]]){
  try{const r=await fetch(u,{cache:'no-cache',credentials:'omit'});if(!r.ok)continue;const b=await r.arrayBuffer();
   if(SHA[f].includes('sha384-'+b64(new Uint8Array(await crypto.subtle.digest('SHA-384',b)))))return URL.createObjectURL(new Blob([b],{type}));
   console.warn('Facetta: '+f+' heeft niet de verwachte controlesom ('+u+')')}catch(e){}}
 throw new Error('De bibliotheek '+f+' kon niet veilig worden geladen.')}
// Messages that arrive while the library is loading are kept and handed over afterwards.
const queue=[];const hold=e=>queue.push([e.data,e.ports]);self.addEventListener('message',hold);
(async()=>{
 const wasm=await get('xatlas.wasm','application/wasm'),js=await get('xatlas.js','text/javascript');
 const f0=self.fetch.bind(self);self.fetch=(u,o)=>f0(/xatlas\.wasm(\?.*)?$/.test(String(u))?wasm:u,o);
 importScripts(js);
 self.removeEventListener('message',hold);
 for(const [data,ports] of queue)self.dispatchEvent(new MessageEvent('message',{data,ports:[...(ports||[])]}));
})().catch(e=>setTimeout(()=>{throw e}));
