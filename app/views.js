// Dompet Santoso — view renderers. Each section is one function that takes
// the month's computed summary and returns HTML. All money is formatted
// Indonesian-style (Rp 1.234.500) and every figure comes from data.js.

import { BILLS, BUDGETS, CATEGORY_COLORS, FAMILY, GOALS, MONTHS, TREND_HISTORY } from './data.js';

// ---- formatting helpers ----

export function rupiah(n) {
  const sign = n < 0 ? '−' : '';
  return sign + 'Rp ' + Math.abs(Math.round(n)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function rupiahShort(n) {
  if (Math.abs(n) >= 1000000) return 'Rp ' + (n / 1000000).toLocaleString('id-ID', { maximumFractionDigits: 1 }) + ' jt';
  if (Math.abs(n) >= 1000) return 'Rp ' + Math.round(n / 1000) + ' rb';
  return rupiah(n);
}

export function pct(part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 100);
}

export function idDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  const names = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  return d + ' ' + names[m - 1] + ' ' + y;
}

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// ---- shared bits ----

function statCard(label, value, sub, tone) {
  return '<div class="stat ' + (tone || '') + '"><span class="stat-label">' + label + '</span>' +
    '<strong class="stat-value">' + value + '</strong><span class="stat-sub">' + sub + '</span></div>';
}

function budgetBar(cat, spent, limit, showAmounts) {
  const p = Math.min(100, pct(spent, limit));
  const over = spent > limit;
  const color = CATEGORY_COLORS[cat] || '#0f766e';
  return '<div class="bar-row"><div class="bar-head"><span class="bar-cat"><i class="dot" style="background:' +
    color + '"></i>' + esc(cat) + '</span><span class="bar-nums">' + rupiah(spent) + ' / ' + rupiah(limit) +
    '</span></div><div class="bar-track"><div class="bar-fill' + (over ? ' over' : '') + '" style="width:' + p +
    '%;background:' + color + '"></div></div><span class="bar-pct">' + p + '% terpakai' +
    (over ? ' · <b>melewati batas ' + rupiah(spent - limit) + '</b>' : ' · sisa ' + rupiah(limit - spent)) +
    (showAmounts ? '' : '') + '</span></div>';
}

// Donut of spending by category, drawn as SVG (no library, no network).
export function donutSVG(byCat, total) {
  const cats = Object.keys(byCat).filter((c) => byCat[c] > 0);
  const R = 70, C = 2 * Math.PI * R;
  let offset = 0;
  let segments = '';
  cats.forEach((c) => {
    const frac = byCat[c] / total;
    segments += '<circle r="' + R + '" cx="90" cy="90" fill="none" stroke="' + CATEGORY_COLORS[c] +
      '" stroke-width="26" stroke-dasharray="' + (frac * C).toFixed(1) + ' ' + (C - frac * C).toFixed(1) +
      '" stroke-dashoffset="' + (-offset * C).toFixed(1) + '" transform="rotate(-90 90 90)"/>';
    offset += frac;
  });
  const legend = cats.map((c) => '<li><i class="dot" style="background:' + CATEGORY_COLORS[c] + '"></i>' +
    esc(c) + ' <b>' + pct(byCat[c], total) + '%</b> · ' + rupiah(byCat[c]) + '</li>').join('');
  return '<div class="donut-wrap"><svg viewBox="0 0 180 180" class="donut" role="img" aria-label="Pengeluaran per kategori">' +
    segments + '<text x="90" y="84" class="donut-total">' + rupiahShort(total) + '</text>' +
    '<text x="90" y="104" class="donut-sub">total belanja</text></svg>' +
    '<ul class="legend">' + legend + '</ul></div>';
}

// ---- Dashboard (cover) ----

