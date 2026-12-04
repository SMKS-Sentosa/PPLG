/* =========================================================
   Mode Guru: presentasi, rekap nilai kelas, kunci jawaban
   PIN bawaan: 1234 (ubah konstanta PIN di bawah bila perlu).
   PIN hanya penghalang ringan agar siswa tidak iseng membuka
   kunci jawaban, bukan pengamanan sungguhan.
   ========================================================= */
(function (M) {
  'use strict';
  const { h } = M;
  const PIN = '1234';
  const KEY = 'mpi-pplg-guru-v1';
  const root = document.getElementById('guru');
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const save = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* */ } };
  const G = load();

  const LEVELS = [
    ['beranda', '🏠', 'Beranda & tujuan'], ['kesiapan', '🔍', 'Cek kesiapan & tes awal'], ['pemantik', '🕵️', 'Detektif lag'],
    ['materi', '📘', 'Materi pembelajaran'], ['komponen', '🧩', 'Kenali komponen'], ['spesifikasi', '📋', 'Baca spesifikasi'],
    ['rakit', '🖥️', 'Rakit PC dev'], ['lkpd', '👥', 'LKPD kelompok'], ['evaluasi', '🏁', 'Evaluasi'], ['refleksi', '🌟', 'Refleksi & tindak lanjut']
  ];

  /* jawaban kunci dalam format yang dipakai mesin kuis */
  M.keyAnswer = function (q) {
    switch (q.type) {
      case 'pg': case 'pgk': return q.ans;
      case 'bs': return q.rows.map(r => r.ans);
      case 'jodoh': return q.rows.map(r => r.ans);
      case 'isian': return q.fields.map(f => String(f.ans).replace('.', ','));
      case 'tap': {
        const v = q.graph.view;
        for (let x = 1; x <= v.xmax; x++) for (let y = 1; y <= v.ymax; y++) if (q.region.every(k => M.sat(k, x, y))) return [x, y];
        return [0, 0];
      }
    }
    return null;
  };

  function gate() {
    if (sessionStorage.getItem('mpi-pplg-guru-ok') === '1') return app();
    const inp = h('input', { class: 'input', type: 'password', inputmode: 'numeric', maxlength: 8, 'aria-label': 'PIN guru', autocomplete: 'off' });
    const b = h('button', { class: 'btn btn-primary btn-block', style: { marginTop: '12px' } }, 'Masuk');
    const go = () => {
      if (inp.value === PIN) { try { sessionStorage.setItem('mpi-pplg-guru-ok', '1'); } catch (e) { /* */ } root.innerHTML = ''; app(); }
      else { M.mark(inp, false); M.toast('PIN salah'); }
    };
    b.onclick = go; inp.onkeydown = e => { if (e.key === 'Enter') go(); };
    root.appendChild(h('div', { class: 'pin-box card' }, h('div', { style: { fontSize: '3rem' } }, '🔐'), h('h2', null, 'Mode Guru'), h('p', { class: 'muted' }, 'Masukkan PIN guru.'), inp, b));
    inp.focus();
  }

  function app() {
    const tabs = [['present', '📽️ Presentasi'], ['rpp', '📑 Keselarasan KKTP'], ['rekap', '📊 Rekap Nilai'], ['kunci', '🔑 Kunci & Pembahasan'], ['panduan', '📖 Panduan']];
    const bar = h('div', { class: 'tabs', role: 'tablist' });
    const body = h('div');
    root.append(h('div', { class: 'scr-head' }, h('span', { class: 'kicker' }, 'Mode Guru'), h('h2', null, 'Panel Guru 👨‍🏫'),
      h('p', null, `${M.SEKOLAH.nama} · ${M.SEKOLAH.mapel} · Guru: ${M.SEKOLAH.guru}`)), bar, body);
    const show = id => {
      G.tab = id; save(G);
      bar.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.id === id));
      body.innerHTML = '';
      ({ present, rpp, rekap, kunci, panduan })[id](body);
    };
    tabs.forEach(([id, t]) => bar.appendChild(h('button', { 'data-id': id, role: 'tab', onclick: () => show(id) }, t)));
    show(G.tab || 'present');
  }

  /* ---------- presentasi ---------- */
  function present(host) {
    host.appendChild(M.card('📽️', 'Mode Presentasi (proyektor)',
      h('p', null, 'Membuka materi siswa dengan label MODE GURU, pilihan kasus LKPD, dan tombol ', h('b', null, 'A+'), ' (perbesar teks) di menu 🗺️.'),
      h('ol', { class: 'map' }, LEVELS.map(([id, ic, t], i) => h('li', null,
        h('a', { class: 'btn btn-ghost', style: { width: '100%', justifyContent: 'flex-start' }, href: `index.html?guru#${id}` },
          h('span', { class: 'ico' }, ic), `${i ? 'Level ' + i + ' · ' : ''}${t}`))))));
    host.appendChild(M.card('🕒', 'Saran alur 12 JP (3 pertemuan × 4 JP), mengikuti modul ajar',
      h('div', { class: 'scroll-x' }, h('table', { class: 'tbl tbl-left' },
        h('thead', null, h('tr', null, h('th', null, 'Pertemuan'), h('th', null, 'Kegiatan modul'), h('th', null, 'Level MPI'))),
        h('tbody', null, [
          ['1 · Mengenal komponen dan fungsi hardware', 'Pemantik, eksplorasi konsep, diskusi LKPD 1 identifikasi komponen, presentasi singkat', 'Beranda, Cek Kesiapan, Detektif Lag, Materi A–C, Kenali Komponen'],
          ['2 · Menganalisis kebutuhan spesifikasi', 'Studi kasus brief proyek (mobile, gim 2D, gim 3D), membandingkan minimum dan rekomendasi, riset harga', 'Materi D–G, Baca Spesifikasi, Rakit PC Dev, LKPD langkah 1–2'],
          ['3 · Menyusun dan mempresentasikan rekomendasi', 'Kerja proyek rekomendasi hardware, presentasi, penilaian antarteman, refleksi 3-2-1', 'LKPD langkah 3–5 (unduh PNG untuk presentasi), Evaluasi, Refleksi']
        ].map(r => h('tr', null, r.map(c => h('td', null, c)))))))));
  }

  /* ---------- kunci & pembahasan ---------- */
  function kunci(host) {
    const secs = [];
    const nav = h('div', { class: 'tabs no-print', style: { flexWrap: 'wrap' } });
    const sec = (id, title, ...kids) => { const s = h('section', { id: 'k-' + id, style: { scrollMarginTop: '80px' } }, h('h3', { style: { margin: '22px 0 10px' } }, title), ...kids); secs.push([title, s]); return s; };
    const quizKey = qs => {
      const box = h('div'), ans = {};
      qs.forEach(q => { ans[q.id] = M.keyAnswer(q); });
      M.quizReview(box, qs, ans);
      box.querySelectorAll('.q-meta .tag').forEach((t, i) => { t.className = 'tag'; t.textContent = qs[i].ind ? `Indikator ${qs[i].ind}` : 'Kunci'; });
      return box;
    };
    const card = (title, ...kids) => M.card(null, title, ...kids);
    const ol = arr => h('ol', null, arr.map(t => h('li', { html: t })));

    host.appendChild(h('div', { class: 'row no-print' },
      h('p', { class: 'muted', style: { margin: 0, flex: '1 1 260px' } }, 'Kunci jawaban dan pembahasan untuk semua soal dan aktivitas di MPI, diurutkan sesuai level.'),
      h('button', { class: 'btn btn-ghost btn-sm', onclick: () => window.print() }, '🖨️ Cetak / simpan PDF')));
    host.appendChild(nav);

    sec('l1', '🩺 Level 1 · Kuis Prasyarat', quizKey(M.DIAG));
    sec('pre', '📝 Level 1 · Tes Awal', quizKey(M.PRE));
    const tbl2 = (head, rows) => h('div', { class: 'scroll-x' }, h('table', { class: 'tbl tbl-left' },
      h('thead', null, h('tr', null, head.map(t => h('th', null, t)))), h('tbody', null, rows.map(r => h('tr', null, r.map(c => h('td', { html: c })))))));
    const nm = (k, t) => M.tierOf(k, t).n;
    const rakitKey = B => {
      const pick = Object.assign({}, B.rec, { psu: M.PSU_NEED[B.rec.gpu] });
      const r = M.cekRakitan(B, pick);
      return card(`${B.ikon} ${B.title}: contoh rakitan tepat guna`,
        tbl2(['Komponen', 'Minimum', 'Rekomendasi', 'Contoh pilihan'], ['cpu', 'ram', 'ssd', 'gpu', 'psu'].map(k => [M.OPSI_LBL[k], k === 'psu' ? '-' : nm(k, B.min[k]), k === 'psu' ? 'Cukup untuk GPU' : nm(k, B.rec[k]), nm(k, pick[k])])),
        h('p', { class: 'small', html: `Total contoh: <b>${M.harga(r.total)}</b> (anggaran ${M.harga(B.budget)}). Komponen kritis: <b>${M.PARTS[B.kritis].nama}</b>. ${B.alasan}` }),
        h('p', { class: 'small muted' }, 'Rakitan lain diterima bila semua komponen ≥ minimum, daya PSU cukup, dan total ≤ anggaran. Lencana "Perakit Tepat Guna" diberikan bila semua komponen tepat di tingkat rekomendasi.'));
    };
    sec('l2', '🕵️ Level 2 · Detektif Lag', card('Kasus Task Manager', tbl2(['Kasus', 'Penyebab', 'Pembahasan'], M.LAG.map(k => [k.judul, M.PARTS[k.ans].nama, k.exp]))),
      h('p', { class: 'small muted' }, 'Pertanyaan pemantik (pernah lag? prioritas komponen?) tidak dinilai; dipakai untuk membuka diskusi.'));
    sec('l3', '📘 Level 3 · Materi Pembelajaran',
      card('Cek pemahaman per subbab', tbl2(['Subbab', 'Jawaban', 'Alasan'], [
        ['A. Komponen', 'RAM', 'RAM adalah memori sementara (volatile).'],
        ['B. Membaca spesifikasi', '8 GB', '256 GB adalah SSD, 3200 MHz adalah kecepatan RAM.'],
        ['C. Pengaruh', 'CPU dengan lebih banyak inti', 'Build membebani CPU.'],
        ['D. Jenis proyek', 'Gim 3D dengan pencahayaan realistis', 'Grafis 3D dirender GPU.'],
        ['E. Minimum & rekomendasi', 'Memenuhi minimum, belum rekomendasi', '8 GB tepat di batas minimum.'],
        ['F. System requirement', 'Di bawah minimum', 'Unreal Engine 5 butuh RAM 16 GB dan GPU 8 GB VRAM.'],
        ['G. Value for money', 'Berlebihan (overkill)', 'Web tidak memanfaatkan GPU besar.']])),
      card('Permainan kelompokkan ke komponen', tbl2(['Komponen', 'Pernyataan'], M.KOMP.map(k => [k.t, M.PHRASES.filter(p => p.s === k.v).map(p => p.t).join('; ')]))));
    sec('l4', '🧩 Level 4 · Kenali Komponen', quizKey(M.KOMP_Q));
    sec('l5', '📋 Level 5 · Baca Spesifikasi', quizKey(M.SPEC_Q));
    sec('l6', '🖥️ Level 6 · Rakit PC Dev', rakitKey(M.BRIEF.web), quizKey(M.VALUE_Q));
    sec('l7', '👥 Level 7 · LKPD Kelompok', ...M.LKPD_ORDER.map((id, n) => {
      const B = M.BRIEF[id];
      const el = rakitKey(B);
      el.querySelector('h3').insertAdjacentHTML('beforeend', ` <span class="tag">Kelompok ${[n + 1, n + 4, n + 7].filter(x => x <= 8).join(', ')}</span>`);
      el.appendChild(h('p', { class: 'small muted' }, 'Langkah 1 dinilai otomatis (pilihan minimum & rekomendasi harus tepat). Langkah 2 dan 4 dinilai guru; nilai presentasi dengan rubrik di tab Keselarasan.'));
      return el;
    }));
    sec('l8', '🏁 Level 8 · Evaluasi', quizKey(M.POST));
    sec('l9', '🌟 Level 9 · Remedial & Pengayaan', h('p', { class: 'muted small' }, 'Remedial: siswa mendapat kartu komponen dan soal dari indikator yang belum tuntas.'), quizKey(M.REMED),
      h('p', { class: 'muted small' }, 'Pengayaan: simulasi Total Cost of Ownership (TCO) dan analisis kebutuhan untuk pengembangan AI.'), quizKey(M.PENG_Q));

    secs.forEach(([title, s]) => {
      nav.appendChild(h('button', { onclick: () => s.scrollIntoView({ behavior: 'smooth', block: 'start' }) }, title.split(' · ')[0] + ' ' + (title.split(' · ')[1] || '')));
      host.appendChild(s);
    });
  }

  /* ---------- keselarasan KKTP ---------- */
  function rpp(host) {
    const S = M.SEKOLAH;
    const tbl = (head, rows) => h('div', { class: 'scroll-x' }, h('table', { class: 'tbl rpp-tbl tbl-left' },
      h('thead', null, h('tr', null, head.map(t => h('th', null, t)))),
      h('tbody', null, rows.map(r => h('tr', null, r.map(c => h('td', { html: c })))))));
    host.appendChild(M.card('🏫', 'Identitas', tbl(['Komponen', 'Keterangan'], [
      ['Satuan pendidikan', `${S.nama} (${S.lokasi})`], ['Guru mata pelajaran', `<b>${S.guru}</b>`], ['Kepala sekolah', S.kepsek],
      ['Mata pelajaran', S.mapel], ['Kelas / Fase', `${S.kelas} / ${S.fase}`], ['Elemen', S.elemen], ['Materi', S.materi], ['Alokasi waktu', S.waktu], ['Model', S.model],
      ['Tujuan pembelajaran', S.tp.join('<br>')]])));
    host.appendChild(M.card('🎯', 'KKTP modul → indikator & aktivitas MPI', tbl(['KKTP (modul ajar)', 'Indikator MPI', 'Aktivitas', 'Soal evaluasi'], [
      ['1. ' + S.kktp[0], '1. ' + M.IND[1] + '<br>2. ' + M.IND[2], 'Detektif Lag; Materi A–C (papan komponen interaktif); Level 4 Kenali Komponen', 'Soal 1–4'],
      ['2. ' + S.kktp[1], '3. ' + M.IND[3] + '<br>4. ' + M.IND[4], 'Materi D–F; Level 5 Baca Spesifikasi; LKPD langkah 1–2', 'Soal 5–8'],
      ['3. ' + S.kktp[2], '5. ' + M.IND[5], 'Materi G; Level 6 Rakit PC Dev; LKPD langkah 3', 'Soal 9–10'],
      ['4. ' + S.kktp[3], '— (dinilai saat presentasi)', 'LKPD langkah 4–5: argumentasi dan laporan PNG untuk presentasi', 'Rubrik presentasi']])));
    host.appendChild(M.card('🧾', 'Rubrik evaluasi MPI (skala 1–4)', tbl(['Aspek', 'Indikator', 'Cara menghitung'], M.ASPEK.map(a => [a.nama, a.ind.join(', '), '% benar pada soal evaluasi indikator tersebut → 0–40% = 1, 41–60% = 2, 61–80% = 3, 81–100% = 4'])),
      h('p', { class: 'small', html: `Nilai akhir = persentase jawaban benar dari 10 soal evaluasi. <b>Tuntas bila nilai ≥ ${M.KKM}</b> (setara skor 3 "Baik"). Modul ajar tidak menetapkan angka ketuntasan, jadi ambang ini dapat diubah lewat konstanta <code>M.KKM</code> di js/data.js.` })));
    host.appendChild(M.card('🎤', 'Rubrik penilaian presentasi proyek (dari modul ajar)', tbl(['Aspek', 'Sangat Baik (4)', 'Baik (3)', 'Cukup (2)', 'Perlu Bimbingan (1)'], [
      ['Ketepatan analisis kebutuhan hardware', 'Sangat tepat dan mendalam sesuai jenis proyek', 'Tepat sesuai jenis proyek', 'Kurang tepat pada beberapa bagian', 'Tidak sesuai kebutuhan proyek'],
      ['Kelengkapan rekomendasi spesifikasi', 'Sangat lengkap (CPU, RAM, storage, GPU, estimasi biaya)', 'Lengkap, estimasi biaya kurang detail', 'Cukup lengkap, ada komponen terlewat', 'Tidak lengkap'],
      ['Kemampuan presentasi', 'Sangat komunikatif, percaya diri, menjawab pertanyaan dengan baik', 'Komunikatif dan cukup percaya diri', 'Kurang komunikatif', 'Belum mampu menyampaikan dengan jelas'],
      ['Kerja sama kelompok', 'Seluruh anggota berkontribusi aktif dan merata', 'Sebagian besar anggota berkontribusi', 'Kontribusi tidak merata', 'Didominasi satu/dua anggota']])));
    host.appendChild(M.card('🔁', 'Tindak lanjut', tbl(['Modul ajar', 'Di MPI'], [
      ['<b>Remedial</b>: pembelajaran ulang dengan media konkret (kartu komponen), lalu asesmen ulang', 'Level 9: kartu komponen interaktif, soal remedial per indikator yang belum tuntas, lalu evaluasi ulang'],
      ['<b>Pengayaan</b>: analisis spesifikasi untuk AI/rendering 3D lanjut dan simulasi TCO', 'Level 9: kalkulator TCO dua PC dan soal analisis kebutuhan pengembangan AI']])));
    host.appendChild(M.card('ℹ️', 'Catatan', h('ul', null,
      h('li', null, 'Harga komponen di simulator adalah harga ilustrasi; saat praktik, siswa melakukan riset harga daring sesuai modul.'),
      h('li', null, 'System requirement disederhanakan untuk belajar; minta siswa mengecek dokumentasi resmi versi terbaru.'),
      h('li', null, 'Sasaran: kelas X PPLG (Fase E), sesuai CP elemen Piranti dan Alat Bantu Pengembangan.'),
      h('li', null, 'Semua level terbuka; guru mengarahkan urutan Level 1–9 sesuai pertemuan.'))));
  }

  /* ---------- panduan ---------- */
  function panduan(host) {
    host.appendChild(M.card('📖', 'Panduan singkat guru', h('ol', null,
      h('li', null, 'Bagikan tautan materi kepada siswa. Setelah dibuka sekali, materi tetap bisa dipakai tanpa internet.'),
      h('li', null, 'Siswa mengisi identitas dan kelompok, lalu mengerjakan Level 1–9.'),
      h('li', null, 'Level 7 (LKPD) dikerjakan berkelompok: kelompok 1/4/7 aplikasi mobile, 2/5/8 gim 2D, 3/6 gim 3D. Hasilnya bisa diunduh sebagai gambar untuk presentasi pertemuan ke-3.'),
      h('li', null, 'Setelah Evaluasi, siswa mengirim kode hasil. Tempel di tab Rekap Nilai untuk melihat skor rubrik dan mengunduh CSV.'),
      h('li', null, 'Level 9 otomatis memberi remedial (nilai < 61) atau pengayaan (nilai ≥ 61).')),
      h('p', { class: 'small muted' }, 'PIN guru: ubah konstanta PIN di js/guru.js.')));
    const bReset = h('button', { class: 'btn btn-ghost' }, '🗑️ Hapus progres siswa di perangkat ini');
    bReset.onclick = () => { if (confirm('Hapus semua progres belajar yang tersimpan di perangkat ini?')) { M.store.clear(); M.toast('Progres dihapus'); } };
    host.appendChild(M.card('🧹', 'Perangkat bersama', h('p', { class: 'small' }, 'Jika satu perangkat dipakai bergantian, hapus progres sebelum siswa berikutnya memulai.'), bReset));
  }

  /* ---------- rekap ---------- */
  function rekap(host) {
    const ta = h('textarea', { class: 'input', placeholder: 'Tempel kode hasil siswa di sini (boleh banyak sekaligus, satu per baris)…', style: { minHeight: '140px', fontFamily: 'ui-monospace, monospace', fontSize: '.8rem' } });
    ta.value = G.codes || '';
    const out = h('div');
    const bProc = h('button', { class: 'btn btn-primary' }, '⚙️ Proses');
    const bCsv = h('button', { class: 'btn btn-accent' }, '⬇️ Unduh Excel (CSV)');
    const bClr = h('button', { class: 'btn btn-ghost' }, '🗑️ Kosongkan');
    host.appendChild(M.card('📥', 'Kumpulkan kode hasil siswa',
      h('p', { class: 'small muted' }, 'Siswa mendapat kode hasil setelah Evaluasi (Level 8) dan bisa mengirimnya lewat WhatsApp. Data hanya disimpan di perangkat ini.'),
      ta, h('div', { class: 'row', style: { marginTop: '10px' } }, bProc, bCsv, bClr)));
    host.appendChild(out);
    let rows = [];
    const st = r => r.post ? M.rubrik(Object.fromEntries(r.post.map((c, i) => [i + 1, { c, n: 2 }]))) : null;
    const parse = () => {
      const codes = (ta.value.match(/PPLG1\.[A-Za-z0-9+/=]+/g) || []);
      const seen = new Map(); let bad = 0;
      codes.forEach(c => {
        try { const o = M.decodeResult(c); const key = (o.n || '') + '|' + (o.k || ''); const old = seen.get(key); if (!old || old.t < o.t) seen.set(key, o); }
        catch (e) { bad++; }
      });
      rows = [...seen.values()].sort((a, b) => String(a.k).localeCompare(String(b.k)) || String(a.n).localeCompare(String(b.n)));
      G.codes = ta.value; save(G);
      render(bad);
    };
    const render = (bad) => {
      out.innerHTML = '';
      if (!rows.length) { out.appendChild(h('p', { class: 'muted center' }, 'Belum ada data.')); return; }
      const n = rows.length;
      const avg = f => { const v = rows.map(f).filter(x => x != null); return v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : null; };
      const aPre = avg(r => r.ps), aPost = avg(r => r.po);
      const tuntas = rows.filter(r => st(r) && st(r).tuntas).length;
      out.appendChild(M.card('📈', 'Ringkasan kelas',
        h('div', { class: 'row' },
          h('span', { class: 'tag' }, `👥 ${n} siswa`), h('span', { class: 'tag' }, `Rata-rata tes awal: ${aPre ?? '-'}`),
          h('span', { class: 'tag dp' }, `Rata-rata evaluasi: ${aPost ?? '-'}`),
          aPre != null && aPost != null ? h('span', { class: 'tag ' + (aPost >= aPre ? 'dp' : 'c2') }, `${aPost >= aPre ? '▲' : '▼'} ${Math.abs(aPost - aPre)} poin`) : null,
          h('span', { class: 'tag c1' }, `Tuntas (≥ 61): ${tuntas}/${n}`)),
        bad ? h('p', { class: 'small', style: { color: 'var(--bad)' } }, `⚠️ ${bad} kode tidak bisa dibaca.`) : null,
        h('h4', { style: { marginTop: '14px' } }, 'Capaian per indikator (rata-rata kelas)'),
        indClass()));
      function indClass() {
        const box = h('div', { class: 'ind-bars' });
        [1, 2, 3, 4, 5].forEach(i => {
          const a = avg(r => r.pre ? r.pre[i - 1] / 1 * 100 : null), b = avg(r => r.post ? r.post[i - 1] / 2 * 100 : null);
          const fa = h('div', { class: 'fill pre', style: { width: (a || 0) + '%' } }), fb = h('div', { class: 'fill post', style: { width: (b || 0) + '%' } });
          box.appendChild(h('div', { class: 'ind-bar' }, h('div', { class: 'top' }, h('span', null, `${i}. ${M.IND[i]}`), h('span', null, `${a ?? '-'}% → ${b ?? '-'}%`)), h('div', { class: 'track' }, fa, fb)));
        });
        box.appendChild(h('p', { class: 'small muted' }, 'Abu-abu = tes awal, hijau = evaluasi. Indikator dengan capaian terendah perlu penguatan ulang.'));
        return box;
      }
      const tbl = h('table', { class: 'rekap' },
        h('thead', null, h('tr', null, ['Nama', 'Kelas', 'Kel.', 'Prasyarat', 'Tes awal', 'Evaluasi', 'Naik', 'I1', 'I2', 'I3', 'I4', 'I5', 'Identifikasi', 'Analisis', 'Rekomendasi', 'Status'].map(t => h('th', null, t)))),
        h('tbody', null, rows.map(r => h('tr', null,
          h('td', null, r.n || '-'), h('td', null, r.k || '-'), h('td', null, r.g || '-'),
          h('td', null, r.d != null ? `${r.d}/4` : '-'), h('td', null, r.ps ?? '-'),
          h('td', { class: r.po == null ? '' : st(r).tuntas ? 'hi' : 'lo' }, r.po ?? '-'),
          h('td', null, r.ps != null && r.po != null ? (r.po - r.ps > 0 ? '+' : '') + (r.po - r.ps) : '-'),
          [0, 1, 2, 3, 4].map(i => h('td', { class: r.post && r.post[i] < 1 ? 'lo' : '' }, r.post ? `${r.post[i]}/2` : '-')),
          (st(r) ? st(r).aspek.map(a => h('td', { class: a.skor >= 3 ? '' : 'lo' }, String(a.skor))) : [h('td', null, '-'), h('td', null, '-'), h('td', null, '-')]),
          h('td', null, !st(r) ? '-' : st(r).tuntas ? '✅ Tuntas' : '🔁 Remedial')))));
      out.appendChild(M.card('📋', 'Daftar nilai', h('div', { class: 'scroll-x' }, tbl)));
    };
    bProc.onclick = parse;
    if (M.cloudRekap) M.cloudRekap(host, out, ta, parse);
    bClr.onclick = () => { if (confirm('Hapus semua kode yang tersimpan di perangkat ini?')) { ta.value = ''; parse(); } };
    bCsv.onclick = () => {
      if (!rows.length) { M.toast('Proses kode terlebih dahulu'); return; }
      const head = ['Nama', 'Kelas', 'Kelompok', 'Prasyarat (dari 4)', 'Tes Awal', 'Evaluasi', 'Kenaikan', 'I1 Komponen', 'I2 Pengaruh', 'I3 System requirement', 'I4 Jenis proyek', 'I5 Rekomendasi', 'Skor Identifikasi', 'Skor Analisis', 'Skor Rekomendasi', 'Status', 'Waktu'];
      const esc = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
      const lines = [head.map(esc).join(';')].concat(rows.map(r => [
        r.n, r.k, r.g, r.d, r.ps, r.po, r.ps != null && r.po != null ? r.po - r.ps : '',
        ...(r.post ? r.post.map(v => v + '/2') : ['', '', '', '', '']),
        ...(st(r) ? st(r).aspek.map(a => a.skor) : ['', '', '']), !st(r) ? '' : st(r).tuntas ? 'Tuntas' : 'Remedial', new Date(r.t).toLocaleString('id-ID')
      ].map(esc).join(';')));
      const blob = new Blob(['﻿' + 'sep=;\n' + lines.join('\n')], { type: 'text/csv;charset=utf-8' });
      const a = h('a', { href: URL.createObjectURL(blob), download: 'rekap-nilai-spesifikasi-hardware.csv' });
      document.body.appendChild(a); a.click(); a.remove();
    };
    if (G.codes) parse();
  }


  gate();
})(window.MPI);
