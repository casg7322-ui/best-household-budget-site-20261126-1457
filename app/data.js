// Dompet Santoso — the Santoso family's household budget data.
// ONE dataset drives every figure on the site: income, spending, budget
// bars, bills, the donut and the trend chart are all computed from the
// transactions below, so the numbers can never disagree with each other.
// Amounts are in Indonesian rupiah. Positive = money in, negative = money out.
// Family: Budi & Sari Santoso and their daughter Inayah, Bandung, West Java.

export const FAMILY = {
  name: 'Keluarga Santoso',
  members: 'Budi · Sari · Inayah',
  city: 'Bandung, Jawa Barat',
  currency: 'Rp',
};

export const MONTHS = [
  { key: '2026-10', label: 'Oktober 2026', short: 'Okt' },
  { key: '2026-11', label: 'November 2026', short: 'Nov' },
];

// November 2026 is the current month on the site (today: 26 Nov 2026).
export const CURRENT_MONTH = '2026-11';

// Every transaction the family recorded, October + November 2026.
// 45 transactions in total: 29 in November, 16 in October.
export const TRANSACTIONS = [
  // ---- November 2026: income ----
  { date: '2026-11-01', desc: 'Gaji Budi Santoso', merchant: 'PT Maju Bersama', category: 'Pemasukan', amount: 12500000 },
  { date: '2026-11-05', desc: 'Gaji Sari Santoso', merchant: 'Freelance desain grafis', category: 'Pemasukan', amount: 3800000 },
  { date: '2026-11-15', desc: 'Bonus proyek desain', merchant: 'Klien — Toko Kopi Aroma', category: 'Pemasukan', amount: 750000 },
  // ---- November 2026: spending ----
  { date: '2026-11-01', desc: 'SPP Sekolah Inayah', merchant: 'SDN Cihapit Bandung', category: 'Sekolah', amount: -1850000 },
  { date: '2026-11-02', desc: 'Belanja mingguan', merchant: 'Super Indo Cihapit', category: 'Belanja', amount: -486500 },
  { date: '2026-11-03', desc: 'Bensin motor', merchant: 'Pertamina Jl. Riau', category: 'Transport', amount: -150000 },
  { date: '2026-11-05', desc: 'BPJS Kesehatan keluarga', merchant: 'BPJS Kesehatan', category: 'Tagihan', amount: -150000 },
  { date: '2026-11-06', desc: 'Makan malam keluarga', merchant: 'RM Sederhana', category: 'Makan', amount: -132000 },
  { date: '2026-11-07', desc: 'Iuran RT/RW', merchant: 'RT 04 / RW 09 Cihapit', category: 'Tagihan', amount: -50000 },
  { date: '2026-11-08', desc: 'Belanja pasar pagi', merchant: 'Pasar Cihapit', category: 'Belanja', amount: -324750 },
  { date: '2026-11-09', desc: 'Ojek online ke kantor', merchant: 'Gojek', category: 'Transport', amount: -48000 },
  { date: '2026-11-10', desc: 'Air PDAM', merchant: 'PDAM Tirtawening', category: 'Tagihan', amount: -185000 },
  { date: '2026-11-11', desc: 'Les piano Inayah', merchant: 'Yamaha Music School', category: 'Sekolah', amount: -350000 },
  { date: '2026-11-12', desc: 'Belanja harian', merchant: 'Indomaret Cihapit', category: 'Belanja', amount: -212300 },
  { date: '2026-11-13', desc: 'Nonton bioskop keluarga', merchant: 'CGV 23 Paskal', category: 'Hiburan', amount: -186000 },
  { date: '2026-11-14', desc: 'Kopi & sarapan', merchant: 'Kopi Aroma Bandung', category: 'Makan', amount: -86500 },
  { date: '2026-11-15', desc: 'Internet rumah', merchant: 'IndiHome Telkom', category: 'Tagihan', amount: -385000 },
  { date: '2026-11-16', desc: 'Belanja mingguan', merchant: 'Super Indo Cihapit', category: 'Belanja', amount: -512400 },
  { date: '2026-11-17', desc: 'Servis motor', merchant: 'Bengkel AHASS Cihapit', category: 'Transport', amount: -275000 },
  { date: '2026-11-18', desc: 'Buku & alat tulis', merchant: 'Gramedia Merdeka', category: 'Sekolah', amount: -178000 },
  { date: '2026-11-19', desc: 'Makan siang keluarga', merchant: 'Saung Sunda', category: 'Makan', amount: -214000 },
  { date: '2026-11-20', desc: 'Listrik PLN', merchant: 'PLN UID Jawa Barat', category: 'Tagihan', amount: -642000 },
  { date: '2026-11-21', desc: 'Belanja pasar pagi', merchant: 'Pasar Cihapit', category: 'Belanja', amount: -298600 },
  { date: '2026-11-22', desc: 'Obat & vitamin', merchant: 'Apotek Kimia Farma', category: 'Kesehatan', amount: -124000 },
  { date: '2026-11-23', desc: 'Langganan streaming', merchant: 'Netflix + Vidio', category: 'Hiburan', amount: -79000 },
  { date: '2026-11-24', desc: 'Ojek online sekolah', merchant: 'Grab', category: 'Transport', amount: -96000 },
  { date: '2026-11-25', desc: 'Cicilan motor Honda', merchant: 'Honda Finance', category: 'Tagihan', amount: -1250000 },
  { date: '2026-11-26', desc: 'Belanja harian', merchant: 'Indomaret Cihapit', category: 'Belanja', amount: -187250 },
  { date: '2026-11-27', desc: 'Makan malam warung', merchant: 'Warung Nasi Ampera', category: 'Makan', amount: -98000 },
  // ---- October 2026: income ----
  { date: '2026-10-01', desc: 'Gaji Budi Santoso', merchant: 'PT Maju Bersama', category: 'Pemasukan', amount: 12500000 },
  { date: '2026-10-05', desc: 'Gaji Sari Santoso', merchant: 'Freelance desain grafis', category: 'Pemasukan', amount: 3500000 },
  // ---- October 2026: spending ----
  { date: '2026-10-01', desc: 'SPP Sekolah Inayah', merchant: 'SDN Cihapit Bandung', category: 'Sekolah', amount: -1850000 },
  { date: '2026-10-03', desc: 'Belanja mingguan', merchant: 'Super Indo Cihapit', category: 'Belanja', amount: -445000 },
  { date: '2026-10-06', desc: 'Bensin motor', merchant: 'Pertamina Jl. Riau', category: 'Transport', amount: -150000 },
  { date: '2026-10-08', desc: 'Makan malam keluarga', merchant: 'RM Sederhana', category: 'Makan', amount: -145000 },
  { date: '2026-10-10', desc: 'Air PDAM', merchant: 'PDAM Tirtawening', category: 'Tagihan', amount: -178000 },
  { date: '2026-10-12', desc: 'Les piano Inayah', merchant: 'Yamaha Music School', category: 'Sekolah', amount: -350000 },
  { date: '2026-10-15', desc: 'Internet rumah', merchant: 'IndiHome Telkom', category: 'Tagihan', amount: -385000 },
  { date: '2026-10-17', desc: 'Belanja pasar pagi', merchant: 'Pasar Cihapit', category: 'Belanja', amount: -356000 },
  { date: '2026-10-19', desc: 'Servis motor', merchant: 'Bengkel AHASS Cihapit', category: 'Transport', amount: -120000 },
  { date: '2026-10-20', desc: 'Listrik PLN', merchant: 'PLN UID Jawa Barat', category: 'Tagihan', amount: -618000 },
  { date: '2026-10-22', desc: 'Belanja harian', merchant: 'Indomaret Cihapit', category: 'Belanja', amount: -198000 },
  { date: '2026-10-24', desc: 'Nonton bioskop keluarga', merchant: 'CGV 23 Paskal', category: 'Hiburan', amount: -150000 },
  { date: '2026-10-25', desc: 'Cicilan motor Honda', merchant: 'Honda Finance', category: 'Tagihan', amount: -1250000 },
  { date: '2026-10-27', desc: 'Obat & vitamin', merchant: 'Apotek Kimia Farma', category: 'Kesehatan', amount: -96000 },
];

