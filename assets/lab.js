/* Laboratorio de Instrumentación CBU 2024 · utilidades compartidas
   - Registro del docente (nombre, plantel, asignatura) guardado en este navegador
   - Barra superior con navegación entre laboratorios
   - Avisos (toast), descarga de PNG (html2canvas) y de Word (.doc)               */

/* ======== CONFIGURACIÓN DEL INSTRUCTOR ======== */
const CONFIG = {
  curso: 'Curso de instrumentación CBU 2024',
  asignaturas: 'Desarrollo personal y emocional · Liderazgo',
  instructor: 'M. en Doc. Adriel López Sánchez',
  fechas: '30 de noviembre al 4 de diciembre de 2026',
  sal: 'CBU2024-DPyE-LID'
};

/* Código de verificación de la constancia A1 (FNV-1a). El instructor puede comprobarlo en verificar.html */
function verifCode(nombre, cal, fecha, act = 'A1') {
  const s = [String(nombre || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''), Number(cal).toFixed(1), fecha, CONFIG.sal].join('|') + (act === 'A1' ? '' : '|' + act);
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  const x = h.toString(36).toUpperCase().padStart(7, '0');
  return x.slice(0, 4) + '-' + x.slice(4);
}

const KEY = 'instrCBU2024_v1';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nl2br = s => esc(s).replace(/\n/g, '<br>');

const Store = {
  get() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } },
  set(obj) { try { localStorage.setItem(KEY, JSON.stringify(obj)); } catch (e) { } },
  patch(part) { const s = Store.get(); Object.assign(s, part); Store.set(s); return s; },
  reset() { try { localStorage.removeItem(KEY); } catch (e) { } }
};

function toast(msg, bad = false) {
  let t = $('#toast');
  if (!t) { t = document.createElement('div'); t.id = 'toast'; document.body.appendChild(t); }
  t.textContent = msg; t.className = 'show' + (bad ? ' bad' : '');
  clearTimeout(toast._t); toast._t = setTimeout(() => t.className = '', 3200);
}

function slug() {
  const u = Store.get().user || {};
  return (u.nombre || 'docente').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-zA-Z0-9]+/g, '_');
}

/* Guardar archivos: en Claude usa la capacidad "downloads"; en GitHub Pages, descarga normal */
let _dl;
(async () => { try { if (window.claude && claude.use) _dl = await claude.use('downloads'); } catch (e) { _dl = null; } })();
async function saveFile(filename, blob) {
  if (_dl) {
    try { await _dl.save({ filename, data: blob }); toast('✅ Archivo guardado'); }
    catch (e) { if (e && e.code === 'declined') toast('Descarga cancelada', true); else toast('No se pudo guardar el archivo aquí. Ábrelo desde el navegador.', true); }
    return;
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = filename; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000); toast('✅ Archivo descargado');
}

async function snap(el, name) {
  if (typeof html2canvas === 'undefined') { toast('No se pudo cargar la herramienta de captura. Toma una captura de pantalla.', true); return; }
  toast('⏳ Generando imagen…');
  try {
    const c = await html2canvas(el, { scale: 2, backgroundColor: null, useCORS: true });
    const blob = await new Promise(r => c.toBlob(r, 'image/png'));
    await saveFile(name + '.png', blob);
  } catch (e) { toast('No se pudo generar la imagen. Toma una captura de pantalla.', true); }
}

/* Exporta varias "hojas" (elementos) como un PNG apilado o un PDF de varias páginas */
async function exportPages(els, name, fmt = 'pdf') {
  if (typeof html2canvas === 'undefined') { toast('No se pudo cargar la herramienta de captura.', true); return; }
  toast(fmt === 'pdf' ? '⏳ Generando PDF…' : '⏳ Generando imagen…');
  try {
    const cs = [];
    for (const el of els) cs.push(await html2canvas(el, { scale: 2, backgroundColor: '#ffffff', useCORS: true }));
    if (fmt === 'pdf') {
      if (!window.jspdf) { toast('No se pudo cargar el generador de PDF.', true); return; }
      let doc;
      cs.forEach((c, i) => {
        const land = c.width > c.height, o = land ? 'l' : 'p';
        if (!doc) doc = new jspdf.jsPDF({ orientation: o, unit: 'pt', format: 'letter' }); else doc.addPage('letter', o);
        const W = doc.internal.pageSize.getWidth(), H = doc.internal.pageSize.getHeight();
        const r = Math.min(W / c.width, H / c.height), w = c.width * r, h = c.height * r;
        doc.addImage(c.toDataURL('image/jpeg', 0.92), 'JPEG', (W - w) / 2, (H - h) / 2, w, h);
      });
      await saveFile(name + '.pdf', doc.output('blob'));
    } else {
      const gap = 40, W = Math.max(...cs.map(c => c.width)), H = cs.reduce((a, c) => a + c.height, 0) + gap * (cs.length - 1);
      const out = document.createElement('canvas'); out.width = W; out.height = H;
      const g = out.getContext('2d'); g.fillStyle = '#E5E7EB'; g.fillRect(0, 0, W, H);
      let y = 0; cs.forEach(c => { g.drawImage(c, (W - c.width) / 2, y); y += c.height + gap; });
      await saveFile(name + '.png', await new Promise(r => out.toBlob(r, 'image/png')));
    }
  } catch (e) { console.error(e); toast('No se pudo generar el archivo.', true); }
}

