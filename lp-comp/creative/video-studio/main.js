(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const parts = [...document.querySelectorAll('.part')].slice(1);
  if (!reduce && 'IntersectionObserver' in window) {
    parts.forEach(p => p.classList.add('reveal'));
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -10% 0px' });
    parts.forEach(p => io.observe(p));
  }

  // FV：中央のスマホを動画のように切り替える（1枚目は画像そのもの）
  document.querySelectorAll('.screen').forEach(sc => {
    const slides = [...sc.querySelectorAll('.slide')];
    const bar = sc.querySelector('.bar i');
    if (reduce) return;
    let i = 0;
    const show = n => {
      slides.forEach((s, k) => s.classList.toggle('on', k === n));
      sc.classList.toggle('moving', n !== 0);
      bar.classList.remove('run'); void bar.offsetWidth; bar.classList.add('run');
    };
    setInterval(() => { if (!document.hidden) { i = (i + 1) % slides.length; show(i); } }, 4400);
  });
  // FV：業種の列を途切れず流すため、同じ並びを複製
  const track = document.querySelector('.marquee .track');
  if (track && !reduce) {
    [...track.children].forEach(li => { const c = li.cloneNode(true); c.setAttribute('aria-hidden', 'true'); track.appendChild(c); });
  }
  // 追従ボタン：FVを過ぎたら出し、最後のCTAが見えたら隠す
  const btn = document.querySelector('.float-cta');
  const fv = document.getElementById('top');
  const cta = document.getElementById('contact');
  let pastFv = false, atCta = false;
  const update = () => btn.classList.toggle('show', pastFv && !atCta);
  new IntersectionObserver(([e]) => { pastFv = !e.isIntersecting; update(); }).observe(fv);
  new IntersectionObserver(([e]) => { atCta = e.isIntersecting; update(); }).observe(cta);
  // 申込URLが未設定のリンクはページ内に留める
  document.querySelectorAll('[data-placeholder]').forEach(a => a.addEventListener('click', ev => {
    ev.preventDefault();
    document.querySelector('.placeholder').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
  }));
})();
