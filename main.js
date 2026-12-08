(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const WA = "60175436873";

  /* ---------- i18n ---------- */
  const EN = {
    "nav.gallery": "Gallery", "nav.about": "About", "nav.pakej": "Packages", "nav.contact": "Contact",
    "hero.eyebrow": "Wedding & Convocation Photography · Kuala Ketil, Kedah",
    "hero.sub": "Every smile, every tear, every hand held, sketched for you to keep forever.",
    "hero.cta1": "View Gallery", "hero.cta2": "See Packages",
    "gal.kicker": "Portfolio", "gal.title": "Moments we've captured",
    "gal.all": "All", "gal.wedding": "Wedding", "gal.convo": "Convocation",
    "about.based": "Kedah, Malaysia", "about.kicker": "About",
    "about.title": "Not just photos, but your story.",
    "about.p1": "Lakarmomen by Simora is a photographer based in Kuala Ketil, Kedah. We focus on weddings (akad nikah, sanding and tandang) as well as convocation sessions.",
    "about.p2": "Our style is relaxed and natural. We capture real moments, not just poses, so every time you look back, you feel that day all over again.",
    "about.s1": "Unlimited photos", "about.s2": "Fully edited", "about.s3": "Google Drive softcopy",
    "pk.kicker": "Packages & Pricing", "pk.title": "Choose your package",
    "pk.wedding": "Wedding", "pk.convo": "Convocation",
    "pk.akad": "Akad Nikah", "pk.sanding": "Sanding / Tandang", "pk.combo": "Akad Nikah & Sanding",
    "pk.best": "Best Value", "pk.book": "Book Now",
    "f.single": "Single photographer", "f.unlimited": "Unlimited images",
    "f.3h": "3 hours coverage", "f.6h": "6 hours coverage", "f.7h": "7 hours coverage",
    "f.outdoor": "Free outdoor session", "f.pendrive": "Free pendrive", "f.gdrive": "Edited photos via Google Drive",
    "f.family": "Free family session", "f.edited": "Fully edited", "f.soft": "Full softcopy in Google Drive",
    "f.15h": "1½ hour session", "f.2h": "2 hour session", "f.47": "4 to 7 persons", "f.2p": "2 persons",
    "ct.kicker": "Contact", "ct.title": "Let's capture your moment.",
    "ct.p": "Ask about available dates, packages or anything else. We reply on WhatsApp.",
    "ct.area": "Available across Kedah & Penang",
    "ft.made": "Wedding & Convocation Photographer · Kuala Ketil, Kedah"
  };
  const nodes = $$("[data-i18n]");
  const BM = {};
  nodes.forEach(n => (BM[n.dataset.i18n] = n.innerHTML));
  let lang = localStorage.getItem("lm-lang") || "ms";

  function setLang(l) {
    lang = l;
    const dict = l === "en" ? EN : BM;
    nodes.forEach(n => { const v = dict[n.dataset.i18n]; if (v) n.innerHTML = v; });
    document.documentElement.lang = l;
    const [bm, en] = $$("#lang span");
    bm.classList.toggle("on", l === "ms"); en.classList.toggle("on", l === "en");
    localStorage.setItem("lm-lang", l);
    movePill();
  }
  $("#lang").addEventListener("click", () => setLang(lang === "ms" ? "en" : "ms"));

  /* ---------- WhatsApp links ---------- */
  $$(".wa").forEach(a => {
    a.addEventListener("click", e => {
      e.preventDefault();
      const pkg = a.dataset.pkg;
      const msg = lang === "en"
        ? (pkg ? `Hi Lakarmomen, I'm interested in the ${pkg} package. Is my date available?` : "Hi Lakarmomen, I'd like to ask about your photography packages.")
        : (pkg ? `Salam Lakarmomen, saya berminat dengan pakej ${pkg}. Tarikh saya masih kosong?` : "Salam Lakarmomen, saya nak tanya pasal pakej photography.");
      window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    });
    a.setAttribute("href", `https://wa.me/${WA}`);
  });

  /* ---------- nav ---------- */
  const nav = $("#nav");
  const onScroll = () => nav.classList.toggle("scrolled", scrollY > 40);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  $("#burger").addEventListener("click", () => nav.classList.toggle("open"));
  $$("#links a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

  /* ---------- hero slideshow ---------- */
  const slides = $$("#slides img"), dots = $("#dots");
  let cur = 0, timer;
  slides.forEach((_, i) => {
    const b = document.createElement("button");
    b.setAttribute("aria-label", `Slide ${i + 1}`);
    b.addEventListener("click", () => go(i));
    dots.appendChild(b);
  });
  function go(i) {
    slides[cur].classList.remove("active"); dots.children[cur].classList.remove("on");
    cur = (i + slides.length) % slides.length;
    slides[cur].classList.add("active");
    const d = dots.children[cur]; d.classList.remove("on"); void d.offsetWidth; d.classList.add("on");
    clearTimeout(timer); timer = setTimeout(() => go(cur + 1), 6000);
  }
  go(0);

  /* ---------- reveal on scroll ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal,.item").forEach(el => io.observe(el));

  /* ---------- glossy pointer highlight ---------- */
  document.addEventListener("pointermove", e => {
    const g = e.target.closest(".glass"); if (!g) return;
    const r = g.getBoundingClientRect();
    g.style.setProperty("--mx", `${e.clientX - r.left}px`);
    g.style.setProperty("--my", `${e.clientY - r.top}px`);
  });

  /* ---------- gallery filter ---------- */
  const items = $$(".item"), pill = $("#pill");
  function movePill() {
    const a = $(".filters button.active"); if (!a) return;
    pill.style.left = a.offsetLeft + "px"; pill.style.width = a.offsetWidth + "px";
  }
  $$(".filters button").forEach(b => b.addEventListener("click", () => {
    $$(".filters button").forEach(x => x.classList.remove("active"));
    b.classList.add("active"); movePill();
    const f = b.dataset.filter;
    items.forEach(it => {
      const show = f === "all" || it.dataset.cat === f;
      it.classList.toggle("hide", !show);
      if (show) { it.classList.remove("in"); requestAnimationFrame(() => requestAnimationFrame(() => it.classList.add("in"))); }
    });
  }));
  addEventListener("resize", movePill);
  document.fonts && document.fonts.ready.then(movePill);

  /* ---------- lightbox ---------- */
  const lb = $("#lb"), lbImg = $("#lb-img"), lbCount = $("#lb-count");
  let list = [], idx = 0;
  function show(i) {
    idx = (i + list.length) % list.length;
    const it = list[idx];
    lbImg.style.opacity = 0;
    const src = it.dataset.full;
    const tmp = new Image();
    tmp.onload = () => { lbImg.src = src; lbImg.alt = it.querySelector("img").alt; lbImg.style.opacity = 1; };
    tmp.src = src;
    lbCount.textContent = `${idx + 1} / ${list.length}`;
  }
  items.forEach(it => it.addEventListener("click", () => {
    list = items.filter(x => !x.classList.contains("hide"));
    show(list.indexOf(it));
    lb.classList.add("open"); lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }));
  function close() { lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; }
  $("#lb-close").addEventListener("click", close);
  $("#lb-prev").addEventListener("click", e => { e.stopPropagation(); show(idx - 1); });
  $("#lb-next").addEventListener("click", e => { e.stopPropagation(); show(idx + 1); });
  lb.addEventListener("click", e => { if (e.target === lb) close(); });
  addEventListener("keydown", e => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(idx - 1);
    if (e.key === "ArrowRight") show(idx + 1);
  });
  let sx = null;
  lb.addEventListener("touchstart", e => (sx = e.touches[0].clientX), { passive: true });
  lb.addEventListener("touchend", e => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1));
    sx = null;
  });

  $("#yr").textContent = new Date().getFullYear();
  setLang(lang);
})();
