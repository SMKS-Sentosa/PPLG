/* =========================================================
   Komponen interaktif bersama MPI
   ========================================================= */
window.MPI = window.MPI || {};
(function (M) {
  'use strict';
  const { h } = M;

  /* animasi angka/nilai (dipakai cincin skor) */
  M.tween = M.tween || function (dur, step, done) {
    if (M.reduce() || dur <= 0) { step(1); done && done(); return; }
    const t0 = performance.now(), ease = t => 1 - Math.pow(1 - t, 3);
    (function f(now) {
      const t = Math.max(0, Math.min(1, (now - t0) / dur));
      step(ease(t));
      if (t < 1) requestAnimationFrame(f); else done && done();
    })(t0);
  };

  /* ---------- kotak materi ---------- */
  M.box = (cls, label, html) => h('div', { class: 'mbox ' + cls }, label ? h('div', { class: 'mbox-lbl' }, label) : null, h('div', { html }));
  M.DEF = html => M.box('def', '📌 Definisi', html);
  M.NOTE = (html, label = '💡 Catatan') => M.box('note', label, html);
  M.WARN = html => M.box('warn', '⚠️ Hati-hati', html);

  /** cek pemahaman singkat (tidak dinilai); pilihan diacak */
  M.quick = function (q, opts, ans, exp) {
    const fb = h('div');
    const order = M.shuffle(opts.map((t, i) => [t, i]));
    const wrap = h('div', { class: 'choices' }, order.map(([t, i], pos) => {
      const b = h('button', { class: 'choice', type: 'button' }, h('span', { class: 'key' }, 'ABCD'[pos]), h('span', { html: t }));
      b.onclick = () => {
        if (wrap.dataset.done) return;
        if (i === ans) { b.classList.add('ok'); wrap.dataset.done = '1'; M.feedback(fb, true, '✅ Tepat! ' + exp); }
        else { b.classList.add('bad'); M.feedback(fb, false, 'Belum tepat, coba pilihan lain. 🙂'); }
      };
      return b;
    }));
    return h('div', { class: 'quick' }, h('div', { class: 'mbox-lbl' }, '🧠 Cek pemahaman'), h('p', { class: 'q-stem', html: q }), wrap, fb);
  };

  /** contoh yang dibuka langkah demi langkah */
  M.stepper = function (title, stem, steps, onStep) {
    const list = h('ol', { class: 'wsteps' });
    const btn = h('button', { class: 'btn btn-accent btn-sm', type: 'button' }, '▶️ Tampilkan langkah 1');
    let n = 0;
    btn.onclick = () => {
      if (n >= steps.length) return;
      const li = h('li', { html: steps[n] });
      list.appendChild(li);
      if (M.glossify) M.glossify(li);
      onStep && onStep(n);
      n++;
      if (n < steps.length) btn.textContent = `▶️ Tampilkan langkah ${n + 1}`;
      else { btn.textContent = '✅ Semua langkah sudah ditampilkan'; btn.disabled = true; }
    };
    return h('div', { class: 'mbox ex' }, h('div', { class: 'mbox-lbl' }, '✏️ ' + title), h('div', { html: stem }), list, btn);
  };

  /* ---------- tampilan teks prosedur seperti dokumen ---------- */
  M.docProsedur = function (t, opt = {}) {
    const kids = [h('div', { class: 'doc-title' }, t.judul)];
    if (t.sumber) kids.push(h('div', { class: 'doc-src' }, t.sumber));
    if (t.tujuan) kids.push(h('p', null, h('b', null, 'Tujuan: '), t.tujuan));
    if (t.kapan) kids.push(h('p', null, h('b', null, 'Kapan dilakukan: '), t.kapan));
    if (t.alat) kids.push(h('p', null, h('b', null, 'Alat dan bahan: '), t.alat));
    if (t.daftar || t.langkah) {
      const arr = t.daftar || t.langkah.map(s => typeof s === 'string' ? s : s.t);
      kids.push(h('p', { class: 'doc-sub' }, 'Langkah-langkah:'), h('ol', { class: 'doc-steps' }, arr.map(s => h('li', null, s))));
    }
    if (t.isi) t.isi.forEach(p => kids.push(h('p', null, p)));
    if (t.penutup) kids.push(h('p', { class: 'doc-end' }, t.penutup));
    return h('article', { class: 'doc' + (opt.cls ? ' ' + opt.cls : '') }, ...kids);
  };

  /* ---------- susun ulang langkah (seret atau tombol ▲▼) ---------- */
  M.reorder = function (host, items, correct, opt = {}) {
    let order = items.slice();
    const list = h('ol', { class: 'reorder', 'aria-label': 'Daftar langkah yang dapat diurutkan' });
    const fb = h('div');
    const btn = h('button', { class: 'btn btn-primary', type: 'button' }, opt.checkLabel || 'Periksa urutan ✓');
    host.append(h('p', { class: 'small muted' }, '👆 Seret kartu, atau pakai tombol ▲ ▼ untuk memindahkan langkah.'), list, h('div', { class: 'row', style: { marginTop: '10px' } }, btn), fb);
    let solved = false;
    function paint(flash) {
      list.innerHTML = '';
      order.forEach((it, i) => {
        const li = h('li', { class: 'ro-item' + (flash === it ? ' moved' : ''), 'data-i': i },
          h('span', { class: 'ro-num' }, i + 1),
          h('span', { class: 'ro-handle', 'aria-hidden': 'true' }, '⠿'),
          h('span', { class: 'ro-txt' }, it),
          h('span', { class: 'ro-btns' },
            h('button', { type: 'button', 'aria-label': 'Naikkan', disabled: i === 0 || solved ? true : null, onclick: () => move(i, i - 1) }, '▲'),
            h('button', { type: 'button', 'aria-label': 'Turunkan', disabled: i === order.length - 1 || solved ? true : null, onclick: () => move(i, i + 1) }, '▼')));
        li.querySelector('.ro-handle').addEventListener('pointerdown', e => drag(e, i));
        list.appendChild(li);
      });
    }
    function move(a, b) {
      if (solved || b < 0 || b >= order.length) return;
      const it = order.splice(a, 1)[0]; order.splice(b, 0, it);
      paint(it); M.buzz(true);
    }
    function drag(e, i) {
      if (solved) return;
      e.preventDefault();
      const li = list.children[i];
      li.classList.add('dragging');
      const move2 = ev => {
        const t = document.elementFromPoint(ev.clientX, ev.clientY);
        const over = t && t.closest('.ro-item');
        if (over && over !== li) {
          const j = Number(over.dataset.i);
          const it = order.splice(i, 1)[0]; order.splice(j, 0, it);
          i = j; paint(); li.classList.remove('dragging');
          list.children[i].classList.add('dragging');
        }
      };
      const up = () => {
        window.removeEventListener('pointermove', move2); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
        Array.from(list.children).forEach(c => c.classList.remove('dragging'));
      };
      window.addEventListener('pointermove', move2); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
    }
    btn.onclick = () => {
      const wrong = order.map((it, i) => it !== correct[i]);
      Array.from(list.children).forEach((li, i) => { li.classList.toggle('ok', !wrong[i]); li.classList.toggle('bad', wrong[i]); });
      const nWrong = wrong.filter(Boolean).length;
      if (!nWrong) {
        solved = true; paint(); Array.from(list.children).forEach(li => li.classList.add('ok'));
        btn.disabled = true;
        M.feedback(fb, true, opt.okMsg || '✅ Urutannya sudah benar!');
        opt.onSolved && opt.onSolved();
      } else {
        M.feedback(fb, false, `${nWrong} langkah belum berada di posisi yang tepat (ditandai merah). ${opt.hint || 'Pikirkan: kegiatan apa yang harus dilakukan lebih dahulu?'}`);
        opt.onWrong && opt.onWrong(nWrong);
      }
    };
    if (opt.solved) { order = correct.slice(); solved = true; btn.disabled = true; }
    paint();
    if (opt.solved) Array.from(list.children).forEach(li => li.classList.add('ok'));
    return { get order() { return order; } };
  };

  /* ---------- ketuk kata pada teks ---------- */
  const norm = w => w.toLowerCase().replace(/[^a-zà-ÿ0-9–-]/gi, '');
  M.tapWords = function (host, paragraphs, onTap) {
    const box = h('div', { class: 'tapdoc' });
    paragraphs.forEach(p => {
      const el = h(p.tag || 'p', { class: p.cls || '' });
      p.text.split(/(\s+)/).forEach(w => {
        if (/^\s+$/.test(w) || !w) { el.appendChild(document.createTextNode(w)); return; }
        const s = h('span', { class: 'tw', role: 'button', tabindex: 0 }, w);
        s.dataset.w = norm(w);
        s.onclick = () => onTap(s, s.dataset.w);
        s.onkeydown = e => { if (e.key === 'Enter') onTap(s, s.dataset.w); };
        el.appendChild(s);
      });
      box.appendChild(el);
    });
    host.appendChild(box);
    return box;
  };

  /* ---------- permainan pengelompokan (seret atau ketuk) ---------- */
  M.sortGame = function (host, cats, items, onDone) {
    const pool = h('div', { class: 'pool', 'aria-label': 'Kumpulan kata' });
    const bins = {};
    const binsEl = h('div', { class: 'bins' }, cats.map(o => {
      const b = h('div', { class: 'bin', 'data-op': o.v }, h('div', { class: 'sym sym-sm' }, o.t));
      bins[o.v] = b;
      b.addEventListener('click', () => { if (sel) drop(sel, o.v); });
      return b;
    }));
    host.append(h('p', { class: 'small muted center' }, '👆 Seret kata ke kotak yang tepat (atau ketuk kata, lalu ketuk kotaknya).'), pool, binsEl);
    let sel = null, left = items.length, wrong = 0;
    M.shuffle(items).forEach(p => {
      const c = h('div', { class: 'chip-drag', role: 'button', tabindex: 0 }, p.t);
      c.__p = p;
      pool.appendChild(c);
      c.addEventListener('pointerdown', e => startDrag(e, c));
      c.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(c); } });
    });
    function select(c) {
      if (c.classList.contains('placed')) return;
      if (sel) sel.classList.remove('sel');
      sel = sel === c ? null : c;
      if (sel) sel.classList.add('sel');
    }
    function startDrag(e, c) {
      if (c.classList.contains('placed')) return;
      e.preventDefault();
      const sx = e.clientX, sy = e.clientY;
      let ghost = null, over = null;
      const move = ev => {
        if (!ghost && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 8) {
          ghost = c.cloneNode(true); ghost.classList.add('ghost'); document.body.appendChild(ghost); c.style.opacity = .3;
        }
        if (!ghost) return;
        ghost.style.left = (ev.clientX - ghost.offsetWidth / 2) + 'px';
        ghost.style.top = (ev.clientY - ghost.offsetHeight / 2) + 'px';
        const t = document.elementFromPoint(ev.clientX, ev.clientY);
        const b = t && t.closest('.bin');
        if (over && over !== b) over.classList.remove('hover');
        over = b; if (b) b.classList.add('hover');
      };
      const up = () => {
        window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
        if (!ghost) { select(c); return; }
        ghost.remove(); c.style.opacity = '';
        if (over) { over.classList.remove('hover'); drop(c, over.dataset.op); }
      };
      window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
    }
    function drop(c, op) {
      const b = bins[op];
      if (c.__p.s === op) {
        c.classList.remove('sel'); c.classList.add('placed', 'ok');
        b.appendChild(c); sel = null; left--; M.buzz(true);
        if (!left) { M.confetti(); onDone(wrong); }
      } else {
        wrong++;
        b.classList.remove('wrong'); void b.offsetWidth; b.classList.add('wrong');
        M.buzz(false);
        M.toast(`❌ "${c.__p.t}" bukan ${cats.find(x => x.v === op).t.toLowerCase()}. Coba lagi!`);
      }
    }
  };

  /** tautan ke subbab materi (Level 3) */
  M.openMateri = function (sec) { M._materiSec = sec; M.goId('materi'); };
  M.materiLink = (sec, label) => h('button', { class: 'btn btn-ghost btn-sm materi-link', type: 'button', onclick: () => M.openMateri(sec) }, '📖 ' + (label || 'Baca materi'));
})(window.MPI);

