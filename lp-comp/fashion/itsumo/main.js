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

  // 追従ボタン：FVを過ぎたら出し、ショップの欄が見えたら隠す
  const btn = document.querySelector('.float-cta');
  const fvSec = document.querySelector('.sec-fv');
  const shop = document.getElementById('shop');
  const foot = document.querySelector('.foot');
  const update = () => {
    const vh = window.innerHeight;
    const pastFv = fvSec.getBoundingClientRect().bottom < vh * 0.4;
    const nearEnd = shop.getBoundingClientRect().top < vh || foot.getBoundingClientRect().top < vh;
    btn.classList.toggle('is-on', pastFv && !nearEnd);
  };
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();

  // サンプルなのでショップへは移動しない
  document.querySelectorAll('[data-demo]').forEach((a) => a.addEventListener('click', (ev) => {
    ev.preventDefault();
    a.textContent = 'サンプルのため、ショップはありません';
  }));
})();
