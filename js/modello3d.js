/* Pulsanti del visore 3D: viste fisse, rotazione automatica, schermo intero. */
document.querySelectorAll('.m3d').forEach(scena => {
  const mv = scena.querySelector('model-viewer');
  const gira = scena.querySelector('[data-m="gira"]');
  const pieno = scena.querySelector('[data-m="pieno"]');
  const luce = mv.getAttribute('exposure');
  // La vera «intero» deve stare sopra la pagina anche se un riquadro la contiene (iPhone)
  const casa = document.createComment('m3d'); scena.before(casa);
  function rotazione(si) {
    mv.autoRotate = si;
    if (si) mv.exposure = luce;
    gira.textContent = si ? 'Ferma' : 'Gira da solo';
    gira.setAttribute('aria-pressed', si);
  }
  gira.onclick = () => rotazione(!mv.autoRotate);
  scena.querySelectorAll('[data-vista]').forEach(b => b.onclick = () => {
    rotazione(false);
    mv.resetTurntableRotation();
    mv.cameraOrbit = b.dataset.vista + ' ' + (b.dataset.distanza || '105%');
    mv.exposure = b.dataset.luce || luce;
    mv.cameraTarget = 'auto auto auto';
    mv.fieldOfView = 'auto';
  });
  function etichetta() {
    pieno.textContent = document.fullscreenElement === scena || scena.classList.contains('intero') ? 'Esci' : 'Schermo intero';
  }
  function finto(si) {
    scena.classList.toggle('intero', si);
    if (si) document.body.append(scena); else casa.after(scena);
    etichetta();
  }
  pieno.onclick = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (scena.classList.contains('intero')) finto(false);
    else if (scena.requestFullscreen) scena.requestFullscreen();
    else finto(true); /* iPhone: non ha lo schermo intero vero */
  };
  document.addEventListener('fullscreenchange', etichetta);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && scena.classList.contains('intero')) finto(false);
  });
});
