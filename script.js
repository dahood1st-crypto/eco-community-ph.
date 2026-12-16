document.addEventListener('DOMContentLoaded', function () {

  /* FOOTER YEAR */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* MOBILE NAVIGATION */
  var header = document.getElementById('header');
  var toggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');
  var links = Array.prototype.slice.call(navLinks.querySelectorAll('a'));

  function closeNav() {
    navLinks.classList.remove('open');
    toggle.classList.remove('active');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('nav-open');
  }

  toggle.addEventListener('click', function () {
    var isOpen = navLinks.classList.toggle('open');
    toggle.classList.toggle('active', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
    document.body.classList.toggle('nav-open', isOpen);
  });

  links.forEach(function (link) {
    link.addEventListener('click', closeNav);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeNav();
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 900) closeNav();
  });

  /* HEADER SHADOW + SCROLL SPY */
  var sections = Array.prototype.slice.call(document.querySelectorAll('section[id]'));
  var ticking = false;

  function onScroll() {
    var y = window.pageYOffset;

    header.classList.toggle('scrolled', y > 10);

    var pos = y + (parseInt(getComputedStyle(document.documentElement)
      .getPropertyValue('--header-h'), 10) || 72) + 40;

    var current = sections.length ? sections[0].id : '';

    sections.forEach(function (sec) {
      if (sec.offsetTop <= pos) current = sec.id;
    });

    links.forEach(function (link) {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });

    toTop.classList.toggle('show', y > 500);

    ticking = false;
  }

  var toTop = document.getElementById('toTop');

  window.addEventListener('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(onScroll);
      ticking = true;
    }
  });

  onScroll();

  toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* SCROLL REVEAL */
  var revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add('in');
    });
  }

  /* ANIMATED COUNTERS */
  function animateCounter(el) {
    var target = parseInt(el.dataset.target, 10) || 0;
    var duration = 1500;
    var start = null;

    function step(timestamp) {
      if (!start) start = timestamp;

      var progress = Math.min((timestamp - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);

      el.textContent = Math.round(target * eased).toLocaleString('en-US');

      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    }

    window.requestAnimationFrame(step);
  }

  var counters = document.querySelectorAll('.num');

  if ('IntersectionObserver' in window) {
    var counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });

    counters.forEach(function (c) {
      counterObserver.observe(c);
    });
  } else {
    counters.forEach(function (c) {
      c.textContent = parseInt(c.dataset.target, 10).toLocaleString('en-US');
    });
  }

  /* ECO CHECK QUIZ */
  var quizForm = document.getElementById('quizForm');
  var quizResult = document.getElementById('quizResult');
  var quizReset = document.getElementById('quizReset');

  if (quizForm) {
    quizForm.addEventListener('submit', function (e) {
      e.preventDefault();

      var questions = Array.prototype.slice.call(quizForm.querySelectorAll('.q'));
      var score = 0;
      var answered = 0;

      questions.forEach(function (q) {
        var picked = q.querySelector('input:checked');

        q.classList.remove('correct', 'wrong');

        if (picked) {
          answered++;

          if (picked.value === q.dataset.answer) {
            score++;
            q.classList.add('correct');
          } else {
            q.classList.add('wrong');
          }
        }
      });

      quizResult.classList.add('show');

      if (answered < questions.length) {
        quizResult.className = 'quiz-result show warn';
        quizResult.textContent = 'Please answer all ' + questions.length + ' questions first.';
        return;
      }

      if (score === questions.length) {
        quizResult.className = 'quiz-result show good';
        quizResult.textContent = '🌿 Perfect score! You already think like an eco-leader. Share what you know.';
      } else if (score >= 2) {
        quizResult.className = 'quiz-result show good';
        quizResult.textContent = '👍 Nice work — ' + score + ' out of ' + questions.length + '. Review the highlighted items to learn more.';
      } else {
        quizResult.className = 'quiz-result show warn';
        quizResult.textContent = '📚 You got ' + score + ' out of ' + questions.length + '. Explore the Issues section and try again!';
      }
    });

    if (quizReset) {
      quizReset.addEventListener('click', function () {
        quizForm.querySelectorAll('.q').forEach(function (q) {
          q.classList.remove('correct', 'wrong');
        });

        quizResult.classList.remove('show');
        quizResult.textContent = '';
      });
    }
  }

  /* CONTACT FORM */
  var contactForm = document.getElementById('contactForm');
  var formMsg = document.getElementById('formMsg');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      var name = document.getElementById('name').value.trim();
      var email = document.getElementById('email').value.trim();
      var message = document.getElementById('message').value.trim();

      if (!name || !email || !message) {
        formMsg.className = 'form-msg show';
        formMsg.style.color = '#c0392b';
        formMsg.style.background = '#fdf2f0';
        formMsg.textContent = 'Please fill in all fields before sending.';
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formMsg.className = 'form-msg show';
        formMsg.style.color = '#c0392b';
        formMsg.style.background = '#fdf2f0';
        formMsg.textContent = 'Please enter a valid email address.';
        return;
      }

      formMsg.className = 'form-msg show';
      formMsg.style.color = '';
      formMsg.style.background = '';
      formMsg.textContent = '✅ Thank you, ' + name + '! Your message has been received. We will reply within two working days.';

      contactForm.reset();
    });
  }

});
