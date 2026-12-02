/* =========================================================
   Bank soal — prasyarat, tes awal, evaluasi (AKM), remedial, permainan
   ========================================================= */
window.MPI = window.MPI || {};
(function (M) {
  'use strict';

  M.DIAG = [
    { id: 'd1', type: 'pg', stem: 'Manakah yang termasuk <b>perangkat keras</b> (hardware)?',
      options: [{ id: 'a', t: 'RAM' }, { id: 'b', t: 'Windows' }, { id: 'c', t: 'Visual Studio Code' }, { id: 'd', t: 'Google Chrome' }], ans: 'a', cols: 2,
      exp: 'Hardware adalah komponen fisik yang bisa disentuh, seperti RAM. Windows, VS Code, dan Chrome adalah perangkat lunak (software).' },
    { id: 'd2', type: 'isian', stem: '1 GB (gigabyte) sama dengan berapa MB (megabyte)?', fields: [{ pre: '1 GB =', ans: 1024, post: 'MB' }],
      exp: 'Dalam satuan biner, 1 GB = <b>1024 MB</b>. (Produsen penyimpanan sering membulatkan menjadi 1000 MB.)' },
    { id: 'd3', type: 'pg', stem: 'Keyboard dan mouse termasuk perangkat…',
      options: [{ id: 'a', t: 'masukan (input)' }, { id: 'b', t: 'keluaran (output)' }, { id: 'c', t: 'pemroses (process)' }, { id: 'd', t: 'penyimpanan (storage)' }], ans: 'a', cols: 2,
      exp: 'Keyboard dan mouse dipakai untuk memasukkan data dan perintah, jadi termasuk perangkat input.' },
    { id: 'd4', type: 'pg', stem: 'Mana yang lebih besar: <b>512 GB</b> atau <b>1 TB</b>?',
      options: [{ id: 'a', t: '1 TB, karena 1 TB ≈ 1000 GB' }, { id: 'b', t: '512 GB, karena angkanya lebih besar' }, { id: 'c', t: 'Keduanya sama' }], ans: 'a', noShuffle: true,
      exp: 'TB (terabyte) lebih besar daripada GB. 1 TB ≈ 1000 GB, jadi 1 TB kira-kira dua kali 512 GB.' }
  ];

  M.PRE = [
    { id: 'p1', ind: 1, type: 'pg', stem: 'Komponen yang berfungsi sebagai "otak" untuk menjalankan instruksi program adalah…',
      options: [{ id: 'a', t: 'CPU' }, { id: 'b', t: 'RAM' }, { id: 'c', t: 'SSD' }, { id: 'd', t: 'PSU' }], ans: 'a', cols: 2,
      exp: 'CPU (Central Processing Unit) memproses instruksi program.' },
    { id: 'p2', ind: 2, type: 'pg', stem: 'Laptop menjadi lambat ketika Android Studio dan emulator dibuka bersamaan. Penyebab yang paling mungkin adalah…',
      options: [{ id: 'a', t: 'RAM tidak cukup' }, { id: 'b', t: 'Layar terlalu kecil' }, { id: 'c', t: 'Keyboard rusak' }, { id: 'd', t: 'Speaker terlalu pelan' }], ans: 'a',
      exp: 'Android Studio dan emulator memakan banyak memori, sehingga RAM yang kecil menjadi hambatan.' },
    { id: 'p3', ind: 3, type: 'pg', stem: 'Spesifikasi <b>minimum</b> (minimum requirement) artinya…',
      options: [{ id: 'a', t: 'Spesifikasi paling rendah agar software dapat berjalan' }, { id: 'b', t: 'Spesifikasi agar software berjalan paling lancar' }, { id: 'c', t: 'Harga paling murah sebuah komputer' }, { id: 'd', t: 'Ukuran file software' }], ans: 'a',
      exp: 'Minimum = batas bawah agar software bisa berjalan, walau belum tentu nyaman dipakai.' },
    { id: 'p4', ind: 4, type: 'pg', stem: 'Proyek mana yang paling membutuhkan <b>GPU terpisah</b> yang kuat?',
      options: [{ id: 'a', t: 'Gim 3D dengan grafis realistis' }, { id: 'b', t: 'Aplikasi web kasir' }, { id: 'c', t: 'Program kalkulator sederhana' }, { id: 'd', t: 'Menulis dokumentasi proyek' }], ans: 'a',
      exp: 'Gim 3D membutuhkan GPU untuk merender grafis. Proyek lain cukup dengan GPU terintegrasi.' },
    { id: 'p5', ind: 5, type: 'pg', stem: 'Anggaran terbatas untuk PC pengembangan aplikasi web. Komponen apa yang sebaiknya <b>diprioritaskan</b>?',
      options: [{ id: 'a', t: 'RAM yang cukup dan SSD' }, { id: 'b', t: 'GPU 12 GB VRAM' }, { id: 'c', t: 'Lampu RGB pada casing' }, { id: 'd', t: 'PSU 1000 W' }], ans: 'a',
      exp: 'Pengembangan web paling terbantu oleh RAM yang cukup dan SSD. GPU besar dan lampu RGB tidak memberi manfaat berarti.' }
  ];

  M.POST = [
    { id: 'e1', ind: 1, type: 'jodoh', stem: 'Jodohkan setiap komponen dengan fungsinya.',
      rows: [{ t: 'CPU', ans: 'a' }, { t: 'RAM', ans: 'b' }, { t: 'SSD', ans: 'c' }, { t: 'PSU', ans: 'd' }],
      options: [{ id: 'a', t: 'Menjalankan instruksi program' }, { id: 'b', t: 'Menyimpan sementara data yang sedang dipakai' }, { id: 'c', t: 'Menyimpan file secara permanen' }, { id: 'd', t: 'Menyediakan daya listrik untuk komponen' }, { id: 'e', t: 'Menampilkan gambar ke layar' }],
      exp: 'CPU = memproses, RAM = memori sementara, SSD = penyimpanan permanen, PSU = sumber daya listrik.' },
    { id: 'e2', ind: 1, type: 'pg', stem: 'Komponen yang menghubungkan CPU, RAM, GPU, dan penyimpanan agar dapat saling bertukar data adalah…',
      options: [{ id: 'a', t: 'Motherboard' }, { id: 'b', t: 'Sistem pendingin' }, { id: 'c', t: 'Power supply' }, { id: 'd', t: 'Monitor' }], ans: 'a', cols: 2,
      exp: 'Motherboard adalah papan utama tempat semua komponen terpasang dan saling terhubung.' },
    { id: 'e3', ind: 2, type: 'bs', stem: 'Tentukan <b>Benar</b> atau <b>Salah</b>.',
      rows: [{ t: 'Mengganti HDD dengan SSD mempercepat proses membuka proyek.', ans: true }, { t: 'GPU yang kuat mempercepat pengetikan kode di VS Code.', ans: false },
        { t: 'CPU dengan lebih banyak inti dapat mempercepat proses build.', ans: true }, { t: 'Sistem pendingin tidak berpengaruh pada kinerja.', ans: false }],
      exp: 'SSD mempercepat loading, CPU banyak inti mempercepat build. Mengetik kode tidak membutuhkan GPU kuat. Pendingin yang buruk menyebabkan thermal throttling (kinerja turun).' },
    { id: 'e4', ind: 2, type: 'pg', stem: 'Saat menguji gim 3D, Task Manager menunjukkan: CPU 35%, RAM 50%, Disk 10%, GPU 99%. Komponen yang menjadi hambatan (bottleneck) adalah…',
      options: [{ id: 'a', t: 'GPU' }, { id: 'b', t: 'CPU' }, { id: 'c', t: 'RAM' }, { id: 'd', t: 'Penyimpanan' }], ans: 'a', cols: 2,
      exp: 'Komponen yang hampir 100% adalah yang membatasi kinerja. Di sini GPU bekerja 99%.' },
    { id: 'e5', ind: 3, type: 'pg', stim: '<b>System requirement Android Studio (disederhanakan)</b><br>Minimum: RAM 8 GB, ruang kosong 8 GB<br>Rekomendasi: RAM 16 GB, SSD dengan ruang kosong 16 GB',
      stem: 'Laptop Andi memiliki RAM 8 GB dan SSD dengan ruang kosong 100 GB. Kesimpulan yang tepat adalah…',
      options: [{ id: 'a', t: 'Memenuhi minimum, tetapi belum memenuhi rekomendasi karena RAM baru 8 GB' }, { id: 'b', t: 'Tidak memenuhi minimum' }, { id: 'c', t: 'Memenuhi rekomendasi sepenuhnya' }, { id: 'd', t: 'Tidak dapat ditentukan' }], ans: 'a',
      exp: 'RAM 8 GB = batas minimum, sedangkan rekomendasinya 16 GB. Penyimpanan sudah memenuhi rekomendasi.' },
    { id: 'e6', ind: 3, type: 'pgk', stem: 'Pilih <b>semua</b> pernyataan yang benar tentang system requirement.',
      options: [{ id: 'a', t: 'Spesifikasi rekomendasi membuat software berjalan lebih lancar daripada minimum' }, { id: 'b', t: 'Memenuhi spesifikasi minimum berarti software pasti berjalan sangat lancar' },
        { id: 'c', t: 'System requirement perlu dicek di dokumentasi resmi karena bisa berubah tiap versi' }, { id: 'd', t: 'System requirement biasanya mencakup CPU, RAM, penyimpanan, dan GPU' }],
      ans: ['a', 'c', 'd'], exp: 'Minimum hanya menjamin software dapat berjalan, belum tentu lancar. Requirement bisa berubah, jadi cek sumber resmi.' },
    { id: 'e7', ind: 4, type: 'jodoh', stem: 'Jodohkan jenis proyek dengan komponen yang <b>paling kritis</b>.',
      rows: [{ t: 'Gim 3D realistis (Unreal Engine)', ans: 'a' }, { t: 'Aplikasi Android dengan emulator', ans: 'b' }, { t: 'Build proyek besar berulang kali', ans: 'c' }],
      options: [{ id: 'a', t: 'GPU dengan VRAM besar' }, { id: 'b', t: 'RAM yang besar' }, { id: 'c', t: 'CPU dengan banyak inti' }, { id: 'd', t: 'Lampu RGB' }],
      exp: 'Gim 3D → GPU, emulator → RAM, build/kompilasi → CPU banyak inti.' },
    { id: 'e8', ind: 4, type: 'pg', stem: 'Untuk membuat <b>gim 2D sederhana</b> dengan Unity, konfigurasi mana yang <b>paling sesuai</b>?',
      options: [{ id: 'a', t: 'CPU 6 inti, RAM 16 GB, SSD NVMe, GPU 4 GB' }, { id: 'b', t: 'CPU 2 inti, RAM 4 GB, HDD, GPU terintegrasi' }, { id: 'c', t: 'CPU 8 inti, RAM 64 GB, SSD 2 TB, GPU 12 GB' }, { id: 'd', t: 'CPU 4 inti, RAM 8 GB, HDD, tanpa PSU' }], ans: 'a',
      exp: 'Pilihan B di bawah kebutuhan, C berlebihan (boros) untuk gim 2D, D tidak masuk akal. Pilihan A seimbang.' },
    { id: 'e9', ind: 5, type: 'isian', stim: 'Rakitan PC (harga ilustrasi): paket motherboard + casing Rp2.000.000, CPU Rp2.800.000, RAM Rp900.000, SSD Rp700.000, PSU Rp350.000, GPU terintegrasi Rp0.',
      stem: 'Berapa total harga rakitan tersebut?', fields: [{ pre: 'Rp', ans: 6.75, post: 'juta' }],
      exp: '2.000.000 + 2.800.000 + 900.000 + 700.000 + 350.000 = <b>Rp6.750.000</b> = 6,75 juta.' },
    { id: 'e10', ind: 5, type: 'pg', stem: 'Anggaran Rp6,5 juta untuk PC pengembangan aplikasi Android. Keputusan yang paling <b>efisien</b> (value for money) adalah…',
      options: [{ id: 'a', t: 'Mengutamakan RAM 16 GB dan SSD, memakai GPU terintegrasi' }, { id: 'b', t: 'Menghabiskan anggaran untuk GPU 12 GB, RAM 4 GB' }, { id: 'c', t: 'Membeli HDD 2 TB agar penyimpanan besar, RAM 8 GB' }, { id: 'd', t: 'Membeli casing mahal agar terlihat keren' }], ans: 'a',
      exp: 'Untuk Android Studio, RAM dan SSD paling berpengaruh. GPU terpisah tidak diperlukan, jadi anggaran lebih efisien.' }
  ];

  M.REMED = [
    { id: 'r1', ind: 1, type: 'pg', stem: 'Isi RAM akan hilang ketika…', options: [{ id: 'a', t: 'komputer dimatikan' }, { id: 'b', t: 'file disimpan' }, { id: 'c', t: 'layar diredupkan' }], ans: 'a', noShuffle: true, exp: 'RAM adalah memori sementara (volatile).' },
    { id: 'r1b', ind: 1, type: 'pg', stem: 'Komponen yang menjaga suhu CPU dan GPU tetap aman adalah…', options: [{ id: 'a', t: 'Sistem pendingin' }, { id: 'b', t: 'SSD' }, { id: 'c', t: 'RAM' }, { id: 'd', t: 'Motherboard' }], ans: 'a', cols: 2, exp: 'Heatsink, kipas, atau liquid cooling membuang panas.' },
    { id: 'r2', ind: 2, type: 'pg', stem: 'Loading proyek sangat lama dan penyimpanan bekerja 100%. Solusi yang tepat adalah…', options: [{ id: 'a', t: 'Mengganti HDD dengan SSD' }, { id: 'b', t: 'Mengganti mouse' }, { id: 'c', t: 'Menambah speaker' }], ans: 'a', noShuffle: true, exp: 'SSD jauh lebih cepat daripada HDD.' },
    { id: 'r2b', ind: 2, type: 'pg', stem: 'Laptop melambat setelah lama dipakai render dan bodinya sangat panas. Peristiwa ini disebut…', options: [{ id: 'a', t: 'thermal throttling' }, { id: 'b', t: 'overclocking' }, { id: 'c', t: 'booting' }], ans: 'a', noShuffle: true, exp: 'Kinerja diturunkan otomatis untuk melindungi komponen dari panas.' },
    { id: 'r3', ind: 3, type: 'pg', stem: 'Software membutuhkan RAM minimum 8 GB, rekomendasi 16 GB. Laptop dengan RAM 4 GB…', options: [{ id: 'a', t: 'tidak memenuhi minimum' }, { id: 'b', t: 'memenuhi minimum' }, { id: 'c', t: 'memenuhi rekomendasi' }], ans: 'a', noShuffle: true, exp: '4 GB < 8 GB, jadi di bawah minimum.' },
    { id: 'r3b', ind: 3, type: 'pg', stem: 'Spesifikasi yang membuat software berjalan dengan nyaman dan lancar disebut…', options: [{ id: 'a', t: 'spesifikasi rekomendasi' }, { id: 'b', t: 'spesifikasi minimum' }, { id: 'c', t: 'spesifikasi layar' }], ans: 'a', noShuffle: true, exp: 'Rekomendasi (recommended) > minimum.' },
    { id: 'r4', ind: 4, type: 'pg', stem: 'Untuk aplikasi web kasir dengan VS Code, GPU yang dibutuhkan adalah…', options: [{ id: 'a', t: 'GPU terintegrasi sudah cukup' }, { id: 'b', t: 'GPU 12 GB VRAM' }, { id: 'c', t: 'Dua GPU sekaligus' }], ans: 'a', noShuffle: true, exp: 'Pengembangan web tidak membutuhkan GPU terpisah.' },
    { id: 'r4b', ind: 4, type: 'pg', stem: 'Gim 3D dengan Unreal Engine 5 paling bergantung pada…', options: [{ id: 'a', t: 'GPU dengan VRAM besar' }, { id: 'b', t: 'Keyboard mekanik' }, { id: 'c', t: 'Printer' }], ans: 'a', noShuffle: true, exp: 'Grafis 3D dirender oleh GPU.' },
    { id: 'r5', ind: 5, type: 'isian', stem: 'CPU Rp1,7 juta + RAM Rp0,9 juta + SSD Rp0,7 juta = … juta', fields: [{ pre: 'Rp', ans: 3.3, post: 'juta' }], exp: '1,7 + 0,9 + 0,7 = <b>3,3 juta</b>.' },
    { id: 'r5b', ind: 5, type: 'pg', stem: 'Prinsip <i>value for money</i> berarti…', options: [{ id: 'a', t: 'memilih komponen yang manfaatnya sebanding dengan harganya sesuai kebutuhan' }, { id: 'b', t: 'selalu membeli komponen termahal' }, { id: 'c', t: 'selalu membeli komponen termurah' }], ans: 'a', noShuffle: true, exp: 'Bukan termahal atau termurah, tetapi paling sesuai kebutuhan dan anggaran.' }
  ];

  /* permainan Level 3: kelompokkan pernyataan ke komponen */
  M.KOMP = [{ v: 'cpu', t: '🧠 CPU' }, { v: 'ram', t: '📏 RAM' }, { v: 'ssd', t: '💾 Penyimpanan' }, { v: 'gpu', t: '🎮 GPU' }];
  M.PHRASES = [
    { t: 'Diukur dengan jumlah inti dan GHz', s: 'cpu' }, { t: 'Mempercepat proses build kode', s: 'cpu' }, { t: 'Menjalankan instruksi program', s: 'cpu' },
    { t: 'Isinya hilang saat komputer mati', s: 'ram' }, { t: 'Emulator tertutup sendiri bila kapasitasnya kurang', s: 'ram' }, { t: 'Jenisnya DDR4 atau DDR5', s: 'ram' },
    { t: 'Jenisnya HDD, SATA, atau NVMe', s: 'ssd' }, { t: 'Menyimpan file proyek secara permanen', s: 'ssd' }, { t: 'Mempercepat booting dan loading', s: 'ssd' },
    { t: 'Memiliki VRAM', s: 'gpu' }, { t: 'Merender grafis gim 3D', s: 'gpu' }, { t: 'Menentukan FPS saat menguji gim', s: 'gpu' }
  ];

  M.encodeResult = function () {
    const S = M.state, ev = (S.data.evaluasi || {}).post, pre = (S.data.kesiapan || {}).pre;
    const pack = r => r ? [1, 2, 3, 4, 5].map(i => (r.byInd[i] || { c: 0 }).c) : null;
    const o = {
      v: 1, m: 'pplg-hw', n: S.profile && S.profile.nama, k: S.profile && S.profile.kelas, g: S.profile && S.profile.kelompok,
      pre: pack(pre), ps: pre ? pre.score : null, post: pack(ev), po: ev ? ev.score : null,
      d: (S.data.kesiapan || {}).diag ? S.data.kesiapan.diag.benar : null, r: (S.data.refleksi || {}).mood || null, t: Date.now()
    };
    return 'PPLG1.' + btoa(unescape(encodeURIComponent(JSON.stringify(o))));
  };
  M.decodeResult = function (code) {
    const s = String(code).trim();
    if (!s.startsWith('PPLG1.')) throw new Error('Kode tidak dikenali');
    return JSON.parse(decodeURIComponent(escape(atob(s.slice(6)))));
  };
})(window.MPI);
