(function(){
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const B = window.BACTERIAS, CX = window.COMPLEJOS, EV = window.EVIDENCIA;
  const byId = id => B.find(b => b.id === Number(id));
  const pad = n => '#' + String(n).padStart(3,'0');

  /* ---------- tabs ---------- */
  document.querySelectorAll('.tab').forEach(t => t.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(x => x.setAttribute('aria-selected', x === t));
    document.querySelectorAll('.view').forEach(v => v.classList.toggle('on', v.id === 'view-' + t.dataset.view));
  }));

  /* ---------- filtros ---------- */
  const filt = { cx:new Set(), ev:new Set(), gram:new Set(), q:'' };
  function chips(el, key, entries){
    el.innerHTML = entries.map(([k,label,color]) =>
      `<button class="chip" data-k="${k}">${color?`<span class="sw" style="background:${color}"></span>`:''}${label}</button>`).join('');
    el.addEventListener('click', e => {
      const c = e.target.closest('.chip'); if(!c) return;
      const k = c.dataset.k;
      filt[key].has(k) ? filt[key].delete(k) : filt[key].add(k);
      c.classList.toggle('on'); render();
    });
  }
  chips($('#f-cx'), 'cx', Object.entries(CX).map(([k,v]) => [k, v.nombre.replace('Complejo ',''), v.color]));
  chips($('#f-ev'), 'ev', Object.entries(EV).map(([k,v]) => [k, v.estrellas + ' ' + v.nombre.replace('Evidencia ','')]));
  chips($('#f-gram'), 'gram', [['neg','Gram −'],['pos','Gram +']]);
  $('#q').addEventListener('input', e => { filt.q = e.target.value.trim().toLowerCase(); render(); });

  function text(b){
    return [b.nombre,b.alias,b.unico,b.cultivo,b.forma,b.o2,b.mov,b.meta,b.eliminacion,b.huesped,b.animales,b.extra,
      ...b.asociacion, ...b.virulencia, CX[b.complejo].nombre, EV[b.evidencia].nombre].join(' ').toLowerCase();
  }
  function visible(){
    return B.filter(b =>
      (!filt.cx.size || filt.cx.has(b.complejo)) &&
      (!filt.ev.size || filt.ev.has(b.evidencia)) &&
      (!filt.gram.size || filt.gram.has(b.gram)) &&
      (!filt.q || text(b).includes(filt.q)));
  }

  /* ---------- grid ---------- */
  function card(b){
    const c = CX[b.complejo].color;
    return `<button class="card" data-id="${b.id}" style="--c:${c}">
      <span class="num">${pad(b.id)}</span>
      <span class="stars" title="${esc(EV[b.evidencia].nombre)}">${EV[b.evidencia].estrellas}</span>
      <div class="spr">${sprite(b)}</div>
      <h3>${esc(b.nombre)}</h3>
      <div class="alias">${esc(b.alias)}</div>
      <div class="types">
        <span class="t ${b.gram}">Gram ${b.gram==='neg'?'−':'+'}</span>
        <span class="t cxt">${esc(CX[b.complejo].nombre.replace('Complejo ',''))}</span>
        <span class="t o2">${esc(b.o2)}</span>
      </div></button>`;
  }
  function render(){
    const v = visible();
    $('#grid').innerHTML = v.length ? v.map(card).join('') : '<p class="empty">Ningún microorganismo coincide con la búsqueda.</p>';
  }
  $('#grid').addEventListener('click', e => { const c = e.target.closest('.card'); if(c) openSheet(c.dataset.id); });

  /* ---------- ficha ---------- */
  const modal = $('#modal'), sheet = $('#sheet');
  function sec(title, body){ return body ? `<div class="sec"><h4>${title}</h4>${body}</div>` : ''; }
  const list = arr => arr && arr.length ? `<ul>${arr.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>` : '';
  const dash = s => s && s !== '—' ? `<p style="margin:0">${esc(s)}</p>` : '';
  function openSheet(id){
    const b = byId(id), c = CX[b.complejo].color;
    sheet.style.setProperty('--c', c);
    sheet.innerHTML = `
      <div class="sheet-head">
        <div class="spr" style="--c:${c}">${sprite(b)}</div>
        <div><span class="num">${pad(b.id)} · ${EV[b.evidencia].estrellas} ${esc(EV[b.evidencia].nombre)}</span>
          <h2>${esc(b.nombre)}</h2><div class="alias">${esc(b.alias)}</div></div>
        <button class="close" aria-label="Cerrar">✕</button>
      </div>
      <div class="stats">
        <div class="stat"><span class="label">Gram</span><b>${b.gram==='neg'?'Negativo':'Positivo'}</b></div>
        <div class="stat"><span class="label">Forma</span><b>${esc(b.forma)}</b></div>
        <div class="stat"><span class="label">Oxígeno</span><b>${esc(b.o2)}</b></div>
        <div class="stat"><span class="label">Movilidad</span><b>${esc(b.mov)}</b></div>
        <div class="stat"><span class="label">Metabolismo</span><b>${esc(b.meta)}</b></div>
        <div class="stat"><span class="label">Complejo</span><b style="color:${c}">${esc(CX[b.complejo].nombre)}</b></div>
      </div>
      <div class="unico">⭐ Rasgo único: ${esc(b.unico)}</div>
      ${sec('Cultivo / morfología', dash(b.cultivo))}
      ${sec('1 · Criterio de asociación', list(b.asociacion))}
      ${sec('2 · Criterio de eliminación', dash(b.eliminacion))}
      ${sec('3 · Respuesta del huésped', dash(b.huesped))}
      ${sec('4 · Factores de virulencia', b.virulencia.length ? b.virulencia.map(v=>`<span class="pill">${esc(v)}</span>`).join('') : '')}
      ${sec('5 · Estudios en animales', dash(b.animales))}
      ${sec('Notas', dash(b.extra))}
      <div class="actions">
        <button class="btn" data-cmp="${b.id}">Comparar con otro</button>
        <button class="btn ghost close">Cerrar</button>
      </div>`;
    modal.classList.add('on');
  }
  modal.addEventListener('click', e => {
    if (e.target === modal || e.target.closest('.close')) modal.classList.remove('on');
    const k = e.target.closest('[data-cmp]');
    if (k){ modal.classList.remove('on'); $('#cmpA').value = k.dataset.cmp; renderCmp(); document.querySelector('[data-view="cmp"]').click(); }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') modal.classList.remove('on'); });

  /* ---------- comparador ---------- */
  const opts = B.map(b => `<option value="${b.id}">${pad(b.id)} ${esc(b.nombre)}</option>`).join('');
  $('#cmpA').innerHTML = opts; $('#cmpB').innerHTML = opts;
  $('#cmpA').value = 1; $('#cmpB').value = 2;
  const ROWS = [
    ['Evidencia', b => EV[b.evidencia].estrellas + ' ' + EV[b.evidencia].nombre],
    ['Complejo', b => CX[b.complejo].nombre],
    ['Gram', b => b.gram === 'neg' ? 'Negativo' : 'Positivo'],
    ['Forma', b => b.forma],
    ['Oxígeno', b => b.o2],
    ['Movilidad', b => b.mov],
    ['Metabolismo', b => b.meta],
    ['Cultivo', b => b.cultivo],
    ['Rasgo único', b => b.unico],
    ['Asociación clínica', b => b.asociacion.join(' · ')],
    ['Eliminación', b => b.eliminacion],
    ['Respuesta del huésped', b => b.huesped],
    ['Factores de virulencia', b => b.virulencia.join(', ') || '—'],
    ['Animales', b => b.animales]
  ];
  function renderCmp(){
    const a = byId($('#cmpA').value), b = byId($('#cmpB').value);
    const rows = ROWS.map(([t,f]) => {
      const va = f(a), vb = f(b), same = va === vb;
      return `<tr><th>${t}</th><td class="${same?'same':'diff'}">${esc(va)}</td><td class="${same?'same':'diff'}">${esc(vb)}</td></tr>`;
    }).join('');
    $('#cmp-out').innerHTML = `<table class="cmp-table"><thead><tr><th></th>
      <th style="color:${CX[a.complejo].color}"><span class="mini">${sprite(a)}</span>${esc(a.nombre)}</th>
      <th style="color:${CX[b.complejo].color}"><span class="mini">${sprite(b)}</span>${esc(b.nombre)}</th></tr></thead><tbody>${rows}</tbody></table>`;
  }
  $('#cmpA').addEventListener('change', renderCmp); $('#cmpB').addEventListener('change', renderCmp);

  /* ---------- complejos ---------- */
  // [etiqueta, id de ficha o null si no tiene ficha propia]
  const MIEMBROS = {
    amarillo:[['Streptococcus spp. (S. sanguis)',15]], actino:[['Actinomyces spp.',14]],
    violeta:[['Veillonella parvula',13],['Actinomyces odontolyticus',14]],
    verde:[['Capnocytophaga spp.',12],['A. actinomycetemcomitans serotipo a',1],['Eikenella corrodens',11],['Campylobacter concisus',null]],
    naranja:[['Campylobacter gracilis',null],['Campylobacter rectus',7],['Campylobacter showae',null],['Eubacterium nodatum',9],['Fusobacterium nucleatum',6],['Fusobacterium periodonticum',null],['Micromonas micros',8],['Prevotella intermedia / nigrescens',5],['Streptococcus constellatus',10]],
    rojo:[['Tannerella forsythia',3],['Porphyromonas gingivalis',2],['Treponema denticola',4]]
  };
  function cxCard(k){
    const v = CX[k];
    const mem = MIEMBROS[k].map(([m,id]) => {
      const hit = id && byId(id);
      return hit ? `<button class="mem" data-id="${hit.id}"><span class="mini">${sprite(hit)}</span>${esc(m)} ›</button>` : `<span class="mem">${esc(m)}</span>`;
    }).join('');
    return `<div class="cx" style="--c:${v.color}"><h3 style="color:${v.color}">${esc(v.nombre)}</h3><p>${esc(v.desc)}</p>${mem}</div>`;
  }
  $('#cx-grid').innerHTML =
    ['amarillo','actino','violeta','verde'].map(cxCard).join('') +
    `<div class="arrow" style="grid-column:1/-1">▼ Colonizadores iniciales: su crecimiento precede a la multiplicación de… ▼</div>` +
    cxCard('naranja') + cxCard('rojo') +
    `<div class="arrow" style="grid-column:1/-1">Salud vs enfermedad = predominio de los clusters ROJO y NARANJA, mucho más prevalentes en placa subgingival. Los patógenos actúan en grupo, no aislados.</div>`;
  $('#cx-grid').addEventListener('click', e => { const m = e.target.closest('[data-id]'); if(m) openSheet(m.dataset.id); });

  /* ---------- teoría ---------- */
  $('#temas').innerHTML = window.TEMAS.map((t,i) => `<details class="acc" ${i===0?'open':''}><summary>${esc(t.titulo)}</summary>
    <dl>${t.items.map(([k,v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl></details>`).join('');

  /* ---------- quiz ---------- */
  let qi = 0, score = 0, order = [];
  const shuffle = a => a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
  function startQuiz(){ order = shuffle(window.QUIZ); qi = 0; score = 0; showQ(); }
  function showQ(){
    const box = $('#quiz');
    if (qi >= order.length){
      box.innerHTML = `<h3>Resultado: ${score} / ${order.length}</h3>
        <p>${score === order.length ? '¡Perfecto! Dominas el complejo rojo.' : score >= order.length*0.7 ? 'Muy bien. Repasa las fichas que fallaste.' : 'Sigue repasando las fichas y la tabla de comparación.'}</p>
        <button class="btn" id="again">Repetir</button>`;
      $('#again').addEventListener('click', startQuiz); return;
    }
    const q = order[qi], options = shuffle([q.a, ...q.opts]);
    box.innerHTML = `<div class="score">Pregunta ${qi+1} / ${order.length} · Aciertos: ${score}</div><h3>${esc(q.q)}</h3>
      ${options.map(o => `<button class="opt" data-a="${esc(o)}">${esc(o)}</button>`).join('')}`;
    box.querySelectorAll('.opt').forEach(btn => btn.addEventListener('click', () => {
      if (box.dataset.done) return; box.dataset.done = 1;
      const ok = btn.dataset.a === q.a; if (ok) score++;
      box.querySelectorAll('.opt').forEach(o => { if (o.dataset.a === q.a) o.classList.add('ok'); else if (o === btn) o.classList.add('ko'); });
      const next = document.createElement('button'); next.className = 'btn'; next.style.marginTop = '10px';
      next.textContent = qi + 1 < order.length ? 'Siguiente ›' : 'Ver resultado';
      next.addEventListener('click', () => { delete box.dataset.done; qi++; showQ(); });
      box.appendChild(next);
    }));
  }

  render(); renderCmp(); startQuiz();
})();
