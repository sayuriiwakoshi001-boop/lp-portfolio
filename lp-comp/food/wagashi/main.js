(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // スクロールでセクションをふわっと出す
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -10% 0px' });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add('is-in'));
  }

  // FV：結晶のきらめきと、舞い降りる雪の結晶（桐箱・台座の上は通らない）
  const fv = document.querySelector('.fv-motion');
  if (fv && !reduce) {
    const add = (cls) => { const e = document.createElement('span'); e.className = cls; e.setAttribute('aria-hidden', 'true'); e.setAttribute('data-qa-ignore', ''); fv.appendChild(e); return e; };
    // 真珠・貝の照り・琥珀糖・椿の花びら・雪輪の上で、一度に1〜2点だけ瞬く
    [[22,47],[31.5,47.5],[29,43],[56,45],[62,48],[59.5,51.5],[16,44],[78,46.5]].forEach(([x, y], i) => {
      const s = add('spark');
      s.style.left = x + '%'; s.style.top = y + '%';
      s.style.animationDuration = (7 + (i % 3) * 1.7) + 's';
      s.style.animationDelay = (i * 1.3) + 's';
    });
    // 雪の結晶：左の端・右上・見出しのあたりの3本の道だけ
    const rnd = (a, b) => a + Math.random() * (b - a);
    const lanes = [
      { n: 5, x: [1, 9],   y: [-4, 52] },
      { n: 5, x: [78, 97], y: [-4, 33] },
      { n: 3, x: [28, 72], y: [-4, 27] },
    ];
    const place = () => {
      fv.querySelectorAll('.flake').forEach((f) => f.remove());
      const h = fv.getBoundingClientRect().height;
      lanes.forEach((L) => {
        for (let i = 0; i < L.n; i++) {
          const f = add('flake');
          const size = rnd(9, 17);
          f.style.left = rnd(L.x[0], L.x[1]) + '%';
          f.style.width = f.style.height = size + 'px';
          f.style.setProperty('--y0', (h * L.y[0] / 100) + 'px');
          f.style.setProperty('--y1', (h * rnd(L.y[1] - 8, L.y[1]) / 100) + 'px');
          f.style.setProperty('--sway', rnd(-22, 22) + 'px');
          f.style.setProperty('--op', rnd(0.65, 0.95).toFixed(2));
          f.style.animationDuration = rnd(14, 22) + 's';
          f.style.animationDelay = -rnd(0, 22) + 's';
          const inner = document.createElement('i');
          inner.style.animationDuration = rnd(12, 24) + 's, ' + rnd(2.2, 4) + 's';
          f.appendChild(inner);
        }
      });
    };
    place();
    let t; window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(place, 300); });
  }

  // 追従ボタン：FVを過ぎたら出し、お取り寄せの欄が見えたら隠す
  const btn = document.querySelector('.float-cta');
  const fvSec = document.querySelector('.sec-fv');
  const order = document.getElementById('order');
  const foot = document.querySelector('.foot');
  const update = () => {
    const vh = window.innerHeight;
    const pastFv = fvSec.getBoundingClientRect().bottom < vh * 0.4;
    const nearEnd = order.getBoundingClientRect().top < vh || foot.getBoundingClientRect().top < vh;
    btn.classList.toggle('is-on', pastFv && !nearEnd);
  };
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();

  // サンプルなので注文ボタンは送信しない
  document.querySelectorAll('[data-demo]').forEach((a) => a.addEventListener('click', (ev) => {
    ev.preventDefault();
    a.textContent = 'サンプルのため、ご注文は受け付けていません';
  }));
})();
