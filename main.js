(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const WA = "60175436873";
  const lb = $("#lb");

  /* ---------- i18n ---------- */
  const EN = {
    "nav.portfolio": "Portfolio", "nav.pakej": "Packages", "nav.why": "Why Us", "nav.contact": "Book", "nav.wa": "WhatsApp",
    "hero.eyebrow": "Lakarmomen by Simora · Kuala Ketil",
    "hero.h1": "Wedding Photographer in Kedah",
    "hero.sub": "Relaxed, natural and heartfelt wedding and convocation photography across Kedah and Penang.",
    "hero.cta1": "View Portfolio", "hero.cta2": "WhatsApp Us",
    "pf.kicker": "Portfolio", "pf.title": "Every Moment Has a Story.",
    "pf.lead": "From the nervous first vow to laughter with family, we capture every feeling honestly so the story of your day lives on forever.",
    "pk.kicker": "Packages", "pk.title": "Packages & Pricing",
    "pk.lead": "Every package includes unlimited photos, fully edited and delivered via Google Drive.",
    "pk.wedding": "Wedding", "pk.convo": "Convocation",
    "pk.akad": "Akad Nikah", "pk.sanding": "Sanding / Tandang", "pk.combo": "Akad & Sanding", "pk.best": "Best Value",
    "pk.akad.d": "For a simple, intimate and meaningful solemnisation ceremony.",
    "pk.sanding.d": "Capturing the joy of the reception with family, friends and guests.",
    "pk.combo.d": "Full coverage from the vows all the way to the bersanding ceremony.",
    "pk.solo.d": "A graduation session just for you, with a family session included.",
    "pk.couple.d": "Celebrate graduation day with your best friend or partner.",
    "pk.group.d": "For the classmates who want to keep the memories together.",
    "f.single": "Single photographer", "f.unlimited": "Unlimited images",
    "f.3h": "3 hours coverage", "f.6h": "6 hours coverage", "f.7h": "7 hours coverage",
    "f.outdoor": "Free outdoor session", "f.pendrive": "Free pendrive", "f.gdrive": "Edited photos via Google Drive",
    "f.family": "Free family session", "f.edited": "Fully edited", "f.soft": "Full softcopy in Google Drive",
    "f.15h": "1½ hour session", "f.2h": "2 hour session", "f.47": "4 to 7 persons", "f.2p": "2 persons",
    "why.kicker": "Why Lakarmomen", "why.title": "Relaxed in Front of the Camera.<br>Memories That Last Forever.",
    "why.1t": "Unlimited Photos", "why.1p": "No limit on the number of photos. Every important moment is captured, never rationed.",
    "why.2t": "Genuine Moments", "why.2p": "A relaxed, natural style. Real smiles and real tears, not just poses.",
    "why.3t": "Free Outdoor Session", "why.3p": "Every wedding package includes an outdoor portrait session for the couple.",
    "why.4t": "Fully Edited", "why.4p": "Every photo is edited in soft, elegant tones and delivered straight to Google Drive.",
    "why.pause": "Pause", "why.play": "Play",
    "ct.kicker": "Now Booking", "ct.title": "Let's Sketch Your Story Together.",
    "ct.p": "Your day deserves photographs that are beautiful, honest and full of feeling.",
    "ct.btn": "Book Your Date",
    "ft.tag": "Wedding & Convocation Photographer<br>Kuala Ketil, Kedah",
    "cat.wedding": "Wedding", "cat.convo": "Convocation", "photos": "photos"
  };
  const BM_EXTRA = { "why.play": "Main", "cat.wedding": "Perkahwinan", "cat.convo": "Konvokesyen", "photos": "gambar" };
  const nodes = $$("[data-i18n]");
  const BM = { ...BM_EXTRA };
  nodes.forEach(n => (BM[n.dataset.i18n] = n.innerHTML));
  let lang = localStorage.getItem("lm-lang") || "ms";
  const t = k => (lang === "en" ? EN : BM)[k];

  function setLang(l) {
    lang = l;
    nodes.forEach(n => { const v = t(n.dataset.i18n); if (v) n.innerHTML = v; });
    $$("[data-cat-label]").forEach(n => (n.textContent = t("cat." + n.dataset.catLabel)));
    $$("[data-count]").forEach(n => (n.textContent = `${n.dataset.count} ${t("photos")}`));
    if (whyPaused) $("#whypause").textContent = t("why.play");
    document.documentElement.lang = l;
    const [bm, en] = $$("#lang span");
    bm.classList.toggle("on", l === "ms"); en.classList.toggle("on", l === "en");
    localStorage.setItem("lm-lang", l);
    movePill();
  }
  $("#lang").addEventListener("click", () => setLang(lang === "ms" ? "en" : "ms"));

  /* ---------- WhatsApp ---------- */
  $$(".wa").forEach(a => {
    a.setAttribute("href", `https://wa.me/${WA}`);
    a.addEventListener("click", e => {
      e.preventDefault();
      const pkg = a.dataset.pkg;
      const msg = lang === "en"
        ? (pkg ? `Hi Lakarmomen, I'm interested in the ${pkg} package. Is my date available?` : "Hi Lakarmomen, I'd like to ask about your photography packages.")
        : (pkg ? `Salam Lakarmomen, saya berminat dengan pakej ${pkg}. Tarikh saya masih kosong?` : "Salam Lakarmomen, saya nak tanya pasal pakej photography.");
      window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    });
  });

  /* ---------- nav ---------- */
  const nav = $("#nav");
  const onScroll = () => nav.classList.toggle("scrolled", scrollY > 40);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  $("#burger").addEventListener("click", () => nav.classList.toggle("open"));
  $$("#links a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

  /* ---------- slideshows ---------- */
  function slideshow(imgs, onChange, ms) {
    let cur = 0, timer, paused = false;
    const go = i => {
      imgs[cur].classList.remove("active");
      cur = (i + imgs.length) % imgs.length;
      imgs[cur].classList.add("active");
      onChange && onChange(cur);
      clearTimeout(timer);
      if (!paused) timer = setTimeout(() => go(cur + 1), ms);
    };
    go(0);
    return {
      go,
      pause(p) { paused = p; clearTimeout(timer); if (!p) timer = setTimeout(() => go(cur + 1), ms); }
    };
  }
  slideshow($$("#slides img"), null, 6000);

  const whyImgs = $$("#whybg img"), bars = $("#whybars");
  whyImgs.forEach((_, i) => {
    const b = document.createElement("button");
    b.setAttribute("aria-label", `Slide ${i + 1}`);
    b.addEventListener("click", () => why.go(i));
    bars.appendChild(b);
  });
  const why = slideshow(whyImgs, i => {
    [...bars.children].forEach((b, j) => { b.classList.remove("on"); if (j === i) { void b.offsetWidth; b.classList.add("on"); } });
  }, 6000);
  let whyPaused = false;
  $("#whypause").addEventListener("click", () => {
    whyPaused = !whyPaused;
    why.pause(whyPaused);
    $("#kenapa").classList.toggle("paused", whyPaused);
    $("#whypause").textContent = t(whyPaused ? "why.play" : "why.pause");
  });

  /* ---------- reveal on scroll ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal,.album").forEach(el => io.observe(el));

  /* ---------- album tiles: every photo takes a turn, with a slow camera move ---------- */
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const HOLD = 4500;
  $$(".album").forEach((a, n) => {
    const pics = a.dataset.photos.split(",");
    let cur = 0, turn = 0, timer, visible = false;
    a.dataset.cur = 0;
    if (calm) return;
    const queue = ms => { clearTimeout(timer); timer = setTimeout(next, ms); };
    async function next() {
      if (!visible || document.hidden || lb.classList.contains("open")) return queue(1500);
      const i = (cur + 1) % pics.length, old = a.querySelector("img");
      const im = new Image();
      im.alt = old.alt;
      im.className = "pre kb" + (++turn % 4);
      im.src = "img/thumb/" + pics[i];
      cur = i;
      try { await im.decode(); } catch { return queue(HOLD); }
      old.after(im);
      void im.offsetWidth;
      im.classList.remove("pre");
      a.dataset.cur = i;
      setTimeout(() => old.remove(), 1500);
      queue(HOLD);
    }
    new IntersectionObserver(es => {
      visible = es[es.length - 1].isIntersecting;
      a.classList.toggle("play", visible);
      // stagger neighbours so the tiles never all change together
      if (visible) queue(2200 + (n % 3) * 1300 + (n % 2) * 500); else clearTimeout(timer);
    }, { threshold: 0.15 }).observe(a);
  });

  /* ---------- glossy pointer highlight ---------- */
  document.addEventListener("pointermove", e => {
    const g = e.target.closest(".glass"); if (!g) return;
    const r = g.getBoundingClientRect();
    g.style.setProperty("--mx", `${e.clientX - r.left}px`);
    g.style.setProperty("--my", `${e.clientY - r.top}px`);
  });

  /* ---------- package tabs ---------- */
  const pill = $("#tabpill");
  function movePill() {
    const a = $(".tabs button.active"); if (!a) return;
    pill.style.left = a.offsetLeft + "px"; pill.style.width = a.offsetWidth + "px";
  }
  $$(".tabs button").forEach(b => b.addEventListener("click", () => {
    $$(".tabs button").forEach(x => x.classList.remove("active"));
    b.classList.add("active"); movePill();
    $$(".pk-panel").forEach(p => {
      const on = p.dataset.panel === b.dataset.tab;
      p.classList.toggle("active", on);
      if (on) p.classList.add("in");
    });
  }));
  addEventListener("resize", movePill);
  document.fonts && document.fonts.ready.then(movePill);


  /* ---------- album lightbox ---------- */
  const lbImg = $("#lb-img"), lbCount = $("#lb-count"), lbTitle = $("#lb-title");
  let list = [], idx = 0, alt = "";
  let shown = 0;
  function show(i, dir = 0) {
    idx = (i + list.length) % list.length;
    const src = "img/full/" + list[idx], me = ++shown;
    const side = d => "translateX(" + d * 70 + "px) scale(.97)";
    const out = dir && !calm
      ? lbImg.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: side(-dir) }], { duration: 220, easing: "ease-in", fill: "forwards" })
      : null;
    if (!dir) lbImg.style.opacity = 0;
    const tmp = new Image();
    tmp.src = src;
    Promise.all([tmp.decode().catch(() => {}), out && out.finished.catch(() => {})]).then(() => {
      if (me !== shown) return; // a newer photo was asked for meanwhile
      lbImg.src = src; lbImg.alt = alt; lbImg.style.opacity = 1;
      lbImg.getAnimations().forEach(x => x.cancel());
      if (!calm) lbImg.animate(
        [{ opacity: 0, transform: dir ? side(dir) : "scale(.86)", filter: "blur(8px)" }, { opacity: 1, transform: "none", filter: "blur(0px)" }],
        { duration: 650, easing: "cubic-bezier(.22,1,.36,1)" });
    });
    lbCount.textContent = `${idx + 1} / ${list.length}`;
    new Image().src = "img/full/" + list[(idx + 1) % list.length]; // preload next
  }
  $$(".album").forEach(a => a.addEventListener("click", () => {
    list = a.dataset.photos.split(",");
    alt = a.querySelector("img").alt;
    lbTitle.textContent = a.dataset.name;
    show(+a.dataset.cur || 0); // open on the photo the tile is showing
    lb.classList.add("open"); lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }));
  function close() { lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; }
  $("#lb-close").addEventListener("click", close);
  $("#lb-prev").addEventListener("click", e => { e.stopPropagation(); show(idx - 1, -1); });
  $("#lb-next").addEventListener("click", e => { e.stopPropagation(); show(idx + 1, 1); });
  lb.addEventListener("click", e => { if (e.target === lb) close(); });
  lbImg.addEventListener("click", () => show(idx + 1, 1));
  addEventListener("keydown", e => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(idx - 1, -1);
    if (e.key === "ArrowRight") show(idx + 1, 1);
  });
  let sx = null;
  lb.addEventListener("touchstart", e => (sx = e.touches[0].clientX), { passive: true });
  lb.addEventListener("touchend", e => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
    sx = null;
  });

  $("#yr").textContent = new Date().getFullYear();
  setLang(lang);
})();
