// Mostra l'indirizzo email solo nel browser (nascosto ai robot che leggono l'HTML).
(function(){
  document.querySelectorAll('[data-contatto]').forEach(function(el){
    try{
      var a=atob(el.dataset.contatto)+'@'+atob(el.dataset.dominio);
      var l=document.createElement('a'); l.href='mailto:'+a; l.textContent=a;
      el.replaceWith(l);
    }catch(x){}
  });
})();
