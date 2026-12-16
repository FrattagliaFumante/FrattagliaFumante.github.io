// Home: se una verifica è aperta, il riquadro «Hai una verifica?» lo dice.
(function(){
  fetch('/verifica.json?t='+Date.now(),{cache:'no-store'}).then(r=>r.json()).then(v=>{
    if(!v.aperta) return;
    const b=document.querySelector('a.b[href="/verifica/"]'); if(!b) return;
    const h=b.querySelector('h2'); if(h) h.textContent='Verifica aperta'+(v.titolo?': '+v.titolo:'');
    const s=b.querySelector('.vstato'); if(s){s.textContent='● Aperta ora · ';s.style.fontWeight='700';}
  }).catch(()=>{});
})();
