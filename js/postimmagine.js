// Esperimento dei colori complementari: cerchio verde 30 s, poi schermo bianco (si vede un pallino rosato).
document.querySelectorAll('[data-postimmagine]').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var durata = +btn.dataset.postimmagine || 30;
    // voci lette una dopo l'altra sullo schermo bianco (data-audio, separate da virgole)
    var voci = (btn.dataset.audio || '').split(',').filter(Boolean), audio = new Audio();
    if (voci.length) { audio.src = voci[0]; audio.muted = true; var p = audio.play(); if (p) p.catch(function () {}); audio.pause(); } // sblocca l'audio col clic
    var v = document.createElement('div');
    v.className = 'post-img';
    v.tabIndex = -1;
    v.innerHTML = '<div class="post-cerchio"></div><div class="post-punto"></div><div class="post-conta"></div>';
    document.body.appendChild(v);
    v.focus();
    var cerchio = v.querySelector('.post-cerchio'), conta = v.querySelector('.post-conta');
    var resta = durata, bianco = false, timer;
    function schermoBianco() { bianco = true; clearInterval(timer); cerchio.remove(); conta.remove(); leggi(0); }
    function leggi(i) {
      if (i >= voci.length) return;
      audio.muted = false;
      audio.src = voci[i];
      audio.onended = function () { leggi(i + 1); };
      var p = audio.play(); if (p) p.catch(function () {});
    }
    function chiudi() {
      clearInterval(timer);
      audio.onended = null;
      audio.pause();
      document.removeEventListener('keydown', tasto);
      document.removeEventListener('fullscreenchange', uscito);
      if (document.fullscreenElement) document.exitFullscreen();
      v.remove();
      btn.focus();
    }
    function avanti() { if (bianco) chiudi(); else schermoBianco(); }
    function tasto(ev) {
      if (ev.key === 'Escape') chiudi();
      else if (ev.key === ' ' || ev.key === 'Enter' || ev.key === 'ArrowRight') { ev.preventDefault(); avanti(); }
    }
    function uscito() { if (!document.fullscreenElement) chiudi(); }
    conta.textContent = resta;
    timer = setInterval(function () { resta -= 1; if (resta <= 0) schermoBianco(); else conta.textContent = resta; }, 1000);
    v.addEventListener('click', avanti);
    document.addEventListener('keydown', tasto);
    if (v.requestFullscreen) v.requestFullscreen().then(function () { document.addEventListener('fullscreenchange', uscito); }).catch(function () {});
  });
});