export function renderDashboard(s) {
  const month = MONTHS.find((m) => m.key === s.month);
  const saveRate = pct(s.leftover, s.income);
  const tx = s.transactions.slice().sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 6);
  const rows = tx.map((t) => '<li class="tx"><span class="tx-date">' + idDate(t.date) + '</span>' +
    '<span class="tx-desc">' + esc(t.desc) + '<small>' + esc(t.merchant) + '</small></span>' +
    '<span class="tx-cat">' + esc(t.category) + '</span>' +
    '<span class="tx-amt ' + (t.amount > 0 ? 'in' : 'out') + '">' + (t.amount > 0 ? '+' : '') + rupiah(t.amount) + '</span></li>').join('');
  const upcoming = s.bills.filter((b) => b.status !== 'Lunas').slice(0, 3);
  const nextBills = upcoming.length ? upcoming.map((b) => '<li><span><b>' + esc(b.name) + '</b><small>jatuh tempo ' +
    b.day + ' ' + month.short + ' · ' + rupiah(b.amount) + '</small></span><span class="pill due">Jatuh tempo</span></li>').join('')
    : '<li><span><b>Semua tagihan ' + month.short + ' lunas</b><small>Tagihan berikut: SPP 1 Des · BPJS 5 Des · PDAM 10 Des</small></span><span class="pill ok">Lunas semua</span></li>';
  const trend = s.trend.map((t) => {
    const h = Math.max(4, Math.round((t.spending / 10000000) * 100));
    return '<div class="trend-col"><div class="trend-bar" style="height:' + h + 'px" title="' + t.month + ': ' +
      rupiah(t.spending) + '"></div><span>' + t.month + '</span><small>' + rupiahShort(t.spending) + '</small></div>';
  }).join('');
  return '<section class="hero"><div><p class="eyebrow">Anggaran keluarga · ' + esc(FAMILY.city) + '</p>' +
    '<h1>Dompet Santoso</h1><p class="lede">Uang keluarga ' + esc(FAMILY.members) +
    ' — pemasukan, belanja, tagihan dan tabungan ' + month.label +
    ' dalam satu tempat. Semua angka dihitung dari ' + s.transactions.length +
    ' transaksi nyata bulan ini.</p></div>' +
    '<div class="month-switch" role="group" aria-label="Pilih bulan">' +
    MONTHS.map((m) => '<button data-month="' + m.key + '" class="' + (m.key === s.month ? 'active' : '') +
    '" aria-pressed="' + (m.key === s.month) + '">' + m.short + ' 2026</button>').join('') + '</div></section>' +
    '<section class="stats">' +
    statCard('Pemasukan', rupiah(s.income), s.incomeCount + ' pemasukan bulan ini', 'in') +
    statCard('Pengeluaran', rupiah(s.spending), s.expenseCount + ' pengeluaran · ' + s.transactions.length + ' transaksi', 'out') +
    statCard('Sisa Uang', rupiah(s.leftover), saveRate + '% dari pemasukan bisa ditabung', 'left') +
    statCard('Total Tabungan', rupiah(s.totalSaved), '4 tujuan · Dana darurat ' + pct(s.goals[0].saved, s.goals[0].target) + '%', '') +
    '</section>' +
    '<section class="grid-2"><div class="card"><h2>Ke mana uang pergi?</h2>' + donutSVG(s.byCat, s.spending) + '</div>' +
    '<div class="card"><h2>Kesehatan anggaran</h2>' + s.budgets.map((b) => budgetBar(b.category, b.spent, b.limit)).join('') +
    '<p class="card-note">Amplop Tagihan &amp; Sekolah hampir penuh — keduanya berisi pembayaran tetap yang memang jatuh tempo tiap awal bulan.</p></div></section>' +
    '<section class="grid-2"><div class="card"><h2>Tagihan ' + month.short + '</h2><ul class="bills-mini">' + nextBills +
    '</ul><a class="more" href="#/tagihan">Lihat semua tagihan &amp; kalender →</a></div>' +
    '<div class="card"><h2>Transaksi terbaru</h2><ul class="tx-list">' + rows +
    '</ul><a class="more" href="#/transaksi">Lihat semua ' + s.transactions.length + ' transaksi →</a></div></section>' +
    '<section class="card"><h2>Tren pengeluaran 6 bulan</h2><p class="card-note">Mei – ' + month.short +
    ' 2026 · ' + month.label + ' dihitung dari transaksi di atas.</p><div class="trend">' + trend + '</div></section>';
}

// ---- Transactions ----

