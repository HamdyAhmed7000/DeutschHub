/* ============================================================
   German Learning Platform — Shared JavaScript
   ============================================================ */

/* ── Active nav link ── */
(function markActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href').split('/').pop();
    if (href === path) a.classList.add('active');
  });
})();

/* ── Tab switcher ── */
function switchTab(name) {
  document.querySelectorAll('.tab').forEach(t => {
    t.classList.toggle('active', t.dataset.tab === name);
  });
  document.querySelectorAll('.panel').forEach(p => {
    p.classList.toggle('active', p.id === 'panel-' + name);
  });
}

/* Initialise tabs: activate first by default */
document.addEventListener('DOMContentLoaded', () => {
  const firstTab = document.querySelector('.tab');
  if (firstTab) switchTab(firstTab.dataset.tab);
});

/* ── Dynamic subtopic dropdown (Add Question form) ── */
const subtopics = {
  Nouns:        ['Articles (der, die, das)', 'Plurals', 'Gender rules'],
  Verbs:        ['Regular verbs', 'Irregular verbs', 'Modal verbs', 'Separable verbs', 'Reflexive verbs'],
  Adjectives:   ['Adjective endings', 'Comparative / Superlative'],
  Pronouns:     ['Personal pronouns', 'Possessive pronouns', 'Demonstrative pronouns'],
  Prepositions: ['Accusative prepositions', 'Dative prepositions', 'Two-way prepositions'],
  Cases:        ['Nominative', 'Accusative', 'Dative', 'Genitive'],
  'Sentence Structure': ['Main clauses', 'Subordinate clauses', 'Word order'],
  'Conjunctions & Connectors': ['Coordinating', 'Subordinating'],
  'Cultural Topics': ['El amsaaal elshabya'],
};

function updateSubtopics() {
  const catEl = document.getElementById('category');
  const subEl = document.getElementById('subcategory');
  if (!catEl || !subEl) return;

  const selected = catEl.value;
  const options  = subtopics[selected] || [];

  subEl.innerHTML = '<option value="">— select subtopic —</option>';
  options.forEach(o => {
    const opt = document.createElement('option');
    opt.value = opt.textContent = o;
    subEl.appendChild(opt);
  });
  subEl.disabled = options.length === 0;
}

document.addEventListener('DOMContentLoaded', () => {
  const catEl = document.getElementById('category');
  if (catEl) {
    catEl.addEventListener('change', updateSubtopics);
    updateSubtopics();
  }
});

/* ── Question form submit (demo — no backend) ── */
function handleQuestionSubmit(e) {
  e.preventDefault();
  const btn  = e.target.querySelector('[type="submit"]');
  const orig = btn.textContent;
  btn.textContent = 'Saved ✓';
  btn.disabled = true;
  setTimeout(() => { btn.textContent = orig; btn.disabled = false; }, 2000);
  return false;
}

/* ── Simple search filter for questions table ── */
function filterTable() {
  const q   = document.getElementById('q-search')?.value.toLowerCase() || '';
  const cat = document.getElementById('q-filter-cat')?.value || '';
  document.querySelectorAll('.q-table tbody tr').forEach(row => {
    const text   = row.textContent.toLowerCase();
    const rowCat = row.dataset.category || '';
    const match  = text.includes(q) && (cat === '' || rowCat === cat);
    row.style.display = match ? '' : 'none';
  });
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('q-search')?.addEventListener('input', filterTable);
  document.getElementById('q-filter-cat')?.addEventListener('change', filterTable);
});

/* ── Utility: format date ── */
function fmtDate(iso) {
  return new Date(iso).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}
