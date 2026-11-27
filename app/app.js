// Dompet Santoso — app state, routing and controls.
// The summary is computed from data.js every time, so the dashboard,
// budgets, bills, goals and reports always agree with each other.

import {
  BILLS, BUDGETS, CURRENT_MONTH, ENVELOPE_KEY, GOALS, MONTHS,
  STORAGE_KEY, TRANSACTIONS, TREND_HISTORY,
} from './data.js';
import {
  renderBills, renderBudgets, renderDashboard, renderGoals,
  renderReports, renderTransactions,
} from './views.js';

// ---- state ----

const state = {
  month: CURRENT_MONTH,
  filter: 'Semua',
  extra: loadExtra(),
  envelopeLimits: loadEnvelopes(),
};

function loadExtra() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list.filter((t) => t && t.date && t.desc && t.category && Number.isFinite(t.amount)) : [];
  } catch { return []; }
}

function loadEnvelopes() {
  try {
    const raw = localStorage.getItem(ENVELOPE_KEY);
    const obj = raw ? JSON.parse(raw) : {};
    return obj && typeof obj === 'object' ? obj : {};
  } catch { return {}; }
}

function allTransactions() {
  return TRANSACTIONS.concat(state.extra);
}

// ---- summary: the single source of truth for every view ----

export function summarize(monthKey) {
  const txs = allTransactions().filter((t) => t.date.slice(0, 7) === monthKey);
  const income = txs.filter((t) => t.amount > 0).reduce((a, t) => a + t.amount, 0);
  const spending = txs.filter((t) => t.amount < 0).reduce((a, t) => a - t.amount, 0);
  const byCat = {};
  txs.filter((t) => t.amount < 0).forEach((t) => { byCat[t.category] = (byCat[t.category] || 0) - t.amount; });
  const budgets = BUDGETS.map((b) => ({
    category: b.category,
    note: b.note,
    limit: state.envelopeLimits[b.category] || b.limit,
    spent: byCat[b.category] || 0,
  }));
  const bills = BILLS.map((b) => ({
    ...b,
    status: txs.some((t) => t.desc === b.match) ? 'Lunas' : 'Belum dibayar',
  }));
  const trend = TREND_HISTORY.concat(
    MONTHS.map((m) => {
      const mtx = allTransactions().filter((t) => t.date.slice(0, 7) === m.key);
      return {
        month: m.short,
        income: mtx.filter((t) => t.amount > 0).reduce((a, t) => a + t.amount, 0),
        spending: mtx.filter((t) => t.amount < 0).reduce((a, t) => a - t.amount, 0),
      };
    }),
  );
  return {
    month: monthKey,
    transactions: txs,
    income,
    spending,
    leftover: income - spending,
    incomeCount: txs.filter((t) => t.amount > 0).length,
    expenseCount: txs.filter((t) => t.amount < 0).length,
    byCat,
    budgets,
    bills,
    goals: GOALS,
    totalSaved: GOALS.reduce((a, g) => a + g.saved, 0),
    trend,
  };
}

// ---- routing ----

const ROUTES = {
  '/': renderDashboard,
  '/transaksi': (s) => renderTransactions(s, state.filter),
  '/anggaran': renderBudgets,
  '/tagihan': renderBills,
  '/tujuan': renderGoals,
  '/laporan': renderReports,
};

const TITLES = {
  '/': 'Dashboard',
  '/transaksi': 'Transaksi',
  '/anggaran': 'Anggaran Amplop',
  '/tagihan': 'Tagihan',
  '/tujuan': 'Tujuan Tabungan',
  '/laporan': 'Laporan',
};

function currentRoute() {
  const hash = location.hash.replace(/^#/, '') || '/';
  return ROUTES[hash] ? hash : '/';
}

function render() {
  const route = currentRoute();
  const summary = summarize(state.month);
  document.getElementById('view').innerHTML = ROUTES[route](summary);
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + route);
    if (a.getAttribute('href') === '#' + route) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  document.title = 'Dompet Santoso — ' + TITLES[route];
  bindControls(summary);
}

// ---- controls: every button on the site really works ----

function bindControls(summary) {
  // Month switcher (dashboard).
  document.querySelectorAll('[data-month]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.month = btn.getAttribute('data-month');
      render();
    });
  });
  // Category filter (transactions).
  document.querySelectorAll('[data-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.filter = btn.getAttribute('data-filter');
      render();
    });
  });
  // Add-transaction form (transactions).
  const form = document.getElementById('add-tx');
  if (form) {
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const data = new FormData(form);
      const amount = Math.abs(Number(data.get('amount')));
      const kind = data.get('kind');
      const tx = {
        date: String(data.get('date')),
        desc: String(data.get('desc')).trim(),
        merchant: String(data.get('merchant')).trim(),
        category: String(data.get('category')),
        amount: kind === 'in' ? amount : -amount,
      };
      if (!tx.desc || !tx.merchant || !amount || tx.date.slice(0, 7) !== state.month) {
        const msg = document.getElementById('add-msg');
        if (msg) msg.textContent = 'Tanggal transaksi harus dalam bulan yang sedang ditampilkan (' +
          MONTHS.find((m) => m.key === state.month).label + ').';
        return;
      }
      state.extra.push(tx);
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.extra)); } catch { /* storage unavailable */ }
      const msg = document.getElementById('add-msg');
      render();
      const after = document.getElementById('add-msg');
      if (after) after.textContent = 'Tersimpan: ' + tx.desc + ' (' + (tx.amount > 0 ? '+' : '−') +
        'Rp ' + Math.abs(tx.amount).toLocaleString('id-ID') + '). Angka dashboard, anggaran dan laporan sudah diperbarui.';
    });
  }
  // Envelope limit editing (budgets).
  document.querySelectorAll('[data-save-envelope]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-save-envelope');
      const input = document.querySelector('input[data-envelope="' + cat + '"]');
      const value = Number(input.value);
      if (Number.isFinite(value) && value > 0) {
        state.envelopeLimits[cat] = Math.round(value);
        try { localStorage.setItem(ENVELOPE_KEY, JSON.stringify(state.envelopeLimits)); } catch { /* storage unavailable */ }
        render();
      }
    });
  });
}

window.addEventListener('hashchange', render);
render();