// Monthly envelope budgets (amplop) — same limits both months.
export const BUDGETS = [
  { category: 'Belanja', limit: 3000000, note: 'Pasar, supermarket & toko harian' },
  { category: 'Makan', limit: 900000, note: 'Makan di luar & jajan keluarga' },
  { category: 'Transport', limit: 800000, note: 'Bensin, ojek & servis motor' },
  { category: 'Tagihan', limit: 2800000, note: 'Listrik, air, internet, BPJS, cicilan' },
  { category: 'Sekolah', limit: 2500000, note: 'SPP, les piano & keperluan Inayah' },
  { category: 'Kesehatan', limit: 500000, note: 'Obat, vitamin & dokter' },
  { category: 'Hiburan', limit: 500000, note: 'Bioskop & langganan streaming' },
];

// Category colours — used by the donut, the budget bars and the legend.
export const CATEGORY_COLORS = {
  Belanja: '#0f766e',
  Makan: '#d97706',
  Transport: '#2563eb',
  Tagihan: '#7c3aed',
  Sekolah: '#db2777',
  Kesehatan: '#059669',
  Hiburan: '#ea580c',
  Pemasukan: '#15803d',
};

// Recurring bills. `day` is the due day of the month; `amount` is the
// usual bill. A bill counts as Lunas when a transaction with the same
// description exists in that month — no second source of truth.
export const BILLS = [
  { name: 'SPP Sekolah Inayah', desc: 'SDN Cihapit Bandung', day: 1, amount: 1850000, match: 'SPP Sekolah Inayah' },
  { name: 'BPJS Kesehatan', desc: 'Iuran keluarga (3 jiwa)', day: 5, amount: 150000, match: 'BPJS Kesehatan keluarga' },
  { name: 'Iuran RT/RW', desc: 'RT 04 / RW 09 Cihapit', day: 7, amount: 50000, match: 'Iuran RT/RW' },
  { name: 'Air PDAM', desc: 'PDAM Tirtawening', day: 10, amount: 185000, match: 'Air PDAM' },
  { name: 'Internet IndiHome', desc: 'Paket 50 Mbps', day: 15, amount: 385000, match: 'Internet rumah' },
  { name: 'Listrik PLN', desc: 'Daya 2.200 VA, token + tagihan', day: 20, amount: 642000, match: 'Listrik PLN' },
  { name: 'Cicilan Motor Honda', desc: 'Vario 160 — angsuran ke-14 dari 35', day: 25, amount: 1250000, match: 'Cicilan motor Honda' },
];