export function renderTransactions(s, filter) {
  const cats = ['Semua', ...Object.keys(CATEGORY_COLORS).filter((c) => c !== 'Pemasukan')];
  const list = s.transactions.filter((t) => filter === 'Semua' || t.category === filter)
    .slice().sort((a, b) => (a.date < b.date ? 1 : -1));
  const rows = list.map((t) => '<li class="tx"><span class="tx-date">' + idDate(t.date) + '</span>' +
    '<span class="tx-desc">' + esc(t.desc) + '<small>' + esc(t.merchant) + '</small></span>' +
    '<span class="tx-cat">' + esc(t.category) + '</span>' +
    '<span class="tx-amt ' + (t.amount > 0 ? 'in' : 'out') + '">' + (t.amount > 0 ? '+' : '') + rupiah(t.amount) + '</span></li>').join('');
  return '<section class="page-head"><h1>Transaksi</h1><p>Semua ' + s.transactions.length +
    ' transaksi ' + MONTHS.find((m) => m.key === s.month).label +
    ' — pemasukan dan pengeluaran keluarga, lengkap dengan toko dan tanggalnya. Tambah transaksi baru di bawah, angka di seluruh situs ikut berubah.</p></section>' +
    '<section class="card"><h2>Tambah transaksi</h2><form id="add-tx" class="add-form">' +
    '<label>Tanggal<input type="date" name="date" value="2026-11-27" required></label>' +
    '<label>Keterangan<input type="text" name="desc" placeholder="cth. Belanja mingguan" required maxlength="60"></label>' +
    '<label>Toko / sumber<input type="text" name="merchant" placeholder="cth. Super Indo" required maxlength="60"></label>' +
    '<label>Kategori<select name="category">' + Object.keys(CATEGORY_COLORS).map((c) => '<option>' + c + '</option>').join('') + '</select></label>' +
    '<label>Jumlah (Rp)<input type="number" name="amount" min="1000" step="500" placeholder="250000" required></label>' +
    '<label>Jenis<select name="kind"><option value="out">Pengeluaran</option><option value="in">Pemasukan</option></select></label>' +
    '<button type="submit">+ Simpan transaksi</button></form>' +
    '<p class="card-note" id="add-msg">Transaksi yang ditambahkan tersimpan di browser ini dan langsung masuk ke dashboard, anggaran, dan laporan.</p></section>' +
    '<section class="card"><h2>Daftar transaksi <span class="count">' + list.length + ' ditampilkan</span></h2>' +
    '<div class="filters" role="group" aria-label="Saring per kategori">' +
    cats.map((c) => '<button data-filter="' + c + '" class="' + (c === filter ? 'active' : '') + '">' + c + '</button>').join('') + '</div>' +
    '<ul class="tx-list full">' + (rows || '<li class="empty">Belum ada transaksi kategori ini bulan ini.</li>') + '</ul></section>';
}

// ---- Budgets (envelopes) ----

export function renderBudgets(s) {
  const cards = s.budgets.map((b) => {
    const p = Math.min(100, pct(b.spent, b.limit));
    const left = b.limit - b.spent;
    const over = left < 0;
    return '<article class="envelope"><header><h3>' + esc(b.category) + '</h3><span class="env-pct ' + (over ? 'over' : '') + '">' + p + '%</span></header>' +
      '<p class="env-note">' + esc(b.note) + '</p><div class="bar-track big"><div class="bar-fill' + (over ? ' over' : '') +
      '" style="width:' + p + '%;background:' + (CATEGORY_COLORS[b.category] || '#0f766e') + '"></div></div>' +
      '<p class="env-nums"><strong>' + rupiah(b.spent) + '</strong> dari <strong>' + rupiah(b.limit) + '</strong></p>' +
      '<p class="env-left">' + (over ? 'Melewati batas ' + rupiah(-left) : 'Sisa amplop ' + rupiah(left)) + '</p>' +
      '<label class="env-edit">Ubah batas amplop <span><input type="number" data-envelope="' + esc(b.category) + '" value="' + b.limit +
      '" min="0" step="50000"> <button data-save-envelope="' + esc(b.category) + '">Simpan</button></span></label></article>';
  }).join('');
  const totalLimit = s.budgets.reduce((a, b) => a + b.limit, 0);
  const totalSpent = s.budgets.reduce((a, b) => a + b.spent, 0);
  return '<section class="page-head"><h1>Anggaran Amplop</h1><p>Metode amplop: tiap kategori punya batas bulanan sendiri. ' +
    'Total batas ' + rupiah(totalLimit) + ' · sudah terpakai ' + rupiah(totalSpent) + ' (' + pct(totalSpent, totalLimit) +
    '%) · sisa ' + rupiah(totalLimit - totalSpent) + '. Batas amplop bisa diubah dan tersimpan di browser ini.</p></section>' +
    '<section class="envelopes">' + cards + '</section>' +
    '<section class="card"><h2>Cara keluarga Santoso memakai amplop</h2><ol class="tips">' +
    '<li><b>Gaji masuk tanggal 1 dan 5</b> — begitu masuk, uang langsung dibagi ke amplop, bukan dibelanjakan dulu.</li>' +
    '<li><b>Tagihan &amp; Sekolah dibayar di awal bulan</b> — SPP, BPJS, listrik dan cicilan motor tidak boleh diganggu.</li>' +
    '<li><b>Amplop kosong = berhenti.</b> Kalau amplop Makan habis sebelum gajian, masak di rumah sampai bulan berganti.</li>' +
    '<li><b>Sisa amplop masuk Dana Darurat</b> — tiap akhir bulan, sisa semua amplop dipindah ke tabungan.</li></ol></section>';
}

