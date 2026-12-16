// /verifica: legge verifica.json (si cambia quando si apre o chiude una verifica) e mostra il pulsante per entrare.
(function(){
  const box=document.getElementById('stato');
  fetch('/verifica.json?t='+Date.now(),{cache:'no-store'}).then(r=>r.json()).then(v=>{
    if(v.aperta && /^https:\/\//.test(v.url||'')){
      box.innerHTML=''; const h=document.createElement('h1'); h.textContent=(v.titolo||'Verifica')+' · aperta';
      const p=document.createElement('p'); p.textContent='La verifica è aperta. Premi il pulsante e scrivi il codice che ti dice il prof.';
      const a=document.createElement('a'); a.className='pulsante'; a.href=v.url; a.textContent='Apri la verifica';
      box.append(h,p,a);
    } else { box.innerHTML='<h1>Nessuna verifica aperta</h1><p>Quando il prof ne apre una, questo indirizzo ti porta al modulo.</p>'; }
  }).catch(()=>{ box.innerHTML='<h1>Non riesco a controllare</h1><p>Riprova tra un attimo.</p>'; });
})();
