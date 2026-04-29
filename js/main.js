document.addEventListener("DOMContentLoaded", function () {
  /* БУРГЕР-МЕНЮ */
  const burger = document.querySelector(".js-burger");
  const mobileMenu = document.querySelector(".js-mobile-menu");

  if (burger && mobileMenu) {
    burger.addEventListener("click", function () {
      const isOpen = burger.classList.contains("is-active");
      burger.classList.toggle("is-active");
      burger.setAttribute("aria-expanded", String(!isOpen));
      mobileMenu.classList.toggle("is-open");
      document.body.classList.toggle("overflow-hidden", !isOpen);
    });

    document.addEventListener("click", function (e) {
      if (
        !e.target.closest(".js-mobile-menu") &&
        !e.target.closest(".js-burger")
      ) {
        burger.classList.remove("is-active");
        burger.setAttribute("aria-expanded", "false");
        mobileMenu.classList.remove("is-open");
        document.body.classList.remove("overflow-hidden");
      }
    });
  }

  /* МОБИЛЬНОЕ МЕНЮ: АККОРДЕОН ПОДМЕНЮ */
  document.addEventListener("click", function (e) {
    const toggle = e.target.closest(".js-mobile-toggle");
    if (!toggle) return;
    e.preventDefault();

    const sub = toggle.nextElementSibling;
    if (sub && sub.classList.contains("js-mobile-sub")) {
      toggle.classList.toggle("is-open");
      sub.classList.toggle("is-open");
    }
  });

  /* ДЕСКТОП НАВИГАЦИЯ: выпадающие списки по клику */
  document.addEventListener("click", function (e) {
    const navToggle = e.target.closest(".js-nav-toggle");

    if (navToggle) {
      e.stopPropagation();
      const item = navToggle.closest(".nav__item");
      const wasOpen = item.classList.contains("is-open");

      document.querySelectorAll(".nav__item").forEach(function (el) {
        el.classList.remove("is-open");
      });

      if (!wasOpen) {
        item.classList.add("is-open");
      }
    } else {
      document.querySelectorAll(".nav__item").forEach(function (el) {
        el.classList.remove("is-open");
      });
    }
  });

  /* FAQ */
  document.addEventListener("click", function (e) {
    const question = e.target.closest(".js-faq-question");
    if (!question) return;

    const item = question.closest(".faq-item");
    const wasOpen = item.classList.contains("is-open");

    document.querySelectorAll(".faq-item").forEach(function (el) {
      el.classList.remove("is-open");
      el.querySelector(".js-faq-question")?.setAttribute(
        "aria-expanded",
        "false",
      );
    });

    if (!wasOpen) {
      item.classList.add("is-open");
      question.setAttribute("aria-expanded", "true");
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" && e.key !== " ") return;
    const question = e.target.closest(".js-faq-question");
    if (question) {
      e.preventDefault();
      question.click();
    }
  });

  /* СЛАЙДЕР КЕЙСОВ */
  const casesSwiper = new Swiper(".cases__swiper", {
    slidesPerView: 1,
    spaceBetween: 16,
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    pagination: {
      el: ".swiper-pagination",
    },
    breakpoints: {
      480: {
        slidesPerView: 2,
        spaceBetween: 16,
      },
      1024: {
        slidesPerView: 3,
        spaceBetween: 18,
      },
    },
  });

  /* СЛАЙДЕР КОМУ РЕКОМЕНДУЕМ */
  let audienceSwiper;

  function initAudienceSwiper() {
    if (window.innerWidth <= 640 && !audienceSwiper) {
      audienceSwiper = new Swiper(".audience__slider", {
        slidesPerView: 1,
        spaceBetween: 16,
        pagination: {
          el: ".swiper-pagination",
        },
      });
    } else if (window.innerWidth > 640 && audienceSwiper) {
      audienceSwiper.destroy(true, true);
      audienceSwiper = null;
    }
  }

  initAudienceSwiper();
  window.addEventListener("resize", initAudienceSwiper);

  /* СЛАЙДЕР ЧТО ВХОДИТ В УСЛУГУ */
  let serviceSwiper;

  function initServiceSwiper() {
    if (window.innerWidth <= 640 && !serviceSwiper) {
      serviceSwiper = new Swiper(".service__slider", {
        slidesPerView: 1,
        spaceBetween: 16,
        pagination: {
          el: ".swiper-pagination",
        },
      });
    } else if (window.innerWidth > 640 && serviceSwiper) {
      serviceSwiper.destroy(true, true);
      serviceSwiper = null;
    }
  }

  initServiceSwiper();
  window.addEventListener("resize", initServiceSwiper);

  /* LAZY LOAD (нативный IntersectionObserver) */
  if ("IntersectionObserver" in window) {
    const lazyImages = document.querySelectorAll("img[data-src]");

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute("data-src");
          observer.unobserve(img);
        }
      });
    });

    lazyImages.forEach(function (img) {
      observer.observe(img);
    });
  }

  /* ФОРМА */
  document.addEventListener("submit", function (e) {
    const form = e.target.closest(".js-form");
    if (!form) return;
    e.preventDefault();

    const btn = form.querySelector('[type="submit"]');
    const required = form.querySelectorAll("[required]");
    let valid = true;

    required.forEach(function (field) {
      if (!field.value.trim()) {
        field.classList.add("is-error");
        valid = false;
      } else {
        field.classList.remove("is-error");
      }
    });

    if (!valid) return;

    btn.disabled = true;
    btn.textContent = "Отправляем…";

    setTimeout(function () {
      btn.textContent = "Отправлено ✓";
      btn.style.background = "#22964F";
    }, 1200);
  });

  document.addEventListener("input", function (e) {
    const field = e.target.closest(".js-form [required]");
    if (field && field.value.trim()) {
      field.classList.remove("is-error");
    }
  });
});
