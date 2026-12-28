(function () {
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var behavior = reduceMotion ? 'auto' : 'smooth';

  /* --- "see more" toggles on project cards --- */
  document.querySelectorAll('.project-toggle').forEach(function (btn) {
    var details = document.getElementById(btn.getAttribute('aria-controls'));
    var label = btn.querySelector('.project-toggle-label');
    if (!details) return;
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      details.hidden = open;
      btn.closest('.project-card').classList.toggle('is-open', !open);
      label.textContent = open ? 'see more' : 'see less';
    });
  });

  /* --- Projects carousel --- */
  document.querySelectorAll('[data-carousel]').forEach(function (carousel) {
    var section = carousel.closest('section') || carousel;
    var track = carousel.querySelector('.carousel-track');
    var dotsWrap = carousel.querySelector('.carousel-dots');
    var prev = section.querySelector('[data-carousel-prev]');
    var next = section.querySelector('[data-carousel-next]');
    var cards = Array.prototype.slice.call(track.children);
    if (!cards.length) return;

    function maxScroll() { return track.scrollWidth - track.clientWidth; }

    // Distinct scroll stops: one per card, except the last cards that are
    // already visible together at the end of the track share one stop.
    var stops = [];
    function computeStops() {
      var max = maxScroll(), seen = {};
      stops = [];
      cards.forEach(function (c) {
        var left = Math.round(Math.min(c.offsetLeft - cards[0].offsetLeft, max));
        if (!seen[left]) { seen[left] = true; stops.push(left); }
      });
    }

    function goTo(i) {
      i = Math.max(0, Math.min(stops.length - 1, i));
      track.scrollTo({ left: stops[i], behavior: behavior });
    }

    function current() {
      var best = 0, bestDist = Infinity;
      stops.forEach(function (left, i) {
        var d = Math.abs(left - track.scrollLeft);
        if (d < bestDist) { bestDist = d; best = i; }
      });
      return best;
    }

    var dots = [];
    function buildDots() {
      computeStops();
      if (dots.length === stops.length) return;
      dotsWrap.innerHTML = '';
      dots = stops.map(function (_, i) {
        var dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'carousel-dot';
        dot.setAttribute('aria-label', 'Go to slide ' + (i + 1) + ' of ' + stops.length);
        dot.addEventListener('click', function () { goTo(i); });
        dotsWrap.appendChild(dot);
        return dot;
      });
      dotsWrap.hidden = stops.length < 2;
    }

    function update() {
      var idx = current();
      dots.forEach(function (d, i) {
        d.classList.toggle('active', i === idx);
        d.setAttribute('aria-current', i === idx ? 'true' : 'false');
      });
      if (prev) prev.disabled = track.scrollLeft <= 2;
      if (next) next.disabled = track.scrollLeft >= maxScroll() - 2;
    }

    if (prev) prev.addEventListener('click', function () { goTo(current() - 1); });
    if (next) next.addEventListener('click', function () { goTo(current() + 1); });

    track.addEventListener('keydown', function (e) {
      if (e.target !== track) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); goTo(current() + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(current() - 1); }
    });

    var ticking = false;
    track.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () { update(); ticking = false; });
    }, { passive: true });
    window.addEventListener('resize', function () { buildDots(); update(); });
    buildDots();
    update();
  });
})();
