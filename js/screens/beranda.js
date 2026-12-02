/* Level 0 — Beranda */
(function (M) {
  'use strict';
  const { h } = M;

  M.screen({
    id: 'beranda', order: 0, icon: '🏠', title: 'Beranda', desc: 'Identitas & tujuan belajar',
    render(root, api) {
      const S = M.state;
      // ---------- hero: papan sirkuit yang menyala ----------
      const mbHost = h('div', { class: 'hero-board', 'aria-hidden': 'true' });
      root.appendChild(h('div', { class: 'hero' },
        h('div', null,
          h('div', { class: 'school' }, h('img', { src: 'icons/logo.png', alt: 'Logo SMKS Sentosa', width: 64, height: 64 }),
            h('div', null, h('b', null, M.SEKOLAH.nama), h('span', null, 'Guru: ' + M.SEKOLAH.guru), h('span', null, M.SEKOLAH.mapel + ' · ' + M.SEKOLAH.kelas))),
          h('span', { class: 'tag' }, '⚙️ PPLG · TP 4.1'),
          h('h1', { html: 'Spesifikasi <span>Hardware</span> untuk Developer' }),
          h('p', { class: 'sub' }, 'Kenali komponen komputer, baca system requirement, lalu rakit PC yang tepat untuk proyek software dan gim.'),
          h('div', { class: 'row small muted' }, h('span', null, '⏱️ 12 JP (3 pertemuan)'), h('span', null, '🛠️ PjBL + PBL'))),
        mbHost));
      M.mobo(mbHost).boot();
      root.appendChild(h('div', { class: 'stats' },
        [['🧩', '7', 'komponen'], ['🧭', '9', 'level belajar'], ['⏱️', '12', 'JP'], ['🖥️', '4', 'studi kasus']]
          .map(([i, n, t]) => h('div', { class: 'stat' }, h('span', { class: 'si' }, i), h('b', null, n), h('small', null, t)))));

      const nr = M.nara(root, S.profile
        ? `Halo lagi, <b>${S.profile.nama}</b>! Siap melanjutkan misi?`
        : 'Selamat datang, calon developer! Sebelum membuat software atau gim, kita harus tahu <b>komputer seperti apa</b> yang dibutuhkan. Isi identitasmu dulu ya!', 'senang');

      const p = S.profile || {};
      const nama = h('input', { class: 'input', id: 'fNama', autocomplete: 'name', placeholder: 'Nama lengkap', value: p.nama || '' });
      const kelas = h('input', { class: 'input', id: 'fKelas', placeholder: 'Contoh: XI PPLG 1', value: p.kelas || '' });
      const kel = h('select', { class: 'input', id: 'fKel' }, Array.from({ length: 8 }, (_, i) => h('option', { value: i + 1, selected: String(p.kelompok) === String(i + 1) ? true : null }, 'Kelompok ' + (i + 1))));
      const btn = h('button', { class: 'btn btn-primary btn-block' }, S.profile ? '💾 Simpan & lanjut' : '▶ Mulai belajar');
      root.appendChild(M.card('👤', 'Identitas Siswa',
        h('label', { class: 'f' }, h('span', null, 'Nama'), nama),
        h('div', { class: 'row', style: { alignItems: 'flex-start' } },
          h('label', { class: 'f', style: { flex: '1 1 160px' } }, h('span', null, 'Kelas'), kelas),
          h('label', { class: 'f', style: { flex: '1 1 140px' } }, h('span', null, 'Kelompok'), kel)), btn));
      btn.onclick = () => {
        const n = nama.value.trim(), k = kelas.value.trim();
        if (n.length < 2) { M.mark(nama, false); nama.focus(); nr.say('Namamu belum diisi.', 'bingung', 'bad'); return; }
        if (k.length < 2) { M.mark(kelas, false); kelas.focus(); nr.say('Kelasnya juga diisi ya, misalnya <b>XI PPLG 1</b>.', 'bingung', 'bad'); return; }
        S.profile = { nama: n, kelas: k, kelompok: Number(kel.value) };
        M.mark(nama, true); M.mark(kelas, true);
        nr.say(`Senang berkenalan, <b>${n}</b>! Tekan <b>Lanjut →</b> untuk memulai.`, 'bangga', 'ok');
        api.done('🎉 Selamat datang, ' + n + '!');
      };

      const goals = [
        ['🧠', 'Mengidentifikasi <b>komponen hardware</b> (CPU, RAM, penyimpanan, GPU, motherboard, PSU, pendingin) dan fungsinya.'],
        ['📊', 'Menjelaskan <b>pengaruh</b> setiap komponen terhadap kinerja software dan gim.'],
        ['📋', 'Membaca <b>system requirement</b>: spesifikasi minimum dan rekomendasi.'],
        ['🎮', 'Menganalisis kebutuhan hardware sesuai <b>jenis proyek</b>: web, mobile, gim 2D, gim 3D.'],
        ['🛒', 'Menyusun <b>rekomendasi rakitan PC</b> yang sesuai kebutuhan dan anggaran.']
      ];

      root.appendChild(M.card('🎯', 'Setelah belajar, kamu bisa…',
        h('ul', { class: 'goal-list' }, goals.map((g2, i) => h('li', { style: { animationDelay: (i * 80) + 'ms' } }, h('b', null, g2[0]), h('span', { html: g2[1] }))))));
      const META = M.LEVEL_META || {};
      root.appendChild(M.card('🗺️', 'Peta Perjalanan Belajar',
        h('div', { class: 'map-grid' }, M.screens.filter(s => s.id !== 'beranda').map((s, i) => {
          const m = META[s.id] || {};
          const b = h('button', { type: 'button', class: 'mg' + (S.done[s.id] ? ' done' : ''), onclick: () => M.goId(s.id) },
            h('span', { class: 'mg-ico' }, s.icon), h('small', null, 'Level ' + (i + 1) + (m.min ? ' · ' + m.min + ' mnt' : '')),
            h('b', null, s.title), h('span', { class: 'mg-desc' }, s.desc || ''), S.done[s.id] ? h('span', { class: 'mg-ok' }, '✓') : null);
          if (m.hue) b.style.setProperty('--hue', m.hue);
          return b;
        }))));
    }
  });
})(window.MPI);
