(() => {
  // スクロールでセクションをふわっと出す
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -10% 0px' });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add('is-in'));
  }

  // 追従ボタン：FVを過ぎたら出し、見積もりセクションが見えたら隠す
  const btn = document.querySelector('.float-cta');
  const fv = document.querySelector('.sec-fv');
  const estimate = document.getElementById('estimate');
  const foot = document.querySelector('.foot');
  const update = () => {
    const vh = window.innerHeight;
    const pastFv = fv.getBoundingClientRect().bottom < vh * 0.4;
    const nearEnd = estimate.getBoundingClientRect().top < vh || foot.getBoundingClientRect().top < vh;
    btn.classList.toggle('is-on', pastFv && !nearEnd);
  };
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();

  // サンプルなので見積もりボタンは送信しない
  document.querySelectorAll('[data-demo]').forEach((a) => a.addEventListener('click', (ev) => {
    ev.preventDefault();
    a.textContent = 'サンプルのため、見積もりは受け付けていません';
  }));
})();