/* Documento de Word (.docx) nativo, generado en el navegador con la librería docx */
async function downloadDoc(innerHTML, name, title) {
  if (typeof docx === 'undefined') { toast('No se pudo cargar el generador de Word.', true); return; }
  const D = docx, NAVY = '312E81';
  const box = document.createElement('div'); box.innerHTML = innerHTML;
  const runs = (node, bold = false, color, size) => {
    const out = [];
    node.childNodes.forEach(n => {
      if (n.nodeType === 3) { const t = n.textContent.replace(/\s+/g, ' '); if (t.trim() || (t === ' ' && out.length)) out.push(new D.TextRun({ text: t, bold, color, size, font: 'Arial' })); }
      else if (n.nodeName === 'BR') out.push(new D.TextRun({ text: '', break: 1 }));
      else if (n.nodeType === 1) { if ((n.nodeName === 'SMALL' || n.nodeName === 'DIV') && out.length) out.push(new D.TextRun({ text: '', break: 1 })); out.push(...runs(n, bold || /^(B|STRONG|TH)$/.test(n.nodeName), n.classList.contains('empty') ? '999999' : color, size)); }
    });
    return out;
  };
  const para = (node, opt = {}) => new D.Paragraph({ children: runs(node, opt.bold, opt.color, opt.size), heading: opt.heading, spacing: { after: opt.after ?? 120 } });
  const table = t => {
    const rows = [...t.rows];
    // ancho por columna: de <col> si existen, si no del primer renglón
    const cols = [...t.querySelectorAll('col')].map(c => parseFloat(c.style.width) || 0);
    let W = cols.length ? cols : (() => { const h = [...rows[0].cells]; const ws = h.map(c => parseFloat(c.style.width) || 0); const free = Math.max(0, 100 - ws.reduce((a, b) => a + b, 0)), nz = ws.filter(w => !w).length; return ws.map(w => w || (nz ? free / nz : 0)); })();
    const ncol = W.length;
    if (!cols.length && ncol === 2 && rows[0].cells[0].nodeName === 'TH' && !t.tHead) W = [30, 70];
    const TW = W.map(w => Math.max(300, Math.round(w / 100 * 10200)));
    const occ = []; // celdas ocupadas por rowspan
    const out = rows.map((tr, ri) => {
      occ[ri] = occ[ri] || [];
      let col = 0;
      const cells = [...tr.cells].map(c => {
        while (occ[ri][col]) col++;
        const cs = c.colSpan || 1, rs = c.rowSpan || 1;
        for (let r = 1; r < rs; r++) { occ[ri + r] = occ[ri + r] || []; for (let k = 0; k < cs; k++) occ[ri + r][col + k] = true; }
        const w = TW.slice(col, col + cs).reduce((a, b) => a + b, 0); col += cs;
        const head = c.nodeName === 'TH' || /\b(g|o|ol)\b/.test(c.className), dark = (c.nodeName === 'TH' && c.closest('thead,.uhd')) || /\b(g|o|ol)\b/.test(c.className);
        const fill = /\bg\b/.test(c.className) || (c.nodeName === 'TH' && c.closest('.uhd')) ? '003E00' : /\bo\b/.test(c.className) ? '8C7A12' : /\bol\b/.test(c.className) ? '656233' : /\bkh\b/.test(c.className) ? 'C4BC96' : /\b(b|umom)\b/.test(c.className) ? 'DDD9C3' : /\bsel\b/.test(c.className) ? 'C4BC96' : head ? 'EEF0FB' : undefined;
        return new D.TableCell({ columnSpan: cs, rowSpan: rs, width: { size: w, type: D.WidthType.DXA }, shading: fill ? { fill, type: D.ShadingType.CLEAR, color: 'auto' } : undefined,
          margins: { top: 60, bottom: 60, left: 90, right: 90 },
          children: [new D.Paragraph({ children: runs(c, head, dark ? 'FFFFFF' : (head ? NAVY : undefined), 19) })] });
      });
      return new D.TableRow({ children: cells });
    });
    return new D.Table({ width: { size: TW.reduce((a, b) => a + b, 0), type: D.WidthType.DXA }, columnWidths: TW, layout: D.TableLayoutType.FIXED, rows: out });
  };
  const blocks = [];
  const walk = el => [...el.children].forEach(n => {
    const cls = n.classList;
    if (cls.contains('ux')) { if (blocks.length) blocks.push(new D.Paragraph({ children: [new D.PageBreak()] })); walk(n); return; }
    if (n.nodeName === 'TABLE') { blocks.push(table(n)); blocks.push(new D.Paragraph({ text: '', spacing: { after: 80 } })); }
    else if (cls.contains('t') || n.nodeName === 'H1') blocks.push(para(n, { heading: D.HeadingLevel.HEADING_1, bold: true, color: NAVY, size: 30 }));
    else if (cls.contains('sec') || cls.contains('sec2') || n.nodeName === 'H2') blocks.push(para(n, { heading: D.HeadingLevel.HEADING_2, bold: true, color: NAVY, size: 24 }));
    else if (cls.contains('cite') || cls.contains('foot') || cls.contains('m') || cls.contains('st') || cls.contains('leg') || cls.contains('ncga')) blocks.push(para(n, { color: '5B6470', size: 18 }));
    else if (n.querySelector('table,div,p,h1,h2')) walk(n);
    else if (n.textContent.trim()) blocks.push(para(n, { size: 22 }));
  });
  walk(box);
  try {
    const doc = new D.Document({ creator: CONFIG.instructor, title: title || name, styles: { default: { document: { run: { font: 'Arial', size: 22 } } } },
      sections: [{ properties: { page: { margin: { top: 1000, bottom: 1000, left: 1000, right: 1000 } } }, children: blocks }] });
    await saveFile(name + '.docx', await D.Packer.toBlob(doc));
  } catch (e) { console.error(e); toast('No se pudo generar el documento.', true); }
}