/* =========================================================
   Widget khas PPLG: papan sirkuit, Task Manager, rakit PC
   ========================================================= */
(function (M) {
  'use strict';
  const { h } = M;

  /** papan motherboard: komponen bisa diketuk untuk melihat penjelasan */
  const SHORT = { cpu: 'CPU', cool: 'Cooler', ram: 'RAM', ssd: 'SSD / HDD', mobo: 'Motherboard', gpu: 'GPU', psu: 'PSU' };
  M.mobo = function (host, opt = {}) {
    const seen = new Set();
    const info = h('div', { class: 'mb-info' }, h('p', { class: 'muted small', style: { margin: 0 } }, '👆 Ketuk sebuah komponen pada papan untuk melihat fungsinya.'));
    const parts = {};
    const board = h('div', { class: 'mobo' + (opt.interactive ? ' interactive' : ''), role: opt.interactive ? 'group' : null, 'aria-label': 'Papan motherboard' },
      h('i', { class: 'mb-trace t1' }), h('i', { class: 'mb-trace t2' }), h('i', { class: 'mb-trace t3' }),
      M.PART_ORDER.map(k => {
        const P = M.PARTS[k];
        const b = h(opt.interactive ? 'button' : 'div', { class: 'mb-part p-' + k, type: opt.interactive ? 'button' : null, 'aria-label': P.nama },
          h('span', { class: 'mb-ico' }, P.ikon), h('span', { class: 'mb-lbl' }, SHORT[k]), h('i', { class: 'led' }));
        parts[k] = b;
        if (opt.interactive) b.onclick = () => show(k);
        return b;
      }));
    function show(k) {
      const P = M.PARTS[k];
      Object.values(parts).forEach(x => x.classList.remove('sel'));
      parts[k].classList.add('sel', 'seen'); seen.add(k);
      info.innerHTML = '';
      info.append(h('h4', null, P.ikon + ' ' + P.nama),
        h('p', { html: '<b>Fungsi:</b> ' + P.fungsi }), h('p', { html: '<b>Spesifikasi yang dilihat:</b> ' + P.spek }),
        h('p', { html: '<b>Dalam pengembangan software/gim:</b> ' + P.dev }),
        h('p', { class: 'small muted', style: { margin: 0 } }, `Sudah dilihat: ${seen.size} dari ${M.PART_ORDER.length} komponen`));
      M.buzz(true);
      if (seen.size === M.PART_ORDER.length && opt.onAll) { const f = opt.onAll; opt.onAll = null; f(); }
    }
    host.append(board);
    if (opt.interactive) host.append(info);
    return { board, parts, show,
      boot() { // animasi menyala satu per satu (beranda)
        const ks = M.PART_ORDER;
        if (M.reduce()) { ks.forEach(k => parts[k].classList.add('on')); board.classList.add('ok'); return; }
        ks.forEach((k, i) => setTimeout(() => parts[k].classList.add('on'), 300 + i * 260));
        setTimeout(() => board.classList.add('ok'), 300 + ks.length * 260);
      } };
  };

  /** detektif Task Manager: tebak komponen penyebab lag */
  M.taskman = function (host, kasus, opt = {}) {
    const LBL = { cpu: ['🧠', 'CPU'], ram: ['📏', 'Memori (RAM)'], ssd: ['💾', 'Disk'], gpu: ['🎮', 'GPU'] };
    const fills = {}, vals = {};
    const win = h('div', { class: 'tm' },
      h('div', { class: 'tm-bar' }, h('span', null, '📊 Task Manager · Kinerja'), h('span', { class: 'tm-x' }, '— ▢ ✕')),
      h('div', { class: 'tm-body' }, Object.keys(LBL).map(k => {
        fills[k] = h('div', { class: 'tm-fill' }); vals[k] = h('b', null, '0%');
        return h('div', { class: 'tm-row' }, h('span', { class: 'tm-n' }, LBL[k][0] + ' ' + LBL[k][1]), h('div', { class: 'tm-track' }, fills[k]), vals[k]);
      })));
    const fb = h('div');
    const ch = h('div', { class: 'choices cols-2' }, Object.keys(LBL).map(k => {
      const b = h('button', { type: 'button', class: 'choice center' }, h('span', { class: 'emo' }, LBL[k][0]), LBL[k][1]);
      b.onclick = () => {
        if (ch.dataset.done) return;
        const ok = k === kasus.ans;
        b.classList.add(ok ? 'ok' : 'bad');
        if (ok) { ch.dataset.done = 1; M.feedback(fb, true, '✅ ' + kasus.exp); opt.onSolved && opt.onSolved(); }
        else { M.feedback(fb, false, 'Belum tepat. Perhatikan komponen yang angkanya <b>paling mendekati 100%</b>.'); M.buzz(false); }
      };
      return b;
    }));
    host.append(h('div', { class: 'q-stim', html: '<b>' + kasus.judul + '.</b> ' + kasus.cerita }), win,
      h('p', { class: 'q-stem', style: { marginTop: '12px' } }, 'Komponen mana yang menjadi penyebab lag?'), ch, fb);
    const run = () => Object.keys(LBL).forEach((k, i) => {
      const v = kasus.use[k];
      fills[k].className = 'tm-fill' + (v >= 90 ? ' hot' : v >= 60 ? ' warm' : '');
      setTimeout(() => { fills[k].style.width = v + '%'; }, 80 + i * 120);
      if (M.reduce()) vals[k].textContent = v + '%';
      else M.tween(900, e => { vals[k].textContent = Math.round(v * e) + '%'; });
    });
    run();
    return { el: win };
  };

  /** simulator rakit PC untuk sebuah brief */
  M.builder = function (host, brief, opt = {}) {
    const pick = Object.assign({ cpu: 1, ram: 1, ssd: 0, gpu: 1, psu: 1 }, opt.pick || {});
    const KS = ['cpu', 'ram', 'ssd', 'gpu', 'psu'];
    const sels = {};
    const form = h('div', { class: 'pc-form' }, KS.map(k => {
      const s = h('select', { class: 'input', 'aria-label': M.OPSI_LBL[k] }, M.OPSI[k].map(o => h('option', { value: o.t, selected: pick[k] === o.t ? true : null }, `${o.n} · ${o.h ? M.harga(o.h) : 'Rp0'}`)));
      s.onchange = () => { pick[k] = +s.value; paint(); };
      sels[k] = s;
      return h('label', { class: 'f' }, h('span', null, M.OPSI_LBL[k]), s);
    }), h('p', { class: 'small muted', style: { margin: 0 } }, `+ ${M.BASE.t}: ${M.harga(M.BASE.harga)}`));
    const meter = h('div', { class: 'pc-meter' });
    const fb = h('div');
    const bCek = h('button', { type: 'button', class: 'btn btn-primary' }, '⚡ Nyalakan & uji rakitan');
    host.append(h('div', { class: 'pc-wrap' }, form, meter), h('div', { class: 'row', style: { marginTop: '10px' } }, bCek), fb);
    const ST = { kurang: ['❌', 'di bawah minimum'], cukup: ['🟡', 'memenuhi minimum'], ideal: ['✅', 'sesuai rekomendasi'], boros: ['💸', 'melebihi kebutuhan'] };
    function paint() {
      const r = M.cekRakitan(brief, pick);
      const pct = Math.min(100, r.total / brief.budget * 100);
      meter.innerHTML = '';
      meter.append(
        h('div', { class: 'pc-total' }, h('small', null, 'Total harga'), h('b', { class: r.dalamAnggaran ? '' : 'over' }, M.harga(r.total)), h('small', null, 'Anggaran ' + M.harga(brief.budget))),
        h('div', { class: 'pc-budget' }, h('span', { class: r.dalamAnggaran ? '' : 'over', style: { width: pct + '%' } })),
        h('ul', { class: 'pc-list' }, r.rows.map(x => h('li', { class: 'st-' + x.st }, h('span', null, ST[x.st][0]), h('span', null, M.OPSI_LBL[x.k].replace(/ \(.*\)/, '')), h('small', null, ST[x.st][1]))),
          h('li', { class: r.psuOk ? 'st-ideal' : 'st-kurang' }, h('span', null, r.psuOk ? '✅' : '❌'), h('span', null, 'Daya PSU'), h('small', null, r.psuOk ? 'cukup untuk GPU' : 'kurang untuk GPU ini'))));
      return r;
    }
    bCek.onclick = () => {
      const r = paint();
      host.querySelector('.pc-wrap').classList.remove('boot'); void host.offsetWidth; host.querySelector('.pc-wrap').classList.add('boot');
      let msg;
      if (!r.psuOk) msg = '🔌 PC mati mendadak saat diuji! Daya PSU tidak cukup untuk GPU yang dipilih. Pilih PSU dengan daya lebih besar.';
      else if (!r.dalamAnggaran) msg = `💸 Total ${M.harga(r.total)} melebihi anggaran ${M.harga(brief.budget)}. Kurangi komponen yang melebihi kebutuhan.`;
      else if (r.rows.some(x => x.st === 'kurang')) msg = '🐢 PC menyala, tetapi ada komponen di bawah spesifikasi minimum. Software akan sangat lambat atau tidak bisa berjalan.';
      if (msg) { M.feedback(fb, false, msg); M.buzz(false); opt.onFail && opt.onFail(r); return; }
      M.feedback(fb, true, r.tepat
        ? `✅ PC menyala dan semua komponen <b>sesuai rekomendasi</b> dengan total ${M.harga(r.total)}. Inilah rakitan yang tepat guna dan hemat (value for money)! 🏆`
        : `✅ PC layak dipakai dengan total ${M.harga(r.total)}. ${r.rows.some(x => x.st === 'boros') ? 'Ada komponen yang <b>melebihi kebutuhan</b>; anggarannya bisa dipindah ke komponen lain. ' : ''}${r.rows.some(x => x.st === 'cukup') ? 'Beberapa komponen baru memenuhi <b>minimum</b>; coba naikkan ke tingkat rekomendasi bila anggaran cukup.' : ''}`);
      M.buzz(true);
      opt.onPass && opt.onPass(r, Object.assign({}, pick));
    };
    paint();
    return { pick, paint };
  };
})(window.MPI);
