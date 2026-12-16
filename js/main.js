(function () {
  "use strict";

  const CFG = window.SITE_CONFIG || {};
  const CARS = window.CARS || [];
  const CATS = window.CAR_CATEGORIES || [];
  // Tarjima (js/i18n.js). Fayl ulanmagan bo'lsa ham sayt ishlashi uchun zaxira.
  const I18N = window.I18N || { lang: "uz", t: (k) => k };
  const T = I18N.t;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const modelUrl = (id) => `model.html?id=${encodeURIComponent(id)}`;
  const heroSrc = (car) => ({
    desktop: car.heroDesktop || `images/hero/${car.id}-desktop.jpg`,
    mobile: car.heroMobile || `images/hero/${car.id}-mobile.jpg`,
  });

  /* ---------- Config -> sahifa ---------- */
  $$("[data-phone-link]").forEach((a) => (a.href = "tel:" + CFG.phone));
  $$("[data-phone-text]").forEach((el) => (el.textContent = CFG.phoneDisplay));
  $$("[data-instagram]").forEach((a) => (a.href = CFG.instagram));
  $$("[data-youtube]").forEach((a) => (a.href = CFG.youtube));
  $$("[data-address]").forEach((el) => (el.textContent = CFG.address));
  $$("[data-hours]").forEach((el) => (el.textContent = CFG.workHours));
  $("#year").textContent = new Date().getFullYear();
  // Xarita (js/config.js: mapQuery, mapZoom). Til saytdagi tanlangan tilga mos.
  $$("[data-map]").forEach((f) => {
    if (!CFG.mapQuery) { f.closest(".cx-map").hidden = true; return; }
    const hl = { uz: "uz", ru: "ru", en: "en", zh: "zh-CN" }[I18N.lang] || "uz";
    f.src = `https://www.google.com/maps?q=${encodeURIComponent(CFG.mapQuery)}&z=${CFG.mapZoom || 15}&hl=${hl}&output=embed`;
  });

  /* ---------- Avtomobil siluetlari (rasm bo'lmaganda) ---------- */
  const COLORS = [
    ["#ffffff", "#c9ced8"],
    ["#e8eaee", "#9aa1ae"],
    ["#3ccbec", "#007f9c"],
    ["#5d6675", "#2a303b"],
  ];
  const SHAPES = {
    suv: {
      body: "M28,148 L30,80 Q32,58 52,56 L300,54 Q318,54 330,64 L372,96 L436,104 Q456,108 458,128 L458,148 Q458,156 450,156 L36,156 Q28,156 28,148Z",
      glass: ["M50,66 L50,96 L150,96 L150,66Z", "M160,66 L160,96 L260,96 L260,66Z", "M270,66 L270,96 L360,98 L322,70 Q316,66 306,66Z"],
      wheels: [112, 378], tail: [28, 76, 6, 20], head: [440, 110, 16, 8],
    },
    mpv: {
      body: "M28,148 L30,72 Q32,50 56,48 L318,46 Q338,46 352,58 L404,100 L440,106 Q458,110 458,128 L458,148 Q458,156 450,156 L36,156 Q28,156 28,148Z",
      glass: ["M50,60 L50,96 L140,96 L140,60Z", "M150,60 L150,96 L245,96 L245,60Z", "M255,60 L255,96 L325,96 L325,60Z", "M335,60 L335,98 L392,100 L350,62Z"],
      wheels: [112, 378], tail: [28, 70, 6, 22], head: [442, 112, 14, 8],
    },
    van: {
      body: "M28,148 L30,72 Q32,50 56,48 L318,46 Q338,46 352,58 L404,100 L440,106 Q458,110 458,128 L458,148 Q458,156 450,156 L36,156 Q28,156 28,148Z",
      glass: ["M335,60 L335,98 L392,100 L350,62Z", "M268,60 L268,96 L325,96 L325,60Z"],
      lines: ["M258,52 L258,150", "M150,52 L150,150"],
      wheels: [112, 378], tail: [28, 70, 6, 22], head: [442, 112, 14, 8],
    },
    minibus: {
      body: "M24,148 L24,46 Q24,30 42,30 L380,30 Q398,30 404,46 L426,96 L448,104 Q460,108 460,124 L460,148 Q460,156 452,156 L32,156 Q24,156 24,148Z",
      glass: ["M44,44 L44,90 L104,90 L104,44Z", "M112,44 L112,90 L172,90 L172,44Z", "M180,44 L180,90 L240,90 L240,44Z", "M248,44 L248,90 L308,90 L308,44Z", "M316,44 L316,90 L374,90 L374,44Z", "M384,44 L384,92 L420,96 L400,48Z"],
      wheels: [100, 392], tail: [24, 96, 6, 26], head: [444, 110, 14, 8],
    },
    "minibus-van": {
      body: "M24,148 L24,46 Q24,30 42,30 L380,30 Q398,30 404,46 L426,96 L448,104 Q460,108 460,124 L460,148 Q460,156 452,156 L32,156 Q24,156 24,148Z",
      glass: ["M384,44 L384,92 L420,96 L400,48Z", "M318,44 L318,90 L374,90 L374,44Z"],
      lines: ["M306,36 L306,150", "M170,36 L170,150"],
      wheels: [100, 392], tail: [24, 96, 6, 26], head: [444, 110, 14, 8],
    },
    pickup: {
      body: "M26,148 L26,98 L200,98 L204,62 Q206,52 220,52 L320,52 Q338,52 350,64 L382,98 L438,106 Q458,110 458,128 L458,148 Q458,156 450,156 L34,156 Q26,156 26,148Z",
      glass: ["M218,62 L216,94 L282,94 L282,62Z", "M292,62 L292,94 L370,98 L338,68 Q332,62 322,62Z"],
      lines: ["M26,104 L200,104"],
      wheels: [112, 380], tail: [26, 104, 6, 18], head: [440, 112, 16, 8],
    },
  };
  let svgUid = 0;
  function carSvg(car, idx) {
    const s = SHAPES[car.shape] || SHAPES.suv;
    const [c1, c2] = COLORS[idx % COLORS.length];
    const id = "g" + ++svgUid;
    const wheel = (x) =>
      `<circle class="tire" cx="${x}" cy="156" r="29"/><circle class="rim" cx="${x}" cy="156" r="15"/><circle class="tire" cx="${x}" cy="156" r="5"/>`;
    return `<svg class="car-svg" viewBox="0 0 484 200" role="img" aria-label="${esc(car.name)}">
      <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>
      <ellipse cx="242" cy="186" rx="220" ry="8" fill="rgba(0,0,0,.18)"/>
      <path d="${s.body}" fill="url(#${id})"/>
      ${s.glass.map((d) => `<path class="glass" d="${d}"/>`).join("")}
      ${(s.lines || []).map((d) => `<path class="line" d="${d}"/>`).join("")}
      <path class="line" d="M40,128 L446,128"/>
      <rect class="tail" x="${s.tail[0]}" y="${s.tail[1]}" width="${s.tail[2]}" height="${s.tail[3]}" rx="2"/>
      <rect class="light" x="${s.head[0]}" y="${s.head[1]}" width="${s.head[2]}" height="${s.head[3]}" rx="3"/>
      ${s.wheels.map(wheel).join("")}
      <text x="242" y="122" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="13" letter-spacing="3" fill="rgba(0,0,0,.25)">JAC</text>
    </svg>`;
  }

  // Rasm bo'lsa rasmni, bo'lmasa siluetni joylaydi
  function mountMedia(container, car) {
    const idx = CARS.indexOf(car);
    container.innerHTML = carSvg(car, idx);
    if (!car.image) return;
    const img = new Image();
    img.alt = car.name;
    img.onload = () => { container.innerHTML = ""; container.appendChild(img); };
    img.src = car.image;
  }

  /* ---------- Kunduzgi / tungi rejim ---------- */
  const root = document.documentElement;
  const themeBtn = $("#themeToggle");
  const themeMeta = $('meta[name="theme-color"]');
  function applyTheme(t, animate) {
    if (animate) {
      root.classList.add("theme-anim");
      setTimeout(() => root.classList.remove("theme-anim"), 400);
    }
    root.setAttribute("data-theme", t);
    const dark = t === "dark";
    themeBtn.setAttribute("aria-label", dark ? T("theme.toLight") : T("theme.toDark"));
    themeBtn.title = dark ? T("theme.light") : T("theme.dark");
    themeMeta.content = dark ? "#07111a" : "#ffffff";
  }
  applyTheme(root.getAttribute("data-theme") || "light", false);
  themeBtn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next, true);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });
  // Foydalanuvchi o'zi tanlamagan bo'lsa — qurilma sozlamasiga ergashadi
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
    let saved = null;
    try { saved = localStorage.getItem("theme"); } catch (err) {}
    if (!saved) applyTheme(e.matches ? "dark" : "light", true);
  });

  /* ---------- Header ---------- */
  const header = $("#header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 20);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- "Modellar" ochiladigan menyusi ---------- */
  const navModels = $("#navModels");
  if (navModels) {
    const ddBtn = $(".nav-dd__btn", navModels);
    const ddList = $(".nav-dd__menu", navModels);
    const currentId = new URLSearchParams(location.search).get("id");
    ddList.innerHTML = CARS.map((c) => `
      <a class="nav-dd__item${c.id === currentId ? " is-current" : ""}" href="${modelUrl(c.id)}"${c.id === currentId ? ' aria-current="page"' : ""}>
        <span class="nav-dd__img"><img src="${c.image}" alt="" loading="lazy" /></span>
        <span><span class="nav-dd__name">${c.name}</span><span class="nav-dd__tag">${c.tagline}</span></span>
      </a>`).join("");
    const setDd = (open) => {
      navModels.classList.toggle("is-open", open);
      ddBtn.setAttribute("aria-expanded", open);
    };
    ddBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      setDd(!navModels.classList.contains("is-open"));
    });
    document.addEventListener("click", (e) => { if (!navModels.contains(e.target)) setDd(false); });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && navModels.classList.contains("is-open")) { setDd(false); ddBtn.focus(); }
    });
  }

  const burger = $("#burger");
  const nav = $("#nav");
  burger.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    burger.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", open);
  });
  $$("#nav a").forEach((a) => a.addEventListener("click", () => {
    nav.classList.remove("is-open");
    burger.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
  }));

  /* ---------- So'nggi yangiliklar (js/news.js) ---------- */
  const ALL_NEWS = (window.NEWS || []).filter((n) => n && n.title);
  const NEWS = ALL_NEWS.slice(0, 3);
  const newsUrl = (n) => `yangilik.html?id=${encodeURIComponent(n.id)}`;
  // Yangilik kartochkasi: id bo'lsa o'z sahifasiga, aks holda "link" manziliga olib boradi
  const newsCard = (n) => {
    const href = n.id ? newsUrl(n) : n.link || "";
    const ext = /^https?:\/\//.test(href);
    const tag = href ? "a" : "article";
    const attrs = href ? ` href="${esc(href)}"${ext ? ' target="_blank" rel="noopener"' : ""}` : "";
    return `<${tag} class="ncard"${attrs}>
        ${n.image ? `<div class="ncard__img"><img src="${esc(n.image)}" alt="" loading="lazy" /></div>` : ""}
        <div class="ncard__body">
          ${n.date ? `<span class="ncard__date">${esc(n.date)}</span>` : ""}
          <h3 class="ncard__title">${esc(n.title)}</h3>
          ${n.text ? `<p class="ncard__text">${esc(n.text)}</p>` : ""}
          ${!n.id && n.link ? `<span class="ncard__more">${esc(T("btn.more"))}</span>` : ""}
        </div>
      </${tag}>`;
  };
  const newsGrid = $("#newsGrid");
  // Yangilik bo'lmasa, menyudagi "Yangiliklar" bandi ham ko'rinmaydi
  if (!NEWS.length) $$("[data-news-link]").forEach((a) => (a.hidden = true));
  if (newsGrid && NEWS.length) {
    newsGrid.innerHTML = NEWS.map(newsCard).join("");
    $("#news").hidden = false;
    // Boshqa sahifadan "Yangiliklar" orqali kelganda (index.html#news) shu bo'limga o'tamiz
    if (location.hash === "#news") {
      const toNews = () => $("#news").scrollIntoView({ behavior: "auto" });
      setTimeout(toNews, 150);
      window.addEventListener("load", toNews);
    }
  }

  /* ---------- Yangilik sahifasi (yangilik.html?id=...) ---------- */
  const np = $("#newsPage");
  if (np) {
    const id = new URLSearchParams(location.search).get("id");
    const n = ALL_NEWS.find((x) => x.id && x.id === id);
    if (!n) {
      np.innerHTML = `
        <section class="section mp-missing"><div class="container">
          <h1>${esc(T("np.missing.t"))}</h1>
          <p>${esc(T("np.missing.p"))}</p>
          <a class="btn btn--primary btn--lg" href="index.html#news">${esc(T("np.all"))}</a>
        </div></section>`;
    } else {
      document.title = `${n.title} — JAC MOTORS Xorazm`;
      // Matn: oddiy qatorlar xatboshi, "- " bilan boshlanganlari ro'yxat
      const lines = (Array.isArray(n.body) ? n.body : []).map((t) => String(t).trim()).filter(Boolean);
      let body = "";
      let list = [];
      const flush = () => {
        if (list.length) body += `<ul>${list.map((li) => `<li>${esc(li)}</li>`).join("")}</ul>`;
        list = [];
      };
      // Matn bo'sh bo'lsa, "text" bannerda chiqadi; katta raqam bo'lsa, pastda chiqadi
      (lines.length ? lines : n.highlight && n.highlight.value ? [n.text || ""] : []).forEach((t) => {
        if (/^-\s+/.test(t)) list.push(t.replace(/^-\s+/, ""));
        else { flush(); if (t) body += `<p>${esc(t)}</p>`; }
      });
      flush();

      const car = n.model ? CARS.find((c) => c.id === n.model) : null;
      const prices = (n.prices || []).filter((x) => x && x.value);
      const sections = (n.sections || []).filter((x) => x && (x.title || x.text));
      const hl = n.highlight && n.highlight.value ? n.highlight : null;

      // Aksiya muddati: necha kun qolgani va chiziq
      let days = "";
      const dl = n.deadline;
      if (dl && (dl.text || dl.end)) {
        const toDate = (v) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || ""); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; };
        const start = toDate(dl.start), endDay = toDate(dl.end);
        let note = "", pct = null;
        if (endDay) {
          const end = new Date(endDay.getFullYear(), endDay.getMonth(), endDay.getDate() + 1); // oxirgi kun ham kiradi
          const now = new Date();
          const left = Math.max(0, Math.ceil((end - now) / 864e5));
          if (start && now < start) note = T("np.soon");
          else if (!left) note = T("np.ended");
          else note = T("np.daysLeft").replace("{n}", left);
          if (start) {
            const total = (end - start) / 864e5;
            pct = Math.min(100, Math.max(0, ((now - start) / 864e5 / total) * 100));
          }
        }
        days = `
            <div class="nb-days">
              <div class="nb-days__row"><span>${esc(dl.text || "")}</span>${note ? `<span>${esc(note)}</span>` : ""}</div>
              ${pct !== null ? `<div class="nb-bar"><i style="width:${pct.toFixed(1)}%"></i></div>` : ""}
            </div>`;
      }

      np.innerHTML = `
        <section class="nb-banner${prices.length ? " nb--overlap" : ""}">
          <div class="container">
            <nav class="pp-crumbs" aria-label="${esc(T("mp.crumbs"))}"><a href="index.html">${esc(T("mp.home"))}</a> <span aria-hidden="true">/</span> <a href="index.html#news">${esc(T("nav.news"))}</a></nav>
            <div class="nb-top">
              <div class="nb-text">
                <span class="nb-eyebrow">${esc(n.eyebrow || n.date || T("nav.news"))}</span>
                <h1 class="nb-title">${esc(n.title)}</h1>
                ${hl
                  ? `<span class="nb-big">${esc(hl.value)}${hl.note ? `<small>${esc(hl.note)}</small>` : ""}</span>`
                  : n.text ? `<p class="nb-lead">${esc(n.text)}</p>` : ""}
              </div>
              ${n.image ? `<div class="nb-car"><img src="${esc(n.image)}" alt="${esc(car ? car.name : n.title)}" /></div>` : ""}
            </div>
          </div>
        </section>
        <section class="nb-main">
          <div class="container">
            ${prices.length ? `<div class="nb-cards">${prices.map((x) => `
              <div class="nb-card${x.accent ? " nb-card--hl" : ""}"><small>${esc(x.label || "")}</small><b>${esc(x.value)}</b></div>`).join("")}
            </div>` : ""}
            ${days}
            <div class="nb-prose">${body}</div>
            ${sections.length ? `<div class="nb-two">${sections.map((x) => `
              <div class="nb-q">${x.title ? `<h2>${esc(x.title)}</h2>` : ""}${x.text ? `<p>${esc(x.text)}</p>` : ""}</div>`).join("")}
            </div>` : ""}
            <div class="nb-apply">
              <h3 class="nb-apply__title">${esc(car ? T("np.form.t").replace("{name}", car.name) : T("np.form.tAny"))}</h3>
              <p class="nb-apply__p">${esc(T("np.form.p"))}</p>
              <form class="form nb-form" novalidate>
                <input type="hidden" name="model" value="${esc(car ? car.name : "")}" />
                <input type="hidden" name="comment" value="" />
                <label class="field"><span>${esc(T("f.name"))}</span>
                  <input type="text" name="name" autocomplete="given-name" placeholder="${esc(T("f.name.ph"))}" required minlength="2" />
                  <em class="field__error">${esc(T("f.name.err"))}</em></label>
                <label class="field"><span>${esc(T("f.surname"))}</span>
                  <input type="text" name="surname" autocomplete="family-name" placeholder="${esc(T("f.surname.ph"))}" required minlength="2" />
                  <em class="field__error">${esc(T("f.surname.err"))}</em></label>
                <label class="field"><span>${esc(T("f.phone"))}</span>
                  <input type="tel" name="phone" autocomplete="tel" inputmode="tel" placeholder="+998 __ ___ __ __" required />
                  <em class="field__error">${esc(T("f.phone.err"))}</em></label>
                <button type="submit" class="btn btn--lg nb-form__btn">${esc(T("f.submit"))}</button>
                <p class="form__status" role="status" aria-live="polite"></p>
              </form>
              <div class="nb-apply__foot">
                <span>${esc(dl && dl.text ? dl.text : "")}</span>
                ${car
                  ? `<a href="model.html?id=${encodeURIComponent(car.id)}">${esc(T("np.aboutCar").replace("{name}", car.name))}</a>`
                  : `<a href="index.html#models">${esc(T("np.models"))}</a>`}
              </div>
            </div>
          </div>
        </section>
`;
      // Ariza formasi: bosh sahifadagi forma bilan bir xil tekshiruv va yuborish
      const newsForm = $(".nb-form", np);
      if (newsForm) bindLeadForm(newsForm, "Yangilik: " + n.title);
    }
  }

  // Test-drayv formasiga o'tish (forma bo'lmagan sahifada — bosh sahifaga yo'naltiradi)
  let goTestDrive = (id) => { location.href = `index.html?model=${encodeURIComponent(id)}#test-drive`; };

  /* ---------- Hero slayder ---------- */
  if ($("#hero")) {
  const SLIDE_MS = CFG.heroSlideMs || 3500;
  // Kompyuterda animatsiyalar uzunroq, shuning uchun slayd biroz ko'proq turadi
  const isDesktop = matchMedia("(min-width: 768px)");
  const slideMs = () => (isDesktop.matches ? CFG.heroSlideMsDesktop || 4000 : SLIDE_MS);
  // Kompyuterda yozuvlar navbat bilan chap/o'ng tomonda chiqadi
  const sideOf = (i) => CARS[i].heroSide || (i % 2 === 0 ? "left" : "right");
  const hero = $("#hero");
  const slidesBox = $("#heroSlides");
  const dotsBox = $("#heroDots");
  const heroTitle = $("#heroTitle");
  const heroSub = $("#heroSub");
  const heroTag = $("#heroTag");
  const heroText = $("#heroText");
  const heroCta = $(".hero__cta", hero);

  slidesBox.innerHTML = CARS.map((car, i) => `
    <div class="slide no-photo" data-side="${sideOf(i)}" role="group" aria-roledescription="slide" aria-label="${i + 1} / ${CARS.length}: ${esc(car.name)}">
      <picture>
        <source media="(max-width: 767px)" data-srcset="${esc(heroSrc(car).mobile)}" />
        <img alt="${esc(car.name)}" data-src="${esc(heroSrc(car).desktop)}" decoding="async" style="object-position:${esc(car.heroFocus || "50% 50%")}" />
      </picture>
      <div class="slide__fallback">${carSvg(car, i)}</div>
    </div>`).join("");
  dotsBox.innerHTML = CARS.map((c, i) => `<button role="tab" aria-label="${esc(c.name)}"></button>`).join("");
  const slides = $$(".slide", slidesBox);
  const dots = $$("button", dotsBox);

  // Rasmni faqat kerak bo'lganda yuklaydi (avval joriy, keyin keyingi slayd)
  function loadSlide(i) {
    const sl = slides[i];
    if (!sl || sl.dataset.loaded) return;
    sl.dataset.loaded = "1";
    const img = $("img", sl);
    const src = $("source", sl);
    img.onload = () => sl.classList.remove("no-photo");
    img.onerror = () => {
      // Telefon rasmi yo'q bo'lsa — kompyuter rasmini ishlatamiz
      if (src && src.parentNode) { src.remove(); img.src = img.dataset.src + (img.dataset.src.includes("?") ? "&" : "?") + "d"; return; }
      sl.classList.add("no-photo");
    };
    src.srcset = src.dataset.srcset;
    img.src = img.dataset.src;
  }

  // Sarlavhani so'zlarga bo'lib, har birini navbat bilan chiqaradi
  function setHeroText(car) {
    heroTag.textContent = car.tagline;
    heroTitle.innerHTML = car.name.split(" ").map((w, k) => `<span class="w"><span style="--i:${k}">${esc(w)}</span></span>`).join(" ");
    heroSub.textContent = car.heroText || car.description.split(". ")[0].replace(/\.$/, "") + ".";
    hero.dataset.side = sideOf(CARS.indexOf(car));
    [heroText, heroCta].forEach((el) => el.classList.remove("is-out", "is-in"));
    void heroText.offsetWidth;
    [heroText, heroCta].forEach((el) => el.classList.add("is-in"));
  }

  let heroIdx = -1, heroTimer = null;
  function showHero(i) {
    i = (i + CARS.length) % CARS.length;
    if (i === heroIdx) return;
    heroIdx = i;
    const car = CARS[i];
    loadSlide(i);
    loadSlide((i + 1) % CARS.length);
    slides.forEach((s, j) => { s.classList.toggle("is-active", j === i); s.setAttribute("aria-hidden", j !== i); });
    dots.forEach((d, j) => {
      d.classList.remove("is-active");
      d.setAttribute("aria-selected", j === i);
    });
    hero.style.setProperty("--slide-ms", slideMs() + "ms");
    void dotsBox.offsetWidth; // progress animatsiyasini qayta boshlash
    dots[i].classList.add("is-active");
    if (heroText.classList.contains("is-in")) {
      [heroText, heroCta].forEach((el) => { el.classList.remove("is-in"); el.classList.add("is-out"); });
      setTimeout(() => setHeroText(car), isDesktop.matches ? 380 : 320);
    } else {
      setHeroText(car);
    }
  }
  function startHero() {
    clearInterval(heroTimer);
    heroTimer = setInterval(() => showHero(heroIdx + 1), slideMs());
    hero.classList.remove("is-paused");
  }
  function stopHero() { clearInterval(heroTimer); heroTimer = null; hero.classList.add("is-paused"); }

  dots.forEach((d, i) => d.addEventListener("click", () => { showHero(i); startHero(); }));
  $("#heroMore").addEventListener("click", () => { location.href = modelUrl(CARS[heroIdx].id); });
  $("#heroTd").addEventListener("click", () => goTestDrive(CARS[heroIdx].id));

  // Telefonda barmoq bilan surish
  let touchX = null;
  hero.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  hero.addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    touchX = null;
    if (Math.abs(dx) > 50) { showHero(heroIdx + (dx < 0 ? 1 : -1)); startHero(); }
  });
  // Boshqa tabga o'tilganda to'xtaydi
  document.addEventListener("visibilitychange", () => (document.hidden ? stopHero() : startHero()));

  showHero(0);
  startHero();
  }

  /* ---------- Modellar ---------- */
  const grid = $("#carsGrid");
  const filters = $("#filters");
  const catLabel = (id) => (CATS.find((c) => c.id === id) || {}).label || "";
  if (grid) {

  filters.innerHTML = CATS.map((c, i) =>
    `<button role="tab" data-cat="${c.id}" class="${i === 0 ? "is-active" : ""}" aria-selected="${i === 0}">${esc(c.label)}</button>`).join("");
  filters.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn || btn.classList.contains("is-active")) return;
    $$("button", filters).forEach((b) => { b.classList.toggle("is-active", b === btn); b.setAttribute("aria-selected", b === btn); });
    renderCars(btn.dataset.cat);
  });

  const pager = $("#carsPager");
  const dotsWrap = $("#carsDots");
  const prevBtn = $("#carsPrev");
  const nextBtn = $("#carsNext");
  let cards = [];

  function renderCars(cat = "all") {
    const list = cat === "all" ? CARS : CARS.filter((c) => c.category === cat);
    grid.innerHTML = list.map((c, i) => `
      <article class="mcard" style="--d:${i * 70}ms" data-id="${c.id}" aria-label="${i + 1} / ${list.length}: ${esc(c.name)}">
        <div class="mcard__head">
          <span class="mcard__tag">${esc(c.tagline)}</span>
          <h3 class="mcard__name"><a href="${modelUrl(c.id)}">${esc(c.name)}</a></h3>
        </div>
        <a class="mcard__media" href="${modelUrl(c.id)}" tabindex="-1" aria-hidden="true"></a>
        ${c.price ? `<div class="mcard__foot">
          <div class="mcard__price"><small>${esc(T("card.price"))}${c.priceTrim ? ", " + esc(c.priceTrim) : ""}</small><b>${esc(c.price)}</b></div>
          <a class="mcard__btn" href="${modelUrl(c.id)}">${esc(T("btn.more"))}</a>
        </div>` : `<a class="mcard__btn" href="${modelUrl(c.id)}">${esc(T("btn.more"))}</a>`}
      </article>`).join("");
    cards = $$(".mcard", grid);
    cards.forEach((card) => {
      const car = CARS.find((c) => c.id === card.dataset.id);
      mountMedia($(".mcard__media", card), car);
    });
    dotsWrap.innerHTML = list.map((c, i) => `<button type="button" aria-label="${esc(c.name)}" data-i="${i}"></button>`).join("");
    grid.scrollTo({ left: 0, behavior: "auto" });
    updatePager();
  }

  // Joriy kartochka (eng chapdagi ko'rinib turgan) tartib raqami
  const currentIdx = () => {
    const left = grid.scrollLeft;
    let best = 0, dist = Infinity;
    cards.forEach((c, i) => { const d = Math.abs(c.offsetLeft - grid.offsetLeft - left); if (d < dist) { dist = d; best = i; } });
    return best;
  };
  const goTo = (i) => {
    i = Math.max(0, Math.min(cards.length - 1, i));
    if (cards[i]) grid.scrollTo({ left: cards[i].offsetLeft - grid.offsetLeft, behavior: "smooth" });
  };
  function updatePager() {
    const atEnd = grid.scrollLeft + grid.clientWidth >= grid.scrollWidth - 4;
    // Oxiriga yetganda oxirgi nuqtani yoqamiz
    const idx = atEnd ? cards.length - 1 : currentIdx();
    $$("button", dotsWrap).forEach((d, i) => d.classList.toggle("is-active", i === idx));
    prevBtn.disabled = grid.scrollLeft <= 4;
    nextBtn.disabled = atEnd;
    pager.hidden = grid.scrollWidth <= grid.clientWidth + 4;
  }
  let raf = 0;
  grid.addEventListener("scroll", () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(updatePager); }, { passive: true });
  window.addEventListener("resize", updatePager);
  prevBtn.addEventListener("click", () => goTo(currentIdx() - 1));
  nextBtn.addEventListener("click", () => goTo(currentIdx() + 1));
  dotsWrap.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) goTo(+b.dataset.i); });
  grid.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); goTo(currentIdx() + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); goTo(currentIdx() - 1); }
  });

  // Kompyuterda sichqoncha bilan sudrab surish
  let drag = null;
  grid.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    drag = { x: e.clientX, left: grid.scrollLeft, moved: false };
  });
  window.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (!drag.moved && Math.abs(dx) > 6) { drag.moved = true; grid.classList.add("is-dragging"); }
    if (drag.moved) grid.scrollLeft = drag.left - dx;
  });
  window.addEventListener("pointerup", () => {
    if (!drag) return;
    const moved = drag.moved;
    drag = null;
    grid.classList.remove("is-dragging");
    if (moved) {
      goTo(currentIdx());
      // Sudrashdan keyin havola bosilib ketmasin
      grid.addEventListener("click", (ev) => { ev.preventDefault(); ev.stopPropagation(); }, { capture: true, once: true });
    }
  });
  grid.addEventListener("dragstart", (e) => e.preventDefault());

  renderCars();
  }


  /* ---------- Ariza formasi (bosh sahifa va model sahifasi uchun umumiy) ---------- */
  // Telefon maskasi: +998 XX XXX XX XX
  function formatPhone(v) {
    let d = v.replace(/\D/g, "");
    if (!d.startsWith("998")) d = "998" + d.replace(/^998?/, "");
    d = d.slice(0, 12);
    const p = d.slice(3);
    let out = "+998";
    if (p.length) out += " " + p.slice(0, 2);
    if (p.length > 2) out += " " + p.slice(2, 5);
    if (p.length > 5) out += " " + p.slice(5, 7);
    if (p.length > 7) out += " " + p.slice(7, 9);
    return out;
  }
  const phoneValid = (v) => /^998\d{9}$/.test(v.replace(/\D/g, ""));

  function buildMessage(d) {
    return [
      d.part ? "🔧 Ehtiyot qism so'rovi" : "📩 Yangi ariza (ma'lumot / test-drayv)",
      "",
      `👤 Ism: ${d.name}`,
      `👤 Familiya: ${d.surname}`,
      `📞 Telefon: ${d.phone}`,
      d.model ? `🚘 Model: ${d.model}` : "",
      d.part ? `🔧 Qism: ${d.part}` : "",
      d.comment ? `💬 Izoh: ${d.comment}` : "",
      d.page ? `🔗 Sahifa: ${d.page}` : "",
      d.lang && d.lang !== "uz" ? `🌐 Til: ${d.lang.toUpperCase()}` : "",
    ].filter(Boolean).join("\n");
  }

  // Serverdagi ariza xizmati (server/lead.py → amoCRM) kutadigan ko'rinish
  function leadPayload(d) {
    return {
      type: d.part ? "part" : "lead",
      title: d.part ? `Ehtiyot qism: ${d.part}`.slice(0, 120) : `${d.model || "Ariza"} — sayt`,
      name: d.name,
      surname: d.surname,
      phone: d.phone,
      text: [
        d.part ? "Ehtiyot qism so'rovi" : "Ariza (ma'lumot / test-drayv)",
        d.model ? `Model: ${d.model}` : "",
        d.part ? `Qism: ${d.part}` : "",
        d.comment ? `Izoh: ${d.comment}` : "",
        d.lang && d.lang !== "uz" ? `Til: ${d.lang.toUpperCase()}` : "",
      ].filter(Boolean).join("\n"),
      page: d.page, // sahifa nomini xizmatning o'zi izohga qo'shadi
      lang: d.lang,
    };
  }

  async function sendLead(data) {
    if (CFG.formEndpoint) {
      const r = await fetch(CFG.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(leadPayload(data)),
      });
      if (!r.ok) throw new Error("HTTP " + r.status);
      return;
    }
    if (CFG.telegramBotToken && CFG.telegramChatId) {
      const r = await fetch(`https://api.telegram.org/bot${CFG.telegramBotToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: CFG.telegramChatId, text: buildMessage(data) }),
      });
      if (!r.ok) throw new Error("HTTP " + r.status);
      return;
    }
    const err = new Error("not-configured");
    err.code = "not-configured";
    throw err;
  }

  // Har qanday ".form" ga tekshiruv, maska va yuborishni ulaydi
  function bindLeadForm(form, pageName) {
    const status = $(".form__status", form);
    const submitBtn = $("[type=submit]", form);
    const phoneInp = form.elements.phone;

    phoneInp.addEventListener("focus", () => { if (!phoneInp.value) phoneInp.value = "+998 "; });
    phoneInp.addEventListener("input", () => { phoneInp.value = formatPhone(phoneInp.value); });
    phoneInp.addEventListener("blur", () => { if (phoneInp.value.replace(/\D/g, "").length <= 3) phoneInp.value = ""; });

    function validate() {
      let ok = true;
      const set = (el, bad) => { el.closest(".field").classList.toggle("is-invalid", bad); if (bad) ok = false; };
      set(form.elements.name, form.elements.name.value.trim().length < 2);
      set(form.elements.surname, form.elements.surname.value.trim().length < 2);
      set(phoneInp, !phoneValid(phoneInp.value));
      return ok;
    }
    form.addEventListener("input", (e) => {
      const f = e.target.closest(".field");
      if (f && f.classList.contains("is-invalid")) validate();
    });

    function showSuccess(d) {
      form.classList.add("is-done");
      const box = document.createElement("div");
      box.className = "success";
      box.innerHTML = `
        <div class="success__icon"><svg viewBox="0 0 24 24"><path d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z"/></svg></div>
        <h3>${esc(T("ok.title", { name: d.name }))}</h3>
        <p>${esc(d.model ? T("ok.textModel", { model: d.model, phone: "\u0000" }) : T("ok.text", { phone: "\u0000" })).replace("\u0000", `<strong>${esc(d.phone)}</strong>`)}</p>
        <button type="button" class="btn btn--outline">${esc(T("ok.again"))}</button>`;
      form.appendChild(box);
      $("button", box).addEventListener("click", () => {
        box.remove();
        form.classList.remove("is-done");
        const keep = form.elements.model.value;
        form.reset();
        form.elements.model.value = keep;
      });
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      status.textContent = "";
      status.className = "form__status";
      if (!validate()) {
        status.textContent = T("f.invalid");
        status.classList.add("is-err");
        const first = $(".is-invalid input, .is-invalid select", form);
        first && first.focus();
        return;
      }
      const data = {
        name: form.elements.name.value.trim(),
        surname: form.elements.surname.value.trim(),
        phone: phoneInp.value,
        model: form.elements.model.value,
        part: form.elements.part ? form.elements.part.value : "",
        comment: form.elements.comment.value.trim(),
        page: pageName || "",
        lang: I18N.lang,
        source: "jacmotors-xorazm sayt",
        createdAt: new Date().toISOString(),
      };
      submitBtn.disabled = true;
      submitBtn.textContent = T("f.sending");
      try {
        await sendLead(data);
        showSuccess(data);
      } catch (err) {
        console.warn("[ariza]", err);
        const tel = `<a href="tel:${esc(CFG.phone)}">${esc(CFG.phoneDisplay)}</a>`;
        status.innerHTML = esc(T(err.code === "not-configured" ? "f.notConfigured" : "f.failed", { tel: "\u0000" })).replace("\u0000", tel);
        status.classList.add("is-err");
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = T("f.submit");
      }
    });
  }

  /* ---------- Bosh sahifadagi test-drayv formasi ---------- */
  const form = $("#tdForm");
  if (form) {
    bindLeadForm(form, "Bosh sahifa");
    const modelInp = form.elements.model;

    goTestDrive = function (id) {
      const car = CARS.find((c) => c.id === id);
      if (car) modelInp.value = car.name;
      $("#test-drive").scrollIntoView({ behavior: "smooth" });
      setTimeout(() => form.elements.name.focus({ preventScroll: true }), 600);
    };

    // Model sahifasidan kelganda (index.html?model=t9#test-drive) modelni tanlab qo'yamiz
    const preModel = new URLSearchParams(location.search).get("model");
    const preCar = CARS.find((c) => c.id === preModel);
    if (preCar) modelInp.value = preCar.name;
    if (location.hash === "#test-drive") {
      window.addEventListener("load", () => $("#test-drive").scrollIntoView({ behavior: "auto" }));
      setTimeout(() => $("#test-drive").scrollIntoView({ behavior: "auto" }), 150);
    }
  }

  /* ---------- Model sahifasi ---------- */
  const mp = $("#modelPage");
  if (mp) renderModelPage(mp);

  function renderModelPage(box) {
    const id = new URLSearchParams(location.search).get("id");
    const car = CARS.find((c) => c.id === id);
    if (!car) {
      box.innerHTML = `
        <section class="section mp-missing"><div class="container">
          <h1>${esc(T("mp.missing.t"))}</h1>
          <p>${esc(T("mp.missing.p"))}</p>
          <a class="btn btn--primary btn--lg" href="index.html#models">${esc(T("mp.missing.btn"))}</a>
        </div></section>`;
      return;
    }
    document.title = `${car.name} — JAC MOTORS Xorazm`;
    const src = heroSrc(car);
    const tel = `tel:${CFG.phone}`;
    const gallery = car.gallery || [];
    const specs = car.specs || [];
    // Asosiy raqamlar: cars.js dagi "stats" bo'lsa o'shani, bo'lmasa umumiy afzalliklarni ko'rsatamiz
    const stats = (car.stats && car.stats.length ? car.stats : [
      [T("mp.stat1.v"), T("mp.stat1.l")],
      [T("mp.stat2.v"), T("mp.stat2.l")],
      [T("mp.stat3.v"), T("mp.stat3.l")],
      [T("mp.stat4.v"), T("mp.stat4.l")],
    ]).slice(0, 6);
    const groups = car.specGroups && car.specGroups.length ? car.specGroups : (specs.length ? [["", specs]] : []);
    const specCol = (list) => `<dl class="dk-specs__col">${list.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>`;

    box.classList.add("dk");
    box.innerHTML = `
      <section class="dk-hero">
        <picture>
          <source media="(max-width: 767px)" srcset="${esc(src.mobile)}" />
          <img src="${esc(src.desktop)}" alt="${esc(car.name)}" />
        </picture>
        <div class="container dk-hero__content">
          <nav class="crumbs" aria-label="${esc(T("mp.crumbs"))}">
            <a href="index.html">${esc(T("mp.home"))}</a><span>/</span><a href="index.html#models">${esc(T("mp.models"))}</a><span>/</span><b>${esc(car.name)}</b>
          </nav>
          <span class="dk-eyebrow">${esc(car.tagline)}</span>
          <h1>${esc(car.name)}</h1>
          ${car.price ? `<div class="dk-price">${car.priceTrim ? `<small>${esc(car.priceTrim)}</small>` : ""}<b>${esc(car.price)}</b></div>` : ""}
          <div class="dk-hero__cta">
            <a class="btn btn--primary btn--lg" href="#ariza" data-go-lead>${esc(T("mp.tdBtn"))}</a>
            <a class="btn btn--glass btn--lg" href="${tel}">${esc(T("mp.call"))}</a>
          </div>
        </div>
      </section>

      <div class="container">
        <div class="dk-stats" data-n="${stats.length}">${stats.map(([v, l]) => `<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join("")}</div>
      </div>

      <section class="dk-sec">
        <div class="container">
          <span class="dk-eyebrow">${esc(T("mp.specsEyebrow"))}</span>
          <h2>${esc(T("mp.specsTitle"))}</h2>
          <p class="dk-lead">${esc(car.description)}</p>
          ${groups.length
            ? groups.map(([title, rows]) => {
                const h = Math.ceil(rows.length / 2);
                return `<div class="dk-group">${title ? `<h3>${esc(title)}</h3>` : ""}<div class="dk-specs">${specCol(rows.slice(0, h))}${specCol(rows.slice(h))}</div></div>`;
              }).join("")
            : `<div class="dk-note">${esc(T("mp.specsSoon"))} <a href="${tel}">${esc(CFG.phoneDisplay)}</a></div>`}
        </div>
      </section>

      ${gallery.length ? `
      <section class="dk-sec dk-sec--tight">
        <div class="container">
          <span class="dk-eyebrow">${esc(T("mp.gallery"))}</span>
          <h2>${esc(T("mp.galleryTitle", { name: car.name }))}</h2>
          <div class="dk-mosaic" data-count="${Math.min(gallery.length, 5)}">${gallery.map((g, i) => `<button class="gallery__item" data-gi="${i}" aria-label="${esc(T("mp.photo", { n: i + 1 }))}"><img src="${esc(g)}" alt="${esc(car.name)} — ${i + 1}" loading="lazy" /></button>`).join("")}</div>
        </div>
      </section>` : ""}

      <section class="dk-sec dk-sec--tight" id="ariza">
        <div class="container">
          <div class="dk-lead-box">
            <div class="dk-lead-box__text">
              <span class="dk-eyebrow">${esc(T("mp.lead"))}</span>
              <h2>${esc(T("mp.leadTitle", { name: car.name }))}</h2>
              <p>${esc(T("mp.leadText"))}</p>
              <ul class="dk-checks"><li>${esc(T("mp.check1"))}</li><li>${esc(T("mp.check2"))}</li><li>${esc(T("mp.check3"))}</li></ul>
            </div>
            <form class="form dk-form" novalidate>
              <input type="hidden" name="model" value="${esc(car.name)}" />
              <span class="dk-chip">${esc(T("mp.model", { name: car.name }))}</span>
              <div class="form__row">
                <label class="field"><span>${esc(T("f.name"))}</span>
                  <input type="text" name="name" autocomplete="given-name" placeholder="${esc(T("f.name.ph"))}" required minlength="2" />
                  <em class="field__error">${esc(T("f.name.err"))}</em></label>
                <label class="field"><span>${esc(T("f.surname"))}</span>
                  <input type="text" name="surname" autocomplete="family-name" placeholder="${esc(T("f.surname.ph"))}" required minlength="2" />
                  <em class="field__error">${esc(T("f.surname.err"))}</em></label>
              </div>
              <label class="field"><span>${esc(T("f.phone"))}</span>
                <input type="tel" name="phone" autocomplete="tel" inputmode="tel" placeholder="+998 __ ___ __ __" required />
                <em class="field__error">${esc(T("f.phone.err"))}</em></label>
              <label class="field"><span>${esc(T("f.comment"))}</span>
                <textarea name="comment" rows="3" placeholder="${esc(T("f.comment.ph2"))}"></textarea></label>
              <button type="submit" class="btn btn--primary btn--lg btn--block">${esc(T("f.submit"))}</button>
              <p class="form__status" role="status" aria-live="polite"></p>
            </form>
          </div>
        </div>
      </section>`;

    const leadForm = $(".dk-form", box);
    bindLeadForm(leadForm, car.name + " sahifasi");
    $$("[data-go-lead]", box).forEach((a) => a.addEventListener("click", (e) => {
      e.preventDefault();
      $("#ariza").scrollIntoView({ behavior: "smooth" });
      setTimeout(() => leadForm.elements.name.focus({ preventScroll: true }), 650);
    }));
    if (gallery.length) setupLightbox(gallery, car.name);
  }

  // Galereya rasmini katta qilib ko'rsatish
  function setupLightbox(list, name) {
    const lb = document.createElement("div");
    lb.className = "lightbox";
    lb.innerHTML = `
      <button class="lightbox__close" aria-label="${esc(T("lb.close"))}">&times;</button>
      <button class="lightbox__nav lightbox__prev" aria-label="${esc(T("nav.prev"))}">&#8249;</button>
      <img alt="" />
      <button class="lightbox__nav lightbox__next" aria-label="${esc(T("nav.next"))}">&#8250;</button>
      <span class="lightbox__count"></span>`;
    document.body.appendChild(lb);
    const img = $("img", lb), count = $(".lightbox__count", lb);
    let cur = 0;
    const show = (i) => {
      cur = (i + list.length) % list.length;
      img.src = list[cur];
      img.alt = `${name} — ${cur + 1}`;
      count.textContent = `${cur + 1} / ${list.length}`;
    };
    const open = (i) => { show(i); lb.classList.add("is-open"); document.body.style.overflow = "hidden"; };
    const close = () => { lb.classList.remove("is-open"); document.body.style.overflow = ""; };
    $$(".gallery__item").forEach((b) => b.addEventListener("click", () => open(+b.dataset.gi)));
    $(".lightbox__close", lb).addEventListener("click", close);
    $(".lightbox__prev", lb).addEventListener("click", () => show(cur - 1));
    $(".lightbox__next", lb).addEventListener("click", () => show(cur + 1));
    lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(cur - 1);
      if (e.key === "ArrowRight") show(cur + 1);
    });
  }

  /* ---------- Ehtiyot qismlar sahifasi (zapchast.html, ma'lumot: js/parts.js) ---------- */
  const pp = $("#partsPage");
  if (pp) {
    const PARTS = (window.PARTS || []).filter((p) => p && p.name);
    const PCATS = window.PART_CATEGORIES || [];
    const PAGE = 24; // bir martada nechta kartochka chiqadi
    const catName = (id) => {
      const c = PCATS.find((x) => x.id === id);
      if (I18N.lang === "uz" && c) return c.label;
      const tr = T("pcat." + id);
      return tr !== "pcat." + id ? tr : (c ? c.label : id);
    };
    const carShort = (id) => { const c = CARS.find((x) => x.id === id); return c ? c.name.replace(/^JAC\s+/i, "") : id; };
    const norm = (v) => String(v || "").toLowerCase().replace(/[\s\-_.\/]+/g, "");
    const money = (p) => {
      if (p === "" || p == null || p === 0) return "";
      if (typeof p === "number") return `${String(Math.round(p)).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} ${T("som")}`;
      return String(p);
    };
    const boxIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 3 7v10l9 5 9-5V7l-9-5zm0 2.3L18.7 8 12 11.7 5.3 8 12 4.3zM5 9.7l6 3.3v6.7l-6-3.3V9.7zm8 10V13l6-3.3v6.7l-6 3.3z"/></svg>';

    const grid = $("#ppGrid");
    const empty = $("#ppEmpty");
    const countEl = $("#ppCount");
    const search = $("#ppSearch");
    const resetBtn = $("#ppReset");
    const st = { q: "", cat: "all", model: "all", shown: PAGE };

    const form = $("#ppForm");
    bindLeadForm(form, "Ehtiyot qismlar sahifasi");
    const picked = $("#ppPicked");
    function pick(p) {
      const label = p.name + (p.article ? ` (${p.article})` : "");
      form.elements.part.value = label;
      form.elements.model.value = (p.models || []).map(carShort).join(", ");
      picked.innerHTML = `<span>${esc(T("pp.picked"))}</span><strong>${esc(label)}</strong>
        <button type="button" aria-label="${esc(T("pp.remove"))}" title="${esc(T("pp.remove"))}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>`;
      picked.hidden = false;
      $("#parts-request").scrollIntoView({ behavior: "smooth" });
      setTimeout(() => form.elements.name.focus({ preventScroll: true }), 600);
    }
    picked.addEventListener("click", (e) => {
      if (!e.target.closest("button")) return;
      form.elements.part.value = "";
      form.elements.model.value = "";
      picked.hidden = true;
    });

    const goForm = () => $("#parts-request").scrollIntoView({ behavior: "smooth" });
    function showEmpty(titleKey, textKey) {
      empty.innerHTML = `<div class="pp-empty__icon">${boxIcon}</div><h3>${esc(T(titleKey))}</h3><p>${esc(T(textKey))}</p>
        <button type="button" class="btn btn--primary">${esc(T("pp.req"))}</button>`;
      $("button", empty).addEventListener("click", goForm);
      empty.hidden = false;
    }

    // Ro'yxat hali bo'sh bo'lsa — filtrlarsiz, faqat xabar va forma
    if (!PARTS.length) {
      pp.classList.add("is-empty");
      showEmpty("pp.empty.t", "pp.empty.p");
    } else {
      const usedCats = PCATS.filter((c) => PARTS.some((p) => p.category === c.id)).map((c) => c.id);
      PARTS.forEach((p) => { if (p.category && !usedCats.includes(p.category)) usedCats.push(p.category); });
      const usedModels = CARS.map((c) => c.id).filter((id) => PARTS.some((p) => (p.models || []).includes(id)));

      const matchQ = (p) => !st.q || norm(p.name).includes(norm(st.q)) || norm(p.article).includes(norm(st.q));
      const matchCat = (p) => st.cat === "all" || p.category === st.cat;
      const matchModel = (p) => st.model === "all" || (p.models || []).includes(st.model);
      const n = (fn) => PARTS.filter(fn).length;

      const opt = (kind, id, label, count) => `<button type="button" data-${kind}="${esc(id)}" class="${st[kind] === id ? "is-active" : ""}" aria-pressed="${st[kind] === id}"><span>${esc(label)}</span><em>${count}</em></button>`;
      const chip = (kind, id, label) => `<button type="button" data-${kind}="${esc(id)}" class="${st[kind] === id ? "is-active" : ""}" aria-pressed="${st[kind] === id}">${esc(label)}</button>`;

      function renderFilters() {
        $("#ppCats").innerHTML = opt("cat", "all", T("pp.all"), n((p) => matchQ(p) && matchModel(p))) +
          usedCats.map((id) => opt("cat", id, catName(id), n((p) => matchQ(p) && matchModel(p) && p.category === id))).join("");
        $("#ppModels").innerHTML = opt("model", "all", T("pp.allModels"), n((p) => matchQ(p) && matchCat(p))) +
          usedModels.map((id) => opt("model", id, carShort(id), n((p) => matchQ(p) && matchCat(p) && (p.models || []).includes(id)))).join("");
        $("#ppChips").innerHTML = chip("cat", "all", T("pp.all")) + usedCats.map((id) => chip("cat", id, catName(id))).join("");
        $("#ppMModels").innerHTML = chip("model", "all", T("pp.allModels")) + usedModels.map((id) => chip("model", id, carShort(id))).join("");
        resetBtn.hidden = st.cat === "all" && st.model === "all" && !st.q;
      }

      function card(p) {
        const i = PARTS.indexOf(p);
        const meta = [p.category ? catName(p.category) : "", (p.models || []).map(carShort).join(", ")].filter(Boolean).join(" · ");
        const price = money(p.price);
        const stock = p.inStock === true ? `<span class="pcard__stock">${esc(T("pp.inStock"))}</span>`
          : p.inStock === false ? `<span class="pcard__stock is-order">${esc(T("pp.onOrder"))}</span>` : "";
        return `<article class="pcard">
          <div class="pcard__img${p.image ? "" : " is-empty"}">${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy" decoding="async" />` : boxIcon}</div>
          <div class="pcard__body">
            ${meta ? `<span class="pcard__meta">${esc(meta)}</span>` : ""}
            <h3 class="pcard__name">${esc(p.name)}</h3>
            ${p.article ? `<span class="pcard__art">${esc(T("pp.art"))}: ${esc(p.article)}</span>` : ""}
            ${stock}
            <div class="pcard__row">
              <span class="pcard__price${price ? "" : " is-ask"}">${esc(price || T("pp.ask"))}</span>
              <button type="button" class="btn btn--primary pcard__btn" data-req="${i}">${esc(T("pp.req"))}</button>
            </div>
          </div>
        </article>`;
      }

      function render() {
        const list = PARTS.filter((p) => matchQ(p) && matchCat(p) && matchModel(p));
        renderFilters();
        countEl.textContent = T("pp.count", { n: list.length });
        grid.innerHTML = list.slice(0, st.shown).map(card).join("") +
          (list.length > st.shown ? `<button type="button" class="btn btn--outline pp-more" id="ppMore">${esc(T("pp.more"))}</button>` : "");
        empty.hidden = true;
        if (!list.length) showEmpty("pp.none.t", "pp.none.p");
      }

      const setF = (kind, id) => { st[kind] = id; st.shown = PAGE; render(); };
      pp.addEventListener("click", (e) => {
        const b = e.target.closest("[data-cat], [data-model], [data-req], #ppMore");
        if (!b) return;
        if (b.id === "ppMore") { st.shown += PAGE; render(); return; }
        if (b.dataset.req != null) { pick(PARTS[+b.dataset.req]); return; }
        if (b.dataset.cat != null) setF("cat", b.dataset.cat);
        else setF("model", b.dataset.model);
      });
      search.addEventListener("input", () => { st.q = search.value.trim(); st.shown = PAGE; render(); });
      resetBtn.addEventListener("click", () => { st.q = ""; search.value = ""; st.cat = "all"; st.model = "all"; st.shown = PAGE; render(); });
      render();
    }
  }

  /* ---------- Scroll animatsiyalari ---------- */
  const revealEls = $$(".section__head, .feature, .cx-main, .cx-map, .td__info, .form");
  if ("IntersectionObserver" in window) {
    revealEls.forEach((el) => el.classList.add("reveal"));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    revealEls.forEach((el) => io.observe(el));
  }
})();
