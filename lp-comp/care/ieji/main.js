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
  // 追従ボタン：FVを過ぎたら出し、最後のCTAが見えたら隠す
  const btn = document.querySelector('.float-cta');
  let pastFv = false, atCta = false;
  const update = () => btn.classList.toggle('show', pastFv && !atCta);
  new IntersectionObserver(([e]) => { pastFv = !e.isIntersecting; update(); }).observe(document.getElementById('top'));
  new IntersectionObserver(([e]) => { atCta = e.isIntersecting; update(); }).observe(document.getElementById('contact'));
  // 制作サンプルなので、予約ボタンは注記へ案内する
  const note = document.getElementById('demoNote');
  document.querySelectorAll('[data-demo]').forEach(a => a.addEventListener('click', ev => {
    ev.preventDefault();
    note.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    note.classList.add('flash'); setTimeout(() => note.classList.remove('flash'), 1600);
  }));
})();
