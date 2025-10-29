'use strict';

/**
 * #PRELOADING
 */

const loadElement = document.querySelector("[data-preloader]");

window.addEventListener("load", function () {
  loadElement.classList.add("loaded");
});

/**
 * #MOBILE NAVBAR TOGGLE
 */

const navbar = document.querySelector("[data-navbar]");
const navToggler = document.querySelector("[data-nav-toggler]");

const toggleNavbar = function () {
  navbar.classList.toggle("active");
  navToggler.classList.toggle("active");
}

navToggler.addEventListener("click", toggleNavbar);

/**
 *  #HEADER
 */

const header = document.querySelector("[data-header]");
const backTopBtn = document.querySelector("[data-go-top-btn]");

window.addEventListener("scroll", function () {
  if (window.scrollY >= 100) {
    header.classList.add("active");
    backTopBtn.classList.add("active");
  } else {
    header.classList.remove("active");
    backTopBtn.classList.remove("active");
  }
});

/**
 * #SCROLL REVEAL
 */

const revealElements = document.querySelectorAll("[data-reveal]");

const scrollReveal = function () {
  for (let i = 0, x = revealElements.length; i < x; i++) {
    if (revealElements[i].getBoundingClientRect().top < window.innerHeight / 1.2) {
      revealElements[i].classList.add("revealed");
    } else {
      revealElements[i].classList.remove("revealed");
    }
  }
}

window.addEventListener("scroll", scrollReveal);
window.addEventListener("load", scrollReveal);

/**
 * #TYPING EFFECT (печатающая машинка) для h1.hero-title
 */

(function () {
  const selector = '.hero-title';
  const typeSpeed = 45;   // ms между символами (регулируй!)
  const startDelay = 300; // задержка после load перед стартом

  const el = document.querySelector(selector);
  if (!el) return;

  // Сохраняем оригинальный HTML (с тегами) и очищаем элемент перед типингом
  const originalHTML = el.innerHTML.trim();
  el.innerHTML = ''; // очистим для анимации

  el.classList.add('typing--active');

  const typeHTML = (html, speed, onComplete) => {
    let i = 0;
    let output = '';

    const step = () => {
      if (i >= html.length) {
        if (typeof onComplete === 'function') onComplete();
        return;
      }

      if (html[i] === '<') {
        // вставляем тег целиком
        const tagStart = i;
        const tagEnd = html.indexOf('>', i);
        if (tagEnd === -1) {
          // на случай некорректного HTML — вставляем остаток и завершаем
          output += html.slice(i);
          i = html.length;
        } else {
          const tag = html.slice(tagStart, tagEnd + 1);
          output += tag;
          i = tagEnd + 1;
        }
        // обновляем DOM сразу (теги применят стили)
        el.innerHTML = output;
        // следующая итерация без задержки (тег не "пишем")
        setTimeout(step, 0);
      } else {
        // обычный символ — добавляем и обновляем DOM
        output += html[i];
        i++;
        el.innerHTML = output;
        setTimeout(step, speed);
      }
    };

    step();
  };

  // Запускаем после load + startDelay
  window.addEventListener('load', function () {
    setTimeout(() => {
      typeHTML(originalHTML, typeSpeed, () => {
        // по завершении можно убрать класс курсора или добавить другой эффект
        el.classList.remove('typing--active');
        el.classList.add('typing--done');
      });
    }, startDelay);
  });
})();


/**
 * #COUNT UP ANIMATION (анимация чисел)
 *
 */

(function () {
  const counters = document.querySelectorAll('.stats .card-title');

  if (!counters.length) return;

  const options = {
    threshold: 0.6 // элемент должен быть виден хотя бы на 60%
  };

  const animateCount = (el) => {
    const text = el.textContent.trim();
    const numberMatch = text.match(/\d+/); // находим число
    if (!numberMatch) return;

    const suffix = text.replace(numberMatch[0], ''); // сохраняем символы после числа (например, "m", "+", "k")
    const target = parseInt(numberMatch[0], 10);
    let start = 0;
    const duration = 2000; // длительность анимации (мс)
    const startTime = performance.now();

    const update = (currentTime) => {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const value = Math.floor(progress * target);
      el.textContent = value + suffix;
      if (progress < 1) requestAnimationFrame(update);
    };

    requestAnimationFrame(update);
  };

  const observer = new IntersectionObserver((entries, observerInstance) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        observerInstance.unobserve(entry.target); // запуск один раз
      }
    });
  }, options);

  counters.forEach(counter => observer.observe(counter));
})();


/**
 * #SCROLL PROGRESS BAR
 *
 * Динамическая полоса, показывающая процент прокрутки страницы.
 */

(function () {
  const progressBar = document.getElementById('scroll-progress-bar');
  if (!progressBar) return;

  const updateProgress = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / scrollHeight) * 100;
    progressBar.style.width = `${progress}%`;

    // Опционально — показываем/прячем при движении
    if (scrollTop > 100) {
      progressBar.classList.add('visible');
      progressBar.classList.remove('hidden');
    } else {
      progressBar.classList.add('hidden');
      progressBar.classList.remove('visible');
    }
  };

  window.addEventListener('scroll', updateProgress);
  window.addEventListener('load', updateProgress);
})();
