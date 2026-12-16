// /verifica: manda subito al modulo; l'indirizzo sta in verifica.json (uno solo, per tutte le classi).
(function(){
  const box=document.getElementById('stato');
  fetch('/verifica.json?t='+Date.now(),{cache:'no-store'}).then(r=>r.json()).then(v=>{
    if(/^https:\/\//.test(v.url||'')){
      box.innerHTML=''; const h=document.createElement('h1'); h.textContent='Ti porto alla verifica…';
      const a=document.createElement('a'); a.className='pulsante'; a.href=v.url; a.textContent='Se non parte, clicca qui';
      box.append(h,a); location.replace(v.url);
    } else { box.innerHTML='<h1>Non riesco ad aprire la verifica</h1><p>Riprova tra un attimo.</p>'; }
  }).catch(()=>{ box.innerHTML='<h1>Non riesco a controllare</h1><p>Riprova tra un attimo.</p>'; });
})();
