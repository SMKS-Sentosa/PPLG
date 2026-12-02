/* Level 2 — Pemantik: Detektif Lag (orientasi masalah) */
(function (M) {
  'use strict';
  const { h } = M;

  M.screen({
    id: 'pemantik', order: 20, icon: '🕵️', title: 'Detektif Lag', desc: 'Mencari penyebab komputer lambat',
    render(root, api) {
      const d = api.data;
      d.kasus = d.kasus || {};
      root.appendChild(M.head('Level 2 · Orientasi Masalah', 'Detektif Lag', 'Pernahkah laptopmu terasa lambat saat menjalankan software tertentu? Apa penyebabnya?'));
      const nr = M.nara(root, 'Tim developer kelas XI PPLG sedang kesulitan: komputer mereka sering <b>lag</b>. Tugasmu menjadi detektif: baca grafik <b>Task Manager</b>, lalu tentukan komponen penyebabnya.', 'kaget');

      const opts = [['sering', '😩', 'Sering sekali'], ['kadang', '🤔', 'Kadang-kadang'], ['tidak', '😎', 'Tidak pernah']];
      const ch = h('div', { class: 'choices cols-3' }, opts.map(([v, e, t]) => {
        const b = h('button', { class: 'choice center' + (d.poll === v ? ' sel' : '') }, h('span', { class: 'emo' }, e), h('span', null, t));
        b.onclick = () => {
          d.poll = v; api.save();
          ch.querySelectorAll('.choice').forEach(x => x.classList.remove('sel')); b.classList.add('sel');
          nr.say('Menurutmu, apa penyebabnya? Biasanya ada satu komponen yang bekerja paling berat, disebut <b>bottleneck</b>. Ayo selidiki!', 'pikir');
          M.reveal(cards[0]);
        };
        return b;
      }));
      root.appendChild(M.card('🤔', 'Pernahkah laptop atau komputermu lag saat menjalankan software?', ch));

      const cards = M.LAG.map((k, i) => {
        const host = h('div');
        const c = M.card(i + 1, 'Kasus ' + (i + 1) + ': ' + k.judul, host);
        if (!d.poll || (i > 0 && !d.kasus[M.LAG[i - 1].id])) c.classList.add('hidden');
        root.appendChild(c);
        if (d.kasus[k.id]) host.appendChild(h('div', { class: 'feedback ok', html: '✅ Terpecahkan. ' + k.exp }));
        else M.taskman(host, k, {
          onSolved: () => {
            d.kasus[k.id] = true; api.save();
            if (i < M.LAG.length - 1) setTimeout(() => M.reveal(cards[i + 1]), 700);
            else { M.badge('detektif', '🕵️', 'Detektif Lag'); nr.say('Semua kasus terpecahkan! Setiap jenis pekerjaan membebani komponen yang berbeda.', 'bangga', 'ok'); setTimeout(() => M.reveal(cS), 700); }
          }
        });
        return c;
      });

      const pr = h('div', { class: 'choices cols-2' });
      const prFb = h('div');
      [['cpu', '🧠 CPU'], ['ram', '📏 RAM'], ['ssd', '💾 SSD'], ['gpu', '🎮 GPU']].forEach(([v, t]) => {
        const b = h('button', { class: 'choice center' + (d.prio === v ? ' sel' : '') }, t);
        b.onclick = () => {
          d.prio = v; api.save();
          pr.querySelectorAll('.choice').forEach(x => x.classList.remove('sel')); b.classList.add('sel');
          M.feedback(prFb, true, 'Pilihanmu tersimpan. Jawabannya ternyata <b>tergantung jenis proyek</b>: aplikasi Android butuh RAM besar, gim 3D butuh GPU kuat. Itulah yang akan kita pelajari!');
          api.done();
          nr.say('Ayo pelajari di <b>Materi</b>! Tekan <b>Lanjut →</b>.', 'bangga', 'ok');
        };
        pr.appendChild(b);
      });
      const cS = M.card('🧭', 'Apa yang kamu temukan?',
        h('div', { class: 'scroll-x' }, h('table', { class: 'tbl tbl-left' },
          h('thead', null, h('tr', null, h('th', null, 'Pekerjaan'), h('th', null, 'Komponen paling terbebani'))),
          h('tbody', null, M.LAG.map(k => h('tr', null, h('td', null, k.judul), h('td', null, M.PARTS[k.ans].ikon + ' ' + M.PARTS[k.ans].nama))))) ),
        h('div', { class: 'q-stim', html: 'Mengapa game engine seperti Unity atau Godot membutuhkan spesifikasi berbeda-beda tergantung jenis proyeknya? Simpan dugaanmu, lalu buktikan saat belajar.' }),
        h('p', { class: 'q-stem' }, 'Jika kamu diberi anggaran terbatas untuk membeli PC pengembangan, komponen apa yang akan kamu prioritaskan?'), pr, prFb);
      if (!d.kasus[M.LAG[M.LAG.length - 1].id]) cS.classList.add('hidden');
      root.appendChild(cS);
    }
  });
})(window.MPI);
