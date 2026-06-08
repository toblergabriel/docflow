/* ─────────────────────────────────────────
   DOCFLOW — app.js  (shared utilities)
───────────────────────────────────────── */

// ── THEME ────────────────────────────────
const THEME_KEY = 'df-theme';
const USER_KEY = 'df-user';

function getTheme() {
  return localStorage.getItem(THEME_KEY) || 'light';
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme === 'dark' ? 'dark' : '');
  const btn = document.getElementById('theme-toggle');
  if (btn) btn.innerHTML = theme === 'dark'
    ? '<i class="ti ti-sun"></i>'
    : '<i class="ti ti-moon"></i>';
}

function toggleTheme() {
  const next = getTheme() === 'dark' ? 'light' : 'dark';
  localStorage.setItem(THEME_KEY, next);
  applyTheme(next);
}

function logout() {
  localStorage.removeItem(USER_KEY);
  window.location.href = 'login.html';
}

// ── TOAST ────────────────────────────────
function toast(msg, type = 'success', duration = 3000) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }

  const icons = { success: 'ti-circle-check', error: 'ti-alert-circle', info: 'ti-info-circle' };
  const t = document.createElement('div');
  t.className = `toast toast-${type}`;
  t.innerHTML = `<i class="ti ${icons[type] || icons.info}"></i><span>${msg}</span>`;
  container.appendChild(t);

  requestAnimationFrame(() => { requestAnimationFrame(() => t.classList.add('show')); });

  setTimeout(() => {
    t.classList.remove('show');
    setTimeout(() => t.remove(), 350);
  }, duration);
}

// ── MODAL ────────────────────────────────
function openModal(id) {
  const el = document.getElementById(id);
  if (el) { el.classList.add('open'); document.body.style.overflow = 'hidden'; }
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) { el.classList.remove('open'); document.body.style.overflow = ''; }
}

// Close modal on overlay click
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('open');
    document.body.style.overflow = '';
  }
});

// ── ACTIVE NAV ───────────────────────────
function setActiveNav() {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-item[data-page]').forEach(el => {
    el.classList.toggle('active', el.dataset.page === page);
  });
}

// ── DROPZONE ────────────────────────────
function initDropzone(zoneId, inputId) {
  const zone  = document.getElementById(zoneId);
  const input = document.getElementById(inputId);
  if (!zone) return;

  zone.addEventListener('click', () => input?.click());

  zone.addEventListener('dragover', e => {
    e.preventDefault();
    zone.classList.add('drag-over');
  });
  zone.addEventListener('dragleave', () => zone.classList.remove('drag-over'));
  zone.addEventListener('drop', e => {
    e.preventDefault();
    zone.classList.remove('drag-over');
    const file = e.dataTransfer.files[0];
    if (file) handleFileSelected(file, zone);
  });

  input?.addEventListener('change', () => {
    if (input.files[0]) handleFileSelected(input.files[0], zone);
  });
}

function handleFileSelected(file, zone) {
  const allowed = ['application/pdf','application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'text/markdown','text/html','text/plain'];
  const maxMB = 50;

  if (!allowed.some(t => file.type.includes(t.split('/')[1])) && !file.name.match(/\.(pdf|docx?|md|html?)$/i)) {
    toast('Formato não suportado. Use PDF, DOCX, MD ou HTML.', 'error'); return;
  }
  if (file.size > maxMB * 1024 * 1024) {
    toast(`Arquivo muito grande. Máximo ${maxMB} MB.`, 'error'); return;
  }

  zone.innerHTML = `
    <div class="dropzone-icon" style="background:var(--accent-soft);color:var(--accent);border-color:var(--accent)">
      <i class="ti ti-file-check"></i>
    </div>
    <div class="dropzone-title">${file.name}</div>
    <div class="dropzone-hint">${(file.size / 1024).toFixed(0)} KB · Pronto para upload</div>
  `;
  zone.style.borderColor = 'var(--accent)';
  zone.style.background  = 'var(--accent-soft)';
}

// ── CONFIRM DELETE ────────────────────────
function confirmDelete(name, onConfirm) {
  const modal = document.getElementById('modal-delete');
  if (!modal) return;
  document.getElementById('del-doc-name').textContent = `"${name}"`;
  openModal('modal-delete');

  const confirmBtn = document.getElementById('btn-confirm-del');
  const newBtn = confirmBtn.cloneNode(true);
  confirmBtn.parentNode.replaceChild(newBtn, confirmBtn);

  newBtn.addEventListener('click', () => {
    closeModal('modal-delete');
    onConfirm();
    toast(`"${name}" excluído com sucesso.`, 'success');
  });
}

// ── SEARCH FILTER ────────────────────────
function filterTable(inputId, tableId) {
  const input = document.getElementById(inputId);
  const table = document.getElementById(tableId);
  if (!input || !table) return;

  input.addEventListener('input', () => {
    const q = input.value.toLowerCase();
    table.querySelectorAll('tbody tr').forEach(row => {
      row.style.display = row.textContent.toLowerCase().includes(q) ? '' : 'none';
    });
  });
}

// ── INIT ────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  applyTheme(getTheme());
  setActiveNav();

  const toggleBtn = document.getElementById('theme-toggle');
  if (toggleBtn) toggleBtn.addEventListener('click', toggleTheme);
});
