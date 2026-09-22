// Gowaterz — site scripts

document.addEventListener('DOMContentLoaded', function () {

  // ---- Subtle scroll reveal (restrained motion) ----
  var revealSelectors = [
    '.section-head', '.card', '.vessel-card', '.impact-card', '.intent-tile',
    '.browse-tile', '.team-card', '.dest-card', '.process .step',
    '.quote-section blockquote', '.form-card', '.faq-item'
  ];
  var revealEls = document.querySelectorAll(revealSelectors.join(','));
  revealEls.forEach(function (el) {
    if (!el.hasAttribute('data-reveal')) { el.setAttribute('data-reveal', ''); }
  });

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in-view'); });
  }

  // ---- Mobile nav slide-in panel ----
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      links.classList.toggle('open');
    });
    links.querySelectorAll('.mega a').forEach(function (a) {
      a.addEventListener('click', function () { links.classList.remove('open'); });
    });
  }

  // ---- Mega-menu (click/tap toggle; hover handled in CSS on desktop) ----
  var megaItems = document.querySelectorAll('.nav-links > li.has-mega');
  megaItems.forEach(function (li) {
    var btn = li.querySelector('button');
    if (!btn) return;
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var isOpen = li.classList.contains('open');
      megaItems.forEach(function (other) { other.classList.remove('open'); });
      if (!isOpen) { li.classList.add('open'); }
    });
  });
  document.addEventListener('click', function () {
    megaItems.forEach(function (li) { li.classList.remove('open'); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      megaItems.forEach(function (li) { li.classList.remove('open'); });
      if (links) { links.classList.remove('open'); }
    }
  });

  // ---- Image placeholder / frame system ----
  // Each .frame contains a real <img> pointing at assets/images/<filename>.jpg
  // plus a .frame-fallback shown until that file exists.
  document.querySelectorAll('.frame img').forEach(function (img) {
    function markLoaded() { img.closest('.frame').classList.add('is-loaded'); }
    function markMissing() { img.closest('.frame').classList.add('is-missing'); }
    img.addEventListener('load', markLoaded);
    img.addEventListener('error', markMissing);
    if (img.complete) {
      if (img.naturalWidth > 0) { markLoaded(); } else { markMissing(); }
    }
  });

  // ---- Enquiry / listing forms (static site — needs a form backend before go-live) ----
  document.querySelectorAll('.js-enquiry-form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      alert('This is a draft form. Connect it to a form service (e.g. Formspree) or backend before launch — see README.md.');
    });
  });

});
