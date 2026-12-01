(function () {
  document.documentElement.classList.remove('no-js');
  // 表示アニメーション
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -10% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // 追従CTA：FVとフォームが見えている間は隠す
  var sticky = document.getElementById('sticky-cta');
  var fv = document.getElementById('fv');
  var form = document.getElementById('form');
  var fvVisible = true, formVisible = false, hitsVisible = new Set();
  function update() { sticky.classList.toggle('show', !fvVisible && !formVisible && hitsVisible.size === 0); }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { fvVisible = es[0].isIntersecting; update(); }, { threshold: 0.15 }).observe(fv);
    new IntersectionObserver(function (es) { formVisible = es[0].isIntersecting; update(); }).observe(form);
    // 画像内の申込ボタンが見えている間は、追従ボタンを重ねない
    var hio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) hitsVisible.add(e.target); else hitsVisible.delete(e.target); });
      update();
    });
    document.querySelectorAll('.hit').forEach(function (h) { hio.observe(h); });
  }

  // フォーム（制作例のため送信しない）
  var f = document.getElementById('consult-form');
  var err = document.getElementById('form-error');
  var done = document.getElementById('form-done');
  f.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var msgs = [];
    if (!f.name.value.trim()) msgs.push('お名前を入力してください。');
    if (!f.email.value.trim() || !f.email.checkValidity()) msgs.push('メールアドレスを正しく入力してください。');
    if (!f.querySelector('input[name=topic]:checked')) msgs.push('相談したい内容を1つ以上選んでください。');
    if (msgs.length) { err.textContent = msgs.join(' '); err.hidden = false; done.hidden = true; return; }
    err.hidden = true; done.hidden = false;
  });
})();