/* Confirmación dentro de la página (los cuadros del navegador no funcionan en todos los visores) */
function askConfirm(msg, ok = 'Sí, continuar') {
  return new Promise(res => {
    let m = $('#cfModal');
    if (!m) { m = document.createElement('div'); m.className = 'modal'; m.id = 'cfModal'; m.innerHTML = `<div class="box" style="max-width:460px"><div class="hd"><div><div class="kicker">Confirmar</div><h2 id="cfT" style="font-size:19px"></h2></div></div><div class="bd"><div class="row" style="justify-content:flex-end"><button class="btn alt" id="cfNo">Cancelar</button><button class="btn" id="cfYes"></button></div></div></div>`; document.body.appendChild(m); }
    $('#cfT').textContent = msg; $('#cfYes').textContent = ok; m.classList.add('show');
    const done = v => { m.classList.remove('show'); res(v); };
    $('#cfYes').onclick = () => done(true); $('#cfNo').onclick = () => done(false);
  });
}

/* ======== Barra superior ======== */
function renderTop(active) {
  const u = Store.get().user;
  const links = [['index.html', '00 · LAB', 'home'], ['a1-boveda.html', '01 · BÓVEDA', 'a1'], ['a2-secuencia.html', '02 · SECUENCIA', 'a2'], ['a3-bitacora.html', '03 · BITÁCORA', 'a3']];
  const top = document.createElement('header'); top.className = 'top';
  top.innerHTML = `<div class="wrap">
    <a class="brand" href="index.html"><span class="logo"><i>LAB</i></span><span><b>Laboratorio de Instrumentación</b><small>CBU 2024 · DPyE · Liderazgo</small></span></a>
    <nav class="topnav">${links.map(l => `<a href="${l[0]}" class="${l[2] === active ? 'on' : ''}">${l[1]}</a>`).join('')}</nav>
    <div class="who">${u ? `<b>${esc(u.nombre)}</b><br>${esc(u.plantel)} · ${esc(u.asig)} <button id="editUser">[editar]</button>` : 'Sin registrar'}</div>
  </div>`;
  document.body.prepend(top);
  const ed = $('#editUser'); if (ed) ed.onclick = () => askUser(true);
}