// Savings goals — saved amounts are the family's real balances.
export const GOALS = [
  { name: 'Dana Darurat', desc: '6 bulan biaya hidup keluarga', saved: 12400000, target: 20000000, icon: '🛟' },
  { name: 'Liburan Keluarga', desc: 'Yogyakarta — 4 hari, kereta + hotel', saved: 3250000, target: 8000000, icon: '🏖️' },
  { name: 'Laptop Inayah', desc: 'Untuk belajar coding & tugas sekolah', saved: 1800000, target: 6500000, icon: '💻' },
  { name: 'Renovasi Dapur', desc: 'Ganti kompor, wastafel & cat ulang', saved: 4600000, target: 15000000, icon: '🍳' },
];

// Six-month trend. May–Sep are the recorded monthly totals; Oct and Nov
// are computed live from TRANSACTIONS (see app.js) so the chart can never
// drift away from the transaction list.
export const TREND_HISTORY = [
  { month: 'Mei', income: 15900000, spending: 8120000 },
  { month: 'Jun', income: 16200000, spending: 8450000 },
  { month: 'Jul', income: 16050000, spending: 9210000 },
  { month: 'Agu', income: 16300000, spending: 8630000 },
  { month: 'Sep', income: 15750000, spending: 8210000 },
];

// Extra transactions the family adds in the browser are kept in
// localStorage under this key (the built-in data above never changes).
export const STORAGE_KEY = 'dompet-santoso-extra-transactions-v1';
export const ENVELOPE_KEY = 'dompet-santoso-envelope-limits-v1';
