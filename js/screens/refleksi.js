/* Level 9 — Refleksi 3-2-1 & Tindak Lanjut (remedial / pengayaan TCO) + rangkuman */
(function (M) {
  'use strict';
  const { h } = M;

  M.PENG_Q = [
    { id: 't1', ind: 5, type: 'isian', stem: 'Berapa energi listrik yang dipakai <b>PC A</b> selama 3 tahun?', fields: [{ pre: '', ans: 2160, post: 'kWh' }],
      exp: '0,3 kW × 8 jam × 300 hari × 3 tahun = <b>2.160 kWh</b>.' },
    { id: 't2', ind: 5, type: 'pg', stem: 'Setelah 3 tahun, PC mana yang <b>total biayanya (TCO)</b> lebih rendah?',
      options: [{ id: 'a', t: 'PC B (Rp11.620.000), walaupun harga belinya lebih mahal' }, { id: 'b', t: 'PC A (Rp12.240.000), karena harga belinya lebih murah' }, { id: 'c', t: 'Keduanya sama' }], ans: 'a', noShuffle: true,
      exp: 'PC A: 9.000.000 + 2.160 kWh × 1.500 = 12.240.000. PC B: 10.000.000 + 1.080 kWh × 1.500 = 11.620.000. Harga beli murah belum tentu paling hemat.' },
    { id: 't3', ind: 4, type: 'pgk', stem: 'Tim ingin melatih model <b>kecerdasan buatan (AI)</b> pengenal gambar. Pilih <b>semua</b> komponen yang perlu diprioritaskan.',
      options: [{ id: 'a', t: 'GPU dengan VRAM besar' }, { id: 'b', t: 'RAM besar (32 GB atau lebih)' }, { id: 'c', t: 'SSD cepat untuk dataset' }, { id: 'd', t: 'Casing dengan lampu RGB' }],
      ans: ['a', 'b', 'c'], exp: 'Pelatihan AI berjalan paralel di GPU, dataset besar butuh RAM dan SSD cepat. Lampu RGB tidak berpengaruh.' }
  ];

  function tcoCalc() {
    const T = M.TCO;
    const out = h('div');
    const inp = (v, lbl) => h('input', { class: 'num-in', inputmode: 'decimal', value: v, 'aria-label': lbl });
    const f = { tarif: inp(T.tarif, 'Tarif listrik'), jam: inp(T.jam, 'Jam per hari'), hari: inp(T.hari, 'Hari per tahun'), tahun: inp(T.tahun, 'Tahun') };
    const calc = () => {
      const g = k => M.num(f[k].value) || 0;
      const row = P => { const kwh = P.watt / 1000 * g('jam') * g('hari') * g('tahun'); const listrik = kwh * g('tarif'); return [P.nama, M.harga(P.harga / 1e6), P.watt + ' W', Math.round(kwh).toLocaleString('id-ID') + ' kWh', M.harga(listrik / 1e6), '<b>' + M.harga((P.harga + listrik) / 1e6) + '</b>']; };
      out.innerHTML = '';
      out.appendChild(h('div', { class: 'scroll-x' }, h('table', { class: 'tbl' }, h('thead', null, h('tr', null, ['PC', 'Harga beli', 'Daya rata-rata', 'Energi', 'Biaya listrik', 'TCO'].map(t => h('th', null, t)))),
        h('tbody', null, [row(T.A), row(T.B)].map(r => h('tr', null, r.map(c => h('td', { html: c }))))))));
    };
    Object.values(f).forEach(x => x.addEventListener('input', calc));
    calc();
    return h('div', null,
      h('div', { class: 'row small' }, h('label', null, 'Tarif (Rp/kWh) ', f.tarif), h('label', null, 'Jam/hari ', f.jam), h('label', null, 'Hari/tahun ', f.hari), h('label', null, 'Tahun ', f.tahun)), out,
      h('p', { class: 'small muted' }, 'TCO = harga beli + biaya listrik selama dipakai. Tarif dan daya di sini adalah contoh; coba ubah angkanya.'));
  }

  function pengayaan(host, d, nr) {
    const qHost = h('div');
    host.appendChild(M.card('🚀', 'Pengayaan: Total Cost of Ownership (TCO)',
      h('p', { html: 'Sekolah ingin membeli PC untuk lab. <b>PC A</b> lebih murah tetapi boros listrik, <b>PC B</b> lebih mahal tetapi hemat listrik. Mana yang lebih hemat dalam 3 tahun?' }),
      tcoCalc(), h('h4', { style: { marginTop: '14px' } }, 'Analisis'), qHost));
    if (d.peng) qHost.appendChild(h('div', { class: 'feedback ok' }, `✅ Sudah dikerjakan (benar ${d.peng.benar} dari ${d.peng.total}).`));
    else M.quiz(qHost, M.PENG_Q, {
      mode: 'practice',
      onFinish: res => {
        d.peng = { benar: res.benar, total: res.total }; M.save();
        qHost.innerHTML = ''; qHost.appendChild(h('div', { class: 'feedback ok' }, `✅ Pengayaan selesai: benar ${res.benar} dari ${res.total}.`));
        if (res.benar === res.total) M.badge('tco', '🚀', 'Analis Biaya');
        nr.say('Hebat! Kamu bisa menimbang biaya jangka panjang, bukan hanya harga beli. 🚀', 'bangga', 'ok');
      }
    });
  }

  function rangkuman() {
    const c = M.card('📒', 'Rangkuman Materi',
      h('ol', { class: 'goal-list', style: { listStyle: 'none' } }, [
        ['🧠', '<b>Komponen utama</b>: CPU (memproses), RAM (memori sementara), penyimpanan (permanen), GPU (grafis), motherboard (penghubung), PSU (daya), pendingin (suhu).'],
        ['📊', '<b>Bottleneck</b> adalah komponen yang paling membatasi kinerja untuk pekerjaan tertentu.'],
        ['📋', '<b>Minimum</b> = agar software dapat berjalan; <b>rekomendasi</b> = agar berjalan lancar. Developer sebaiknya menargetkan rekomendasi.'],
        ['🎮', '<b>Jenis proyek menentukan prioritas</b>: web/mobile → RAM & SSD; gim 3D → GPU, RAM besar, CPU banyak inti.'],
        ['🛒', '<b>Value for money</b>: belanjakan anggaran pada komponen kritis, hindari komponen berlebihan, jangan berhemat pada PSU.']
      ].map(([e, t]) => h('li', null, h('b', null, e), h('span', { html: t })))));
    c.id = 'rangkuman';
    return c;
  }

  M.screen({
    id: 'refleksi', order: 90, icon: '🌟', title: 'Refleksi & Tindak Lanjut', desc: 'Refleksi 3-2-1, remedial/pengayaan, rangkuman',
    render(root, api) {
      const d = api.data;
      const ev = (M.state.data.evaluasi || {}).post;
      root.appendChild(M.head('Level 9 · Penutup', 'Refleksi & Tindak Lanjut', 'Renungkan proses belajarmu dengan teknik 3-2-1, lalu lanjutkan ke jalur yang sesuai.'));
      const nr = M.nara(root, `Hampir selesai, ${M.state.profile ? M.state.profile.nama.split(' ')[0] : 'teman'}! Bagaimana perasaanmu belajar hari ini?`, 'senang');
      const moods = [['senang', '😀', 'Paham & senang'], ['oke', '🙂', 'Cukup paham'], ['bingung', '😕', 'Masih bingung'], ['sulit', '😣', 'Sulit sekali']];
      const mWrap = h('div', { class: 'choices cols-2' }, moods.map(([v, e, t]) => {
        const b = h('button', { class: 'choice center' + (d.mood === v ? ' sel' : '') }, h('span', { class: 'emo' }, e), t);
        b.onclick = () => { d.mood = v; mWrap.querySelectorAll('.choice').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); };
        return b;
      }));
      const ta = (v, ph) => { const t = h('textarea', { class: 'input', placeholder: ph }); t.value = v || ''; return t; };
      const t3 = ta(d.r3, '1) …\n2) …\n3) …'), t2 = ta(d.r2, '1) …\n2) …'), t1 = ta(d.r1, 'Contoh: Bagaimana cara memilih GPU untuk gim VR?');
      const tAp = ta(d.apply, 'Contoh: Saat membuat proyek gim, aku akan mengecek system requirement engine-nya dulu sebelum membeli laptop.');
      const bSave = h('button', { class: 'btn btn-primary' }, '💾 Simpan refleksi');
      const cRef = M.card('💭', 'Refleksi 3-2-1', h('p', null, h('b', null, 'Bagaimana perasaanmu setelah belajar?')), mWrap,
        h('label', { class: 'f', style: { marginTop: '12px' } }, h('span', null, '3️⃣ Tiga hal yang kamu pelajari'), t3),
        h('label', { class: 'f' }, h('span', null, '2️⃣ Dua hal yang masih membingungkan'), t2),
        h('label', { class: 'f' }, h('span', null, '1️⃣ Satu pertanyaan yang ingin kamu ajukan'), t1),
        h('label', { class: 'f' }, h('span', null, 'Bagaimana kamu akan menerapkannya dalam proyek software/gim-mu?'), tAp), bSave);
      root.appendChild(cRef);
      const follow = h('div');
      root.appendChild(follow);
      bSave.onclick = () => {
        if (!d.mood) { M.toast('Pilih perasaanmu dulu ya'); return; }
        if (t3.value.trim().length < 15) { M.toast('Tuliskan tiga hal yang kamu pelajari'); return; }
        Object.assign(d, { r3: t3.value.trim(), r2: t2.value.trim(), r1: t1.value.trim(), apply: tAp.value.trim() }); api.save();
        M.feedback(cRef, true, '✅ Refleksi tersimpan. Terima kasih sudah jujur!');
        api.done('🌟 Refleksi tersimpan!');
        buildFollow(true);
      };

      function buildFollow(scroll) {
        follow.innerHTML = '';
        if (!ev) {
          follow.appendChild(M.card('ℹ️', 'Tindak lanjut', h('p', null, 'Kerjakan dulu Evaluasi (Level 8) untuk membuka jalur remedial atau pengayaan.'),
            h('button', { class: 'btn btn-primary', onclick: () => M.goId('evaluasi') }, '🏁 Ke Evaluasi')));
        } else if (!M.rubrik(ev.byInd).tuntas) {
          const weak = [1, 2, 3, 4, 5].filter(i => ev.byInd[i] && ev.byInd[i].c < ev.byInd[i].n);
          const qs = M.REMED.filter(q => weak.includes(q.ind));
          const box = h('div'), kartu = h('div');
          follow.appendChild(M.card('🔁', 'Jalur Remedial',
            h('p', { html: `Nilai evaluasimu <b>${ev.score}</b> (minimal ${M.KKM}). Kita ulang dengan cara yang lebih konkret:` }),
            h('div', { class: 'row', style: { marginBottom: '10px' } }, weak.map(i => h('span', { class: 'tag c2' }, `${i}. ${M.IND[i]}`)))));
          follow.appendChild(M.card('🃏', 'Kartu komponen', h('p', { class: 'small muted' }, 'Ketuk setiap komponen dan baca kartunya sebelum mengerjakan soal latihan.'), kartu));
          M.mobo(kartu, { interactive: true });
          follow.appendChild(M.card('✏️', 'Latihan remedial', box));
          M.quiz(box, qs.length ? qs : M.REMED, {
            mode: 'practice',
            onCheck: ok => nr.say(ok ? 'Bagus! 👍' : 'Baca pembahasannya pelan-pelan ya.', ok ? 'bangga' : 'bingung', ok ? 'ok' : 'bad'),
            onFinish: res => {
              d.remed = { score: res.score, t: Date.now() }; api.save();
              box.innerHTML = '';
              box.appendChild(h('div', { class: 'feedback ' + (res.score >= 70 ? 'ok' : 'info') },
                h('p', { html: `Latihan remedial selesai: benar <b>${res.benar}/${res.total}</b>.` }),
                h('p', null, 'Sudah siap? Kamu bisa mengulang evaluasi untuk memperbaiki nilai.'),
                h('button', { class: 'btn btn-primary', onclick: () => { const e = M.state.data.evaluasi; e.prev = e.post; delete e.post; M.save(); M.goId('evaluasi'); } }, '🔄 Ulangi Evaluasi')));
            }
          });
        } else pengayaan(follow, d, nr);
        follow.appendChild(rangkuman());
        const bd = M.state.badges || {};
        const ALL = [['detektif', '🕵️', 'Detektif Lag'], ['papan', '🟩', 'Kenal Komponen'], ['fondasi', '🧩', 'Paham Komponen'], ['analis', '📋', 'Pembaca Spesifikasi'], ['perakit', '🛠️', 'Perakit Tepat Guna'], ['tim', '👥', 'Tim Kompak'], ['tuntas', '🏅', 'Analis Hardware'], ['tco', '🚀', 'Analis Biaya']];
        follow.appendChild(M.card('🏆', 'Koleksi Lencana', h('div', { class: 'badges' }, ALL.map(([id, ic, n]) => h('div', { class: 'bdg' + (bd[id] ? '' : ' off') }, h('div', { class: 'medal' }, ic), n)))));
        if (ev) follow.appendChild(M.card('📨', 'Kode Hasil (terbaru)', M.resultCode()));
        follow.appendChild(h('section', { class: 'card center' }, h('div', { style: { fontSize: '3rem' } }, '🖥️'),
          h('h3', { style: { justifyContent: 'center' } }, 'Selesai. Terima kasih!'),
          h('p', { class: 'muted' }, 'Tindak lanjut: hasil analisis ini menjadi bekal untuk TP 4.2, yaitu mengoperasikan sistem operasi untuk kebutuhan pengembangan perangkat lunak.')));
        if (scroll) setTimeout(() => follow.scrollIntoView({ behavior: M.reduce() ? 'auto' : 'smooth' }), 300);
      }
      if (d.mood && d.r3) buildFollow(false);
    }
  });
})(window.MPI);