/* ======== Registro del docente ======== */
function askUser(force = false, onDone) {
  const s = Store.get();
  if (s.user && !force) { onDone && onDone(s.user); return s.user; }
  let m = $('#userModal');
  if (!m) {
    m = document.createElement('div'); m.className = 'modal'; m.id = 'userModal';
    m.innerHTML = `<div class="box" style="max-width:520px"><div class="hd"><div><div class="kicker">Acceso al laboratorio</div><h2>👋 Regístrate</h2></div></div>
      <div class="bd">
        <p class="lead" style="margin:0 0 14px">Tus datos aparecerán en tus evidencias descargables.</p>
        <div class="field"><label for="uNom">Nombre completo</label><input id="uNom" autocomplete="name" placeholder="Ej. Ana López Pérez"></div>
        <div class="field"><label for="uPla">Plantel</label><input id="uPla" placeholder="Ej. Sor Juana Inés de la Cruz"></div>
        <div class="field"><label for="uAsig">Asignatura que impartirás en 2027A</label>
          <select id="uAsig"><option value="">Elige…</option><option>Desarrollo personal y emocional</option><option>Liderazgo</option><option>Ambas</option></select></div>
        <button class="btn" id="uGo" style="width:100%">🚀 Entrar</button>
        <p class="cite" style="margin:10px 0 0">Tu avance se guarda solo en este navegador. Si cambias de computadora, tu avance no te seguirá: descarga tus evidencias al terminar cada actividad.</p>
      </div></div>`;
    document.body.appendChild(m);
  }
  const u = s.user || {};
  $('#uNom').value = u.nombre || ''; $('#uPla').value = u.plantel || ''; $('#uAsig').value = u.asig || '';
  m.classList.add('show');
  $('#uGo').onclick = () => {
    const nombre = $('#uNom').value.trim(), plantel = $('#uPla').value.trim(), asig = $('#uAsig').value;
    if (nombre.split(/\s+/).length < 2) { toast('✍️ Escribe tu nombre completo (nombre y apellido).', true); return; }
    if (!plantel) { toast('🏫 Escribe tu plantel.', true); return; }
    if (!asig) { toast('📚 Elige la asignatura.', true); return; }
    const user = { nombre, plantel, asig };
    Store.patch({ user, start: Store.get().start || Date.now() });
    m.classList.remove('show');
    location.reload();
  };
  return null;
}

/* Nota sobre la aprobación de los programas y planeaciones 2026 */
const NOTA_CGA = 'Los programas de estudio y las planeaciones didácticas 2026 de Desarrollo personal y emocional y de Liderazgo están en proceso de aprobación por el Consejo General Académico. Los datos curriculares se muestran solo con fines de capacitación; los formatos oficiales podrán compartirse una vez aprobados.';
(function addNota() {
  const f = document.querySelector('footer.ft'); if (!f || f.querySelector('.nota-cga')) return;
  const n = document.createElement('p'); n.className = 'nota-cga'; n.textContent = 'ⓘ Nota: ' + NOTA_CGA; f.appendChild(n);
})();

function fechaHoy() { return new Date().toLocaleString('es-MX', { dateStyle: 'long', timeStyle: 'short' }); }

/* ---------- Fecha local AAAA-MM-DD ---------- */
function hoyISO() { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }
/* ---------- Diploma (hoja horizontal 1100×850) ---------- */
function diplomaHTML({ act, titulo, why, score, max, code, fecha }) {
  const u = Store.get().user || {};
  const f = new Date((fecha || hoyISO()) + 'T12:00:00').toLocaleDateString('es-MX', { dateStyle: 'long' });
  return `<div class="pg land"><div class="dp"><div class="bar"></div><div class="in">
    <div class="org">${esc(CONFIG.curso)} · ${esc(CONFIG.asignaturas)}</div>
    <div class="ttl">Reconocimiento de cumplimiento</div><div class="sub">${esc(act)} · ${esc(titulo)}</div>
    <div class="to">Se otorga a</div><div class="nm">${esc(u.nombre || '')}</div><div class="meta">${esc(u.plantel || '')} · ${esc(u.asig || '')}</div>
    <div class="why">${why}</div>
    <div class="foot"><div class="code">CÓDIGO DE VERIFICACIÓN<b>${code}</b>${f}</div>
      <div class="seal"><div><span><b>${score}</b><small>DE ${max} PTS</small></span></div></div>
      <div class="sig"><i></i>${esc(CONFIG.instructor)}<br>Instructor del curso</div></div>
  </div></div></div>`;
}
