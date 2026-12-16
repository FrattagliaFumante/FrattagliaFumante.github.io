// Le immagini «comparsa» appaiono una alla volta mentre si scorre la pagina
if ('IntersectionObserver' in window) {
  const oss = new IntersectionObserver(voci=>voci.forEach(v=>{
    if (v.isIntersecting){ v.target.classList.add('vista'); oss.unobserve(v.target); }
  }), {rootMargin:'0px 0px -30% 0px'});
  document.querySelectorAll('.comparsa').forEach(f=>{ f.classList.add('attesa'); oss.observe(f); });
}
// zoom dentro la foto stessa: due dita, doppio tocco o pulsanti; a foto intera un dito scorre la pagina
document.querySelectorAll('.comparsa .zoom').forEach(box=>{
  const img = box.querySelector('img'), punti = new Map();
  let s = 1, x = 0, y = 0;
  function disegna(){
    s = Math.min(8, Math.max(1, s));
    const w = box.clientWidth, h = box.clientHeight;
    x = Math.min(0, Math.max(w*(1-s), x)); y = Math.min(0, Math.max(h*(1-s), y));
    img.style.transform = `translate(${x}px,${y}px) scale(${s})`;
    box.classList.toggle('zoomata', s>1);
  }
  function zoom(f, cx, cy){ // ingrandisce tenendo fermo il punto (cx,cy) della finestra
    const n = Math.min(8, Math.max(1, s*f)), k = n/s;
    x = cx - (cx-x)*k; y = cy - (cy-y)*k; s = n; disegna();
  }
  const qui = e=>{ const r = box.getBoundingClientRect(); return {x:e.clientX-r.left, y:e.clientY-r.top}; };
  const centro = f=>zoom(f, box.clientWidth/2, box.clientHeight/2);
  box.reset = ()=>{ s = 1; x = y = 0; disegna(); };
  box.addEventListener('pointerdown', e=>{ if (e.target.closest('button')) return; punti.set(e.pointerId, qui(e)); box.setPointerCapture(e.pointerId); });
  box.addEventListener('pointermove', e=>{
    const prima = punti.get(e.pointerId); if (!prima) return;
    const ora = qui(e);
    if (punti.size===1){ x += ora.x-prima.x; y += ora.y-prima.y; punti.set(e.pointerId, ora); disegna(); return; }
    const altro = [...punti].find(([id])=>id!==e.pointerId)[1];
    x += (ora.x-prima.x)/2; y += (ora.y-prima.y)/2;
    const d0 = Math.hypot(prima.x-altro.x, prima.y-altro.y), d1 = Math.hypot(ora.x-altro.x, ora.y-altro.y);
    punti.set(e.pointerId, ora);
    zoom(d0 ? d1/d0 : 1, (ora.x+altro.x)/2, (ora.y+altro.y)/2);
  });
  ['pointerup','pointercancel','lostpointercapture'].forEach(t=>box.addEventListener(t, e=>punti.delete(e.pointerId)));
  box.addEventListener('dblclick', e=>{ if (e.target.closest('button')) return; if (s>1) box.reset(); else { const p = qui(e); zoom(3, p.x, p.y); } });
  box.addEventListener('wheel', e=>{ if (!e.ctrlKey) return; e.preventDefault(); const p = qui(e); zoom(Math.exp(-e.deltaY/100), p.x, p.y); }, {passive:false}); // pizzico sul trackpad
  box.querySelector('.zoom-comandi').addEventListener('click', e=>{
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.z==='piu') centro(1.6); if (b.dataset.z==='meno') centro(1/1.6); if (b.dataset.z==='intera') box.reset();
  });
  // si azzera solo se cambia la larghezza (sui tablet l’altezza cambia anche solo scorrendo)
  let larga = innerWidth;
  addEventListener('resize', ()=>{ if (innerWidth!==larga){ larga = innerWidth; box.reset(); } });
});
// frecce per le comparse con più immagini
document.querySelectorAll('.comparsa .serie-comandi').forEach(barra=>{
  const f = barra.closest('.comparsa'), imm = [...f.querySelectorAll('.serie .zoom')], fonti = [...f.querySelectorAll('figcaption small')];
  let i = 0;
  barra.addEventListener('click', e=>{
    const b = e.target.closest('button'); if (!b) return;
    imm[i].reset();
    i = (i + Number(b.dataset.v) + imm.length) % imm.length;
    imm.forEach((x,n)=>x.hidden = n!==i); fonti.forEach((x,n)=>x.hidden = n!==i);
    barra.querySelector('.serie-n').textContent = (i+1) + ' / ' + imm.length;
  });
});
