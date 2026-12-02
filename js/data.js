/* =========================================================
   Data MPI PPLG — Spesifikasi Perangkat Keras (TP 4.1)
   Sumber materi: Modul Ajar Piranti dan Alat Bantu PPLG (Fajar Firdaus, S.T.)
   ========================================================= */
window.MPI = window.MPI || {};
(function (M) {
  'use strict';

  M.SEKOLAH = {
    nama: 'SMKS Sentosa',
    lokasi: 'Cilawu, Garut',
    guru: 'Fajar Firdaus, S.T.',
    kepsek: 'Acep Sundjana Djakaria, M.Pd.',
    mapel: 'Piranti dan Alat Bantu PPLG',
    program: 'Pengembangan Perangkat Lunak dan Gim (PPLG)',
    kelas: 'XI PPLG',
    fase: 'F',
    elemen: 'Piranti dan Alat Bantu Pengembangan Perangkat Lunak & Gim',
    materi: 'Spesifikasi perangkat keras (hardware) untuk pengembangan perangkat lunak/gim',
    atp: 'Mengenal spesifikasi hardware pengembangan (12 JP, Semester 1)',
    waktu: '12 JP (3 pertemuan × 4 JP @ 45 menit)',
    model: 'Project Based Learning dipadukan Problem Based Learning, pendekatan Pembelajaran Mendalam',
    tp: ['TP 4.1 Mengidentifikasi spesifikasi perangkat keras (hardware) yang dibutuhkan untuk pengembangan perangkat lunak/gim.'],
    kktp: [
      'Mengidentifikasi komponen utama hardware (CPU, RAM, storage, GPU, motherboard, cooling system) beserta fungsinya dalam pengembangan software/gim.',
      'Menganalisis kebutuhan spesifikasi hardware minimum dan rekomendasi berdasarkan jenis proyek (aplikasi desktop/mobile, gim 2D, gim 3D, tools development).',
      'Menyusun rekomendasi konfigurasi perangkat keras yang sesuai kebutuhan proyek dan mempertimbangkan efisiensi anggaran.',
      'Mempresentasikan hasil analisis spesifikasi hardware dengan argumentasi yang logis dan berbasis data.'
    ]
  };

  M.IND = {
    1: 'Mengidentifikasi komponen & fungsinya',
    2: 'Menjelaskan pengaruh komponen pada kinerja',
    3: 'Membaca system requirement (minimum & rekomendasi)',
    4: 'Menganalisis kebutuhan sesuai jenis proyek',
    5: 'Menyusun rekomendasi sesuai anggaran'
  };
  M.IND_KKTP = { 1: 1, 2: 1, 3: 2, 4: 2, 5: 3 };

  /* rubrik: skor 1–4 per aspek; ketuntasan = nilai evaluasi ≥ KKM (ubah di sini bila perlu) */
  M.ASPEK = [
    { id: 'ide', nama: 'Identifikasi komponen & fungsi', ind: [1, 2], min: 3 },
    { id: 'ana', nama: 'Analisis kebutuhan spesifikasi', ind: [3, 4], min: 3 },
    { id: 'rek', nama: 'Rekomendasi konfigurasi', ind: [5], min: 3 }
  ];
  M.LEVEL_NAMA = { 1: 'Perlu Bimbingan', 2: 'Cukup', 3: 'Baik', 4: 'Sangat Baik' };
  M.KKM = 61;
  M.toSkor = pct => pct <= 40 ? 1 : pct <= 60 ? 2 : pct <= 80 ? 3 : 4;
  M.rubrik = function (byInd) {
    let C = 0, N = 0;
    const out = M.ASPEK.map(a => {
      let c = 0, n = 0;
      a.ind.forEach(i => { if (byInd[i]) { c += byInd[i].c; n += byInd[i].n; } });
      C += c; N += n;
      const pct = n ? Math.round(c / n * 100) : 0;
      return { ...a, pct, skor: M.toSkor(pct) };
    });
    const nilai = N ? Math.round(C / N * 100) : 0;
    const rata = Math.round(out.reduce((s, a) => s + a.skor, 0) / out.length * 100) / 100;
    return { aspek: out, rata, nilai, tuntas: nilai >= M.KKM };
  };

  /* ---------- komponen hardware (papan sirkuit interaktif) ---------- */
  M.PARTS = {
    cpu: { ikon: '🧠', nama: 'Processor (CPU)', fungsi: 'Otak komputer: menjalankan instruksi program dan semua perhitungan.',
      spek: 'jumlah inti (core) dan utas (thread), kecepatan clock (GHz), generasi', dev: 'Proses build/kompilasi kode, menjalankan emulator, dan logika game engine. CPU lemah membuat build lama.' },
    cool: { ikon: '❄️', nama: 'Sistem Pendingin', fungsi: 'Membuang panas dari CPU dan GPU agar suhunya tetap aman.',
      spek: 'jenis (heatsink + kipas atau liquid cooling), ukuran dan jumlah kipas', dev: 'Mencegah thermal throttling, yaitu kinerja turun karena terlalu panas saat build atau render lama.' },
    ram: { ikon: '📏', nama: 'Memory (RAM)', fungsi: 'Menyimpan sementara data dan program yang sedang dipakai agar cepat diakses. Isinya hilang saat komputer mati.',
      spek: 'kapasitas (GB), jenis (DDR4/DDR5), kecepatan (MHz)', dev: 'Membuka IDE, emulator Android, browser, dan editor gambar sekaligus. RAM kurang membuat lag dan aplikasi tertutup sendiri.' },
    ssd: { ikon: '💾', nama: 'Penyimpanan (SSD/HDD)', fungsi: 'Menyimpan sistem operasi, aplikasi, dan file proyek secara permanen.',
      spek: 'kapasitas (GB/TB), jenis (HDD, SSD SATA, SSD NVMe), kecepatan baca/tulis (MB/s)', dev: 'SSD mempercepat booting, membuka proyek, dan impor aset gim. HDD membuat loading lama.' },
    mobo: { ikon: '🟩', nama: 'Motherboard', fungsi: 'Papan utama yang menghubungkan dan mengalirkan data antarkomponen.',
      spek: 'soket CPU, chipset, jenis dan jumlah slot RAM, slot M.2 dan PCIe', dev: 'Menentukan komponen apa yang bisa dipasang serta peluang upgrade di masa depan.' },
    gpu: { ikon: '🎮', nama: 'Kartu Grafis (GPU)', fungsi: 'Memproses data grafis dan menampilkannya ke layar.',
      spek: 'kapasitas VRAM (GB), kelas/seri GPU, dukungan DirectX/Vulkan', dev: 'Sangat penting untuk gim 3D, rendering, dan editor scene. Aplikasi web/mobile umumnya cukup dengan GPU terintegrasi.' },
    psu: { ikon: '🔌', nama: 'Power Supply (PSU)', fungsi: 'Mengubah listrik PLN (AC) menjadi daya DC yang stabil untuk semua komponen.',
      spek: 'daya (watt), sertifikasi efisiensi (80+ Bronze/Gold)', dev: 'Daya harus cukup untuk CPU dan GPU. PSU berkualitas buruk dapat membuat PC mati mendadak dan merusak komponen.' }
  };
  M.PART_ORDER = ['cpu', 'cool', 'ram', 'ssd', 'mobo', 'gpu', 'psu'];

  /* ---------- pemantik: detektif Task Manager ---------- */
  M.LAG = [
    { id: 'emu', judul: 'Menjalankan emulator Android', cerita: 'Raka membuka Android Studio, emulator, dan browser sekaligus. Laptop menjadi sangat lambat dan emulator sering tertutup sendiri.',
      use: { cpu: 46, ram: 97, ssd: 35, gpu: 12 }, ans: 'ram', exp: 'RAM hampir penuh (97%). Android Studio dan emulator memakan banyak memori, jadi RAM menjadi <b>bottleneck</b> (titik hambatan).' },
    { id: 'render', judul: 'Menguji scene gim 3D', cerita: 'Sinta menekan tombol Play pada proyek gim 3D. Gambar patah-patah, hanya sekitar 12 FPS.',
      use: { cpu: 38, ram: 55, ssd: 10, gpu: 99 }, ans: 'gpu', exp: 'GPU bekerja 99%. Gim 3D membutuhkan GPU yang kuat untuk merender grafis.' },
    { id: 'hdd', judul: 'Membuka proyek di laptop lama', cerita: 'Dimas membuka proyek. Loading butuh lima menit dan lampu indikator penyimpanan menyala terus.',
      use: { cpu: 18, ram: 42, ssd: 100, gpu: 5 }, ans: 'ssd', exp: 'Penyimpanan bekerja 100%. Laptop ini masih memakai HDD yang lambat. Mengganti ke SSD sangat mempercepat loading.' },
    { id: 'build', judul: 'Build proyek besar', cerita: 'Nadia melakukan build aplikasi. Kipas berbunyi keras dan proses build memakan waktu lama.',
      use: { cpu: 100, ram: 60, ssd: 25, gpu: 8 }, ans: 'cpu', exp: 'CPU bekerja 100%. Kompilasi kode adalah tugas berat bagi CPU, sehingga CPU dengan lebih banyak inti mempercepat build.' }
  ];

  /* ---------- system requirement (disederhanakan untuk belajar) ---------- */
  M.REQ = [
    { id: 'vscode', nama: 'Visual Studio Code', ikon: '📝', jenis: 'Code editor (web, skrip)',
      min: { cpu: '1,6 GHz', ram: '1 GB', ssd: '± 500 MB ruang kosong', gpu: 'Tidak khusus' },
      rec: { cpu: '4 inti', ram: '8 GB', ssd: 'SSD', gpu: 'Terintegrasi sudah cukup' } },
    { id: 'android', nama: 'Android Studio', ikon: '📱', jenis: 'IDE aplikasi mobile',
      min: { cpu: 'Prosesor 64-bit (setara Intel Core generasi ke-2 atau lebih baru)', ram: '8 GB', ssd: '8 GB ruang kosong', gpu: 'Terintegrasi' },
      rec: { cpu: 'Prosesor generasi terbaru, 4 inti atau lebih', ram: '16 GB', ssd: 'SSD, 16 GB ruang kosong', gpu: 'Terintegrasi' } },
    { id: 'unity', nama: 'Unity (gim 2D)', ikon: '🕹️', jenis: 'Game engine',
      min: { cpu: 'Prosesor 64-bit (x64)', ram: '8 GB', ssd: '± 20 GB ruang kosong', gpu: 'Mendukung DirectX 11/12' },
      rec: { cpu: '6 inti', ram: '16 GB', ssd: 'SSD NVMe', gpu: 'GPU terpisah 4 GB VRAM' } },
    { id: 'unreal', nama: 'Unreal Engine 5 (gim 3D)', ikon: '🏔️', jenis: 'Game engine 3D',
      min: { cpu: '4 inti, 2,5 GHz', ram: '16 GB', ssd: 'SSD, ± 100 GB ruang kosong', gpu: 'GPU terpisah 8 GB VRAM, DirectX 12' },
      rec: { cpu: '8 inti atau lebih', ram: '32 GB', ssd: 'SSD NVMe 1 TB', gpu: 'GPU kelas menengah-atas 12 GB VRAM' } }
  ];
  M.REQ_NOTE = 'Angka disederhanakan untuk keperluan belajar dan dapat berubah di setiap versi. Selalu cek dokumentasi resmi (unity.com, unrealengine.com, developer.android.com, code.visualstudio.com) sebelum membeli perangkat.';

  /* laptop contoh untuk latihan membaca spesifikasi */
  M.LAPTOP = { nama: 'Laptop Lab PPLG', cpu: 'Intel Core i3 generasi ke-12, 4 inti / 8 utas, hingga 4,4 GHz', ram: '8 GB DDR4 3200 MHz', ssd: 'SSD NVMe 256 GB', gpu: 'Intel UHD Graphics (terintegrasi)', layar: '14 inci, 1920 × 1080', os: 'Windows 11 64-bit' };

  /* ---------- simulator rakit PC (harga ilustrasi, dalam juta rupiah) ---------- */
  M.BASE = { harga: 2.0, t: 'Motherboard, casing, dan pendingin standar' };
  M.OPSI = {
    cpu: [
      { t: 0, n: '2 inti / 4 utas (kelas pemula)', h: 0.9 },
      { t: 1, n: '4 inti / 8 utas (kelas Core i3 / Ryzen 3)', h: 1.7 },
      { t: 2, n: '6 inti / 12 utas (kelas Core i5 / Ryzen 5)', h: 2.8 },
      { t: 3, n: '8 inti / 16 utas (kelas Core i7 / Ryzen 7)', h: 5.0 }
    ],
    ram: [
      { t: 0, n: '4 GB DDR4', h: 0.25 },
      { t: 1, n: '8 GB DDR4', h: 0.45 },
      { t: 2, n: '16 GB DDR4', h: 0.9 },
      { t: 3, n: '32 GB DDR5', h: 1.8 },
      { t: 4, n: '64 GB DDR5', h: 3.6 }
    ],
    ssd: [
      { t: 0, n: 'HDD 1 TB', h: 0.7 },
      { t: 1, n: 'SSD SATA 256 GB', h: 0.4 },
      { t: 2, n: 'SSD NVMe 512 GB', h: 0.7 },
      { t: 3, n: 'SSD NVMe 1 TB', h: 1.2 },
      { t: 4, n: 'SSD NVMe 2 TB', h: 2.3 }
    ],
    gpu: [
      { t: 1, n: 'GPU terintegrasi (bawaan CPU)', h: 0 },
      { t: 2, n: 'GPU terpisah 4 GB VRAM', h: 2.2 },
      { t: 3, n: 'GPU terpisah 8 GB VRAM', h: 4.5 },
      { t: 4, n: 'GPU terpisah 12 GB VRAM', h: 8.5 }
    ],
    psu: [
      { t: 1, n: '450 W tanpa sertifikasi', h: 0.35 },
      { t: 2, n: '550 W 80+ Bronze', h: 0.75 },
      { t: 3, n: '750 W 80+ Gold', h: 1.5 }
    ]
  };
  M.OPSI_LBL = { cpu: 'Processor (CPU)', ram: 'Memory (RAM)', ssd: 'Penyimpanan', gpu: 'Kartu grafis (GPU)', psu: 'Power supply (PSU)' };
  /* GPU besar butuh PSU yang cukup */
  M.PSU_NEED = { 1: 1, 2: 1, 3: 2, 4: 3 };

  /* brief proyek: tier minimum & rekomendasi tiap komponen, anggaran (juta) */
  M.BRIEF = {
    web: { id: 'web', ikon: '🧾', title: 'Aplikasi Web Kasir Koperasi', tools: 'Visual Studio Code + browser', req: 'vscode', budget: 6,
      cerita: 'Koperasi sekolah butuh aplikasi kasir berbasis web. Tim memakai VS Code dan menguji di browser.',
      min: { cpu: 0, ram: 0, ssd: 0, gpu: 1 }, rec: { cpu: 1, ram: 1, ssd: 1, gpu: 1 }, kritis: 'ram',
      alasan: 'Editor kode dan banyak tab browser terbuka bersamaan, jadi RAM 8 GB dan SSD paling terasa manfaatnya. GPU terpisah tidak diperlukan.' },
    mobile: { id: 'mobile', ikon: '📱', title: 'Aplikasi Mobile Posyandu', tools: 'Android Studio + emulator', req: 'android', budget: 6.5,
      cerita: 'Puskesmas meminta aplikasi Android untuk mencatat jadwal posyandu. Aplikasi diuji memakai emulator Android.',
      min: { cpu: 0, ram: 1, ssd: 0, gpu: 1 }, rec: { cpu: 1, ram: 2, ssd: 1, gpu: 1 }, kritis: 'ram',
      alasan: 'Android Studio dan emulator sangat boros memori. RAM 16 GB dan SSD membuat emulator lancar, sedangkan GPU terintegrasi sudah cukup.' },
    gim2d: { id: 'gim2d', ikon: '🕹️', title: 'Gim 2D Edukasi Kesehatan', tools: 'Unity (mode 2D)', req: 'unity', budget: 10,
      cerita: 'Tim membuat gim 2D tentang hidup sehat untuk siswa SD menggunakan Unity.',
      min: { cpu: 0, ram: 1, ssd: 0, gpu: 1 }, rec: { cpu: 2, ram: 2, ssd: 2, gpu: 2 }, kritis: 'ram',
      alasan: 'Editor Unity dan aset gambar butuh RAM 16 GB. GPU terpisah 4 GB membuat editor dan uji coba lebih lancar, tetapi gim 2D tidak memerlukan GPU kelas atas.' },
    gim3d: { id: 'gim3d', ikon: '🏔️', title: 'Gim 3D Simulasi Evakuasi', tools: 'Unreal Engine 5', req: 'unreal', budget: 22,
      cerita: 'Tim membuat gim 3D simulasi evakuasi gedung sekolah dengan pencahayaan realistis di Unreal Engine 5.',
      min: { cpu: 1, ram: 2, ssd: 1, gpu: 3 }, rec: { cpu: 3, ram: 3, ssd: 3, gpu: 4 }, kritis: 'gpu',
      alasan: 'Render 3D bergantung pada GPU dengan VRAM besar. Unreal Engine juga membutuhkan RAM 32 GB, CPU banyak inti untuk kompilasi shader, dan SSD NVMe untuk aset yang besar.' }
  };
  M.harga = v => 'Rp' + Math.round(v * 1e6).toLocaleString('id-ID');
  M.tierOf = (k, t) => M.OPSI[k].find(o => o.t === t);

  /** nilai sebuah rakitan terhadap brief */
  M.cekRakitan = function (brief, pick) {
    const rows = ['cpu', 'ram', 'ssd', 'gpu'].map(k => {
      const t = pick[k], mi = brief.min[k], re = brief.rec[k];
      const st = t < mi ? 'kurang' : t > re ? 'boros' : t >= re ? 'ideal' : 'cukup';
      return { k, t, st };
    });
    const psuOk = pick.psu >= M.PSU_NEED[pick.gpu];
    const total = M.BASE.harga + ['cpu', 'ram', 'ssd', 'gpu', 'psu'].reduce((s, k) => s + M.tierOf(k, pick[k]).h, 0);
    const dalamAnggaran = total <= brief.budget + 1e-9;
    const layak = rows.every(r => r.st !== 'kurang') && psuOk && dalamAnggaran;
    const tepat = layak && rows.every(r => r.st === 'ideal');
    return { rows, psuOk, total: Math.round(total * 100) / 100, dalamAnggaran, layak, tepat };
  };

  /* ---------- pengayaan: Total Cost of Ownership ---------- */
  M.TCO = { tarif: 1500, jam: 8, hari: 300, tahun: 3,
    A: { nama: 'PC A', harga: 9000000, watt: 300 }, B: { nama: 'PC B', harga: 10000000, watt: 150 } };
})(window.MPI);
