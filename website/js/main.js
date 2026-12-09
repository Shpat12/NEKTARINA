// Nektarina Sweets — pak JavaScript për butonat e faqes.

// ORARI i punës (për etiketën "Hapur / Mbyllur tani" lart në faqe).
// Ditët: 0 = E Diel, 1 = E Hënë, 2 = E Martë, 3 = E Mërkurë, 4 = E Enjte, 5 = E Premte, 6 = E Shtunë.
var ORARI = { dite: [2, 3, 4, 5, 6], hapet: '08:00', mbyllet: '15:00' };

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
//    Pozicionet ruhen një herë dhe kontrollohen një herë për çdo pamje, që scroll-i të jetë i butë.
var links = menu.querySelectorAll('a');
var sections = Array.prototype.map.call(links, function (a) {
  return document.querySelector(a.getAttribute('href'));
});
var tops = [], current = -1, ticking = false;
function measure() { tops = sections.map(function (s) { return s ? s.getBoundingClientRect().top + window.scrollY : 0; }); }
function markActive() {
  ticking = false;
  var y = window.scrollY + 200, c = 0;
  tops.forEach(function (t, i) { if (t <= y) c = i; });
  if (c !== current) {
    current = c;
    links.forEach(function (a, i) { a.classList.toggle('on', i === c); });
  }
}
measure();
window.addEventListener('load', function () { measure(); markActive(); });
window.addEventListener('resize', measure);
window.addEventListener('scroll', function () {
  if (!ticking) { ticking = true; requestAnimationFrame(markActive); }
}, { passive: true });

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

// 7) Etiketa "Hapur tani / Mbyllur tani" sipas orës së Kosovës.
(function () {
  var el = document.getElementById('statusi');
  if (!el || !window.Intl) return;
  var emrat = ['të Dielën', 'të Hënën', 'të Martën', 'të Mërkurën', 'të Enjten', 'të Premten', 'të Shtunën'];
  function min(hhmm) { var p = hhmm.split(':'); return +p[0] * 60 + +p[1]; }
  function kohaKosove() {
    var parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Belgrade', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
    var o = {}; parts.forEach(function (x) { o[x.type] = x.value; });
    var dita = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(o.weekday);
    return { dita: dita, min: +o.hour * 60 + +o.minute };
  }
  function update() {
    var k = kohaKosove(), hapet = min(ORARI.hapet), mbyllet = min(ORARI.mbyllet);
    var sotPune = ORARI.dite.indexOf(k.dita) !== -1;
    var text, open = false;
    if (sotPune && k.min >= hapet && k.min < mbyllet) {
      open = true;
      text = 'Hapur tani · deri në ' + ORARI.mbyllet;
    } else if (sotPune && k.min < hapet) {
      text = 'Mbyllur tani · hapemi sot në ' + ORARI.hapet;
    } else {
      for (var i = 1; i <= 7; i++) {
        var d = (k.dita + i) % 7;
        if (ORARI.dite.indexOf(d) !== -1) {
          text = 'Mbyllur tani · hapemi ' + (i === 1 ? 'nesër' : emrat[d]) + ' në ' + ORARI.hapet;
          break;
        }
      }
    }
    el.classList.toggle('open', open);
    el.classList.toggle('closed', !open);
    el.querySelector('span').textContent = text;
  }
  update();
  setInterval(update, 60000);
})();
