/* Zero-dependency vanilla JS: Greedy Navigation, Sticky Footer, Follow Menu */
(function () {
  var nav = document.getElementById('site-nav');
  if (nav) {
    var btn = nav.querySelector('button');
    var vlinks = nav.querySelector('.visible-links');
    var hlinks = nav.querySelector('.hidden-links');
    var breaks = [];

    function updateNav() {
      if (!btn || !vlinks || !hlinks) return;
      var availableSpace = btn.classList.contains('hidden')
        ? nav.clientWidth
        : nav.clientWidth - btn.offsetWidth - 30;

      if (vlinks.offsetWidth > availableSpace) {
        var candidates = vlinks.querySelectorAll(':scope > *:not(.masthead__menu-item--lg)');
        if (candidates.length > 0) {
          breaks.push(vlinks.offsetWidth);
          hlinks.insertBefore(candidates[candidates.length - 1], hlinks.firstChild);
          btn.classList.remove('hidden');
        }
      } else {
        while (breaks.length > 0 && availableSpace > breaks[breaks.length - 1] && hlinks.firstElementChild) {
          vlinks.appendChild(hlinks.firstElementChild);
          breaks.pop();
        }
        if (breaks.length < 1) {
          btn.classList.add('hidden');
          hlinks.classList.add('hidden');
        }
      }

      btn.setAttribute('count', String(breaks.length));
      if (vlinks.offsetWidth > availableSpace && vlinks.querySelectorAll(':scope > *:not(.masthead__menu-item--lg)').length > 0) {
        updateNav();
      }
    }

    if (btn && hlinks) {
      btn.addEventListener('click', function () {
        hlinks.classList.toggle('hidden');
        btn.classList.toggle('close');
      });
    }

    window.addEventListener('resize', updateNav, { passive: true });
    updateNav();
  }

  // Sticky footer (event-driven, no setInterval polling)
  var footer = document.querySelector('.page__footer');
  if (footer) {
    var syncFooter = function () {
      var style = window.getComputedStyle(footer);
      var h = footer.offsetHeight + parseFloat(style.marginTop || 0) + parseFloat(style.marginBottom || 0);
      document.body.style.marginBottom = h + 'px';
    };
    syncFooter();
    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(syncFooter).observe(footer);
    } else {
      window.addEventListener('resize', syncFooter, { passive: true });
    }
  }

  // Follow menu toggle on mobile
  var followBtn = document.querySelector('.author__urls-wrapper button');
  var followUrls = document.querySelector('.author__urls');
  if (followBtn && followUrls) {
    followBtn.addEventListener('click', function () {
      followUrls.classList.toggle('is--visible');
      followBtn.classList.toggle('open');
    });
  }
})();
