// projects page: split cards into real columns (4 desktop / 3 tablet / 2 phone)
(function(){
  var grid=document.querySelector('.project-grid'); if(!grid) return;
  var cards=Array.prototype.slice.call(grid.querySelectorAll('.grid-card'));
  function count(){ var w=window.innerWidth; return w<=600?2:(w<1200?3:4); }
  var current=0;
  function build(){
    var n=count(); if(n===current) return; current=n;
    grid.innerHTML='';
    var cols=[]; for(var c=0;c<n;c++){ var d=document.createElement('div'); d.className='pcol'; grid.appendChild(d); cols.push(d); }
    cards.forEach(function(card,i){ cols[i%n].appendChild(card); });
  }
  build();
  var t; window.addEventListener('resize',function(){ clearTimeout(t); t=setTimeout(build,150); });
})();

// scroll-reveal: fade/slide elements up as they enter the viewport
(function(){
  var els = document.querySelectorAll('.rail-card, .rev, .gallery img, .feat, .contact-grid, .resume-box, .media-block, .grid-card, .sec, .sec-wide');
  els.forEach(function(el, i){
    el.classList.add('reveal');
    el.style.transitionDelay = Math.min(i * 40, 300) + 'ms';
  });
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting){
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, {threshold:.12});
  els.forEach(function(el){ io.observe(el); });
})();

// homepage hero: zoom-away as you scroll down toward Featured Work
(function(){
  var hero = document.querySelector('.hero-overlay');
  if(!hero) return;
  var bg = hero.querySelector('.hero-bg');
  var content = hero.querySelector('.hero-content');
  function onScroll(){
    var h = hero.offsetHeight || 1;
    var p = Math.min(Math.max(window.scrollY / h, 0), 1);
    var scale = 1 + p * 0.35;
    var opacity = 1 - p;
    if(bg) bg.style.transform = 'scale(' + scale + ')';
    if(bg) bg.style.opacity = opacity;
    if(content){
      content.style.transform = 'translateY(' + (p * -40) + 'px)';
      content.style.opacity = opacity;
    }
  }
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();
})();

// lazy-load autoplay videos when they come near the screen
(function(){
  var vids=document.querySelectorAll('video.lazy-vid');
  if(!vids.length) return;
  function load(v){ if(!v.src){ v.src=v.getAttribute('data-src'); } var p=v.play(); if(p&&p.catch) p.catch(function(){}); }
  if(!('IntersectionObserver' in window)){ vids.forEach(load); return; }
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){ var v=e.target; if(e.isIntersecting){ load(v); } else if(v.src){ v.pause(); } });
  },{rootMargin:'300px 0px'});
  vids.forEach(function(v){ io.observe(v); });
})();
