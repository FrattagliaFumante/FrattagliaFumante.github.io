// Visore con zoom per i quadri (usa OpenSeadragon, licenza BSD)
document.querySelectorAll('.visore').forEach(box=>{
  const v = OpenSeadragon({ element: box.querySelector('.visore-tela'), tileSources: {type:'image', url: box.dataset.img},
    showNavigationControl:false, visibilityRatio:1, constrainDuringPan:true, maxZoomPixelRatio:3, animationTime:.6,
    gestureSettingsMouse:{clickToZoom:false, dblClickToZoom:true} });
  v.addHandler('open', ()=>{ // lo schermo della LIM prende le proporzioni originali del quadro
    const s = v.world.getItemAt(0).getContentSize(); box.style.setProperty('--r', s.x / s.y);
    setTimeout(()=>v.viewport.goHome(true), 120);
  });
  // quando lo schermo cambia forma, il quadro torna a riempirlo
  v.addHandler('resize', ()=>setTimeout(()=>v.viewport && v.viewport.goHome(true), 60));
  const scheda = box.closest('.scheda'), scelta = scheda.querySelector('.scelta');
  if (scelta) scelta.addEventListener('click', e=>{
    const b = e.target.closest('button'); if (!b) return;
    const tutti = [...scelta.children];
    tutti.forEach(x=>x.setAttribute('aria-pressed', x===b));
    scheda.querySelectorAll('.didascalie p').forEach((p,i)=>p.hidden = tutti[i]!==b);
    var tit = scheda.querySelector('.lim-titolo'); if (!tit.hasAttribute('data-fisso')) tit.textContent = b.dataset.titolo;
    box.setAttribute('aria-label', b.title);
    const m = b.querySelector('img'); // proporzioni subito, prima di caricare l'immagine grande
    if (m.naturalWidth) box.style.setProperty('--r', m.naturalWidth / m.naturalHeight);
    v.open({type:'image', url:b.dataset.img});
  });
  const casa =document.createComment('visore'); let grande = false;
  // le didascalie stanno subito sotto la LIM, a destra del prof e larghe fino al bordo della LIM
  const did = scheda.querySelector('.didascalie'), prof = box.querySelector('.lim-prof');
  function affianca(){
    if (!did || !prof || grande) return;
    did.style.marginLeft = did.style.marginRight = '0px';
    const d = did.getBoundingClientRect(), p = prof.getBoundingClientRect(), l = box.getBoundingClientRect();
    did.style.marginLeft = Math.max(0, p.left + p.width * .84 - d.left) + 'px';
    did.style.marginRight = Math.max(0, d.right - l.right) + 'px';
  }
  if (window.ResizeObserver){ const o = new ResizeObserver(affianca); o.observe(box); if (prof) o.observe(prof); }
  addEventListener('resize', affianca);
  function schermo(si){ // «schermo intero» fatto con lo stile: funziona anche su iPhone
    grande = si;
    if (si){ box.before(casa); document.body.appendChild(box); } else casa.replaceWith(box);
    box.classList.toggle('grande', si); document.documentElement.style.overflow = si ? 'hidden' : '';
    box.querySelector('[data-v=schermo]').textContent = si ? 'Chiudi' : 'Schermo intero';
    setTimeout(()=>v.viewport && v.viewport.goHome(true), 120);
  }
  function passa(d){ // opera precedente (-1) o successiva (1), a giro
    if (!scelta) return;
    const t = [...scelta.children], i = t.findIndex(x=>x.getAttribute('aria-pressed')==='true');
    t[(i + d + t.length) % t.length].click();
  }
  addEventListener('keydown', e=>{ // tasti freccia della tastiera, solo a schermo intero
    const d = e.key==='ArrowLeft' ? -1 : e.key==='ArrowRight' ? 1 : 0;
    if (grande && scelta && d){ e.preventDefault(); e.stopPropagation(); passa(d); }
  }, true);
  // Swipe (dito, mouse trascinato o due dita sul trackpad) per cambiare immagine, solo a immagine intera:
  // se è ingrandita lo stesso gesto la sposta, come prima.
  if (scelta){
    const tela = box.querySelector('.visore-tela'), dita = new Set();
    const intera = ()=> v.viewport && v.viewport.getZoom() <= v.viewport.getHomeZoom() * 1.05;
    let da = null;
    tela.addEventListener('pointerdown', e=>{
      if (e.pointerType==='mouse' && e.button!==0) return;
      dita.add(e.pointerId);
      da = dita.size===1 && intera() ? {x:e.clientX, y:e.clientY, id:e.pointerId} : null; // due dita = zoom, non swipe
    }, true);
    const lascia = e=>{
      dita.delete(e.pointerId);
      if (!da || e.pointerId!==da.id) return;
      const dx = e.clientX - da.x, dy = e.clientY - da.y; da = null;
      if (e.type==='pointerup' && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) passa(dx<0 ? 1 : -1);
    };
    addEventListener('pointerup', lascia, true); addEventListener('pointercancel', lascia, true);
    let somma = 0, fatto = false, attesa;
    tela.addEventListener('wheel', e=>{ // trackpad: scorrimento orizzontale
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || !intera()) return;
      e.preventDefault(); e.stopPropagation();
      clearTimeout(attesa); attesa = setTimeout(()=>{ somma = 0; fatto = false; }, 250); // un gesto = un passo
      somma += e.deltaX;
      if (!fatto && Math.abs(somma) > 60){ fatto = true; passa(somma>0 ? 1 : -1); }
    }, {capture:true, passive:false});
  }
  box.querySelector('.visore-comandi').addEventListener('click', e=>{
    const b = e.target.closest('button'); if (!b || !v.viewport) return;
    const c = b.dataset.v;
    if (c==='piu') v.viewport.zoomBy(1.6); if (c==='meno') v.viewport.zoomBy(1/1.6);
    if (c==='intero') v.viewport.goHome(); if (c==='schermo') schermo(!grande);
    v.viewport.applyConstraints();
  });
  addEventListener('keydown', e=>{ if (e.key==='Escape' && grande) schermo(false); });
});
