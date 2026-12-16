// /verifica: legge verifica.json (Marco lo cambia quando apre o chiude una verifica) e manda al Google Modulo.
(function(){
  const box=document.getElementById('stato');
  fetch('/verifica.json?t='+Date.now(),{cache:'no-store'}).then(r=>r.json()).then(v=>{
    if(v.aperta && /^https:\/\//.test(v.url||'')){
      box.innerHTML=''; const h=document.createElement('h1'); h.textContent=v.titolo||'Verifica aperta';
      const p=document.createElement('p'); p.textContent='Ti porto al modulo…';
      const a=document.createElement('a'); a.className='pulsante'; a.href=v.url; a.textContent='Apri la verifica';
      box.append(h,p,a); location.replace(v.url);
    } else { box.innerHTML='<h1>Nessuna verifica aperta</h1><p>Quando il prof ne apre una, questo indirizzo ti porta al modulo.</p>'; }
  }).catch(()=>{ box.innerHTML='<h1>Non riesco a controllare</h1><p>Riprova tra un attimo.</p>'; });
})();
