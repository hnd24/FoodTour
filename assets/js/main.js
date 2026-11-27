/* Ăn Gì Sài Gòn — render + motion */
(() => {
  "use strict";

  const CUISINES = Array.isArray(window.CUISINES) ? window.CUISINES : [];
  const PLACES = Array.isArray(window.PLACES) ? window.PLACES : [];
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGsap = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  const motion = hasGsap && !reduced;
  const root = document.documentElement;
  root.classList.remove("no-js");
  root.classList.add("js");
  if (reduced) root.classList.add("reduced");

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const esc = (s = "") =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = (n) => String(n).padStart(2, "0");

  const ICON = {
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>',
    expand: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
    prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
    info: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>',
  };

  /* ------------------------------------------------------------ data helpers */
  const KIND_LABEL = { food: "Món ăn", sign: "Biển hiệu", menu: "Menu", space: "Không gian" };
  // "food" là mặc định nên không gắn nhãn; kind lạ cũng bỏ qua
  const kindLabel = (ph) => {
    const k = ph && ph.kind;
    return k && k !== "food" && KIND_LABEL[k] ? KIND_LABEL[k] : "";
  };
  const photosOf = (p) => (p && Array.isArray(p.photos) ? p.photos.filter(Boolean) : []);
  const isCredit = (c) => !!(c && c.label);
  const creditOf = (p, ph) => (ph && isCredit(ph.credit) ? ph.credit : isCredit(p.credit) ? p.credit : null);
  function creditsOf(p) {
    const seen = new Set();
    return [p.credit, ...photosOf(p).map((ph) => ph.credit)].filter((c) => {
      if (!isCredit(c)) return false;
      const key = `${c.label}|${c.url || ""}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }
  const safeUrl = (u) => (typeof u === "string" && /^https?:\/\//i.test(u) ? u : "");
  const creditLink = (c) =>
    safeUrl(c.url) ? `<a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.label)}</a>` : esc(c.label);

  const img = (slug, i) => ({
    sm: `assets/img/${slug}/${i + 1}-sm.webp`,
    lg: `assets/img/${slug}/${i + 1}.webp`,
  });
  const mapsUrl = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

  /* ---------------------------------------------------------------- render */
  function cardHTML(p, n, isFeature, isEnd = false) {
    const c = CUISINES.find((x) => x.id === p.cuisine) || {};
    const photos = photosOf(p);
    const multi = photos.length > 1;
    const slug = esc(p.slug);
    const sizes = isFeature
      ? "(min-width: 900px) 56vw, 100vw"
      : "(min-width: 1200px) 660px, (min-width: 600px) 50vw, 100vw";

    const slides = photos
      .map((ph, i) => {
        const s = img(slug, i);
        return `<button class="card__slide" type="button" data-i="${i}"${i ? ' tabindex="-1"' : ""} aria-label="Phóng to ảnh ${i + 1}/${photos.length}: ${esc(ph.alt)}">
          <img src="${s.sm}" srcset="${s.sm} 640w, ${s.lg} 1280w" sizes="${sizes}" alt="${esc(ph.alt)}" loading="lazy" decoding="async" />
        </button>`;
      })
      .join("");

    const dots = photos.map((_, i) => `<span${i === 0 ? ' class="is-on"' : ""}></span>`).join("");

    const thumbs = photos
      .map((ph, i) => {
        const k = kindLabel(ph);
        return `<button class="card__thumb${i === 0 ? " is-on" : ""}" type="button" data-i="${i}" aria-label="Ảnh ${i + 1}: ${esc(ph.alt)}"${i === 0 ? ' aria-current="true"' : ""}><img src="${img(slug, i).sm}" alt="" loading="lazy" decoding="async" />${k ? `<span class="card__thumb-kind">${esc(k)}</span>` : ""}</button>`;
      })
      .join("");

    // Chỉ hiển thị nút Google Maps khi chi nhánh có địa chỉ
    const branches = (p.branches || [])
      .filter((b) => b && b.address)
      .map(
        (b) => `<div class="branch">
          <span class="branch__pin">${ICON.pin}</span>
          <div class="branch__text">
            ${b.label ? `<span class="branch__label">${esc(b.label)}</span>` : ""}
            <p class="branch__addr">${esc(b.address)}</p>
          </div>
          <a class="btn btn--map" href="${esc(mapsUrl(b.query || `${p.name}, ${b.address}`))}" target="_blank" rel="noopener">
            Mở Google Maps ${ICON.arrow}
          </a>
        </div>`
      )
      .join("");

    const facts = [
      p.price ? `<div><dt>Giá</dt><dd>${esc(p.price)}</dd></div>` : "",
      p.hours ? `<div><dt>Giờ</dt><dd>${esc(p.hours)}</dd></div>` : "",
    ].join("");

    const credits = creditsOf(p);
    const first = photos[0] || {};
    const firstKind = kindLabel(first);

    return `<article class="card${isFeature ? " card--feature" : ""}${isEnd ? " card--end" : ""}" id="${slug}" data-slug="${slug}">
      <div class="card__gallery">
        <div class="card__media" role="region" aria-roledescription="băng chuyền ảnh" aria-label="Ảnh ${esc(p.name)}">
          <div class="card__track" data-lenis-prevent-horizontal>${slides}</div>
          <div class="card__shade"></div>
          <div class="card__badges">
            <span class="tag">${esc(c.name || "")} · ${pad(n)}</span>
            <span class="tag tag--kind js-kind"${firstKind ? "" : " hidden"}>${esc(firstKind)}</span>
            <span class="tag tag--ghost js-illus"${first.illustrative ? "" : " hidden"}>Ảnh minh họa</span>
          </div>
          ${multi ? `<div class="card__dots" aria-hidden="true">${dots}</div>` : ""}
          ${
            multi
              ? `<div class="card__arrows">
                  <button class="iconbtn js-prev" type="button" aria-label="Ảnh trước">${ICON.prev}</button>
                  <button class="iconbtn js-next" type="button" aria-label="Ảnh sau">${ICON.next}</button>
                </div>`
              : ""
          }
          ${photos.length ? `<button class="iconbtn card__expand" type="button" aria-label="Xem tất cả ${photos.length} ảnh của ${esc(p.name)}">${ICON.expand}</button>` : ""}
        </div>
        ${multi ? `<div class="card__thumbs" role="group" aria-label="Chọn ảnh ${esc(p.name)}" data-lenis-prevent-horizontal>${thumbs}</div>` : ""}
      </div>
      <div class="card__body">
        ${p.tagline ? `<p class="card__kicker">${esc(p.tagline)}</p>` : ""}
        <h3 class="card__name">${esc(p.name)}</h3>
        ${p.desc ? `<p class="card__desc">${esc(p.desc)}</p>` : ""}
        ${p.dishes && p.dishes.length ? `<ul class="chips" aria-label="Món nổi bật">${p.dishes.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>` : ""}
        ${facts ? `<dl class="facts">${facts}</dl>` : ""}
        ${branches ? `<div class="branches">${branches}</div>` : ""}
        ${p.note ? `<p class="card__note">${ICON.info}<span>${esc(p.note)}</span></p>` : ""}
        ${
          // gọn: chỉ nguồn chung của quán (hoặc nguồn đầu tiên), còn lại chỉ đếm; chi tiết nằm ở caption lightbox
          credits.length
            ? `<p class="card__credit">Ảnh: ${creditLink(credits[0])}${credits.length > 1 ? ` + ${credits.length - 1} nguồn khác` : ""}</p>`
            : ""
        }
      </div>
    </article>`;
  }

  function render() {
    const host = $("#quan");
    if (!host) return;
    host.innerHTML = CUISINES.map((c) => {
      const list = PLACES.filter((p) => p.cuisine === c.id);
      return `<section class="cuisine" id="${esc(c.id)}" data-cuisine="${esc(c.id)}" aria-labelledby="h-${esc(c.id)}">
        <header class="cuisine__head">
          <span class="cuisine__index" aria-hidden="true">${esc(c.index)}</span>
          <span class="cuisine__native">${esc(c.native)} · ${list.length} quán</span>
          <h2 class="cuisine__name" id="h-${esc(c.id)}"><span>${esc(c.name)}</span></h2>
          <p class="cuisine__blurb">${esc(c.blurb)}</p>
        </header>
        <div class="cuisine__grid">${list.map((p, i) => cardHTML(p, i + 1, i === 0 || (i === list.length - 1 && i % 2 === 1), i === list.length - 1 && i % 2 === 1)).join("")}</div>
      </section>`;
    }).join("");

    // Số liệu hero lấy trực tiếp từ data.js
    const counts = { total: PLACES.length, cuisines: CUISINES.length };
    CUISINES.forEach((c) => (counts[c.id] = PLACES.filter((p) => p.cuisine === c.id).length));
    $$("[data-stat]").forEach((el) => {
      const v = counts[el.dataset.stat];
      if (typeof v === "number") el.textContent = pad(v);
    });
  }

  render();

  /* ------------------------------------------------------------ smooth scroll */
  // đăng ký sớm: Lenis và deep link gọi ScrollTrigger.update trước phần hiệu ứng bên dưới
  if (motion) gsap.registerPlugin(ScrollTrigger);

  let lenis = null;
  if (motion && typeof window.Lenis !== "undefined") {
    try {
      lenis = new window.Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        // .card__track / .card__thumbs có data-lenis-prevent-horizontal: vuốt ngang để trình duyệt
        // tự xử lý, cuộn dọc trên thẻ vẫn mượt qua Lenis. Lightbox chặn hoàn toàn.
        prevent: (node) => node.classList && node.classList.contains("lightbox"),
      });
      lenis.on("scroll", window.ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } catch (err) {
      console.warn("Lenis không khởi tạo được, dùng cuộn mặc định.", err);
      lenis = null;
    }
  }

  // Khoảng chừa cho topbar do CSS quyết định (html scroll-padding-top + scroll-margin-top của
  // phần tử); cả Lenis 1.3 lẫn scrollIntoView gốc đều tự tính hai giá trị này.
  const resolveTarget = (id) => (!id ? null : id === "top" ? "top" : document.getElementById(id) ? id : null);

  function scrollToTarget(id, immediate = false) {
    const el = id === "top" ? 0 : document.getElementById(id);
    if (el === null) return;
    const instant = immediate || reduced;
    if (lenis) {
      lenis.scrollTo(el, { duration: 1.4, immediate: instant, force: true });
      return;
    }
    const behavior = instant ? "auto" : "smooth";
    if (el === 0) window.scrollTo({ top: 0, behavior });
    else el.scrollIntoView({ block: "start", behavior });
  }

  $$('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href").slice(1);
      const target = resolveTarget(id);
      if (!target) return;
      e.preventDefault();
      scrollToTarget(target);
      if (id !== "top") history.replaceState(null, "", `#${id}`);
      else history.replaceState(null, "", location.pathname + location.search);
      // link "bỏ qua": chuyển cả focus bàn phím
      if (a.classList.contains("skip")) {
        const el = document.getElementById(id);
        if (el) {
          if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
          el.focus({ preventScroll: true });
        }
      }
    });
  });

  window.addEventListener("hashchange", () => {
    const t = resolveTarget(decodeURIComponent(location.hash.slice(1)));
    if (t) scrollToTarget(t);
  });

  // Deep link (#han, #hoa, #viet, #<slug>): thẻ được render bằng JS nên trình duyệt
  // không tự cuộn được — tự nhảy tới, và nhảy lại khi font/ảnh làm đổi layout
  // (trừ khi người dùng đã tự cuộn).
  const hashTarget = resolveTarget(decodeURIComponent(location.hash.slice(1)));
  let userMoved = false;
  if (hashTarget) {
    const mark = () => (userMoved = true);
    ["wheel", "touchstart", "keydown", "pointerdown"].forEach((ev) =>
      window.addEventListener(ev, mark, { once: true, passive: true })
    );
  }
  const settleHash = () => {
    if (hashTarget && !userMoved) scrollToTarget(hashTarget, true);
  };

  /* ------------------------------------------------------- topbar + dock spy */
  const topbar = $(".topbar");
  const dock = $(".dock");
  const pill = $(".dock__pill");
  const dockLinks = $$(".dock__link");
  const sections = CUISINES.map((c) => document.getElementById(c.id)).filter(Boolean);
  let active = null;

  // Ở trên section đầu tiên ("top") không link nào active; CSS ẩn pill qua data-active="top".
  // Khi đó pill giữ vị trí cũ (hoặc ở link đầu) để lần hiện sau trượt mượt.
  let pillLink = null;
  function movePill() {
    if (!pill || !dockLinks.length) return;
    const link = dockLinks.find((l) => l.dataset.target === active) || pillLink || dockLinks[0];
    pillLink = link;
    pill.style.width = `${link.offsetWidth}px`;
    pill.style.transform = `translateX(${link.offsetLeft}px)`;
  }

  function setActive(next) {
    if (next === active) return;
    active = next;
    if (dock) dock.dataset.active = active;
    dockLinks.forEach((l) => {
      const on = l.dataset.target === active;
      l.classList.toggle("is-active", on);
      if (on) l.setAttribute("aria-current", "true");
      else l.removeAttribute("aria-current");
    });
    movePill();
  }

  function onScroll() {
    if (topbar) topbar.classList.toggle("is-scrolled", window.scrollY > 24);
    const probe = window.innerHeight * 0.42;
    let next = "top";
    for (const s of sections) if (s.getBoundingClientRect().top <= probe) next = s.id;
    setActive(next);
  }
  let ticking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        onScroll();
        ticking = false;
      });
    },
    { passive: true }
  );
  setActive("top");
  onScroll();

  /* ----------------------------------------------------- snap scroller (core) */
  // Một track cuộn ngang, mỗi slide rộng 100%. Theo dõi chỉ số hiện tại, cho phép
  // nhảy tới slide (mượt / tức thì) và giữ đúng slide khi kích thước thay đổi.
  function snapper(track, getCount, onIndex) {
    let idx = 0;
    let lock = null;
    let timer = 0;
    let lastW = track.clientWidth;
    const width = () => Math.max(1, track.clientWidth);
    const count = () => Math.max(1, getCount());
    const fromScroll = () => Math.min(count() - 1, Math.max(0, Math.round(track.scrollLeft / width())));
    const set = (i) => {
      if (i === idx) return;
      idx = i;
      onIndex(i);
    };
    const release = () => {
      lock = null;
      clearTimeout(timer);
      set(fromScroll());
    };

    track.addEventListener(
      "scroll",
      () => {
        // bề ngang vừa đổi (resize/xoay máy): giữ nguyên slide thay vì suy chỉ số từ scrollLeft cũ
        if (track.clientWidth !== lastW) {
          ctl.resnap();
          return;
        }
        if (lock !== null) {
          if (fromScroll() === lock && Math.abs(track.scrollLeft - lock * width()) < 2 + width() * 0.01) release();
          return;
        }
        set(fromScroll());
      },
      { passive: true }
    );
    track.addEventListener("scrollend", () => lock !== null && release());

    const ctl = {
      get index() {
        return idx;
      },
      go(i, instant = false) {
        const c = count();
        const n = ((i % c) + c) % c;
        const left = n * width();
        set(n);
        clearTimeout(timer);
        if (instant || reduced || Math.abs(track.scrollLeft - left) < 1) {
          lock = null;
          track.scrollLeft = left;
          return;
        }
        lock = n;
        timer = setTimeout(release, 900);
        track.scrollTo({ left, behavior: "smooth" });
      },
      reset(i) {
        idx = -1;
        lastW = track.clientWidth;
        this.go(i, true);
      },
      // gọi khi resize: chỉ re-snap nếu bề ngang đổi (tránh giật khi thanh địa chỉ mobile co giãn)
      resnap(force = false) {
        const w = track.clientWidth;
        if (!force && w === lastW) return;
        lastW = w;
        lock = null;
        clearTimeout(timer);
        track.scrollLeft = idx * width();
      },
    };
    return ctl;
  }

  const ARROW_KEYS = ["ArrowLeft", "ArrowRight", "Home", "End"];
  const keyStep = (e, idx, count) =>
    e.key === "Home" ? 0 : e.key === "End" ? count - 1 : idx + (e.key === "ArrowRight" ? 1 : -1);

  /* ---------------------------------------------------------------- carousels */
  const carousels = [];

  function setupCarousel(card) {
    const place = PLACES.find((p) => p.slug === card.dataset.slug);
    const track = $(".card__track", card);
    if (!place || !track) return;
    const photos = photosOf(place);
    const count = photos.length;
    const gallery = $(".card__gallery", card) || card;
    const slides = $$(".card__slide", card);
    const dots = $$(".card__dots span", card);
    const thumbsRow = $(".card__thumbs", card);
    const thumbs = $$(".card__thumb", card);
    const illus = $(".js-illus", card);
    const kind = $(".js-kind", card);

    function revealThumb(i) {
      const t = thumbs[i];
      if (!thumbsRow || !t || thumbsRow.scrollWidth <= thumbsRow.clientWidth + 1) return;
      const row = thumbsRow.getBoundingClientRect();
      const r = t.getBoundingClientRect();
      const left = thumbsRow.scrollLeft + (r.left - row.left - thumbsRow.clientLeft) - (thumbsRow.clientWidth - r.width) / 2;
      const max = thumbsRow.scrollWidth - thumbsRow.clientWidth;
      // chỉ cuộn ngang trong hàng thumbnail, không bao giờ kéo trang theo chiều dọc
      thumbsRow.scrollTo({ left: Math.max(0, Math.min(max, left)), behavior: reduced ? "auto" : "smooth" });
    }

    function paint(i) {
      const ph = photos[i] || {};
      dots.forEach((d, k) => d.classList.toggle("is-on", k === i));
      slides.forEach((s, k) => (s.tabIndex = k === i ? 0 : -1));
      thumbs.forEach((t, k) => {
        const on = k === i;
        t.classList.toggle("is-on", on);
        if (on) t.setAttribute("aria-current", "true");
        else t.removeAttribute("aria-current");
      });
      if (illus) illus.hidden = !ph.illustrative;
      if (kind) {
        const label = kindLabel(ph);
        kind.textContent = label;
        kind.hidden = !label;
      }
      revealThumb(i);
    }

    const snap = snapper(track, () => count, paint);

    const prev = $(".js-prev", card);
    const next = $(".js-next", card);
    if (prev) prev.addEventListener("click", () => snap.go(snap.index - 1));
    if (next) next.addEventListener("click", () => snap.go(snap.index + 1));
    thumbs.forEach((t) => t.addEventListener("click", () => snap.go(+t.dataset.i)));

    gallery.addEventListener("keydown", (e) => {
      if (count < 2 || !ARROW_KEYS.includes(e.key) || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      snap.go(keyStep(e, snap.index, count));
      const t = e.target;
      if (t.classList.contains("card__thumb") && thumbs[snap.index]) thumbs[snap.index].focus({ preventScroll: true });
      else if (t.classList.contains("card__slide") && slides[snap.index]) slides[snap.index].focus({ preventScroll: true });
    });

    const ctl = { place, track, snap, slides };
    slides.forEach((b) => b.addEventListener("click", () => openLightbox(place, +b.dataset.i, b, ctl)));
    const expand = $(".card__expand", card);
    if (expand) expand.addEventListener("click", () => openLightbox(place, snap.index, expand, ctl));
    carousels.push(ctl);
  }

  /* ----------------------------------------------------------------- lightbox */
  const lb = $(".lightbox");
  const lbTrack = lb && $(".lightbox__track", lb);
  const lbTitle = lb && $(".lightbox__title", lb);
  const lbCount = lb && $(".lightbox__count", lb);
  const lbCap = lb && $(".lightbox__caption", lb);
  let lbPlace = null;
  let lbOpener = null;
  let lbCtl = null;
  let lbSnap = null;

  function lbPaint(i) {
    if (!lbPlace) return;
    const photos = photosOf(lbPlace);
    const ph = photos[i] || {};
    lbCount.textContent = `${i + 1} / ${photos.length}`;
    lbCap.textContent = "";
    const k = kindLabel(ph);
    if (k) {
      const s = document.createElement("span");
      s.className = "lightbox__kind";
      s.textContent = k;
      lbCap.append(s, " ");
    }
    const cr = creditOf(lbPlace, ph);
    lbCap.append(`${ph.alt || ""}${cr ? ` — Ảnh: ${cr.label}` : ""}`);
  }

  function openLightbox(place, start = 0, opener = null, ctl = null) {
    if (!lb || !photosOf(place).length) return;
    lbPlace = place;
    lbOpener = opener || document.activeElement;
    lbCtl = ctl;
    lbTitle.textContent = place.name;
    lbTrack.innerHTML = photosOf(place)
      .map((ph, i) => {
        const s = img(esc(place.slug), i);
        return `<figure><img src="${s.lg}" srcset="${s.sm} 640w, ${s.lg} 1280w" sizes="100vw" alt="${esc(ph.alt)}" decoding="async" /></figure>`;
      })
      .join("");
    if (!lb.open) {
      if (typeof lb.showModal === "function") lb.showModal();
      else lb.setAttribute("open", "");
    }
    root.style.overflow = "hidden";
    if (lenis) lenis.stop();
    lbSnap.reset(start);
    lbPaint(start);
    lbTrack.focus({ preventScroll: true });
    requestAnimationFrame(() => lbSnap.resnap(true));
  }

  function closeLightbox() {
    if (!lb) return;
    if (lb.open && typeof lb.close === "function") lb.close();
    else {
      lb.removeAttribute("open");
      lb.dispatchEvent(new Event("close"));
    }
  }

  if (lb) {
    lbSnap = snapper(lbTrack, () => photosOf(lbPlace).length, lbPaint);

    lb.addEventListener("close", () => {
      root.style.overflow = "";
      if (lenis) lenis.start();
      // đồng bộ băng chuyền trên thẻ với ảnh đang xem, rồi trả focus về nơi đã mở
      let focusEl = lbOpener;
      if (lbCtl) {
        lbCtl.snap.go(lbSnap.index, true);
        if (focusEl && focusEl.classList && focusEl.classList.contains("card__slide")) focusEl = lbCtl.slides[lbSnap.index] || focusEl;
      }
      if (focusEl && typeof focusEl.focus === "function" && document.contains(focusEl)) focusEl.focus({ preventScroll: true });
      lbOpener = null;
      lbCtl = null;
    });
    $(".lightbox__close", lb).addEventListener("click", closeLightbox);
    $(".lightbox__nav--prev", lb).addEventListener("click", () => lbSnap.go(lbSnap.index - 1));
    $(".lightbox__nav--next", lb).addEventListener("click", () => lbSnap.go(lbSnap.index + 1));
    lb.addEventListener("keydown", (e) => {
      // Esc do <dialog> tự xử lý (sự kiện cancel → close)
      if (!lbPlace || !ARROW_KEYS.includes(e.key) || e.altKey || e.ctrlKey || e.metaKey) return;
      e.preventDefault();
      lbSnap.go(keyStep(e, lbSnap.index, photosOf(lbPlace).length));
    });
    // chạm vào vùng tối ngoài ảnh để đóng
    lbTrack.addEventListener("click", (e) => {
      if (e.target.tagName !== "IMG") closeLightbox();
    });
  }

  $$(".card").forEach(setupCarousel);

  /* ------------------------------------------------------------------ resize */
  const resnapAll = (force = false) => {
    carousels.forEach((c) => c.snap.resnap(force));
    if (lb && lb.open && lbSnap) lbSnap.resnap(force);
  };
  if (typeof ResizeObserver === "function") {
    const ro = new ResizeObserver(() => resnapAll());
    carousels.forEach((c) => ro.observe(c.track));
    if (lbTrack) ro.observe(lbTrack);
  }
  let rz = 0;
  window.addEventListener("resize", () => {
    cancelAnimationFrame(rz);
    rz = requestAnimationFrame(() => {
      movePill();
      resnapAll();
    });
  });

  /* ------------------------------------------------- layout settle (fonts/img) */
  const refreshTriggers = () => {
    if (motion) window.ScrollTrigger.refresh();
  };
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      movePill();
      refreshTriggers();
      settleHash();
    });
  }
  // Ảnh lazy chỉ được tính lại khi thực sự làm đổi chiều cao trang
  let lastH = root.scrollHeight;
  let imgT = 0;
  const onImg = () => {
    clearTimeout(imgT);
    imgT = setTimeout(() => {
      const h = root.scrollHeight;
      if (h === lastH) return;
      lastH = h;
      refreshTriggers();
      settleHash();
    }, 200);
  };
  $$(".card img").forEach((im) => {
    if (!im.complete) im.addEventListener("load", onImg, { once: true });
  });
  window.addEventListener("load", () => {
    movePill();
    refreshTriggers();
    settleHash();
  });

  /* ------------------------------------------------------------------- motion */
  const done = () => {
    document.body.classList.remove("is-loading");
    const l = $(".loader");
    if (l) l.remove();
  };

  if (!motion) {
    settleHash();
    done();
    return;
  }

  const ANIMATED =
    ".hero__title .line > span, .hero [data-reveal], .hero__collage .tile, .stamp, .marquee__track, .cuisine__head, .cuisine__head *, .card__media, .card__slide img, .card__thumbs, .card__body > *, .footer__big";

  try {
    root.classList.add("js-motion");

    // Intro: loader → hero
    const heroLines = $$(".hero__title .line > span");
    const heroReveal = $$(".hero [data-reveal]");
    const tiles = $$(".hero__collage .tile");
    const stamp = $(".stamp");

    gsap.set(heroLines, { yPercent: 110 });
    gsap.set(heroReveal, { y: 24, autoAlpha: 0 });
    gsap.set(tiles, { y: 90, autoAlpha: 0, scale: 0.92 });
    if (stamp) gsap.set(stamp, { scale: 0, rotate: -40 });

    const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
    const loader = $(".loader");
    const words = loader ? $$(".loader__word > span", loader) : [];
    // Loader không bao giờ chặn trang quá ~2.4s kể từ lúc điều hướng
    const remaining = 2400 - performance.now();
    if (loader && words.length && remaining > 900) {
      intro
        .from(words, { yPercent: 150, duration: 0.7, stagger: 0.08 })
        .to(words, { yPercent: -150, duration: 0.5, stagger: 0.05, ease: "power3.in" }, "+=0.2")
        .to(loader, { clipPath: "inset(0 0 100% 0)", duration: 0.75, ease: "expo.inOut" }, "-=0.2")
        .add(done);
      const loaderMs = intro.duration() * 1000;
      if (loaderMs > remaining) intro.timeScale(loaderMs / remaining);
    } else if (loader) {
      intro.to(loader, { clipPath: "inset(0 0 100% 0)", duration: 0.45, ease: "expo.inOut" }).add(done);
    } else {
      intro.add(done);
    }
    intro
      .to(heroLines, { yPercent: 0, duration: 1.2, stagger: 0.1 }, "-=0.45")
      .to(heroReveal, { y: 0, autoAlpha: 1, duration: 1, stagger: 0.08 }, "-=0.95")
      .to(tiles, { y: 0, autoAlpha: 1, scale: 1, duration: 1.3, stagger: 0.09 }, "-=1.1");
    if (stamp) intro.to(stamp, { scale: 1, rotate: -12, duration: 1, ease: "elastic.out(1, 0.55)" }, "-=0.8");

    // Parallax khung ảnh hero
    tiles.forEach((t) => {
      const speed = parseFloat(t.dataset.speed || "0");
      gsap.to(t, {
        yPercent: speed * -160,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
      });
    });
    if (stamp) {
      gsap.to(stamp, {
        rotate: 200,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
      });
    }

    // Marquee: chạy liên tục, tăng tốc theo vận tốc cuộn
    if ($(".marquee__track")) {
      const mq = gsap.to(".marquee__track", { xPercent: -50, duration: 38, ease: "none", repeat: -1 });
      const boost = gsap.quickTo(mq, "timeScale", { duration: 0.6, ease: "power3.out" });
      let settle = null;
      ScrollTrigger.create({
        trigger: ".marquee",
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const v = self.getVelocity();
          boost(1 + Math.min(5, Math.abs(v) / 400) * (v < 0 ? -1 : 1));
          if (settle) settle.kill();
          settle = gsap.delayedCall(0.15, () => boost(1));
        },
      });
    }

    // Tiêu đề từng nền ẩm thực
    $$(".cuisine").forEach((sec) => {
      const head = $(".cuisine__head", sec);
      const index = $(".cuisine__index", sec);
      const name = $(".cuisine__name > span", sec);
      const meta = [$(".cuisine__native", sec), $(".cuisine__blurb", sec)].filter(Boolean);
      if (!head) return;
      const tl = gsap.timeline({ scrollTrigger: { trigger: head, start: "top 82%", once: true }, defaults: { ease: "expo.out" } });
      if (index) tl.from(index, { yPercent: 60, autoAlpha: 0, duration: 1.2 });
      if (name) tl.from(name, { yPercent: 110, duration: 1.1 }, index ? "-=1" : 0);
      if (meta.length) tl.from(meta, { y: 18, autoAlpha: 0, duration: 0.9, stagger: 0.08 }, "-=0.9");

      // số thứ tự trôi nhẹ theo cuộn
      if (index) {
        // dùng `y` (px) để không tranh thuộc tính yPercent với hiệu ứng hiện số ở trên
        gsap.fromTo(
          index,
          { y: 0 },
          {
            y: -36,
            ease: "none",
            immediateRender: false,
            scrollTrigger: { trigger: sec, start: "top bottom", end: "bottom top", scrub: true },
          }
        );
      }
    });

    // Thẻ quán: mở ảnh bằng clip-path, thumbnail + chữ trượt lên lần lượt
    $$(".card").forEach((card) => {
      const media = $(".card__media", card);
      const thumbs = $(".card__thumbs", card);
      const imgs = $$(".card__slide img", card);
      const bits = $$(".card__body > *", card);
      if (!media) return;

      gsap.set(media, { clipPath: "inset(12% 10% 12% 10% round 20px)" });
      gsap.set(imgs, { scale: 1.28 });
      if (thumbs) gsap.set(thumbs, { y: 18, autoAlpha: 0 });
      gsap.set(bits, { y: 26, autoAlpha: 0 });

      const tl = gsap.timeline({
        scrollTrigger: { trigger: card, start: "top 86%", once: true },
        defaults: { ease: "expo.out" },
      });
      tl.to(media, { clipPath: "inset(0% 0% 0% 0% round 16px)", duration: 1.4 })
        .to(imgs, { scale: 1, duration: 1.6, clearProps: "transform" }, 0);
      if (thumbs) tl.to(thumbs, { y: 0, autoAlpha: 1, duration: 1, clearProps: "transform,opacity,visibility" }, 0.35);
      tl.to(bits, { y: 0, autoAlpha: 1, duration: 1, stagger: 0.06 }, 0.25).add(() =>
        gsap.set(media, { clearProps: "clipPath" })
      );
    });

    // Footer: chữ lớn trượt vào
    if ($(".footer__big")) {
      gsap.from(".footer__big", {
        yPercent: 40,
        autoAlpha: 0,
        duration: 1.3,
        ease: "expo.out",
        scrollTrigger: { trigger: ".footer", start: "top 85%", once: true },
      });
    }

    // Deep link: chỉ nhảy SAU khi đã tạo xong mọi ScrollTrigger (tạo trigger "once" khi trang
    // đã cuộn qua nó làm ScrollTrigger.refresh lỗi), rồi tính lại theo vị trí mới.
    settleHash();
    ScrollTrigger.refresh();
  } catch (err) {
    // Có lỗi trong phần chuyển động → bỏ hết trạng thái ẩn, nội dung luôn hiển thị
    console.warn("Bỏ qua hiệu ứng chuyển động do lỗi:", err);
    try {
      ScrollTrigger.getAll().forEach((t) => t.kill());
      gsap.globalTimeline.clear();
      gsap.set(ANIMATED, { clearProps: "all" });
    } catch (_) {
      /* bỏ qua */
    }
    root.classList.remove("js-motion");
    done();
  }
})();
