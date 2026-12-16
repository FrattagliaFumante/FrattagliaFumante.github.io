(function(){
// Bozza C – micro-animazioni: luce che segue il mouse, onda al clic, copia-link, ricerca che attenua i blocchi.
document.querySelectorAll('.b').forEach(b=>{
  b.addEventListener('pointermove',e=>{ const r=b.getBoundingClientRect(); b.style.setProperty('--mx',(e.clientX-r.left)+'px'); b.style.setProperty('--my',(e.clientY-r.top)+'px'); });
  b.addEventListener('click',e=>{
    if (e.target.closest('.copia,input')) return;
    const r=b.getBoundingClientRect(), o=document.createElement('span'); o.className='onda'; o.style.left=(e.clientX-r.left)+'px'; o.style.top=(e.clientY-r.top)+'px'; b.appendChild(o); setTimeout(()=>o.remove(),650);
    const h=b.getAttribute('href'); if (h && h!=='#'){ e.preventDefault(); document.body.classList.add('esci'); setTimeout(()=>location.href=h,180); } else if (h==='#') e.preventDefault();
  });
});
// col tasto «indietro» il browser ripropone la pagina com'era, cioè sfumata via: la si rimette visibile
window.addEventListener('pageshow',()=>document.body.classList.remove('esci'));
document.querySelectorAll('.copia').forEach(c=>c.addEventListener('click',e=>{
  e.preventDefault(); e.stopPropagation();
  const t=c.dataset.testo; try{ navigator.clipboard.writeText(t); }catch(x){}
  const v=c.textContent; c.textContent='Copiato ✓'; c.classList.add('ok'); setTimeout(()=>{ c.textContent=v; c.classList.remove('ok'); },1600);
}));
// ricerca: i blocchi che non c'entrano si attenuano (la griglia non si rompe)
const q=document.getElementById('q');
if (q && document.querySelector('.bento .indaco')) q.addEventListener('keydown',e=>{ if(e.key==='Enter'&&q.value.trim()) location.href='/cerca/?q='+encodeURIComponent(q.value.trim()); });
if (q) q.addEventListener('input',()=>{ const t=q.value.trim().toLowerCase();
  document.querySelectorAll('[data-cerca]').forEach(el=>el.classList.toggle('spento', !!t && !el.dataset.cerca.toLowerCase().includes(t)));
});
document.querySelectorAll('[data-tema]').forEach(b=>b.onclick=()=>{ const t=scuro()?'light':'dark'; document.documentElement.dataset.theme=t; try{localStorage.setItem('tema',t);}catch(e){} ridisegnaTutto(); });
})();
