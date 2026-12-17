/* =====================================================================
   DVD VISUALS — content rendering + motion
   Renders sections from site-config.js into elements marked with
   data-render="...", then wires up reveals, accordions, marquee,
   parallax, process timeline and page transitions.
   ===================================================================== */
(function () {
  const C = window.DVD;
  const body = document.body;
  const ROOT = body.dataset.root || "./";
  const u = (p) => (/^(https?:)?\/\//.test(p) || p.startsWith("mailto:") ? p : ROOT + p);
  const preview = C.settings.previewMode;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pad = (n) => String(n).padStart(2, "0");
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const money = (n) => "$" + Number(n).toLocaleString("en-US");
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  document.documentElement.classList.add("js");

  const services = C.services.filter((s) => s.approved || preview);
  const projects = C.projects.filter((p) => !p.placeholder || preview);
  const pending = (s) => (!s.approved ? '<span class="tag-pending">Pending approval</span>' : "");
  const arrow = '<span class="arr" aria-hidden="true"></span>';

  /* ---------- media helpers ---------- */
  const isEmbed = (src) => /youtube\.com|youtu\.be|vimeo\.com/.test(src);
  const toEmbed = (src) => {
    const yt = src.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
    if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}?rel=0`;
    const vm = src.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (vm) return `https://player.vimeo.com/video/${vm[1]}`;
    return src;
  };
  const ph = (label, ratio = "") => `<div class="ph ${ratio}"><span class="ph-label">${esc(label)}</span></div>`;
  const img = (src, alt, ratio, label) =>
    src ? `<div class="media-frame" ${ratio ? `style="aspect-ratio:${ratio}"` : ""}><img src="${u(src)}" alt="${esc(alt)}" loading="lazy" decoding="async"></div>` : ph(label || "Image placeholder");
  const video = (src, label, title = "Video") => {
    if (!src) return `<div class="video-embed"><div class="ph" style="position:absolute;inset:0;aspect-ratio:auto"><span class="ph-label">${esc(label || "Video placeholder")}</span></div></div>`;
    if (isEmbed(src)) return `<div class="video-embed"><iframe src="${toEmbed(src)}" title="${esc(title)}" loading="lazy" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe></div>`;
    return `<div class="video-embed"><video src="${u(src)}" controls playsinline preload="metadata"></video></div>`;
  };

  /* ---------- renderers ---------- */
  const R = {};

  R["hero-media"] = (el) => {
    const v = C.media.heroVideo, p = C.media.heroPoster;
    if (v && !reduce) {
      el.innerHTML = `<video autoplay muted loop playsinline preload="metadata" ${p ? `poster="${u(p)}"` : ""} aria-hidden="true"><source src="${u(v)}" type="video/mp4"></video>`;
    } else if (p) {
      el.innerHTML = `<img src="${u(p)}" alt="" aria-hidden="true">`;
    } else {
      el.innerHTML = `<div class="hero-ph" aria-hidden="true"><div class="orb"></div><div class="orb b"></div><div class="beam"></div></div>`;
      if (preview) el.insertAdjacentHTML("afterend", '<span class="ph-tag">Placeholder — add hero video in site-config.js</span>');
    }
  };

  R["marquee"] = (el) => {
    const items = (el.dataset.items || "").split("|");
    const row = items.map((t) => `<span>${esc(t)}</span>`).join("");
    el.innerHTML = `<div class="marquee-track" aria-hidden="true">${row}${row}</div><p class="sr-only">${esc(items.join(", "))}</p>`;
  };

  R["services-accordion"] = (el) => {
    const list = services.slice(0, +el.dataset.limit || services.length);
    el.classList.add("svc-list");
    el.innerHTML = list.map((s, i) => `
      <div class="svc" data-reveal style="--d:${i * 0.05}s">
        <button class="svc-head" aria-expanded="false" aria-controls="svc-${s.slug}" id="svc-h-${s.slug}">
          <span class="n">${pad(i + 1)}</span>
          <span class="t">${esc(s.title)}${pending(s)}</span>
          <span class="s">${esc(s.short)}</span>
          <span class="pm" aria-hidden="true"></span>
        </button>
        <div class="svc-body" id="svc-${s.slug}" role="region" aria-labelledby="svc-h-${s.slug}">
          <div><div class="svc-inner">
            <div>
              <p>${esc(s.description)}</p>
              <ul>${s.deliverables.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>
              <div class="btn-row">
                <a class="btn" href="${u("services/" + s.slug + "/")}">Explore service ${arrow}</a>
                <a class="btn btn-ghost" href="${u("contact/?service=" + s.slug)}">Start a project</a>
              </div>
            </div>
            <div>${img(s.image, s.title, "16/10", "Visual placeholder — " + s.title)}</div>
          </div></div>
        </div>
      </div>`).join("");
    $$(".svc", el).forEach((item, i) => {
      const b = $(".svc-head", item);
      b.addEventListener("click", () => {
        const open = !item.classList.contains("open");
        $$(".svc", el).forEach((o) => { o.classList.remove("open"); $(".svc-head", o).setAttribute("aria-expanded", "false"); });
        item.classList.toggle("open", open);
        b.setAttribute("aria-expanded", open);
      });
      if (i === 0 && el.dataset.openFirst !== undefined) b.click();
    });
  };

  R["service-detail"] = (el) => {
    const s = C.services.find((x) => x.slug === body.dataset.slug);
    if (!s) return;
    if (!s.approved && !preview) { location.replace(u("services/")); return; }
    const i = services.indexOf(s);
    $("[data-svc-num]") && ($("[data-svc-num]").textContent = pad(i + 1) + " / " + pad(services.length));
    el.innerHTML = `
      <div class="svc-detail">
        <div data-reveal>
          <p class="eyebrow">What it is</p>
          <p class="lead" style="color:var(--paper);max-width:52ch">${esc(s.description)}</p>
          ${!s.approved ? '<p class="pending-banner">Pending approval — this service is shown in preview mode only. Set <code>approved: true</code> in site-config.js once you confirm you offer it.</p>' : ""}
          <div class="btn-row" style="margin-top:40px">
            <a class="btn" href="${u("contact/?service=" + s.slug)}">Start a project ${arrow}</a>
            <a class="btn btn-ghost" href="${u("packages/")}">See monthly packages</a>
          </div>
        </div>
        <div data-reveal style="--d:.1s">
          <p class="eyebrow">Example deliverables</p>
          <ul class="deliv">${s.deliverables.map((d, k) => `<li><b>${pad(k + 1)}</b>${esc(d)}</li>`).join("")}</ul>
        </div>
      </div>
      <div style="margin-top:clamp(56px,8vw,120px)" data-reveal="clip">${img(s.image, s.title, "21/9", "Visual placeholder — add an image for " + s.title + " in site-config.js")}</div>`;
  };

  R["services-more"] = (el) => {
    const others = services.filter((s) => s.slug !== body.dataset.slug).slice(0, 3);
    el.classList.add("svc-more");
    el.innerHTML = others.map((s) => `<a href="${u("services/" + s.slug + "/")}"><span>${pad(services.indexOf(s) + 1)}</span><div><h3>${esc(s.title)}</h3><p class="muted" style="margin:10px 0 0;font-size:15px">${esc(s.short)}</p></div></a>`).join("");
  };

  R["packages"] = (el) => {
    el.classList.add("pricing");
    el.innerHTML = C.packages.map((p, i) => `
      <article class="price-card${p.featured ? " featured" : ""}" data-reveal style="--d:${i * 0.08}s" aria-labelledby="pkg-${p.id}">
        ${p.featured ? '<span class="badge">Most popular</span>' : ""}
        <span class="tier">${esc(p.tier)}</span>
        <h3 id="pkg-${p.id}">${esc(p.name)}</h3>
        <p class="sum">${esc(p.summary)}</p>
        <div class="price"><b>${money(p.price)}</b><span>${esc(p.cadence)}</span></div>
        <ul>${p.items.map((it) => `<li><span>${it}${/product images/.test(it) ? `<span class="img-note">${esc(C.imageNote)}</span>` : ""}</span></li>`).join("")}</ul>
        <div class="bonus"><b>Free bonus</b>${esc(p.bonus)}</div>
        <a class="btn${p.featured ? "" : " btn-ghost"}" href="${u("contact/?package=" + p.id)}">Inquire about ${esc(p.name)} ${arrow}</a>
      </article>`).join("");
  };

  R["packages-teaser"] = (el) => {
    el.classList.add("svc-list", "pkg-teaser");
    el.innerHTML = C.packages.map((p, i) => `
      <a class="svc" href="${u("contact/?package=" + p.id)}" data-reveal style="--d:${i * 0.06}s;display:block">
        <span class="svc-head" style="pointer-events:none">
          <span class="n">${esc(p.tier)}</span>
          <span class="t">${esc(p.name)}${p.featured ? ' <span class="tag-pending" style="color:var(--accent-hi);border-color:var(--accent-hi)">Most popular</span>' : ""}</span>
          <span class="s">${esc(p.summary)}</span>
          <span class="mono" style="justify-self:end;font-size:clamp(18px,2vw,26px);white-space:nowrap">${money(p.price)}<small class="muted" style="font-size:12px">/mo</small></span>
        </span>
      </a>`).join("");
  };

  R["comparison"] = (el) => {
    const fi = C.packages.findIndex((p) => p.featured);
    const cell = (v, k) => {
      const f = k === fi ? ' class="feat"' : "";
      if (v === true) return `<td${f}><span class="yes" aria-label="Included">✓</span></td>`;
      if (v === false) return `<td${f}><span class="no" aria-label="Not included">—</span></td>`;
      return `<td${f}>${esc(v)}</td>`;
    };
    el.innerHTML = `<div class="table-scroll" tabindex="0" role="region" aria-label="Package comparison table"><table class="cmp">
      <thead><tr><th scope="col">What's included</th>${C.packages.map((p, k) => `<th scope="col"${k === fi ? ' class="feat"' : ""}>${esc(p.name)} — ${money(p.price)}</th>`).join("")}</tr></thead>
      <tbody>${C.comparison.map((r) => `<tr><th scope="row">${esc(r[0])}</th>${r.slice(1).map(cell).join("")}</tr>`).join("")}</tbody>
    </table></div>`;
  };

  R["terms"] = (el) => {
    el.classList.add("terms-grid");
    el.innerHTML = `
      <div><h3>What's included</h3><p>${esc(C.terms.included)}</p></div>
      <div><h3>What's not included</h3><p>${esc(C.terms.notIncluded)}</p></div>
      <div><h3>Billing</h3><p>${esc(C.terms.billing)}</p></div>`;
  };

  R["faq"] = (el) => {
    const list = C.faqs.slice(0, +el.dataset.limit || C.faqs.length);
    el.classList.add("faq");
    el.innerHTML = list.map((f) => `<details><summary>${esc(f.q)}<i aria-hidden="true"></i></summary><div class="ans"><p>${esc(f.a)}</p></div></details>`).join("");
    // FAQ structured data for search engines
    const ld = document.createElement("script");
    ld.type = "application/ld+json";
    ld.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: list.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) });
    document.head.appendChild(ld);
  };

  R["process"] = (el) => {
    el.classList.add("process");
    el.innerHTML = `<div class="proc-rail" aria-hidden="true"><i></i></div><ol class="process-steps" style="list-style:none;margin:0;padding:0">${C.process.map((s, i) => `
      <li class="proc-step" data-reveal style="--d:${i * 0.08}s">
        <span class="proc-dot">${pad(i + 1)}</span>
        <div><span class="big" aria-hidden="true" data-count="${i + 1}">${pad(i + 1)}</span><h3>${esc(s.title)}</h3><p>${esc(s.body)}</p></div>
      </li>`).join("")}</ol>`;
  };

  R["industries"] = (el) => {
    el.classList.add("ind-list");
    el.innerHTML = C.industries.map((x, i) => `<li data-reveal style="--d:${i * 0.03}s">${esc(x)}</li>`).join("");
  };

  const workCard = (p, i) => `
    <a class="work-card" href="${u("work/project/?p=" + p.slug)}" data-cat="${esc(p.category)}" data-reveal style="--d:${(i % 2) * 0.1}s">
      <div class="thumb">
        ${p.cover ? `<img src="${u(p.cover)}" alt="${esc(p.title)} — cover" loading="lazy" decoding="async">` : ph(p.placeholder ? "Placeholder project — replace in site-config.js" : "Add a cover image")}
        ${p.previewVideo ? `<video src="${u(p.previewVideo)}" muted loop playsinline preload="none" aria-hidden="true"></video>` : ""}
        <span class="view" aria-hidden="true">View</span>
      </div>
      <div class="work-meta"><h3>${esc(p.title)}</h3><span>${esc(p.category)}</span></div>
    </a>`;

  R["work-grid"] = (el) => {
    const list = projects.slice(0, +el.dataset.limit || projects.length);
    if (!list.length) {
      el.innerHTML = `<div class="work-empty"><p class="d-s display" style="color:var(--paper)">New work is on the way.</p><p>Follow <a class="link-u" href="${C.brand.instagramUrl}" target="_blank" rel="noopener">${esc(C.brand.instagramHandle)}</a> for the latest drops.</p></div>`;
      return;
    }
    el.innerHTML = `<div class="work-grid">${list.map(workCard).join("")}</div>`;
    // hover video previews (desktop)
    $$(".work-card", el).forEach((c) => {
      const v = $("video", c);
      if (!v || reduce) return;
      c.addEventListener("mouseenter", () => v.play().catch(() => {}));
      c.addEventListener("mouseleave", () => v.pause());
    });
    // filters
    const fWrap = el.dataset.filters !== undefined && $("[data-work-filters]");
    if (fWrap) {
      const cats = ["All", ...new Set(list.map((p) => p.category))];
      fWrap.innerHTML = cats.map((c, i) => `<button class="chip" aria-pressed="${i === 0}" data-f="${esc(c)}">${esc(c)}</button>`).join("");
      fWrap.addEventListener("click", (e) => {
        const b = e.target.closest(".chip"); if (!b) return;
        $$(".chip", fWrap).forEach((x) => x.setAttribute("aria-pressed", x === b));
        const f = b.dataset.f;
        $$(".work-card", el).forEach((c) => { c.hidden = f !== "All" && c.dataset.cat !== f; });
      });
    }
  };

  R["project"] = (el) => {
    const slug = new URLSearchParams(location.search).get("p");
    const i = projects.findIndex((p) => p.slug === slug);
    const p = projects[i];
    if (!p) {
      el.innerHTML = `<section class="page-hero"><div class="wrap"><p class="crumbs"><a href="${u("work/")}">Work</a> / Not found</p><h1 class="display d-xl">Project not found.</h1><p class="lead">It may have moved. Browse all selected work instead.</p><div class="btn-row" style="margin-top:32px"><a class="btn" href="${u("work/")}">All work ${arrow}</a></div></div></section>`;
      return;
    }
    const next = projects[(i + 1) % projects.length];
    document.title = `${p.title} — Selected Work | DVD VISUALS`;
    const md = $('meta[name="description"]'); if (md) md.content = p.overview.slice(0, 155);
    const gal = p.gallery.length ? `<div class="gallery">${p.gallery.map((g, k) => `<img src="${u(g)}" alt="${esc(p.title)} — image ${k + 1}" loading="lazy">`).join("")}</div>` : `<div class="gallery">${ph("Gallery image placeholder", "r-wide")}${ph("Gallery image")}${ph("Gallery image")}</div>`;
    const bts = p.bts.length ? `<div class="gallery">${p.bts.map((g, k) => `<img src="${u(g)}" alt="Behind the scenes — ${esc(p.title)} ${k + 1}" loading="lazy">`).join("")}</div>` : `<div class="gallery">${ph("Behind-the-scenes placeholder")}${ph("Behind-the-scenes placeholder")}</div>`;
    el.innerHTML = `
      <section class="page-hero" style="border:0;padding-bottom:0">
        <div class="wrap">
          <p class="crumbs"><a href="${u("work/")}">Work</a> / ${esc(p.category)}</p>
          ${p.placeholder ? '<p class="pending-banner" style="margin:0 0 28px">Placeholder project — replace this entry with a real project in site-config.js. Hidden automatically when preview mode is off.</p>' : ""}
          <h1 class="display d-xl" data-split>${esc(p.title)}</h1>
          <dl class="proj-facts">
            <div><dt>Client / brand</dt><dd>${esc(p.client)}</dd></div>
            <div><dt>Category</dt><dd>${esc(p.category)}</dd></div>
            <div><dt>Year</dt><dd>${esc(p.year || "—")}</dd></div>
            <div><dt>Deliverables</dt><dd>${p.deliverables.length} item${p.deliverables.length === 1 ? "" : "s"}</dd></div>
          </dl>
          <div class="proj-hero-media" data-reveal="clip">${p.cover ? img(p.cover, p.title + " — hero", "21/9") : ph("Project hero image / video placeholder", "r-wide")}</div>
        </div>
      </section>
      <div class="wrap">
        <div class="proj-block"><h2>Overview</h2><p data-reveal>${esc(p.overview)}</p></div>
        <div class="proj-block"><h2>Creative direction</h2><p data-reveal>${esc(p.direction)}</p></div>
        <div class="proj-block"><h2>Production approach</h2><p data-reveal>${esc(p.approach)}</p></div>
        <div class="proj-block"><h2>Final deliverables</h2><ul class="deliv" data-reveal>${p.deliverables.map((d, k) => `<li><b>${pad(k + 1)}</b>${esc(d)}</li>`).join("")}</ul></div>
        <div class="proj-block"><h2>Film</h2><div data-reveal>${video(p.video, "Project video placeholder — add an .mp4 or YouTube/Vimeo link", p.title)}</div></div>
        <div class="proj-block"><h2>Gallery</h2><div data-reveal>${gal}</div></div>
        <div class="proj-block" style="border:0"><h2>Behind the scenes</h2><div data-reveal>${bts}</div></div>
      </div>
      ${projects.length > 1 ? `<a class="next-proj" href="${u("work/project/?p=" + next.slug)}"><div class="wrap"><p class="eyebrow">Next project</p><span class="display d-xl">${esc(next.title)} →</span></div></a>` : ""}`;
  };

  R["showreel"] = (el) => {
    const src = C.media.showreel;
    if (!src) { el.innerHTML = ph("Showreel placeholder — add a video in site-config.js", "r-wide"); return; }
    el.innerHTML = `<button class="showreel-btn" type="button"><span class="play" aria-hidden="true"></span>Play showreel</button>`;
    const lb = document.createElement("div");
    lb.className = "lightbox"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true"); lb.setAttribute("aria-label", "Showreel");
    document.body.appendChild(lb);
    const close = () => { lb.classList.remove("open"); lb.innerHTML = ""; $("button", el).focus(); };
    $("button", el).addEventListener("click", () => {
      lb.innerHTML = `<button class="close" type="button">Close ✕</button><div class="inner">${video(src, "", "Showreel")}</div>`;
      lb.classList.add("open");
      const v = $("video", lb); if (v) v.play().catch(() => {});
      $(".close", lb).addEventListener("click", close);
      $(".close", lb).focus();
    });
    lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && lb.classList.contains("open")) close(); });
  };

  R["founder-portrait"] = (el) => { el.innerHTML = C.media.founderPortrait ? img(C.media.founderPortrait, C.founder.name || "Founder portrait", "4/5") : ph("Founder portrait placeholder", "r-portrait"); };
  R["founder-bio"] = (el) => {
    if (C.founder.bio) el.innerHTML = `<p class="lead" style="color:var(--paper)">${esc(C.founder.bio)}</p>`;
    else if (preview) el.innerHTML = `<p class="pending-banner" style="margin:0">Biography placeholder — add 2–4 true sentences about yourself in <code>founder.bio</code> in site-config.js.</p>`;
    const n = $("[data-founder-name]"); if (n) n.textContent = C.founder.name || (preview ? "[Your name]" : C.brand.name);
  };
  R["bts"] = (el) => {
    const list = C.media.behindTheScenes;
    el.classList.add("gallery");
    el.innerHTML = list.length ? list.map((s, k) => `<img src="${u(s)}" alt="Behind the scenes ${k + 1}" loading="lazy">`).join("") : ph("Behind-the-scenes photo placeholder", "r-wide") + ph("BTS photo") + ph("BTS photo");
  };

  R["contact-details"] = (el) => {
    el.innerHTML = [
      C.brand.email && `<div><h3>Email</h3><a class="val link-u" href="mailto:${esc(C.brand.email)}">${esc(C.brand.email)}</a></div>`,
      C.brand.phone && `<div><h3>Phone</h3><a class="val link-u" href="tel:${C.brand.phone.replace(/[^0-9+]/g, "")}">${esc(C.brand.phone)}</a></div>`,
      `<div><h3>Instagram</h3><a class="val link-u" href="${C.brand.instagramUrl}" target="_blank" rel="noopener">${esc(C.brand.instagramHandle)} ↗</a></div>`,
      `<div><h3>Based in</h3><p class="val" style="margin:0">${esc(C.brand.location)}</p><p class="muted" style="margin:4px 0 0">${esc(C.brand.serviceArea)}</p></div>`,
    ].filter(Boolean).join("");
  };

  R["booking"] = (el) => {
    const b = C.booking;
    el.innerHTML = `<div class="booking-box">
      <div><p class="eyebrow">Prefer to talk first?</p><h2 class="display d-l">${esc(b.label)}</h2></div>
      <div><p class="lead" style="margin-bottom:28px">${esc(b.note)}</p>
        ${b.url ? `<a class="btn" href="${esc(b.url)}" target="_blank" rel="noopener" data-book>Pick a time ${arrow}</a>`
                : `<a class="btn" href="#inquiry" data-book-fallback>Request a call in the form ${arrow}</a><p class="muted" style="font-size:14px;margin-top:16px">Online booking is coming soon — tick “I'd like a quick intro call” in the form and I'll send a few times.</p>`}
      </div></div>
      ${b.url ? `<iframe class="booking-embed" src="${esc(b.url)}${b.url.includes("?") ? "&" : "?"}hide_gdpr_banner=1" title="Book a consultation" loading="lazy" style="margin-top:24px"></iframe>` : ""}`;
  };

  // Remove preview-only notes in launch mode
  if (!preview) $$("[data-preview-only]").forEach((e) => e.remove());

  // Run all renderers
  $$("[data-render]").forEach((el) => { const fn = R[el.dataset.render]; if (fn) fn(el); });

  /* ---------- Split headings into lines ---------- */
  $$("[data-split]").forEach((h) => {
    const parts = h.innerHTML.split(/<br\s*\/?>/i);
    h.innerHTML = parts.map((p, i) => `<span class="split-line"><span style="--d:${0.08 * i + (+h.dataset.delay || 0)}s">${p.trim()}</span></span>`).join("");
    h.setAttribute("data-reveal", "fade");
  });

  /* ---------- Scroll reveals ---------- */
  const revealEls = $$("[data-reveal]");
  if (reduce || !("IntersectionObserver" in window)) {
    revealEls.forEach((e) => e.classList.add("in"));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    revealEls.forEach((e) => io.observe(e));
    // anything already in view at load
    requestAnimationFrame(() => revealEls.forEach((e) => { if (e.getBoundingClientRect().top < innerHeight) e.classList.add("in"); }));
  }

  /* ---------- Animated counters ---------- */
  const counters = $$("[data-count]");
  if (counters.length && !reduce && "IntersectionObserver" in window) {
    const cio = new IntersectionObserver((ents) => ents.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target, end = +el.dataset.count, t0 = performance.now();
      const tick = (t) => { const k = Math.min(1, (t - t0) / 900); el.textContent = pad(Math.max(1, Math.round(end * (1 - Math.pow(1 - k, 3))))); if (k < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick); cio.unobserve(el);
    }), { threshold: 0.6 });
    counters.forEach((c) => cio.observe(c));
  }

  /* ---------- Process timeline progress ---------- */
  const proc = $(".process");
  if (proc) {
    const bar = $(".proc-rail i", proc), steps = $$(".proc-step", proc);
    const upd = () => {
      const r = proc.getBoundingClientRect(), wide = innerWidth >= 1000;
      const k = Math.min(1, Math.max(0, (innerHeight * 0.7 - r.top) / (r.height || 1)));
      const prog = wide ? Math.min(1, Math.max(0, (innerHeight * 0.85 - r.top) / (innerHeight * 0.5))) : k;
      bar.style[wide ? "width" : "height"] = prog * 100 + "%";
      bar.style[wide ? "height" : "width"] = "";
      steps.forEach((s, i) => s.classList.toggle("active", prog >= (wide ? i / steps.length : (s.offsetTop) / (r.height || 1)) - 0.001));
    };
    if (reduce) { bar.style.height = "100%"; bar.style.width = "100%"; steps.forEach((s) => s.classList.add("active")); }
    else { addEventListener("scroll", upd, { passive: true }); addEventListener("resize", upd); upd(); }
  }

  /* ---------- Subtle parallax ---------- */
  const par = $$("[data-parallax]");
  if (par.length && !reduce) {
    let ticking = false;
    const run = () => { par.forEach((el) => { const r = el.getBoundingClientRect(); const s = +el.dataset.parallax || 0.1; el.style.transform = `translate3d(0, ${(r.top + r.height / 2 - innerHeight / 2) * -s}px, 0)`; }); ticking = false; };
    addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(run); ticking = true; } }, { passive: true });
    run();
  }

  /* ---------- Page transitions ---------- */
  const curtain = $(".page-curtain");
  if (curtain && !reduce) {
    document.addEventListener("click", (e) => {
      const a = e.target.closest("a");
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      if (a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || /^(mailto|tel):/.test(a.href)) return;
      if (url.pathname === location.pathname && url.search === location.search && url.hash) return;
      e.preventDefault();
      curtain.classList.remove("out"); void curtain.offsetWidth; curtain.classList.add("in");
      setTimeout(() => { location.href = url.href; }, 480);
    });
    addEventListener("pageshow", (e) => { if (e.persisted) { curtain.classList.remove("in"); curtain.classList.add("out"); } });
  } else if (curtain) curtain.remove();
})();
