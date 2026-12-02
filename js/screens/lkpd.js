/* Level 7 — LKPD Digital Kelompok: analisis kebutuhan & rekomendasi hardware (+ ekspor PNG)
   Mengikuti LKPD 1 (identifikasi komponen) dan LKPD 2 (analisis studi kasus) pada modul ajar. */
(function (M) {
  'use strict';
  const { h } = M;
  const ORDER = ['mobile', 'gim2d', 'gim3d'];
  M.LKPD_ORDER = ORDER;
  const KS = ['cpu', 'ram', 'ssd', 'gpu'];
  const nm = (k, t) => M.tierOf(k, t).n;
  const esc = t => String(t || '').replace(/&/g, '&amp;').replace(/</g, '&lt;');

  async function toPNG(B, d) {
    const W = 1080, P = 56, cv = document.createElement('canvas'), ctx = cv.getContext('2d');
    const font = (w, s, mono) => `${w} ${s}px ${mono ? '"Chakra Petch", ui-monospace, monospace' : '"IBM Plex Sans", system-ui, sans-serif'}`;
    const p = M.state.profile || {};
    const L = [];
    const add = (t, s = 26, w = 500, c = '#0B2E22', gap = 10, mono) => L.push({ t, s, w, c, gap, mono });
    add('SMKS SENTOSA · LKPD PIRANTI DAN ALAT BANTU PPLG', 24, 700, '#B45309', 6, true);
    add(B.title, 44, 700, '#0B2E22', 8, true);
    add(`Kelompok ${p.kelompok || '-'} · ${p.kelas || '-'} · dikirim oleh ${p.nama || '-'}`, 24, 600, '#475569', 4);
    add(`Guru: ${M.SEKOLAH.guru} · Tools: ${B.tools}`, 22, 600, '#475569', 22);
    add('1. Spesifikasi minimum & rekomendasi', 30, 700, '#0B2E22', 6, true);
    KS.forEach(k => add(`${M.OPSI_LBL[k]}: minimum ${nm(k, d.min[k])} · rekomendasi ${nm(k, d.rec[k])}`, 24)); L[L.length - 1].gap = 18;
    add('2. Komponen paling kritis', 30, 700, '#0B2E22', 6, true); add(`${M.PARTS[d.kritis].nama}: ${d.alasan}`, 26, 500, '#0B2E22', 18);
    add('3. Rekomendasi konfigurasi', 30, 700, '#0B2E22', 6, true);
    ['cpu', 'ram', 'ssd', 'gpu', 'psu'].forEach(k => add(`${M.OPSI_LBL[k]}: ${nm(k, d.pick[k])} (${M.harga(M.tierOf(k, d.pick[k]).h)})`, 24));
    add(`${M.BASE.t}: ${M.harga(M.BASE.harga)}`, 24);
    add(`Estimasi anggaran: ${M.harga(d.total)} dari ${M.harga(B.budget)}`, 26, 700, '#047857', 18);
    add('4. Argumentasi untuk presentasi', 30, 700, '#0B2E22', 6, true); add(d.argumen || '-', 26, 500, '#0B2E22', 18);
    const wrap = (t, s, w, mono) => {
      ctx.font = font(w, s, mono);
      const words = String(t).split(' '), out = []; let cur = '';
      words.forEach(wd => { const tt = cur ? cur + ' ' + wd : wd; if (ctx.measureText(tt).width > W - 2 * P && cur) { out.push(cur); cur = wd; } else cur = tt; });
      if (cur) out.push(cur);
      return out;
    };
    const H = P * 2 + 40 + L.reduce((s, l) => s + wrap(l.t, l.s, l.w, l.mono).length * l.s * 1.4 + l.gap, 0);
    cv.width = W; cv.height = Math.ceil(H);
    ctx.fillStyle = '#F7FAF8'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#0F3D2E'; ctx.fillRect(0, 0, W, 18);
    ctx.fillStyle = '#E3B341'; for (let x = 20; x < W; x += 34) ctx.fillRect(x, 18, 14, 6);
    let y = P;
    L.forEach(l => { ctx.font = font(l.w, l.s, l.mono); ctx.fillStyle = l.c; ctx.textBaseline = 'top'; wrap(l.t, l.s, l.w, l.mono).forEach(t => { ctx.fillText(t, P, y); y += l.s * 1.4; }); y += l.gap; });
    ctx.font = font(500, 20, true); ctx.fillStyle = '#94A3B8';
    ctx.fillText('MPI Spesifikasi Hardware · SMKS Sentosa · ' + new Date().toLocaleDateString('id-ID'), P, H - P);
    return new Promise(r => cv.toBlob(r, 'image/png'));
  }

  M.screen({
    id: 'lkpd', order: 70, icon: '👥', title: 'LKPD Kelompok', desc: 'Studi kasus & rekomendasi hardware',
    render(root, api) {
      const d = api.data;
      const kel = (M.state.profile && M.state.profile.kelompok) || 1;
      d.caseId = d.caseId || ORDER[(kel - 1) % ORDER.length];
      const B = M.BRIEF[d.caseId];
      d.stage = d.stage || 0;
      root.appendChild(M.head('Level 7 · Kerja Proyek', `LKPD Kelompok ${kel}`, 'Analisis kebutuhan hardware sebuah proyek, lalu susun rekomendasi konfigurasi dan anggarannya.'));
      const nr = M.nara(root, `Kelompokmu mendapat studi kasus <b>${B.title}</b> ${B.ikon}. Satu perangkat menjadi juru tulis, anggota lain meriset dan berdiskusi.`, 'senang');
      if (M.guru) {
        const sel = h('select', { class: 'input' }, ORDER.map(id => h('option', { value: id, selected: id === d.caseId ? true : null }, M.BRIEF[id].title)));
        sel.onchange = () => { M.state.data.lkpd = { caseId: sel.value }; M.save(); M.goId('lkpd'); };
        root.appendChild(h('div', { class: 'card soft' }, h('b', null, '👨‍🏫 Guru: ganti studi kasus'), sel));
      }
      root.appendChild(h('section', { class: 'card' }, h('h3', null, h('span', { class: 'num' }, B.ikon), 'Brief proyek'),
        h('div', { class: 'q-stim', html: `${B.cerita}<br><b>Tools / game engine:</b> ${B.tools}<br><b>Anggaran:</b> ${M.harga(B.budget)}` }),
        M.reqTable([B.req]), h('p', { class: 'small muted' }, M.REQ_NOTE)));
      const cards = [];
      const unlock = n => { if (n > d.stage) { d.stage = n; api.save(); } if (cards[n]) M.reveal(cards[n]); };
      const saveBtn = (label, fn) => { const b = h('button', { class: 'btn btn-primary' }, label); b.onclick = fn; return b; };

      /* 1. minimum & rekomendasi (LKPD 2 modul) */
      const sel = (k, which) => {
        const s = h('select', { class: 'input' }, h('option', { value: '' }, '— pilih —'), M.OPSI[k].map(o => h('option', { value: o.t }, o.n)));
        if (d[which] && d[which][k] != null) s.value = d[which][k];
        return s;
      };
      const S = { min: {}, rec: {} };
      const rows = KS.map(k => { S.min[k] = sel(k, 'min'); S.rec[k] = sel(k, 'rec'); return h('tr', null, h('td', null, M.OPSI_LBL[k]), h('td', null, S.min[k]), h('td', null, S.rec[k])); });
      const fb1 = h('div');
      cards.push(M.card(1, 'Terjemahkan system requirement ke pilihan komponen',
        h('p', { class: 'small', html: 'Untuk setiap komponen, pilih <b>opsi terendah</b> yang masih memenuhi kolom minimum dan kolom rekomendasi pada tabel di atas.' }),
        h('div', { class: 'scroll-x' }, h('table', { class: 'tbl tbl-left lk-tbl' }, h('thead', null, h('tr', null, h('th', null, 'Komponen'), h('th', null, 'Minimum'), h('th', null, 'Rekomendasi'))), h('tbody', null, rows))),
        h('div', { class: 'row', style: { marginTop: '10px' } }, saveBtn('Periksa ✓', () => {
          let salah = 0;
          ['min', 'rec'].forEach(w => KS.forEach(k => {
            const v = S[w][k].value, ok = v !== '' && +v === B[w][k];
            S[w][k].classList.remove('ok', 'bad'); S[w][k].classList.add(ok ? 'ok' : 'bad'); if (!ok) salah++;
          }));
          if (salah) { M.feedback(fb1, false, `Masih ada <b>${salah}</b> pilihan yang belum tepat (ditandai merah). Baca lagi tabel system requirement; pilih opsi <b>terendah</b> yang masih memenuhi.`); return; }
          d.min = Object.assign({}, B.min); d.rec = Object.assign({}, B.rec); api.save();
          M.feedback(fb1, true, '✅ Tepat! Kalian sudah bisa membaca system requirement dan menerjemahkannya ke komponen.');
          unlock(1);
        })), fb1));

      /* 2. komponen kritis (LKPD 1 modul) */
      const crit = h('div', { class: 'choices cols-2' });
      KS.forEach(k => {
        const b = h('button', { type: 'button', class: 'choice center' + (d.kritis === k ? ' sel' : '') }, M.PARTS[k].ikon + ' ' + M.PARTS[k].nama);
        b.onclick = () => { d.kritisPick = k; crit.querySelectorAll('.choice').forEach(x => x.classList.remove('sel', 'ok', 'bad')); b.classList.add('sel'); };
        crit.appendChild(b);
      });
      const ta2 = h('textarea', { class: 'input', placeholder: 'Mengapa komponen ini paling kritis untuk proyek kalian? Sebutkan pengaruhnya terhadap kinerja.' });
      ta2.value = d.alasan || '';
      const fb2 = h('div');
      cards.push(M.card(2, 'Komponen paling kritis dan alasannya', crit, ta2, h('div', { class: 'row', style: { marginTop: '10px' } }, saveBtn('Simpan ✓', () => {
        const k = d.kritisPick || d.kritis;
        if (!k) { M.toast('Pilih satu komponen dulu'); return; }
        if (ta2.value.trim().length < 30) { M.toast('Tuliskan alasan minimal satu kalimat'); return; }
        d.kritis = k; d.alasan = ta2.value.trim(); api.save();
        M.feedback(fb2, k === B.kritis, (k === B.kritis ? '✅ Sejalan dengan analisis guru. ' : '🔎 Pilihan kalian berbeda dengan contoh guru; diskusikan alasannya saat presentasi. ') + 'Contoh pembanding: <b>' + M.PARTS[B.kritis].nama + '</b>. ' + B.alasan);
        unlock(2);
      })), fb2));

      /* 3. rakit konfigurasi */
      const bHost = h('div');
      cards.push(M.card(3, 'Susun rekomendasi konfigurasi & estimasi anggaran',
        h('p', { class: 'small muted' }, 'Lakukan riset harga di toko daring bila memungkinkan. Di simulator ini digunakan harga ilustrasi.'), bHost));
      M.builder(bHost, B, {
        pick: d.pick,
        onPass: (r, pick) => {
          d.pick = pick; d.total = r.total; d.tepat = r.tepat; api.save();
          nr.say(r.tepat ? 'Konfigurasi kalian tepat guna dan hemat! 🏆' : 'Konfigurasi layak. Bisakah dibuat lebih tepat guna?', 'bangga', 'ok');
          unlock(3);
        }
      });

      /* 4. argumentasi */
      const ta4 = h('textarea', { class: 'input', placeholder: 'Tuliskan alasan teknis rekomendasi kalian berdasarkan data: komponen apa yang diprioritaskan, mengapa, dan bagaimana anggaran dipakai.' });
      ta4.value = d.argumen || '';
      cards.push(M.card(4, 'Argumentasi untuk presentasi', ta4, h('div', { class: 'row', style: { marginTop: '10px' } }, saveBtn('💾 Simpan & buat laporan', () => {
        if (ta4.value.trim().length < 60) { M.toast('Tulis argumentasi minimal dua kalimat'); return; }
        d.argumen = ta4.value.trim(); api.save();
        unlock(4); buildSheet(); M.badge('tim', '👥', 'Tim Kompak');
        nr.say('Laporan kelompok siap! Unduh gambarnya untuk presentasi.', 'bangga', 'ok');
        api.done();
      }))));

      const sheet = h('div');
      cards.push(M.card(5, 'Laporan & presentasi', sheet));
      function buildSheet() {
        sheet.innerHTML = '';
        sheet.append(
          h('div', { class: 'scroll-x' }, h('table', { class: 'tbl tbl-left' },
            h('thead', null, h('tr', null, h('th', null, 'Aspek'), h('th', null, 'Hasil analisis'))),
            h('tbody', null, [
              ['Nama proyek / jenis', B.title], ['Tools / game engine', B.tools],
              ['Spesifikasi minimum', KS.map(k => nm(k, d.min[k])).join('; ')],
              ['Spesifikasi direkomendasikan', KS.map(k => nm(k, d.rec[k])).join('; ')],
              ['Komponen paling kritis & alasan', `<b>${M.PARTS[d.kritis].nama}</b>: ${esc(d.alasan)}`],
              ['Rekomendasi konfigurasi', ['cpu', 'ram', 'ssd', 'gpu', 'psu'].map(k => nm(k, d.pick[k])).join('; ')],
              ['Estimasi anggaran', `${M.harga(d.total)} (anggaran ${M.harga(B.budget)})`],
              ['Argumentasi', esc(d.argumen)]
            ].map(([a, b]) => h('tr', null, h('td', null, h('b', null, a)), h('td', { html: b })))))));
        const bPng = h('button', { class: 'btn btn-accent' }, '🖼️ Unduh gambar (PNG)');
        bPng.onclick = async () => {
          bPng.disabled = true;
          try { const blob = await toPNG(B, d); const a = h('a', { href: URL.createObjectURL(blob), download: `LKPD-PPLG-Kelompok${kel}-${B.id}.png` }); document.body.appendChild(a); a.click(); a.remove(); M.toast('✅ Gambar LKPD diunduh'); }
          catch (e) { M.toast('Maaf, gambar gagal dibuat.'); }
          bPng.disabled = false;
        };
        sheet.appendChild(h('div', { class: 'row no-print', style: { marginTop: '12px' } }, bPng, h('button', { class: 'btn btn-ghost', onclick: () => window.print() }, '🖨️ Cetak / simpan PDF')));
      }
      cards.forEach((c, i) => { if (i > d.stage) c.classList.add('hidden'); root.appendChild(c); });
      if (d.stage >= 4) buildSheet();
    }
  });
})(window.MPI);
