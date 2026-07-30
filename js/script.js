(function(){
  "use strict";

  // ===== Year =====
  document.getElementById('year').textContent = new Date().getFullYear();

  // ===== Mobile nav toggle =====
  var toggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');
  toggle.addEventListener('click', function(){
    var isOpen = navLinks.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });
  navLinks.querySelectorAll('a').forEach(function(a){
    a.addEventListener('click', function(){
      navLinks.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });

  // ===== Role rotator (typing effect) =====
  var roles = [
    "AI & Machine Learning Student",
    "Web Developer",
    "Python Enthusiast"
  ];
  var roleEl = document.getElementById('roleRotator');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if(reduceMotion){
    roleEl.textContent = roles.join(' · ');
  } else {
    var ri = 0, ci = 0, deleting = false;
    var textSpan = document.createElement('span');
    var cursor = document.createElement('span');
    cursor.className = 'cursor';
    roleEl.appendChild(textSpan);
    roleEl.appendChild(cursor);

    function tick(){
      var current = roles[ri];
      if(!deleting){
        ci++;
        textSpan.textContent = current.slice(0, ci);
        if(ci === current.length){
          deleting = true;
          setTimeout(tick, 1500);
          return;
        }
      } else {
        ci--;
        textSpan.textContent = current.slice(0, ci);
        if(ci === 0){
          deleting = false;
          ri = (ri + 1) % roles.length;
        }
      }
      setTimeout(tick, deleting ? 35 : 55);
    }
    tick();
  }

  // ===== Scroll reveal =====
  var revealEls = document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window && !reduceMotion){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function(el){ io.observe(el); });
  } else {
    revealEls.forEach(function(el){ el.classList.add('in'); });
  }

  // ===== Active nav link on scroll =====
  var sections = document.querySelectorAll('main section[id]');
  var navAnchors = document.querySelectorAll('.nav-links a');

  function onScroll(){
    var scrollPos = window.scrollY + 140;
    var currentId = '';
    sections.forEach(function(sec){
      if(scrollPos >= sec.offsetTop){
        currentId = sec.id;
      }
    });
    navAnchors.forEach(function(a){
      a.classList.toggle('active', a.getAttribute('href') === '#' + currentId);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

})();
