// Tocco su un riquadro: va a tutto schermo; tocco di nuovo (o Esc): esce.
if (!window.ingrandisci) {
  window.ingrandisci = true;
  let velo = null, da = null;
  const chiudi = () => {
    if (!velo) return;
    velo.remove(); velo = null;
    if (document.fullscreenElement) document.exitFullscreen();
    da.focus({preventScroll: true});
  };
  const apri = f => {
    da = f;
    velo = document.createElement('div');
    velo.className = 'sint-pieno';
    velo.tabIndex = -1;
    const copia = f.cloneNode(true);
    copia.removeAttribute('title');
    velo.appendChild(copia);
    velo.addEventListener('click', chiudi);
    document.body.appendChild(velo);
    velo.focus();
    // dove lo schermo intero non c’è (iPhone) basta il velo, che copre la pagina
    if (velo.requestFullscreen) velo.requestFullscreen().catch(() => {});
  };
  document.addEventListener('click', e => { const f = e.target.closest('.colore .sint'); if (f && !velo) apri(f); });
  document.addEventListener('keydown', e => {
    if (velo) { if (['Escape','Enter',' '].includes(e.key)) { e.preventDefault(); chiudi(); } return; }
    const f = e.target.closest && e.target.closest('.colore .sint');
    if (f && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); apri(f); }
  });
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) chiudi(); });
}
