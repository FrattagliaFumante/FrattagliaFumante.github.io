// /verifica: legge verifica.json (si cambia quando si apre o chiude una verifica) e mostra il pulsante per entrare.
(function(){
  const box=document.getElementById('stato');
  fetch('/verifica.json?t='+Date.now(),{cache:'no-store'}).then(r=>r.json()).then(v=>{
    if(v.aperta && /^https:\/\//.test(v.url||'')){
      box.innerHTML=''; const h=document.createElement('h1'); h.textContent='Verifica aperta, clicca qui';
      const a=document.createElement('a'); a.href=v.url; a.setAttribute('aria-label','Apri la verifica');
      const i=document.createElement('img'); i.src='/img/verifica.jpg?v=3'; i.alt='Apri la verifica'; i.style.cssText='width:100%;border-radius:14px;display:block;margin-top:12px';
      a.append(i); box.append(h,a);
    } else { box.innerHTML='<h1>Nessuna verifica aperta</h1><p>Quando il prof ne apre una, questo indirizzo ti porta al modulo.</p>'; }
  }).catch(()=>{ box.innerHTML='<h1>Non riesco a controllare</h1><p>Riprova tra un attimo.</p>'; });
})();
