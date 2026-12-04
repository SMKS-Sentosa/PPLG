/* =========================================================
   Database Google Drive (Google Sheets + Apps Script)
   - Siswa: progres & hasil belajar dikirim otomatis, antre bila offline
   - Mode Guru: ambil rekap dari Google Sheets dengan kunci guru
   ========================================================= */
(function (M) {
  'use strict';
  const { h } = M;

  /* ---------- pengaturan ---------- */
  const CFG = {
    // Alamat Web App Apps Script (diakhiri /exec). Kosong = fitur nonaktif.
    url: 'https://script.google.com/macros/s/AKfycbwEqOfsTaFDzQypfbRzGOq5_FiHdo5mDoSher2qaVmQW2WcP0-Rv4a8OvUijo2IEMtd/exec',
    // nama tab di Google Sheets (harus sama dengan daftar di Code.gs)
    mpi: 'PPLG',
    // label isian refleksi & LKPD yang ikut dikirim
    refleksi: {"r3": "3 hal yang dipelajari", "r2": "2 hal yang membingungkan", "r1": "1 pertanyaan", "apply": "Penerapan"},
    lkpd: {"caseId": "Studi kasus", "kritis": "Komponen kritis", "alasan": "Alasan", "total": "Total biaya (juta)", "tepat": "Rakitan tepat", "argumen": "Argumentasi"}
  };
  const MOOD = { senang: 'Paham & senang', oke: 'Cukup paham', bingung: 'Masih bingung', sulit: 'Sulit sekali' };
  const QKEY = 'mpi-cloud-' + CFG.mpi.toLowerCase().replace(/\s+/g, '-');
  const on = () => /^https:\/\/script\.google(usercontent)?\.com\//.test(CFG.url);
  M.cloudCfg = CFG;

  function post(body, keepalive) {
    return fetch(CFG.url, {
      method: 'POST', redirect: 'follow', keepalive: !!keepalive,
      // text/plain agar tidak memicu preflight CORS di Apps Script
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(body)
    }).then(r => r.json());
  }

  /* ---------- ringkas isian teks ---------- */
  const str = v => {
    if (v == null || v === '' || v === false) return '';
    if (Array.isArray(v)) return v.map(str).filter(Boolean).join(', ');
    if (typeof v === 'object') return Object.entries(v).map(([k, x]) => { const s = str(x); return s ? k + ': ' + s : ''; }).filter(Boolean).join('; ');
    return String(v === true ? 'ya' : v).trim();
  };
  const teks = (obj, labels) => Object.entries(labels)
    .map(([k, lab]) => { const s = str(typeof lab === 'function' ? lab(obj[k], obj) : obj[k]); return s ? (typeof lab === 'string' ? lab : k) + ': ' + s : ''; })
    .filter(Boolean).join('\n').slice(0, 4000);
  const labelOf = (labels) => Object.fromEntries(Object.entries(labels).map(([k, v]) => [k, Array.isArray(v) ? v[0] : v]));

  /* ---------- foto progres siswa ---------- */
  function snapshot() {
    const S = M.state, p = S && S.profile;
    if (!p || !p.nama) return null;
    const ids = (M.screens || []).map(s => s.id);
    const doneN = ids.filter(id => S.done[id]).length;
    const ev = (S.data.evaluasi || {}).post, kes = S.data.kesiapan || {}, pre = kes.pre, ref = S.data.refleksi || {};
    let rub = null;
    try { rub = ev && M.rubrik ? M.rubrik(ev.byInd) : null; } catch (e) { rub = null; }
    const nilai = ev ? (rub && rub.nilai != null ? rub.nilai : ev.score) : null;
    const tuntas = ev ? (rub ? !!rub.tuntas : ev.score >= M.KKM) : null;
    const ind = ev ? [1, 2, 3, 4, 5].map(i => { const b = ev.byInd[i]; return b && b.n ? Math.round(b.c / b.n * 100) : null; }) : null;
    let kode = '';
    try { kode = ev ? M.encodeResult() : ''; } catch (e) { kode = ''; }
    const refl = Object.assign({}, ref, { hard: ref.hard && M.IND ? M.IND[ref.hard] || ref.hard : ref.hard });
    return {
      action: 'simpan', v: 1, mpi: CFG.mpi, dev: devId(),
      nama: String(p.nama).trim(), kelas: String(p.kelas || '').trim(), kelompok: p.kelompok != null ? String(p.kelompok) : '',
      progres: ids.length ? Math.round(doneN / ids.length * 100) : 0, selesai: doneN + '/' + ids.length,
      prasyarat: kes.diag ? kes.diag.benar : null,
      pre: pre ? pre.score : null, post: ev ? ev.score : null, nilai, tuntas, ind,
      rubrik: rub ? rub.aspek.map(a => a.nama + ': ' + a.skor).join('; ') : '',
      remed: ref.remed ? ref.remed.score : null,
      mood: ref.mood ? MOOD[ref.mood] || ref.mood : '',
      lencana: Object.values(S.badges || {}).map(b => b.name).join(', '),
      refleksi: teks(refl, labelOf(CFG.refleksi)),
      lkpd: teks(S.data.lkpd || {}, labelOf(CFG.lkpd)),
      kode, t: Date.now()
    };
  }
  // tanda tangan isi (tanpa waktu) untuk mencegah kiriman ganda yang sama
  const sig = s => s ? JSON.stringify(Object.assign({}, s, { t: 0, kode: s.kode ? 1 : 0 })) : '';

  /* ---------- antrean kirim (tahan offline) ---------- */
  const Q = (() => { try { return JSON.parse(localStorage.getItem(QKEY)) || {}; } catch (e) { return {}; } })();
  const saveQ = () => { try { localStorage.setItem(QKEY, JSON.stringify(Q)); } catch (e) { /* */ } };
  function devId() {
    if (!Q.dev) { Q.dev = Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4); saveQ(); }
    return Q.dev;
  }

  const listeners = new Set();
  let status = { st: 'idle' };
  const setStatus = s => { status = s; listeners.forEach(f => { try { f(s); } catch (e) { /* */ } }); };

  let timer = null, retry = null, sending = false;
  function queue() {
    clearTimeout(timer); timer = null;
    const s = snapshot();
    if (!s) return;
    const g = sig(s);
    if (g === Q.sig && !Q.pending) return;
    if (Q.pending && sig(Q.pending) === g) return;
    Q.pending = s; saveQ();
    flush();
  }
  function schedule(ms) { clearTimeout(timer); timer = setTimeout(queue, ms == null ? 3000 : ms); }
  function flush(keepalive) {
    if (!on() || sending || !Q.pending) return;
    if (navigator.onLine === false) { setStatus({ st: 'offline' }); return; }
    sending = true; clearTimeout(retry);
    const body = Q.pending, g = sig(body);
    setStatus({ st: 'kirim' });
    post(body, keepalive).then(j => {
      if (!j || !j.ok) throw new Error((j && j.error) || 'Gagal');
      Q.sig = g; Q.last = Date.now();
      if (Q.pending && sig(Q.pending) === g) Q.pending = null;
      saveQ(); setStatus({ st: 'ok', t: Q.last });
    }).catch(err => {
      setStatus({ st: 'gagal', msg: String(err && err.message || err) });
      retry = setTimeout(() => flush(), 30000);
    }).finally(() => {
      sending = false;
      if (Q.pending && sig(Q.pending) !== g) flush();
    });
  }

  M.cloud = { cfg: CFG, aktif: on, snapshot, kirimSekarang: () => queue(), status: () => status, onStatus: f => { listeners.add(f); return () => listeners.delete(f); } };

  /* ---------- sambungkan ke aplikasi siswa ---------- */
  if (M.state && typeof M.save === 'function' && on()) {
    const orig = M.save;
    M.save = function () { const r = orig.apply(this, arguments); schedule(); return r; };
    window.addEventListener('online', () => flush());
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden' && timer) { clearTimeout(timer); timer = null; const s = snapshot(); if (s && sig(s) !== Q.sig) { Q.pending = s; saveQ(); flush(true); } }
    });
    if (Q.pending) setTimeout(() => flush(), 1500);
    else if (Q.last) status = { st: 'ok', t: Q.last };

    // status pengiriman di bawah kode hasil
    if (typeof M.resultCode === 'function') {
      const rc = M.resultCode;
      M.resultCode = function () {
        const el = rc.apply(this, arguments);
        const line = h('p', { class: 'small cloud-st' });
        const show = s => {
          const jam = s.t ? new Date(s.t).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) : '';
          line.className = 'small cloud-st ' + (s.st === 'ok' ? 'is-ok' : s.st === 'gagal' || s.st === 'offline' ? 'is-wait' : '');
          line.textContent = s.st === 'ok' ? `☁️ Hasilmu sudah tersimpan otomatis untuk guru (pukul ${jam}).`
            : s.st === 'kirim' ? '⏳ Mengirim hasil ke guru…'
              : s.st === 'offline' || s.st === 'gagal' ? '📴 Belum terkirim (internet bermasalah). Akan dikirim otomatis saat online. Kode di atas tetap bisa dikirim manual.'
                : '☁️ Hasilmu akan dikirim otomatis ke guru.';
        };
        show(status);
        let seen = false;
        const off = M.cloud.onStatus(s => {
          if (line.isConnected) seen = true; else if (seen) { off(); return; }
          show(s);
        });
        el.appendChild(line);
        queue();
        return el;
      };
    }
  }

  /* ---------- Mode Guru: ambil rekap dari Google Drive ---------- */
  const KK = 'mpi-cloud-kunci';
  M.cloudRekap = function (host, before, ta, parse) {
    let card;
    if (!on()) {
      card = M.card('☁️', 'Database Google Drive', h('p', { class: 'small muted' }, 'Belum tersambung. Isi alamat Web App Apps Script pada berkas js/cloud.js agar nilai siswa masuk otomatis ke Google Sheets.'));
      host.insertBefore(card, host.firstChild); return;
    }
    const kunci = h('input', { class: 'input', type: 'password', placeholder: 'Kunci guru (sesuai Code.gs)', autocomplete: 'off', style: { maxWidth: '260px' } });
    try { kunci.value = sessionStorage.getItem(KK) || ''; } catch (e) { /* */ }
    const bAmbil = h('button', { class: 'btn btn-primary' }, '☁️ Ambil dari Google Drive');
    const auto = h('input', { type: 'checkbox' });
    const info = h('div', { class: 'small', style: { marginTop: '8px' } });
    const out = h('div');
    let iv = null, busy = false;
    const ambil = () => {
      if (busy) return;
      if (!kunci.value.trim()) { M.toast('Isi kunci guru dulu'); kunci.focus(); return; }
      busy = true; bAmbil.disabled = true; info.textContent = '⏳ Mengambil data…';
      post({ action: 'rekap', mpi: CFG.mpi, kunci: kunci.value.trim() }).then(j => {
        if (!j || !j.ok) throw new Error((j && j.error) || 'Gagal mengambil data');
        try { sessionStorage.setItem(KK, kunci.value.trim()); } catch (e) { /* */ }
        const rows = j.rows || [];
        const baru = rows.map(r => r.kode).filter(c => c && !ta.value.includes(c));
        if (baru.length) ta.value = (ta.value.trim() ? ta.value.trim() + '\n' : '') + baru.join('\n');
        parse();
        info.innerHTML = '';
        info.append(`✅ ${rows.length} siswa · diperbarui ${new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}. `,
          j.sheet ? h('a', { href: j.sheet, target: '_blank', rel: 'noopener' }, '📊 Buka Google Sheets') : '');
        out.innerHTML = '';
        if (rows.length) out.appendChild(pantau(rows));
      }).catch(e => { info.textContent = '⚠️ ' + (e.message === 'Failed to fetch' ? 'Tidak bisa terhubung. Periksa internet.' : e.message); })
        .finally(() => { busy = false; bAmbil.disabled = false; });
    };
    bAmbil.onclick = ambil;
    auto.onchange = () => { clearInterval(iv); iv = auto.checked ? setInterval(() => { if (!card.isConnected) { clearInterval(iv); return; } ambil(); }, 60000) : null; if (auto.checked) ambil(); };
    card = M.card('☁️', 'Database Google Drive',
      h('p', { class: 'small muted' }, 'Nilai dan progres siswa masuk otomatis ke Google Sheets. Ambil di sini untuk mengisi rekap di bawah dan memantau progres kelas.'),
      h('div', { class: 'row' }, kunci, bAmbil),
      h('label', { class: 'small', style: { display: 'flex', gap: '6px', alignItems: 'center', marginTop: '8px' } }, auto, 'Perbarui otomatis tiap 1 menit (pantau kelas saat KBM)'),
      info, out);
    host.insertBefore(card, host.firstChild);
    if (kunci.value) ambil();
  };

  function pantau(rows) {
    const kelas = [...new Set(rows.map(r => r.kelas))].sort();
    const pick = h('select', { class: 'input', style: { maxWidth: '200px' } }, h('option', { value: '' }, 'Semua kelas'), kelas.map(k => h('option', { value: k }, k)));
    const wrap = h('div', { class: 'scroll-x' });
    const draw = () => {
      const list = rows.filter(r => !pick.value || r.kelas === pick.value)
        .sort((a, b) => String(a.kelas).localeCompare(String(b.kelas)) || String(a.nama).localeCompare(String(b.nama)));
      wrap.innerHTML = '';
      wrap.appendChild(h('table', { class: 'rekap' },
        h('thead', null, h('tr', null, ['Nama', 'Kelas', 'Kel.', 'Progres', 'Evaluasi', 'Status', 'Perasaan', 'Terakhir aktif'].map(t => h('th', null, t)))),
        h('tbody', null, list.map(r => h('tr', null,
          h('td', null, r.nama), h('td', null, r.kelas), h('td', null, r.kelompok || '-'),
          h('td', null, h('div', { class: 'cloud-bar', title: r.selesai + ' level' }, h('i', { style: { width: (r.progres || 0) + '%' } })), h('span', { class: 'small' }, ` ${r.progres || 0}% (${r.selesai || '-'})`)),
          h('td', { class: r.evaluasi === '' || r.evaluasi == null ? '' : r.status === 'Tuntas' ? 'hi' : 'lo' }, r.evaluasi === '' || r.evaluasi == null ? '-' : String(r.evaluasi)),
          h('td', null, r.status || '-'), h('td', null, r.mood || '-'), h('td', { class: 'small' }, r.waktu || '-'))))));
    };
    pick.onchange = draw; draw();
    return h('div', { style: { marginTop: '12px' } }, h('div', { class: 'row' }, h('b', null, '👀 Pantau progres siswa'), h('span', { class: 'spacer' }), pick), wrap);
  }
})(window.MPI);