// ---- Bills + calendar ----

export function renderBills(s) {
  const month = MONTHS.find((m) => m.key === s.month);
  const rows = s.bills.map((b) => '<li class="bill"><span class="bill-day">' + b.day + '</span>' +
    '<span><b>' + esc(b.name) + '</b><small>' + esc(b.desc) + '</small></span>' +
    '<span class="bill-amt">' + rupiah(b.amount) + '</span>' +
    '<span class="pill ' + (b.status === 'Lunas' ? 'ok' : 'due') + '">' + b.status + '</span></li>').join('');
  const paid = s.bills.filter((b) => b.status === 'Lunas').length;
  const paidSum = s.bills.filter((b) => b.status === 'Lunas').reduce((a, b) => a + b.amount, 0);
  // November 2026 calendar: 1 Nov 2026 is a Sunday.
  const firstDow = s.month === '2026-11' ? 0 : 4; // Oct 1 2026 is a Thursday
  const daysInMonth = s.month === '2026-11' ? 30 : 31;
  const dueDays = {};
  s.bills.forEach((b) => { dueDays[b.day] = b; });
  let cells = '';
  for (let i = 0; i < firstDow; i++) cells += '<span class="cal-blank"></span>';
  for (let d = 1; d <= daysInMonth; d++) {
    const b = dueDays[d];
    cells += '<span class="cal-day' + (b ? ' due' : '') + (d === 27 && s.month === '2026-11' ? ' today' : '') + '">' + d +
      (b ? '<small>' + esc(b.name) + '</small>' : '') + '</span>';
  }
  return '<section class="page-head"><h1>Tagihan</h1><p>' + paid + ' dari ' + s.bills.length + ' tagihan ' + month.label +
    ' sudah lunas (' + rupiah(paidSum) + '). Tagihan yang lunas terhubung langsung dengan transaksi di daftar — tidak ada tagihan yang dibayar dua kali.</p></section>' +
    '<section class="card"><h2>Daftar tagihan ' + month.short + ' 2026</h2><ul class="bills">' + rows + '</ul></section>' +
    '<section class="card"><h2>Kalender jatuh tempo — ' + month.label + '</h2>' +
    '<div class="cal-head"><span>Min</span><span>Sen</span><span>Sel</span><span>Rab</span><span>Kam</span><span>Jum</span><span>Sab</span></div>' +
    '<div class="cal-grid">' + cells + '</div>' +
    '<p class="card-note">Tanggal bertanda warna adalah hari jatuh tempo tagihan. Hari ini: 27 November 2026 — semua tagihan bulan ini sudah lunas, tagihan berikutnya jatuh tempo 1 Desember (SPP Inayah).</p></section>';
}

// ---- Goals ----

