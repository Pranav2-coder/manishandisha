/* ═══════════════════════════════════════════════════════════════════
   MANISH & ESHIKA — wedding invitation
 * Door reveal, ambient music, countdown, save-the-date, map, reveals
   ═══════════════════════════════════════════════════════════════════ */
(() => {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const preloader = $("#preloader");
  const site = $("#site");
  const openInviteBtn = $("#openInvite");
  const heroTitle = $(".hero__title");
  const menuBtn = $("#menuBtn");
  const mobileMenu = $("#mobileMenu");
  const menuClose = $("#menuClose");
  const toast = $("#toast");
  const countdownEl = $("#countdown");

  /* ─────────────────────────── Toast ─────────────────────────── */
  let toastTimer = null;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 3200);
  }

  /* ═══════════════════════════════════════════════════════════════
     AMBIENT MUSIC — an original generative piece for sitar-ish
     plucks, tanpura drone and soft bells. No external audio files.
     ═══════════════════════════════════════════════════════════════ */
  const Music = (() => {
    const audio = new Audio("assets/song.mp3");
    audio.preload = "auto";
    audio.loop = true;
    audio.volume = 0.6;
    let playing = false;

    function reflectUI(on) {
      document.body.classList.toggle("is-playing", on);
      [$("#musicToggle"), $("#musicMini")].forEach((btn) => {
        if (!btn) return;
        btn.setAttribute("aria-pressed", String(on));
        btn.setAttribute("aria-label", on ? "Pause background music" : "Play background music");
      });
      const state = $("#musicToggle .music-toggle__state");
      if (state) state.textContent = on ? "Now playing" : "Tap to play";
      const label = $("#musicToggle .music-toggle__label");
      if (label) label.textContent = on ? "Music on" : "Music";
      const miniLabel = $("#musicMini .music-mini__label");
      if (miniLabel) miniLabel.textContent = on ? "Sound on" : "Sound off";
    }

    function start() {
      try {
        const p = audio.play();
        if (p && typeof p.then === "function") {
          p.then(() => { playing = true; reflectUI(true); }).catch((err) => {
            console.warn("Music play blocked:", err);
            playing = false;
            reflectUI(false);
          });
        } else {
          playing = true;
          reflectUI(true);
        }
        return true;
      } catch (err) {
        console.warn("Could not start music:", err);
        playing = false;
        reflectUI(false);
        return false;
      }
    }

    function stop() {
      try { audio.pause(); } catch (e) {}
      playing = false;
      reflectUI(false);
    }

    function toggle() {
      if (playing || !audio.paused) stop();
      else start();
    }

    audio.addEventListener("ended", () => { playing = false; reflectUI(false); });
    audio.addEventListener("pause", () => { if (audio.currentTime > 0 && !audio.ended) { /* paused by us */ } });

    return {
      start,
      stop,
      toggle,
      get playing() { return playing && !audio.paused; }
    };
  })();

  function bindMusicControls() {
    const controls = [$("#musicToggle"), $("#musicMini")];
    controls.forEach((btn) => {
      if (!btn) return;
      btn.addEventListener("click", () => {
        if (!document.body.classList.contains("is-open")) return;
        Music.toggle();
      });
    });
  }

  /* ═════════════════════════ PRELOADER ═════════════════════════ */
  let invitationOpened = false;

  function openInvitation() {
    if (invitationOpened || !preloader) return;
    invitationOpened = true;

    // Start music inside the user gesture so browsers allow audio.
    Music.start();

    preloader.classList.add("opening");
    document.body.classList.add("is-open");

    const fast = reduceMotion ? 60 : 0;
    const unlockAt = fast ? 80 : 1050;
    const hideAt = fast ? 180 : 1850;
    const removeAt = fast ? 320 : 2350;

    setTimeout(() => {
      document.body.classList.remove("is-locked");
      if (site) site.removeAttribute("inert");
      $$(".skip-link, #musicToggle").forEach((el) => el.removeAttribute("inert"));
      const active = document.activeElement;
      if (active === openInviteBtn && heroTitle) {
        heroTitle.setAttribute("tabindex", "-1");
        heroTitle.focus({ preventScroll: true });
      }
    }, unlockAt);

    setTimeout(() => preloader.classList.add("is-gone"), hideAt);
    setTimeout(() => {
      if (preloader && preloader.parentNode) preloader.parentNode.removeChild(preloader);
    }, removeAt);
  }

  function initPreloader() {
    if (!preloader) {
      document.body.classList.remove("is-locked");
      if (site) site.removeAttribute("inert");
      document.body.classList.add("is-open");
      return;
    }

    // Make everything behind the doors inert while the invitation is closed.
    if (site) site.setAttribute("inert", "");
    $$(".skip-link, #musicToggle").forEach((el) => el.setAttribute("inert", ""));

    if (openInviteBtn) {
      openInviteBtn.addEventListener("click", openInvitation);
      setTimeout(() => {
        if (!invitationOpened && document.visibilityState === "visible") {
          openInviteBtn.focus({ preventScroll: true });
        }
      }, 500);
    }

    // Convenience: tapping the doors also opens them.
    preloader.addEventListener("click", (event) => {
      if (event.target.closest("#openInvite")) return;
      if (event.target.closest(".preloader__content")) return;
      openInvitation();
    });
  }

  /* ══════════════════════════ COUNTDOWN ══════════════════════════ */
  const WEDDING_DATE = new Date("2027-03-14T18:30:00+05:30"); // 14 Mar 2027, 6:30 PM IST

  function initCountdown() {
    if (!countdownEl) return;
    const daysEl = $("[data-days]", countdownEl);
    const hoursEl = $("[data-hours]", countdownEl);
    const minutesEl = $("[data-minutes]", countdownEl);
    const secondsEl = $("[data-seconds]", countdownEl);
    const dateCaption = $(".countdown__date");
    const pad = (n) => String(n).padStart(2, "0");

    function tick() {
      const diff = WEDDING_DATE.getTime() - Date.now();
      if (diff <= 0) {
        daysEl.textContent = "00";
        hoursEl.textContent = "00";
        minutesEl.textContent = "00";
        secondsEl.textContent = "00";
        if (dateCaption) dateCaption.textContent = "We are married — thank you for the love";
        countdownEl.setAttribute("aria-label", "The wedding day has arrived");
        return false;
      }
      const total = Math.floor(diff / 1000);
      daysEl.textContent = pad(Math.floor(total / 86400));
      hoursEl.textContent = pad(Math.floor((total % 86400) / 3600));
      minutesEl.textContent = pad(Math.floor((total % 3600) / 60));
      secondsEl.textContent = pad(total % 60);
      return true;
    }

    if (tick()) {
      const timer = setInterval(() => {
        if (!tick()) clearInterval(timer);
      }, 1000);
    }
  }

  /* ═════════════════════════ SCROLL REVEALS ═════════════════════════ */
  function initReveals() {
    const reveals = $$(".reveal");
    if (!reveals.length) return;

    // Gentle stagger inside the event grid.
    $$(".events__grid .event-card").forEach((card, index) => {
      card.style.setProperty("--delay", `${(index % 3) * 0.09}s`);
    });

    if (reduceMotion || !("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -7% 0px" }
    );

    reveals.forEach((el) => observer.observe(el));
  }

  /* ═══════════════════════════ HEADER ═══════════════════════════ */
  function initHeader() {
    const header = $("#siteHeader");
    if (!header) return;
    let ticking = false;
    const update = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 18);
      ticking = false;
    };
    update();
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
  }

  /* ═════════════════════════ MOBILE MENU ═════════════════════════ */
  function initMenu() {
    if (!menuBtn || !mobileMenu) return;
    let lastFocus = null;

    const focusable = () =>
      $$('a[href], button:not([disabled])', mobileMenu).filter(
        (el) => el.offsetParent !== null || el === menuClose
      );

    function openMenu() {
      lastFocus = document.activeElement;
      mobileMenu.removeAttribute("inert");
      mobileMenu.setAttribute("aria-hidden", "false");
      mobileMenu.classList.add("is-open");
      menuBtn.setAttribute("aria-expanded", "true");
      document.body.classList.add("menu-open");
      if (menuClose) setTimeout(() => menuClose.focus({ preventScroll: true }), 120);
    }

    function closeMenu({ restoreFocus = true } = {}) {
      if (!mobileMenu.classList.contains("is-open")) return;
      mobileMenu.classList.remove("is-open");
      mobileMenu.setAttribute("aria-hidden", "true");
      mobileMenu.setAttribute("inert", "");
      menuBtn.setAttribute("aria-expanded", "false");
      document.body.classList.remove("menu-open");
      if (restoreFocus && lastFocus && typeof lastFocus.focus === "function") {
        lastFocus.focus({ preventScroll: true });
      }
    }

    menuBtn.addEventListener("click", () => {
      if (mobileMenu.classList.contains("is-open")) closeMenu();
      else openMenu();
    });
    if (menuClose) menuClose.addEventListener("click", () => closeMenu());

    $$("a", mobileMenu).forEach((link) => {
      link.addEventListener("click", () => closeMenu({ restoreFocus: false }));
    });

    document.addEventListener("keydown", (event) => {
      if (!mobileMenu.classList.contains("is-open")) return;
      if (event.key === "Escape") {
        closeMenu();
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusable();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 960) closeMenu({ restoreFocus: false });
    });
  }

  /* ═══════════════════════════ CALENDAR ═══════════════════════════ */
  function initCalendar() {
    const btn = $("#calendarBtn");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const lines = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Manish weds Eshika//Wedding Invitation//EN",
        "CALSCALE:GREGORIAN",
        "METHOD:PUBLISH",
        "BEGIN:VEVENT",
        "UID:manish-weds-eshika-20270314@wedding.local",
        "DTSTAMP:20260101T000000Z",
        "DTSTART:20270314T130000Z",
        "DTEND:20270314T180000Z",
        "SUMMARY:Manish weds Eshika — Wedding",
        "LOCATION:The Olive Grove Lawns, Amer Road, Jaipur, Rajasthan 302002",
        "DESCRIPTION:Join us for the wedding of Manish and Eshika. Muhurat at 8:15 PM. Dress code: traditional formal.",
        "BEGIN:VALARM",
        "TRIGGER:-P1D",
        "ACTION:DISPLAY",
        "DESCRIPTION:Manish weds Eshika tomorrow",
        "END:VALARM",
        "END:VEVENT",
        "END:VCALENDAR"
      ];
      try {
        const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "Manish-weds-Eshika.ics";
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 2000);
        showToast("Calendar invite downloaded — see you in Jaipur.");
      } catch (error) {
        showToast("Couldn’t download the calendar file. Please try again.");
      }
    });
  }

  /* ══════════════════════════ COPY ADDRESS ══════════════════════════ */
  function initCopyAddress() {
    const btn = $("#copyAddress");
    if (!btn) return;
    const address = "The Olive Grove Lawns, Amer Road, near Jal Mahal, Jaipur, Rajasthan 302002";

    function legacyCopy(text) {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.top = "-9999px";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      let ok = false;
      try {
        ok = document.execCommand("copy");
      } catch (error) {
        ok = false;
      }
      area.remove();
      return ok;
    }

    btn.addEventListener("click", async () => {
      let copied = false;
      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(address);
          copied = true;
        } catch (error) {
          copied = legacyCopy(address);
        }
      } else {
        copied = legacyCopy(address);
      }
      showToast(
        copied
          ? "Venue address copied to your clipboard."
          : "Couldn’t copy automatically — the address is on the map above."
      );
    });
  }



  /* ═════════════════════════ HERO PETALS ═════════════════════════ */
  function initPetals() {
    const layer = $("#petals");
    if (!layer || reduceMotion) return;
    const colors = ["#C7A15B", "#E3C88C", "#9AA878", "#F5F0DF", "#B6A06A"];
    const total = window.innerWidth < 640 ? 12 : 20;
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < total; i += 1) {
      const petal = document.createElement("span");
      petal.className = "petal";
      petal.setAttribute("aria-hidden", "true");
      petal.style.setProperty("--x", `${Math.round(Math.random() * 100)}%`);
      petal.style.setProperty("--size", `${(6 + Math.random() * 9).toFixed(1)}px`);
      petal.style.setProperty("--dur", `${(13 + Math.random() * 12).toFixed(1)}s`);
      petal.style.setProperty("--delay", `${(-Math.random() * 22).toFixed(1)}s`);
      petal.style.setProperty("--drift", `${(Math.random() * 140 - 70).toFixed(0)}px`);
      petal.style.setProperty("--opacity", (0.28 + Math.random() * 0.42).toFixed(2));
      petal.style.setProperty("--petal-color", colors[i % colors.length]);
      fragment.appendChild(petal);
    }
    layer.appendChild(fragment);
  }

  /* ?????????????????????????? EVENTS CAROUSEL (mobile) ?????????????????????????? */
  function initEventsCarousel() {
    const grid = $(".events__grid");
    const dots = $$("#eventsDots span");
    const hint = $(".events__swipe-hint");
    if (!grid || !dots.length) return;
    const cards = $$(".event-card", grid);
    if (!cards.length) return;

    function setActive(index) {
      dots.forEach((d, i) => d.classList.toggle("is-active", i === index));
      cards.forEach((c, i) => c.classList.toggle("is-active", i === index));
    }

    function getActiveIndex() {
      const center = grid.scrollLeft + grid.clientWidth / 2;
      let best = 0;
      let bestDist = Infinity;
      cards.forEach((card, i) => {
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const dist = Math.abs(center - cardCenter);
        if (dist < bestDist) { bestDist = dist; best = i; }
      });
      return best;
    }

    let raf = null;
    grid.addEventListener("scroll", () => {
      if (hint && !hint.classList.contains("is-hidden")) hint.classList.add("is-hidden");
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setActive(getActiveIndex()));
    }, { passive: true });

    dots.forEach((dot, i) => {
      dot.addEventListener("click", () => {
        const card = cards[i];
        if (!card) return;
        const left = card.offsetLeft - (grid.clientWidth - card.offsetWidth) / 2;
        grid.scrollTo({ left: Math.max(0, left), behavior: reduceMotion ? "auto" : "smooth" });
      });
    });

    // initial
    setActive(0);
  }

  /* ───────────────────── EVENT CARD DETAILS ───────────────────── */
  function initEventCards() {
    const cards = $$(".event-card");
    if (!cards.length) return;

    cards.forEach((card) => {
      const hint = $(".event-card__hint-text", card);
      const setOpen = (open) => {
        card.classList.toggle("is-open", open);
        card.setAttribute("aria-expanded", String(open));
        if (hint) hint.textContent = open ? "Hide details" : "Tap for details";
      };

      let pointerStartX = 0;
      let pointerStartY = 0;
      let pointerMoved = false;

      card.addEventListener("pointerdown", (event) => {
        pointerStartX = event.clientX;
        pointerStartY = event.clientY;
        pointerMoved = false;
      });
      card.addEventListener("pointermove", (event) => {
        if (pointerMoved) return;
        const dx = Math.abs(event.clientX - pointerStartX);
        const dy = Math.abs(event.clientY - pointerStartY);
        if (dx > 8 || dy > 8) pointerMoved = true;
      });

      card.addEventListener("click", (event) => {
        if (pointerMoved) return;
        if (event.target instanceof Element && event.target.closest("a, button:not(.event-card)")) return;
        setOpen(!card.classList.contains("is-open"));
      });

      card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          setOpen(!card.classList.contains("is-open"));
        }
      });
    });
  }

  /* ──────────────────── IMAGE DOWNLOAD GUARD ──────────────────── */
  function initImageGuard() {
    $$("img").forEach((img) => img.setAttribute("draggable", "false"));

    // No right-click / long-press "Save image as…" on photos or icons.
    document.addEventListener("contextmenu", (event) => {
      if (event.target instanceof Element && event.target.closest("img")) {
        event.preventDefault();
        showToast("This image is protected — thank you for celebrating with us.");
      }
    });

    // No click-drag of images into the desktop or a new tab.
    document.addEventListener("dragstart", (event) => {
      if (event.target instanceof Element && event.target.tagName === "IMG") {
        event.preventDefault();
      }
    });
  }

  /* ═════════════════════════ INITIALISE ═════════════════════════ */
  function init() {
    if (site && !document.body.classList.contains("is-open")) {
      site.setAttribute("inert", "");
    }
    initPreloader();
    bindMusicControls();
    initCountdown();
    initReveals();
    initHeader();
    initMenu();
    initCalendar();
    initCopyAddress();
    initEventsCarousel();
    initEventCards();
    initPetals();
    initImageGuard();

    // Add smooth in-page focus targets for the title.
    if (heroTitle) heroTitle.setAttribute("tabindex", "-1");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
