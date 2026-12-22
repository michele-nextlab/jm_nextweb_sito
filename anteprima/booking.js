/* Prenotazione dimostrativa condivisa. Legge i servizi da data-services sul contenitore. */
(function(){
  document.querySelectorAll('[data-book]').forEach(function(box){
    var svc = JSON.parse(box.getAttribute('data-services'));
    var st = {s:null,d:null,h:null};
    var el = function(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
    var steps = el('div','bk-steps'); box.appendChild(steps);
    var out = el('div','bk-out'); box.appendChild(out);
    var GG=['Dom','Lun','Mar','Mer','Gio','Ven','Sab'];
    function render(){
      steps.innerHTML='';
      var a=el('div','bk-step'); a.appendChild(el('p','bk-q','Cosa vuoi prenotare?'));
      var l=el('div','bk-opts');
      svc.forEach(function(s){var b=el('button','bk-o'+(st.s===s[0]?' on':''));b.type='button';
        b.appendChild(el('span','bk-n',s[0]));b.appendChild(el('span','bk-m',s[1]));
        b.onclick=function(){st.s=s[0];st.d=null;st.h=null;render()};l.appendChild(b)});
      a.appendChild(l); steps.appendChild(a);
      if(st.s){var b2=el('div','bk-step');b2.appendChild(el('p','bk-q','Quando?'));var dd=el('div','bk-days');
        var t=new Date();for(var i=1,n=0;n<6;i++){var d=new Date(t);d.setDate(t.getDate()+i);if(d.getDay()===0)continue;n++;
          (function(d){var k=d.toDateString();var x=el('button','bk-d'+(st.d===k?' on':''));x.type='button';
          x.appendChild(el('span',null,GG[d.getDay()]));x.appendChild(el('b',null,String(d.getDate())));
          x.onclick=function(){st.d=k;st.h=null;render()};dd.appendChild(x)})(d)}
        b2.appendChild(dd);steps.appendChild(b2)}
      if(st.d){var c=el('div','bk-step');c.appendChild(el('p','bk-q','A che ora?'));var hh=el('div','bk-hours');
        ['9:00','10:30','12:00','14:30','16:00','17:30','19:00'].forEach(function(h,i){var x=el('button','bk-h'+(st.h===h?' on':''));x.type='button';x.textContent=h;
          if(i===2||i===5){x.disabled=true;x.title='Già occupato'}x.onclick=function(){st.h=h;render()};hh.appendChild(x)});
        c.appendChild(hh);steps.appendChild(c)}
      out.innerHTML='';
      if(st.h){var ok=el('button','bk-go','Conferma la prenotazione');ok.type='button';
        ok.onclick=function(){out.innerHTML='';var m=el('div','bk-done');
          m.appendChild(el('strong',null,'Prenotazione di prova registrata'));
          m.appendChild(el('p',null,st.s+', '+new Date(st.d).toLocaleDateString('it-IT',{weekday:'long',day:'numeric',month:'long'})+' alle '+st.h+'. Nel sito vero la cliente riceve subito la conferma e il giorno prima un promemoria su WhatsApp.'));
          out.appendChild(m)};out.appendChild(ok)}
    }
    render();
  });
})();
