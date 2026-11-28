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
function verifCode(nombre, cal, fecha) {
  const s = [String(nombre || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''), Number(cal).toFixed(1), fecha, CONFIG.sal].join('|');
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

async function snap(el, name) {
  if (typeof html2canvas === 'undefined') { toast('No se pudo cargar la herramienta de captura. Toma una captura de pantalla.', true); return; }
  toast('⏳ Generando imagen…');
  try {
    const c = await html2canvas(el, { scale: 2, backgroundColor: null, useCORS: true });
    const a = document.createElement('a'); a.download = name + '.png'; a.href = c.toDataURL('image/png'); a.click();
    toast('✅ Imagen descargada');
  } catch (e) { toast('No se pudo generar la imagen. Toma una captura de pantalla.', true); }
}

/* Descarga como documento de Word (HTML compatible con Word) */
function downloadDoc(innerHTML, name, title) {
  const css = `body{font-family:Arial,sans-serif;font-size:11pt;color:#1F2937}
  h1{font-size:15pt;color:#312E81;margin:0 0 4pt}h2{font-size:12pt;color:#312E81;margin:12pt 0 4pt}
  table{border-collapse:collapse;width:100%;margin:4pt 0 10pt}th,td{border:1px solid #C7CCE0;padding:5pt;vertical-align:top;text-align:left;font-size:10.5pt}
  th{background:#EEF0FB;color:#312E81}thead th{background:#312E81;color:#fff}.sec{font-weight:bold;color:#312E81;margin:12pt 0 4pt}
  .sh-top .m,.foot,.cite{font-size:9pt;color:#5B6470}.empty{color:#999;font-style:italic}`;
  const html = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8"><title>${esc(title || name)}</title><style>${css}</style></head><body>${innerHTML}</body></html>`;
  const blob = new Blob(['﻿', html], { type: 'application/msword' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name + '.doc'; a.click();
  toast('✅ Documento de Word descargado');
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

function fechaHoy() { return new Date().toLocaleString('es-MX', { dateStyle: 'long', timeStyle: 'short' }); }
