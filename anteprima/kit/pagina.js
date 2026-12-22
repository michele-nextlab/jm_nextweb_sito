/* Barra fissa del telefono: compare dopo la testata. */
(function(){var f=document.querySelector('.fisso'),h=document.querySelector('.hero');if(!f||!('IntersectionObserver'in window))return;
new IntersectionObserver(function(v){f.classList.toggle('su',!v[0].isIntersecting)}).observe(h)})();
