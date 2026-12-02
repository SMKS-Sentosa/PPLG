/* Level 3 — Materi Pembelajaran: spesifikasi perangkat keras (sumber: modul ajar TP 4.1) */
(function (M) {
  'use strict';
  const { h } = M;

  const SECTIONS = [
    ['komponen', 'A', 'Komponen hardware & fungsinya'],
    ['membaca', 'B', 'Cara membaca spesifikasi'],
    ['pengaruh', 'C', 'Pengaruh komponen pada kinerja'],
    ['proyek', 'D', 'Kebutuhan software umum vs gim 2D/3D'],
    ['minimum', 'E', 'Spesifikasi minimum & rekomendasi'],
    ['sysreq', 'F', 'Membaca system requirement tools'],
    ['anggaran', 'G', 'Efisiensi biaya (value for money)'],
    ['salah', 'H', 'Kesalahan yang sering terjadi']
  ];
  M.MATERI_SECTIONS = SECTIONS;
  const tbl = (head, rows) => h('div', { class: 'scroll-x' }, h('table', { class: 'tbl tbl-left' },
    h('thead', null, h('tr', null, head.map(t => h('th', null, t)))),
    h('tbody', null, rows.map(r => h('tr', null, r.map(c => h('td', { html: c })))))));

  /* tabel system requirement (dipakai juga di level lain) */
  M.reqTable = (ids) => tbl(['Tools', 'Komponen', 'Minimum', 'Rekomendasi'],
    M.REQ.filter(r => !ids || ids.includes(r.id)).flatMap(r => ['cpu', 'ram', 'ssd', 'gpu'].map((k, i) => [
      i ? '' : `${r.ikon} <b>${r.nama}</b><br><small>${r.jenis}</small>`, M.OPSI_LBL[k].replace(/ \(.*\)/, ''), r.min[k], r.rec[k]])));
  M.specSheet = L => h('div', { class: 'spec' }, h('div', { class: 'spec-h' }, '🏷️ ' + L.nama),
    h('dl', null, [['Processor', L.cpu], ['Memori', L.ram], ['Penyimpanan', L.ssd], ['Grafis', L.gpu], ['Layar', L.layar], ['Sistem operasi', L.os]].map(([a, b]) => [h('dt', null, a), h('dd', null, b)]).flat()));

  M.screen({
    id: 'materi', order: 30, icon: '📘', title: 'Materi Pembelajaran', desc: 'Komponen, spesifikasi, dan cek pemahaman',
    render(root, api) {
      root.appendChild(M.head('Level 3 · Memahami', 'Materi Spesifikasi Hardware', 'Komponen komputer dan cara menentukan spesifikasi untuk pengembangan software dan gim.'));
      const nr = M.nara(root, 'Baca berurutan dari A sampai H, atau ketuk judul subbab untuk melompat. Kata berwarna ungu bisa <b>diketuk</b> untuk melihat artinya.', 'senang');

      const secEl = {};
      let game;
      root.appendChild(h('nav', { class: 'card toc', 'aria-label': 'Daftar isi materi' },
        h('h3', null, '📑 Daftar Isi'),
        h('div', { class: 'toc-list' }, SECTIONS.map(([id, L, t]) => h('button', {
          type: 'button', class: 'toc-item', onclick: () => secEl[id] && secEl[id].scrollIntoView({ behavior: M.reduce() ? 'auto' : 'smooth', block: 'start' })
        }, h('b', null, L), h('span', null, t)))),
        h('button', { class: 'toc-item game', type: 'button', onclick: () => game.scrollIntoView({ behavior: M.reduce() ? 'auto' : 'smooth', block: 'start' }) }, h('b', null, '🎮'), h('span', null, 'Uji pemahaman: Kelompokkan ke Komponen'))));
      const sec = (id, ...kids) => {
        const [, L, t] = SECTIONS.find(s => s[0] === id);
        const c = h('section', { class: 'card materi', id: 'materi-' + id }, h('h3', null, h('span', { class: 'num' }, L), h('span', null, t)), ...kids);
        secEl[id] = c; root.appendChild(c); return c;
      };

      /* A */
      const mbHost = h('div');
      sec('komponen',
        M.DEF('<b>Perangkat keras (hardware)</b> adalah komponen fisik komputer. Untuk pengembangan software dan gim, komponen utamanya adalah <b>CPU, RAM, penyimpanan, GPU, motherboard, power supply</b>, dan <b>sistem pendingin</b>.'),
        h('p', null, 'Ketuk setiap komponen pada papan di bawah untuk mengenal fungsinya.'), mbHost,
        M.quick('Komponen yang isinya <b>hilang</b> saat komputer dimatikan adalah…', ['RAM', 'SSD', 'HDD', 'Motherboard'], 0,
          'RAM adalah memori sementara. Data permanen disimpan di SSD/HDD.'));
      M.mobo(mbHost, { interactive: true, onAll: () => { M.badge('papan', '🟩', 'Kenal Komponen'); nr.say('Kamu sudah mengenal ketujuh komponen! 🟩', 'bangga', 'ok'); } });

      /* B */
      sec('membaca',
        h('p', null, 'Spesifikasi ditulis dengan angka dan satuan. Perhatikan arti setiap angka berikut:'),
        tbl(['Komponen', 'Yang dibaca', 'Contoh & artinya'], [
          ['🧠 CPU', 'Inti (core), utas (thread), clock (GHz), generasi', '<b>6 inti / 12 utas, 4,4 GHz</b>: dapat mengerjakan 12 tugas bersamaan; GHz lebih tinggi berarti tiap inti lebih cepat.'],
          ['📏 RAM', 'Kapasitas (GB), jenis DDR, kecepatan (MHz)', '<b>16 GB DDR4 3200 MHz</b>: kapasitas 16 GB; DDR5 lebih baru dan lebih cepat daripada DDR4.'],
          ['💾 Penyimpanan', 'Jenis dan kapasitas', '<b>HDD</b> ± 100–200 MB/s, <b>SSD SATA</b> ± 550 MB/s, <b>SSD NVMe</b> ± 2.000–7.000 MB/s.'],
          ['🎮 GPU', 'Terintegrasi/terpisah, VRAM', '<b>8 GB VRAM</b>: memori khusus grafis untuk tekstur dan model 3D.'],
          ['🔌 PSU', 'Daya (watt), sertifikasi', '<b>550 W 80+ Bronze</b>: daya maksimum 550 watt dengan efisiensi minimal ± 82–85%.']
        ]),
        h('p', null, 'Contoh stiker spesifikasi laptop di lab:'), M.specSheet(M.LAPTOP),
        M.quick('Pada laptop di atas, kapasitas RAM-nya adalah…', ['8 GB', '256 GB', '4 GB', '3200 GB'], 0,
          '256 GB adalah kapasitas SSD, sedangkan 3200 MHz adalah kecepatan RAM, bukan kapasitasnya.'));

      /* C */
      sec('pengaruh',
        M.DEF('<b>Bottleneck</b> adalah komponen yang paling membatasi kinerja. Walaupun komponen lain kuat, kinerja akan tertahan oleh komponen yang paling lemah untuk pekerjaan itu.'),
        tbl(['Pekerjaan developer', 'Komponen yang paling berpengaruh'], [
          ['Build/kompilasi kode, kompilasi shader', '🧠 CPU dengan banyak inti'],
          ['Membuka IDE, emulator, dan banyak aplikasi sekaligus', '📏 RAM besar'],
          ['Membuka proyek, impor aset, booting', '💾 SSD (terutama NVMe)'],
          ['Menguji dan merender gim 3D', '🎮 GPU dengan VRAM besar'],
          ['Bekerja lama tanpa kinerja turun', '❄️ Pendingin yang baik dan 🔌 PSU yang stabil']
        ]),
        M.NOTE('<b>Thermal throttling</b>: saat suhu CPU/GPU terlalu tinggi, kecepatannya diturunkan otomatis untuk melindungi komponen. Inilah mengapa pendingin ikut menentukan kinerja.'),
        M.quick('Laptop terasa lambat saat build proyek dan Task Manager menunjukkan CPU 100%. Upgrade yang paling tepat adalah…', ['CPU dengan lebih banyak inti', 'Monitor yang lebih besar', 'Mouse gaming', 'Speaker'], 0,
          'Build membebani CPU, jadi CPU yang lebih kuat mempercepat build.'));

      /* D */
      sec('proyek',
        h('p', null, 'Kebutuhan hardware sangat bergantung pada jenis proyek:'),
        tbl(['Jenis proyek', 'Contoh tools', 'Fokus komponen'], [
          ['Aplikasi web/desktop sederhana', 'VS Code, browser', 'RAM cukup (8–16 GB) dan SSD; GPU terintegrasi sudah cukup'],
          ['Aplikasi mobile (Android)', 'Android Studio + emulator', 'RAM besar (16 GB), SSD, CPU modern; GPU terintegrasi cukup'],
          ['Gim 2D', 'Unity 2D, Godot', 'RAM 16 GB, SSD, CPU menengah; GPU terpisah kelas pemula membantu'],
          ['Gim 3D', 'Unreal Engine, Unity 3D', 'GPU kuat dengan VRAM besar, RAM 32 GB, CPU banyak inti, SSD NVMe besar']
        ]),
        M.quick('Proyek manakah yang <b>paling</b> membutuhkan GPU dengan VRAM besar?', ['Gim 3D dengan pencahayaan realistis', 'Aplikasi web kasir', 'Aplikasi Android pencatat jadwal', 'Program konsol "Hello World"'], 0,
          'Grafis 3D dirender oleh GPU, sehingga VRAM besar dibutuhkan untuk tekstur dan model.'));

      /* E */
      sec('minimum',
        tbl(['Istilah', 'Artinya'], [
          ['<b>Spesifikasi minimum</b> (minimum requirement)', 'Spesifikasi paling rendah agar software <b>dapat berjalan</b>. Biasanya masih terasa lambat.'],
          ['<b>Spesifikasi rekomendasi</b> (recommended requirement)', 'Spesifikasi agar software berjalan <b>lancar dan nyaman</b> untuk bekerja.']
        ]),
        M.NOTE('Untuk ikut lomba lari, sandal sudah <i>cukup</i> (minimum), tetapi sepatu lari membuatmu berlari <i>nyaman</i> (rekomendasi).', '🔎 Analogi'),
        h('p', { html: 'Developer sebaiknya menargetkan <b>spesifikasi rekomendasi</b>, karena bekerja dengan perangkat di batas minimum membuat proses pengembangan lambat dan tidak efisien.' }),
        M.quick('Software membutuhkan RAM minimum 8 GB dan rekomendasi 16 GB. Laptop dengan RAM 8 GB…', ['memenuhi minimum, belum memenuhi rekomendasi', 'tidak memenuhi minimum', 'memenuhi rekomendasi', 'tidak bisa menjalankan software sama sekali'], 0,
          '8 GB tepat di batas minimum, jadi software berjalan tetapi belum nyaman.'));

      /* F */
      sec('sysreq',
        h('p', null, 'Setiap tools pengembangan mencantumkan system requirement di situs resminya. Ringkasannya:'),
        M.reqTable(), M.NOTE(M.REQ_NOTE),
        h('p', { html: '<b>Cara menganalisis:</b> (1) catat spesifikasi perangkatmu, (2) bandingkan setiap komponen dengan kolom minimum dan rekomendasi, (3) tentukan statusnya: <i>di bawah minimum</i>, <i>memenuhi minimum</i>, atau <i>memenuhi rekomendasi</i>, (4) temukan komponen yang perlu di-upgrade.' }),
        M.quick('Laptop Lab PPLG (RAM 8 GB, GPU terintegrasi) dipakai untuk Unreal Engine 5. Statusnya…', ['di bawah minimum', 'memenuhi minimum', 'memenuhi rekomendasi', 'melebihi rekomendasi'], 0,
          'Unreal Engine 5 membutuhkan minimal RAM 16 GB dan GPU terpisah 8 GB VRAM.'));

      /* G */
      sec('anggaran',
        M.DEF('<b>Value for money</b> berarti memilih komponen yang manfaatnya <b>sebanding dengan harganya</b> sesuai kebutuhan proyek, bukan yang termahal atau termurah.'),
        h('ul', null,
          h('li', { html: '<b>Prioritaskan komponen kritis</b> sesuai jenis proyek (misalnya RAM untuk Android, GPU untuk gim 3D).' }),
          h('li', { html: '<b>Hindari komponen berlebihan</b> (overkill), misalnya GPU 12 GB untuk aplikasi web.' }),
          h('li', { html: '<b>Jangan berhemat pada PSU</b>: daya harus cukup dan stabil.' }),
          h('li', { html: '<b>Pikirkan upgrade</b>: pilih motherboard yang masih punya slot RAM/M.2 kosong.' })),
        M.stepper('Contoh: PC untuk gim 2D dengan anggaran Rp10 juta', 'Harga di MPI ini adalah <b>harga ilustrasi</b>. Saat praktik, lakukan riset harga di toko daring.', [
          'Tools: Unity 2D. Komponen kritis: <b>RAM</b> dan <b>SSD</b>, ditambah GPU pemula untuk editor yang lancar.',
          'Pilih: CPU 6 inti (Rp2,8 jt), RAM 16 GB (Rp0,9 jt), SSD NVMe 512 GB (Rp0,7 jt), GPU 4 GB (Rp2,2 jt), PSU 450 W (Rp0,35 jt).',
          'Tambah paket motherboard, casing, dan pendingin (Rp2 jt). Total <b>Rp8,95 juta</b>, masih di bawah anggaran.',
          'Sisa ± Rp1 juta bisa disimpan untuk upgrade RAM di kemudian hari. Tidak perlu GPU 12 GB karena gimnya 2D.'
        ]),
        M.quick('Untuk aplikasi web, membeli GPU 12 GB VRAM termasuk…', ['berlebihan (overkill), tidak value for money', 'pilihan paling tepat', 'syarat minimum', 'wajib agar VS Code berjalan'], 0,
          'Pengembangan web tidak memanfaatkan GPU besar; anggarannya lebih baik untuk RAM/SSD.'));

      /* H */
      sec('salah',
        h('ul', { class: 'mistakes' },
          h('li', { html: '<b>Hanya melihat merek atau harga</b>, bukan kebutuhan proyek.' }),
          h('li', { html: '<b>Tertukar antara RAM dan penyimpanan</b> ("laptopnya 256 GB" itu kapasitas SSD, bukan RAM).' }),
          h('li', { html: '<b>Mengira GPU besar selalu lebih baik</b>, padahal untuk web/mobile tidak banyak membantu.' }),
          h('li', { html: '<b>Membeli PSU murah tanpa sertifikasi</b> untuk GPU besar sehingga PC mati mendadak.' }),
          h('li', { html: '<b>Hanya memenuhi spesifikasi minimum</b> sehingga pengembangan sangat lambat.' }),
          h('li', { html: '<b>Tidak mengecek system requirement resmi</b> versi terbaru.' })));

      const gameHost = h('div');
      game = M.card('🎮', 'Uji Pemahaman: Kelompokkan ke Komponen', h('p', { class: 'small muted' }, 'Kelompokkan setiap pernyataan ke komponen yang tepat. Selesaikan untuk menandai Level 3 selesai.'), gameHost);
      root.appendChild(game);
      if (api.data.game) gameHost.appendChild(h('div', { class: 'feedback ok' }, '✅ Sudah diselesaikan.'));
      else M.sortGame(gameHost, M.KOMP, M.PHRASES, wrong => {
        nr.say(wrong === 0 ? 'Sempurna, tanpa salah sedikit pun! 🏆' : `Selesai! Kamu sempat salah ${wrong} kali, tapi berhasil membetulkannya.`, 'bangga', 'ok');
        if (wrong <= 1) M.badge('fondasi', '🧩', 'Paham Komponen');
        api.data.game = { wrong }; api.save(); api.done();
      });
      if (M._materiSec && secEl[M._materiSec]) { const t = secEl[M._materiSec]; M._materiSec = null; setTimeout(() => t.scrollIntoView({ behavior: 'auto', block: 'start' }), 60); }
    }
  });
})(window.MPI);
