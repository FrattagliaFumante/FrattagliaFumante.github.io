// Video e modelli di terzi partono solo dopo un clic (nessun collegamento prima).
document.addEventListener('click',function(ev){
  var b=ev.target.closest('.clic-carica'); if(!b) return;
  var f=document.createElement('iframe');
  f.src=b.dataset.src+(b.dataset.servizio==='YouTube'?'&autoplay=1':''); f.title=b.dataset.titolo;
  f.setAttribute('allow',b.dataset.allow); f.setAttribute('allowfullscreen','');
  f.setAttribute('referrerpolicy','strict-origin-when-cross-origin');
  b.replaceWith(f);
});
