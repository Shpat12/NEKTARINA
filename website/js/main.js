// Nektarina Sweets — pak JavaScript për butonat e faqes.

// Numri i WhatsApp-it (me +383, pa zero në fillim dhe pa hapësira).
var WHATSAPP = '38345404819';

// 1) Butonat "Porosit": hapin WhatsApp me mesazhin e shkruar gati (nga data-wa).
document.querySelectorAll('[data-wa]').forEach(function (el) {
  el.href = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(el.dataset.wa);
  el.target = '_blank';
  el.rel = 'noopener';
});

// 2) Menuja në telefon.
var btn = document.querySelector('.menu-btn');
var menu = document.getElementById('menu');
btn.addEventListener('click', function () {
  var open = menu.classList.toggle('open');
  btn.setAttribute('aria-expanded', open);
});
menu.querySelectorAll('a').forEach(function (a) {
  a.addEventListener('click', function () {
    menu.classList.remove('open');
    btn.setAttribute('aria-expanded', false);
  });
});

// 3) Butoni "Kopjo IBAN-in".
document.querySelectorAll('[data-copy]').forEach(function (b) {
  b.addEventListener('click', function () {
    var text = b.dataset.copy;
    var done = function () {
      var old = b.textContent;
      b.textContent = 'U kopjua ✓';
      b.classList.add('ok');
      setTimeout(function () { b.textContent = old; b.classList.remove('ok'); }, 2000);
    };
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(done);
    } else {
      var t = document.createElement('textarea');
      t.value = text; document.body.appendChild(t); t.select();
      document.execCommand('copy'); t.remove(); done();
    }
  });
});

// 4) Ngjyros linkun e menusë për pjesën ku je.
var links = menu.querySelectorAll('a');
var sections = Array.prototype.map.call(links, function (a) {
  return document.querySelector(a.getAttribute('href'));
});
function markActive() {
  var y = window.scrollY + 200, current = 0;
  sections.forEach(function (s, i) { if (s && s.offsetTop <= y) current = i; });
  links.forEach(function (a, i) { a.classList.toggle('on', i === current); });
}
window.addEventListener('scroll', markActive, { passive: true });

// 5) Viti në fund të faqes.
document.getElementById('viti').textContent = new Date().getFullYear();

// 6) Animacionet kur zbret poshtë: elementet dalin njëri pas tjetrit.
(function () {
  var groups = [
    '.shead', '.cats .cat', '.pgrid .pc', '.pnote',
    '.mbox', '.why li', '.donate', '.ways .way', '.fgrid > *'
  ];
  var els = [];
  groups.forEach(function (sel) {
    document.querySelectorAll(sel).forEach(function (el, i) {
      el.classList.add('reveal');
      el.style.setProperty('--d', (Math.min(i, 7) * 0.08) + 's');
      els.push(el);
    });
  });
  if (!('IntersectionObserver' in window)) {
    els.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        var el = e.target;
        el.classList.add('in');
        io.unobserve(el);
        // pasi del, hiqe klasën që hover-i të punojë shpejt si zakonisht
        setTimeout(function () {
          el.classList.remove('reveal', 'in');
          el.style.removeProperty('--d');
        }, 1600);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  els.forEach(function (el) { io.observe(el); });
})();

// 7) Kur pajisja nuk i lejon animacionet: në vend të tyre trego foton që lëviz.
(function () {
  var stack = document.querySelector('.stack');
  var rm = window.matchMedia('(prefers-reduced-motion: reduce)');
  function update() {
    if (rm.matches) {
      if (!stack.querySelector('.stack-anim')) {
        var img = new Image();
        img.src = 'img/hero-anim.webp';
        img.alt = '';
        img.className = 'stack-anim';
        stack.appendChild(img);
      }
      stack.classList.add('has-anim');
    } else {
      stack.classList.remove('has-anim');
    }
  }
  update();
  if (rm.addEventListener) rm.addEventListener('change', update); else rm.addListener(update);
})();
