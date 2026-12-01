(function(){
  var head=document.getElementById('head'),b=document.querySelector('.menu'),n=document.getElementById('nav');
  if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'メニューを閉じる':'メニューを開く')});
    n.addEventListener('click',function(e){if(e.target.closest('a')){n.classList.remove('open');b.setAttribute('aria-expanded','false')}})}
  var hero=document.querySelector('.hero');
  function onScroll(){if(hero&&head){head.classList.toggle('is-solid',window.scrollY>60||n.classList.contains('open'))}}
  if(hero){window.addEventListener('scroll',onScroll,{passive:true});onScroll()}
  // スクロールで、FV の下の白い面が少し持ち上がる
  var panel=document.getElementById('heroPanel'),reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(panel&&!reduce&&window.matchMedia('(max-width: 767px)').matches){window.addEventListener('scroll',function(){var y=Math.min(window.scrollY,200);panel.style.transform='translateY('+(-y*0.12)+'px)'},{passive:true})}
  // 追従ボタン（スマホ）：FV と最後の申込の場所では隠す
  var s=document.querySelector('.sticky'),cta=document.getElementById('cta'),first=hero||document.querySelector('.page-head');
  if(s&&'IntersectionObserver' in window){
    var inH=!!first,inC=false;function u(){s.classList.toggle('on',!(inH||inC))}
    if(first)new IntersectionObserver(function(e){inH=e[0].isIntersecting;u()},{threshold:.1}).observe(first);
    if(cta)new IntersectionObserver(function(e){inC=e[0].isIntersecting;u()},{threshold:.1}).observe(cta);
    u();
  }else if(s){s.classList.add('on')}
  // 見えたらふわっと出す
  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window&&!reduce){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});els.forEach(function(el){io.observe(el)})}
  else{els.forEach(function(el){el.classList.add('is-in')})}
})();