export function renderGoals(s) {
  const cards = s.goals.map((g) => {
    const p = pct(g.saved, g.target);
    return '<article class="goal"><header><span class="goal-icon">' + g.icon + '</span><h3>' + esc(g.name) + '</h3><span class="env-pct">' + p + '%</span></header>' +
      '<p class="env-note">' + esc(g.desc) + '</p><div class="bar-track big"><div class="bar-fill" style="width:' + p + '%;background:#0f766e"></div></div>' +
      '<p class="env-nums"><strong>' + rupiah(g.saved) + '</strong> dari <strong>' + rupiah(g.target) + '</strong></p>' +
      '<p class="env-left">Kurang ' + rupiah(g.target - g.saved) + ' lagi · ' + rupiah(Math.ceil((g.target - g.saved) / 6)) + ' per bulan selama 6 bulan</p></article>';
  }).join('');
  return '<section class="page-head"><h1>Tujuan Tabungan</h1><p>Total tabungan keluarga ' + rupiah(s.totalSaved) +
    ' dari target gabungan ' + rupiah(s.goals.reduce((a, g) => a + g.target, 0)) +
    ' (' + pct(s.totalSaved, s.goals.reduce((a, g) => a + g.target, 0)) + '%). Sisa uang tiap bulan — ' +
    rupiah(s.leftover) + ' di ' + MONTHS.find((m) => m.key === s.month).short +
    ' — dipindah ke tujuan di bawah ini.</p></section>' +
    '<section class="envelopes">' + cards + '</section>' +
    '<section class="card"><h2>Aturan tabungan keluarga</h2><ol class="tips">' +
    '<li><b>Dana Darurat dulu.</b> Sampai mencapai Rp 20 juta, 60% sisa bulanan masuk ke sini.</li>' +
    '<li><b>Liburan dibayar tunai, tanpa utang.</b> Berangkat hanya kalau tabungan liburan sudah 100%.</li>' +
    '<li><b>Laptop Inayah</b> dibeli saat tabungan mencapai target — hadiah kelulusan SD.</li></ol></section>';
}

// ---- Reports ----

export function renderReports(s) {
  const month = MONTHS.find((m) => m.key === s.month);
  const trend = s.trend.map((t) => {
    const ih = Math.max(4, Math.round((t.income / 18000000) * 120));
    const sh = Math.max(4, Math.round((t.spending / 18000000) * 120));
    return '<div class="trend-col wide"><div class="trend-pair"><div class="trend-bar in" style="height:' + ih + 'px"></div>' +
      '<div class="trend-bar" style="height:' + sh + 'px"></div></div><span>' + t.month + '</span>' +
      '<small>' + rupiahShort(t.income) + ' / ' + rupiahShort(t.spending) + '</small></div>';
  }).join('');
  const best = s.budgets.slice().sort((a, b) => pct(a.spent, a.limit) - pct(b.spent, b.limit))[0];
  const worst = s.budgets.slice().sort((a, b) => pct(b.spent, b.limit) - pct(a.spent, a.limit))[0];
  const avgSpend = Math.round(s.trend.reduce((a, t) => a + t.spending, 0) / s.trend.length);
  return '<section class="page-head"><h1>Laporan</h1><p>Ringkasan enam bulan terakhir keluarga Santoso — pemasukan, pengeluaran, dan ke mana uang paling banyak pergi. ' +
    month.label + ' dihitung dari ' + s.transactions.length + ' transaksi bulan ini.</p></section>' +
    '<section class="stats">' +
    statCard('Rata-rata belanja / bulan', rupiah(avgSpend), '6 bulan terakhir (Mei – ' + month.short + ')', '') +
    statCard('Tingkat tabungan', pct(s.leftover, s.income) + '%', 'sisa ' + rupiah(s.leftover) + ' dari ' + rupiah(s.income) + ' pemasukan', 'left') +
    statCard('Amplop paling hemat', best.category, 'baru ' + pct(best.spent, best.limit) + '% dari batas ' + rupiah(best.limit), '') +
    statCard('Amplop paling ketat', worst.category, pct(worst.spent, worst.limit) + '% dari batas ' + rupiah(worst.limit), 'out') +
    '</section>' +
    '<section class="card"><h2>Pemasukan vs pengeluaran — 6 bulan</h2>' +
    '<p class="card-note"><i class="dot" style="background:#15803d"></i> Pemasukan &nbsp; <i class="dot" style="background:#0f766e"></i> Pengeluaran</p>' +
    '<div class="trend tall">' + trend + '</div></section>' +
    '<section class="card"><h2>Yang keluarga ini pelajari</h2><ol class="tips">' +
    '<li><b>Juli paling boros</b> (' + rupiah(9210000) + ') — libur sekolah: jalan-jalan dan jajan naik. Tahun depan disiapkan amplop liburan khusus.</li>' +
    '<li><b>Tagihan tetap stabil</b> sekitar Rp 2,6–2,7 juta tiap bulan — cicilan motor dan listrik adalah pos terbesarnya.</li>' +
    '<li><b>Tingkat tabungan ' + month.short + ' ' + pct(s.leftover, s.income) + '%</b> — di atas target keluarga (40%). Sisa bulan ini masuk Dana Darurat.</li></ol></section>';
}

export { BILLS, BUDGETS, GOALS, TREND_HISTORY };
