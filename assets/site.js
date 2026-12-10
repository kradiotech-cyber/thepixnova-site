(function () {
  'use strict';

  var KEY = 'pixnova-lang';
  var root = document.documentElement;

  function setLang(lang, save) {
    root.setAttribute('lang', lang === 'ko' ? 'ko' : 'en');
    var btns = document.querySelectorAll('[data-lang]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute('aria-pressed', btns[i].getAttribute('data-lang') === lang ? 'true' : 'false');
    }
    if (save) { try { localStorage.setItem(KEY, lang); } catch (e) {} }
    var t = document.querySelector('title[data-title-' + lang + ']');
    if (t) { document.title = t.getAttribute('data-title-' + lang); }
  }

  var saved = 'en';
  try { saved = localStorage.getItem(KEY) || 'en'; } catch (e) {}
  setLang(saved, false);

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-lang]');
    if (b) { setLang(b.getAttribute('data-lang'), true); }
  });

  var hdr = document.querySelector('.hdr');
  function onScroll() {
    if (hdr) { hdr.classList.toggle('solid', window.scrollY > 24); }
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  var burger = document.querySelector('.burger');
  var nav = document.querySelector('.nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  var targets = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window && targets.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    for (var j = 0; j < targets.length; j++) { io.observe(targets[j]); }
  } else {
    for (var k = 0; k < targets.length; k++) { targets[k].classList.add('in'); }
  }

  var form = document.getElementById('enquiry');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = new FormData(form);
      var get = function (n) { return (d.get(n) || '').toString().trim(); };
      var ko = root.getAttribute('lang') === 'ko';

      var subject = 'Website enquiry — ' + (get('service') || 'General') + ' — ' + get('name');
      var lines = [
        'Name: ' + get('name'),
        'Company / Organization: ' + (get('org') || '-'),
        'Email: ' + get('email'),
        'Phone: ' + (get('phone') || '-'),
        'Service: ' + (get('service') || '-'),
        'Location: ' + (get('location') || '-'),
        '',
        'Message:',
        get('message'),
        '',
        '— Sent from thepixnova.com'
      ];

      var to = form.getAttribute('data-to') || 'info@thepixnova.com';
      window.location.href = 'mailto:' + to +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(lines.join('\n'));

      var note = document.getElementById('form-status');
      if (note) {
        note.textContent = ko
          ? '메일 앱이 열립니다. 열리지 않으면 ' + to + ' 으로 직접 보내주세요.'
          : 'Your email app should open. If it does not, please write to ' + to + ' directly.';
      }
    });
  }

  var y = document.querySelectorAll('[data-year]');
  for (var m = 0; m < y.length; m++) { y[m].textContent = new Date().getFullYear(); }
})();
