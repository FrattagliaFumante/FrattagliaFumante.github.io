// Pagina di ricerca: legge /ricerca.json e filtra mentre si scrive. Nessun dato personale.
(function(){
  const q=document.getElementById('q'), out=document.getElementById('risultati'); let dati=[];
  const norm=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
  function mostra(){
    const t=norm(q.value.trim()); out.innerHTML='';
    const r=dati.filter(d=>!t||norm(d.titolo+' '+d.sezione+' '+d.testo).includes(t));
    if(!r.length){ out.innerHTML='<div class="vetro nulla">Nessun risultato. Prova con un\'altra parola.</div>'; return; }
    r.forEach(d=>{ const a=document.createElement('a'); a.className='ris vetro'; a.href=d.url; const b=document.createElement('b'); b.textContent=d.titolo; const s=document.createElement('small'); s.textContent=' · '+d.sezione; a.append(b,s); out.appendChild(a); });
  }
  fetch('/ricerca.json').then(r=>r.json()).then(j=>{ dati=j; try{ const p=new URLSearchParams(location.search).get('q'); if(p) q.value=p; }catch(e){} mostra(); });
  q.addEventListener('input',mostra); q.focus();
})();
