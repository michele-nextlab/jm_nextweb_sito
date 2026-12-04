{
  const $=id=>document.getElementById(id);
  const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tick='<svg width="16" height="16" viewBox="0 0 18 18" aria-hidden="true"><path d="M4 9.5l3 3L14 5.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* ---------- menu ---------- */
  const menu=$('menu'),links=$('links');
  if(menu){
    menu.addEventListener('click',()=>{const o=links.classList.toggle('open');menu.setAttribute('aria-expanded',o)});
  }
  const dds=[...document.querySelectorAll('.dd')];
  const closeAll=except=>dds.forEach(d=>{if(d!==except){d.classList.remove('open');d.firstElementChild.setAttribute('aria-expanded',false)}});
  dds.forEach(d=>{
    const b=d.firstElementChild;
    b.addEventListener('click',e=>{e.stopPropagation();const o=!d.classList.contains('open');closeAll(d);d.classList.toggle('open',o);b.setAttribute('aria-expanded',o)});
  });
  document.addEventListener('click',e=>{if(!e.target.closest('.dd'))closeAll()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeAll();if(links)links.classList.remove('open')}});
  const hdr=$('hdr');
  const solid=()=>hdr&&hdr.classList.toggle('solid',scrollY>40||document.body.dataset.page!=='home');
  solid();addEventListener('scroll',solid,{passive:true});

  /* ---------- foto del team ---------- */
  document.querySelectorAll('[data-photo]').forEach(el=>{const i=new Image();i.alt='Foto di '+el.dataset.photo;i.onload=()=>{el.textContent='';el.appendChild(i)};i.src='assets/foto/'+el.dataset.photo+'.jpg'});

  /* ---------- home ---------- */
  if($('satsWide')){
    const sats=[['Prenotazione confermata','Martedì alle 11:00, da sola'],['Nuovo cliente','Ha trovato il tuo sito su Google'],['Promemoria inviato','Nessun appuntamento dimenticato'],['Sito online','Veloce e perfetto da telefono']];
    const sat=(s,i,cls)=>`<div class="sat ${cls?cls+(i+1):''}"><i>${tick}</i><span><b>${esc(s[0])}</b><small>${esc(s[1])}</small></span></div>`;
    $('satsWide').outerHTML=sats.map((s,i)=>sat(s,i,'s')).join('');
    $('sats').innerHTML=sats.map(s=>sat(s,0,'')).join('');
  }
  if($('before')){
    const day=[
      ['08:30','Il telefono squilla mentre servi un cliente. Non puoi rispondere.','Il cliente prenota da solo dal sito mentre tu lavori tranquillo.'],
      ['13:00','La pausa pranzo passa a rispondere ai messaggi per gli appuntamenti.','Conferme e promemoria partono in automatico. La pausa è tua.'],
      ['16:00','Un cliente non si presenta: se n\'era dimenticato.','Ha ricevuto il promemoria il giorno prima. È puntuale.'],
      ['21:30','Chi ti cerca la sera trova solo un numero di telefono, e sceglie un altro.','Prenota alle 21:30 e domattina trovi l\'agenda già aggiornata.']
    ];
    $('before').innerHTML=day.map(d=>`<li><time>${d[0]}</time><p>${esc(d[1])}</p></li>`).join('');
    $('after').innerHTML=day.map(d=>`<li><time>${d[0]}</time><p>${esc(d[2])}</p></li>`).join('');
  }
  if($('tags')){
    const sectors=['Ristoranti e bar','Parrucchieri ed estetisti','Studi medici e dentistici','Fisioterapisti','Palestre e personal trainer','Studi professionali','B&B e strutture ricettive','Negozi e artigiani','Consulenti'];
    $('tags').innerHTML=sectors.map(s=>`<span>${esc(s)}</span>`).join('');
  }

  /* ---------- demo: prenotazione ---------- */
  document.querySelectorAll('[data-booking]').forEach(root=>{
    const days=[],now=new Date();let d=new Date(now);
    const wd=['Dom','Lun','Mar','Mer','Gio','Ven','Sab'],mn=['gen','feb','mar','apr','mag','giu','lug','ago','set','ott','nov','dic'];
    while(days.length<6){d.setDate(d.getDate()+1);if(d.getDay()!==0)days.push(new Date(d))}
    const slots=['09:00','10:30','11:30','15:00','16:30','18:00'];
    const busy=(di,si)=>((di*7+si*3)%5===0);
    let day=0,slot=null,timers=[];
    const q=s=>root.querySelector(s);
    const steps=[...q('.flow').children],sms=q('.sms');
    const reset=()=>{timers.forEach(clearTimeout);timers=[];steps.forEach(s=>s.classList.remove('done'));sms.classList.remove('show')};
    const draw=()=>{
      q('.bd').innerHTML=days.map((x,i)=>`<button type="button" aria-pressed="${i===day}" data-i="${i}">${wd[x.getDay()]} ${x.getDate()}</button>`).join('');
      q('.bs').innerHTML=slots.map((t,i)=>`<button type="button" aria-pressed="${i===slot}" data-i="${i}" ${busy(day,i)?'disabled title="Già prenotato"':''}>${t}</button>`).join('');
    };
    q('.bd').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;day=+b.dataset.i;slot=null;reset();draw()});
    q('.bs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;slot=+b.dataset.i;reset();draw()});
    q('.go').addEventListener('click',()=>{
      reset();
      const err=q('.berr');
      if(slot===null){err.textContent='Scegli un orario libero.';return}
      err.textContent='';
      const who=q('input').value.trim()||'Cliente';const x=days[day];
      const when=`${wd[x.getDay()].toLowerCase()} ${x.getDate()} ${mn[x.getMonth()]} alle ${slots[slot]}`;
      const gap=motion?550:0;
      steps.forEach((s,i)=>timers.push(setTimeout(()=>s.classList.add('done'),gap*(i+1))));
      timers.push(setTimeout(()=>{sms.innerHTML=`<small>Messaggio inviato in automatico a ${esc(who)}</small>Ciao ${esc(who.split(' ')[0])}, la tua prenotazione per ${esc(when)} è confermata. Ti ricorderemo l'appuntamento il giorno prima. A presto!`;sms.classList.add('show')},gap*5));
    });
    draw();
  });

  /* ---------- demo: configuratore sito vetrina ---------- */
  const cfg=$('cfg');
  if(cfg){
    const sectors={
      ristorante:{n:'Trattoria da Luca',h:'Cucina di casa, ingredienti del territorio',c:['Menu','Prenota un tavolo','Dove siamo'],k:'Prenota un tavolo',col:['#b45309','#f59e0b']},
      parrucchiere:{n:'Studio Aurora',h:'Taglio, colore e cura dei capelli',c:['Servizi','Il team','Galleria'],k:'Prenota il tuo appuntamento',col:['#be185d','#f472b6']},
      medico:{n:'Studio Dott.ssa Bianchi',h:'Visite specialistiche su appuntamento',c:['Prestazioni','Orari','Contatti'],k:'Prenota una visita',col:['#0e7490','#22d3ee']},
      palestra:{n:'Fit Lab',h:'Allenati con un personal trainer dedicato',c:['Corsi','Abbonamenti','Trainer'],k:'Prenota una prova gratuita',col:['#4d7c0f','#a3e635']}
    };
    let sec='parrucchiere',dark=false;
    const pv=$('pv');
    const paint=()=>{
      const s=sectors[sec],name=$('cfgName').value.trim()||s.n;
      pv.classList.toggle('dark',dark);
      pv.innerHTML=`<div class="pb"><i></i><i></i><i></i><span style="margin-left:6px">${esc(name.toLowerCase().replace(/[^a-z0-9]+/g,''))}.it</span></div>
      <div class="pn">${esc(name)}<span>${s.c.map(esc).join('  ')}</span></div>
      <div class="ph" style="background:linear-gradient(135deg,${s.col[0]},${s.col[1]})"><div><b>${esc(name)}</b><small>${esc(s.h)}</small></div></div>
      <div class="pc">${s.c.map(c=>`<div><b>${esc(c)}</b>Tutte le informazioni a portata di clic.</div>`).join('')}</div>
      <div class="pk" style="background:${s.col[0]}">${esc(s.k)}</div>`;
    };
    $('cfgSec').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;sec=b.dataset.v;$('cfgSec').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));$('cfgName').value='';$('cfgName').placeholder=sectors[sec].n;paint()});
    $('cfgStyle').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;dark=b.dataset.v==='dark';$('cfgStyle').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));paint()});
    $('cfgName').addEventListener('input',paint);
    paint();
  }

  /* ---------- demo: assistente risposte ---------- */
  const chat=$('chat');
  if(chat){
    const qa=[
      ['Siete aperti sabato?','Sì! Il sabato siamo aperti dalle 9:00 alle 13:00. Vuoi prenotare un appuntamento?'],
      ['Quanto costa un taglio?','Il taglio donna parte da 30 euro, quello uomo da 18 euro. Trovi tutti i prezzi nella pagina Servizi.'],
      ['Posso spostare l\'appuntamento?','Certo. Apri il link nel messaggio di conferma e scegli un nuovo orario libero, in pochi secondi.'],
      ['Dove vi trovo?','Siamo in Via Roma 12, a due passi dalla piazza. C\'è parcheggio gratuito davanti al negozio.']
    ];
    const add=(t,me)=>{const m=document.createElement('div');m.className='msg'+(me?' me':'');m.textContent=t;chat.appendChild(m);return m};
    add('Ciao! Sono l\'assistente di Studio Aurora. Come posso aiutarti?');
    $('chatQ').innerHTML=qa.map((x,i)=>`<button type="button" data-i="${i}">${esc(x[0])}</button>`).join('');
    $('chatQ').addEventListener('click',e=>{
      const b=e.target.closest('button');if(!b)return;const x=qa[+b.dataset.i];
      add(x[0],true);
      const t=document.createElement('div');t.className='msg';t.innerHTML='<span class="typing" aria-label="Sta scrivendo"><i></i><i></i><i></i></span>';chat.appendChild(t);
      setTimeout(()=>{t.textContent=x[1];while(chat.children.length>7)chat.firstElementChild.remove()},motion?900:0);
      while(chat.children.length>8)chat.firstElementChild.remove();
    });
  }

  /* ---------- demo: calcolatore tempo ---------- */
  const calc=$('calc');
  if(calc){
    const ids=['cCalls','cMin','cDays'];
    const run=()=>{
      ids.forEach(id=>{const r=$(id);r.style.setProperty('--p',((r.value-r.min)/(r.max-r.min)*100)+'%');$(id+'O').textContent=r.value+(id==='cMin'?' min':'')});
      const h=$('cCalls').value*$('cMin').value*$('cDays').value*4.33/60;
      $('cRes').textContent=Math.round(h);
      $('cDay').textContent=Math.round(h/8);
    };
    ids.forEach(id=>$(id).addEventListener('input',run));run();
  }

  /* ---------- modulo contatti ---------- */
  const f=$('form');
  if(f){
    f.addEventListener('submit',e=>{
      e.preventDefault();
      const n=f.nome.value.trim(),m=f.email.value.trim();
      let msg='';
      if(!n) msg='Inserisci il tuo nome.';
      else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m)) msg='Inserisci un indirizzo email valido.';
      else if(!f.privacy.checked) msg='Serve il consenso per poterti ricontattare.';
      $('err').textContent=msg;$('sent').classList.toggle('show',!msg);
    });
  }
  document.querySelectorAll('.yr').forEach(y=>y.textContent=new Date().getFullYear());
}
