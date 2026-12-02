/* Level 4–6 — praktik: kenali komponen, baca spesifikasi, rakit PC */
(function (M) {
  'use strict';
  const { h } = M;

  /* ---------- Level 4: Kenali Komponen ---------- */
  M.KOMP_Q = [
    { id: 'k1', ind: 1, type: 'jodoh', stem: 'Jodohkan komponen dengan fungsinya.',
      rows: [{ t: 'GPU', ans: 'a' }, { t: 'Motherboard', ans: 'b' }, { t: 'Sistem pendingin', ans: 'c' }, { t: 'Power supply', ans: 'd' }],
      options: [{ id: 'a', t: 'Memproses grafis dan menampilkannya ke layar' }, { id: 'b', t: 'Menghubungkan semua komponen' }, { id: 'c', t: 'Membuang panas dari CPU/GPU' }, { id: 'd', t: 'Mengubah listrik AC menjadi DC yang stabil' }, { id: 'e', t: 'Menyimpan file secara permanen' }],
      exp: 'GPU = grafis, motherboard = penghubung, pendingin = membuang panas, PSU = sumber daya.' },
    { id: 'k2', ind: 1, type: 'pg', stem: 'Spesifikasi "<b>6 inti / 12 utas, 4,4 GHz</b>" adalah milik komponen…', options: [{ id: 'a', t: 'CPU' }, { id: 'b', t: 'RAM' }, { id: 'c', t: 'SSD' }, { id: 'd', t: 'PSU' }], ans: 'a', cols: 2,
      exp: 'Inti (core), utas (thread), dan GHz adalah spesifikasi processor.' },
    { id: 'k3', ind: 2, type: 'bs', stem: 'Tentukan <b>Benar</b> atau <b>Salah</b>.',
      rows: [{ t: 'RAM yang kurang dapat membuat emulator Android tertutup sendiri.', ans: true }, { t: 'SSD NVMe lebih lambat daripada HDD.', ans: false },
        { t: 'VRAM yang besar membantu memuat tekstur gim 3D.', ans: true }, { t: 'PSU tidak perlu disesuaikan dengan GPU.', ans: false }],
      exp: 'RAM kurang → aplikasi tertutup; NVMe jauh lebih cepat daripada HDD; VRAM untuk tekstur; PSU harus cukup untuk GPU.' },
    { id: 'k4', ind: 2, type: 'pg', stem: 'Laptop melambat setelah satu jam merender, bodinya sangat panas, lalu kinerjanya turun. Komponen yang perlu diperbaiki adalah…',
      options: [{ id: 'a', t: 'Sistem pendingin' }, { id: 'b', t: 'Keyboard' }, { id: 'c', t: 'Kapasitas SSD' }, { id: 'd', t: 'Resolusi layar' }], ans: 'a',
      exp: 'Ini adalah thermal throttling. Pendingin yang baik (pasta termal baru, kipas bersih, cooling pad) menjaga kinerja.' }
  ];
  M.screen({
    id: 'komponen', order: 40, icon: '🧩', title: 'Kenali Komponen', desc: 'Komponen, fungsi, dan pengaruhnya',
    render(root, api) {
      const d = api.data;
      root.appendChild(M.head('Level 4 · Mengaplikasi', 'Kenali Komponen', 'Indikator 1–2: mengidentifikasi komponen dan pengaruhnya terhadap kinerja.'));
      root.appendChild(h('div', { class: 'row' }, M.materiLink('komponen', 'Materi: komponen'), M.materiLink('pengaruh', 'Materi: pengaruh')));
      const nr = M.nara(root, 'Empat tantangan tentang komponen hardware. Setiap jawaban langsung diperiksa.', 'senang');
      const qHost = h('div');
      root.appendChild(M.card('🔧', 'Uji pengetahuan komponen', qHost));
      if (d.res) qHost.appendChild(h('div', { class: 'feedback ok' }, `✅ Sudah dikerjakan (benar ${d.res.benar} dari ${d.res.total}).`));
      else M.quiz(qHost, M.KOMP_Q, {
        mode: 'practice',
        onCheck: ok => nr.say(ok ? 'Tepat! 👍' : 'Belum tepat. Baca pembahasannya, lalu cek lagi papan komponen di Materi.', ok ? 'bangga' : 'bingung', ok ? 'ok' : 'bad'),
        onFinish: res => {
          d.res = { benar: res.benar, total: res.total }; api.save();
          qHost.innerHTML = ''; qHost.appendChild(h('div', { class: 'feedback ok' }, `✅ Selesai! Benar ${res.benar} dari ${res.total}.`));
          api.done();
        }
      });
    }
  });

  /* ---------- Level 5: Baca Spesifikasi ---------- */
  M.SPEC_Q = [
    { id: 's1', ind: 3, type: 'isian', stem: 'Berapa kapasitas <b>penyimpanan</b> Laptop Lab PPLG?', fields: [{ pre: '', ans: 256, post: 'GB' }],
      exp: 'Penyimpanannya SSD NVMe <b>256 GB</b>. Jangan tertukar dengan RAM (8 GB).' },
    { id: 's2', ind: 3, type: 'isian', stem: 'Berapa jumlah <b>utas (thread)</b> processor Laptop Lab PPLG?', fields: [{ pre: '', ans: 8, post: 'utas' }],
      exp: 'Processor-nya 4 inti / <b>8 utas</b>.' },
    { id: 's3', ind: 3, type: 'jodoh', stem: 'Bandingkan Laptop Lab PPLG dengan tabel system requirement. Tentukan status setiap tools.',
      rows: [{ t: '📝 Visual Studio Code', ans: 'c' }, { t: '📱 Android Studio', ans: 'b' }, { t: '🕹️ Unity (gim 2D)', ans: 'b' }, { t: '🏔️ Unreal Engine 5', ans: 'a' }],
      options: [{ id: 'a', t: 'Di bawah minimum' }, { id: 'b', t: 'Memenuhi minimum saja' }, { id: 'c', t: 'Memenuhi rekomendasi' }], noShuffle: true,
      exp: 'VS Code: 4 inti, 8 GB, SSD → rekomendasi terpenuhi. Android Studio dan Unity: RAM 8 GB baru memenuhi minimum (rekomendasi 16 GB). Unreal Engine 5: butuh minimal RAM 16 GB dan GPU 8 GB VRAM.' },
    { id: 's4', ind: 4, type: 'pg', stem: 'Laptop ini akan dipakai untuk proyek <b>aplikasi Android</b>. Upgrade yang paling tepat agar memenuhi rekomendasi adalah…',
      options: [{ id: 'a', t: 'Menambah RAM menjadi 16 GB' }, { id: 'b', t: 'Memasang GPU 12 GB' }, { id: 'c', t: 'Mengganti layar 4K' }, { id: 'd', t: 'Mengganti SSD dengan HDD 1 TB' }], ans: 'a',
      exp: 'Satu-satunya kekurangan untuk Android Studio adalah RAM (8 GB → 16 GB). GPU tidak diperlukan dan HDD justru lebih lambat.' }
  ];
  M.screen({
    id: 'spesifikasi', order: 50, icon: '📋', title: 'Baca Spesifikasi', desc: 'System requirement minimum & rekomendasi',
    render(root, api) {
      const d = api.data;
      root.appendChild(M.head('Level 5 · Menganalisis', 'Baca Spesifikasi', 'Indikator 3: membaca dan membandingkan system requirement.'));
      root.appendChild(h('div', { class: 'row' }, M.materiLink('minimum', 'Materi: minimum & rekomendasi'), M.materiLink('sysreq', 'Materi: system requirement')));
      const nr = M.nara(root, 'Lab PPLG punya laptop baru. Bisakah laptop ini dipakai untuk semua proyek? Baca stiker spesifikasinya dan tabel system requirement, lalu jawab pertanyaannya.', 'pikir');
      root.appendChild(M.card('🏷️', 'Spesifikasi laptop', M.specSheet(M.LAPTOP)));
      root.appendChild(M.card('📋', 'System requirement tools (disederhanakan)', M.reqTable(), h('p', { class: 'small muted' }, M.REQ_NOTE)));
      const qHost = h('div');
      root.appendChild(M.card('🔍', 'Analisis kelayakan', qHost));
      if (d.res) qHost.appendChild(h('div', { class: 'feedback ok' }, `✅ Sudah dikerjakan (benar ${d.res.benar} dari ${d.res.total}).`));
      else M.quiz(qHost, M.SPEC_Q, {
        mode: 'practice',
        onCheck: ok => nr.say(ok ? 'Analisis yang tepat! 👍' : 'Bandingkan lagi angka di stiker dengan tabel, komponen demi komponen.', ok ? 'bangga' : 'bingung', ok ? 'ok' : 'bad'),
        onFinish: res => {
          d.res = { benar: res.benar, total: res.total }; api.save();
          qHost.innerHTML = ''; qHost.appendChild(h('div', { class: 'feedback ok' }, `✅ Selesai! Benar ${res.benar} dari ${res.total}.`));
          M.badge('analis', '📋', 'Pembaca Spesifikasi');
          api.done();
        }
      });
    }
  });

  /* ---------- Level 6: Rakit PC Dev ---------- */
  M.VALUE_Q = [
    { id: 'v1', ind: 5, type: 'pg', stem: 'Mengapa pada brief aplikasi web, anggaran lebih baik dipakai untuk RAM daripada GPU terpisah?',
      options: [{ id: 'a', t: 'Karena editor kode dan banyak tab browser lebih banyak memakai RAM, sedangkan GPU terpisah hampir tidak terpakai' }, { id: 'b', t: 'Karena GPU tidak bisa dipasang di PC' }, { id: 'c', t: 'Karena RAM selalu lebih mahal' }, { id: 'd', t: 'Karena VS Code tidak bisa berjalan bila ada GPU' }], ans: 'a',
      exp: 'Value for money: belanjakan anggaran pada komponen yang benar-benar dipakai oleh proyek.' },
    { id: 'v2', ind: 4, type: 'pg', stem: 'Jika brief diganti menjadi <b>gim 3D dengan Unreal Engine 5</b>, komponen yang harus naik paling banyak adalah…',
      options: [{ id: 'a', t: 'GPU (VRAM besar) dan RAM 32 GB' }, { id: 'b', t: 'Keyboard dan mouse' }, { id: 'c', t: 'Hanya casing' }, { id: 'd', t: 'Tidak ada yang perlu diubah' }], ans: 'a',
      exp: 'Gim 3D sangat bergantung pada GPU dan membutuhkan RAM besar.' }
  ];
  M.screen({
    id: 'rakit', order: 60, icon: '🖥️', title: 'Rakit PC Dev', desc: 'Simulator rakit PC sesuai anggaran',
    render(root, api) {
      const d = api.data;
      d.st = d.st || {};
      const B = M.BRIEF.web;
      root.appendChild(M.head('Level 6 · Mencipta', 'Rakit PC Dev', 'Indikator 4–5: menyusun konfigurasi sesuai kebutuhan proyek dan anggaran.'));
      root.appendChild(h('div', { class: 'row' }, M.materiLink('proyek', 'Materi: jenis proyek'), M.materiLink('anggaran', 'Materi: value for money')));
      const nr = M.nara(root, 'Saatnya merakit! Pilih komponen, perhatikan total harga, lalu tekan <b>Nyalakan & uji rakitan</b>. Target terbaik: semua komponen <b>sesuai rekomendasi</b> tanpa melebihi anggaran.', 'senang');
      const check = () => { if (d.st.a && d.st.b) { api.done(); nr.say('Hebat! Kamu sudah bisa menyusun rekomendasi hardware yang tepat guna. 🖥️', 'bangga', 'ok'); } };

      const bHost = h('div');
      root.appendChild(M.card(B.ikon, 'Brief: ' + B.title,
        h('div', { class: 'q-stim', html: `${B.cerita}<br><b>Tools:</b> ${B.tools} · <b>Anggaran:</b> ${M.harga(B.budget)}` }),
        M.reqTable([B.req]), bHost));
      M.builder(bHost, B, {
        pick: d.st.a && d.st.a.pick,
        onPass: (r, pick) => {
          d.st.a = { pick, tepat: r.tepat, total: r.total }; api.save();
          if (r.tepat) M.badge('perakit', '🛠️', 'Perakit Tepat Guna');
          M.reveal(cB); check();
        }
      });

      const qHost = h('div');
      const cB = M.card('💬', 'Pertanggungjawabkan pilihanmu', qHost);
      if (!d.st.a) cB.classList.add('hidden');
      root.appendChild(cB);
      if (d.st.b) qHost.appendChild(h('div', { class: 'feedback ok' }, '✅ Sudah dikerjakan.'));
      else M.quiz(qHost, M.VALUE_Q, { mode: 'practice', onFinish: () => { d.st.b = true; api.save(); qHost.innerHTML = ''; qHost.appendChild(h('div', { class: 'feedback ok' }, '✅ Selesai!')); check(); } });
    }
  });
})(window.MPI);
