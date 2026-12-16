// Il blocco prende il colore dall'immagine: media dei colori, resa più profonda; il testo resta leggibile (bianco o nero in base alla luminosità).
(function(){
  function hsl(r,g,b){ r/=255;g/=255;b/=255; const M=Math.max(r,g,b),m=Math.min(r,g,b),d=M-m; let h=0,s=0,l=(M+m)/2;
    if(d){ s=d/(1-Math.abs(2*l-1)); h = M===r ? ((g-b)/d)%6 : M===g ? (b-r)/d+2 : (r-g)/d+4; h*=60; if(h<0)h+=360; } return [h,s,l]; }
  document.querySelectorAll('.b[data-tinta]').forEach(b=>{
    const el=b.querySelector('.img'); if(!el) return;
    const m=/url\(["']?([^"')]+)/.exec(el.style.backgroundImage); if(!m) return;
    const im=new Image(); im.onload=()=>{ try{
      const c=document.createElement('canvas'); c.width=c.height=12; const x=c.getContext('2d'); x.drawImage(im,0,0,12,12);
      const d=x.getImageData(0,0,12,12).data; let R=0,G=0,B=0,W=0;
      for(let i=0;i<d.length;i+=4){ const [,s,l]=hsl(d[i],d[i+1],d[i+2]); const w=.2+s*(1-Math.abs(2*l-1)); R+=d[i]*w;G+=d[i+1]*w;B+=d[i+2]*w;W+=w; }
      let [h,s,l]=hsl(R/W,G/W,B/W); s=Math.max(.38,Math.min(.7,s)); l=+(b.dataset.tinta||.3);
      
      const lum=(h,s,l)=>{ const k=n=>{ const a=s*Math.min(l,1-l), f=(n+h/30)%12, v0=l-a*Math.max(-1,Math.min(f-3,9-f,1)); const v=Math.max(0,Math.min(1,v0)); return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4); }; return .2126*k(0)+.7152*k(8)+.0722*k(4); };
      while(l>.1 && (.9059+.05)/(lum(h,s,l)+.05) < 7.0) l-=.01;  // il testo bianco resta sempre leggibile (WCAG: almeno 7:1 (AAA), con bianco caldo)
      b.style.setProperty('--c','hsl('+Math.round(h)+' '+Math.round(s*100)+'% '+Math.round(l*100)+'%)');
      b.classList.toggle('chiaro-testo', l>.62);
    }catch(e){} }; im.src=m[1];
  });
})();
