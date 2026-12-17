/* =====================================================================
   DVD VISUALS — shared header, mobile menu & footer
   Injected on every page so navigation stays identical site-wide.
   Each page sets <body data-root="../"> (path back to the site root)
   and data-page="home|about|services|work|packages|contact".
   ===================================================================== */
(function () {
  const C = window.DVD;
  const body = document.body;
  const ROOT = body.dataset.root || "./";
  const PAGE = body.dataset.page || "";
  const u = (p) => ROOT + p;
  const preview = C.settings.previewMode;
  const services = C.services.filter((s) => s.approved || preview);
  const cur = (k) => (PAGE === k ? ' aria-current="page"' : "");
  const pad = (n) => String(n).padStart(2, "0");
  const chevron = '<svg viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4" stroke="currentColor" fill="none" stroke-width="1.4"/></svg>';

  /* ---------- Header ---------- */
  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `
    <div class="wrap">
      <a class="brand-mark" href="${u("")}" aria-label="${C.brand.name} — home">
        <img src="${u("assets/img/logo-dvd.png")}" alt="${C.brand.name}" width="600" height="329">
      </a>
      <nav class="nav-main" aria-label="Main">
        <ul>
          <li><a href="${u("work/")}"${cur("work")}>Work</a></li>
          <li class="dd">
            <button class="dd-toggle" aria-expanded="false" aria-controls="dd-services"${cur("services")}>Services ${chevron}</button>
            <div class="dd-menu" id="dd-services">
              ${services.map((s, i) => `<a href="${u("services/" + s.slug + "/")}">${s.title}<span>${pad(i + 1)}</span></a>`).join("")}
              <a class="dd-all" href="${u("services/")}">All services <span>→</span></a>
            </div>
          </li>
          <li><a href="${u("packages/")}"${cur("packages")}>Packages</a></li>
          <li class="dd">
            <button class="dd-toggle" aria-expanded="false" aria-controls="dd-studio"${cur("about")}>Studio ${chevron}</button>
            <div class="dd-menu" id="dd-studio">
              <a href="${u("about/")}">About DVD VISUALS<span>01</span></a>
              <a href="${u("about/#process")}">Creative process<span>02</span></a>
              <a href="${u("packages/#faq")}">FAQ<span>03</span></a>
              <a href="${C.brand.instagramUrl}" target="_blank" rel="noopener">Instagram<span>↗</span></a>
            </div>
          </li>
          <li><a href="${u("contact/")}"${cur("contact")}>Contact</a></li>
        </ul>
      </nav>
      <a class="btn header-cta" href="${u("contact/")}">Start a Project <span class="arr" aria-hidden="true"></span></a>
      <button class="menu-btn" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu"><span></span><span></span></button>
    </div>`;

  /* ---------- Mobile menu ---------- */
  const mm = document.createElement("div");
  mm.className = "mobile-menu";
  mm.id = "mobile-menu";
  mm.setAttribute("aria-hidden", "true");
  mm.innerHTML = `
    <nav aria-label="Mobile">
      <ul>
        <li><a href="${u("")}">Home</a></li>
        <li><a href="${u("work/")}">Work</a></li>
        <li class="m-dd">
          <button class="m-dd-toggle" aria-expanded="false">Services <span class="plus" aria-hidden="true">+</span></button>
          <div class="m-dd-panel"><ul>
            ${services.map((s) => `<li><a href="${u("services/" + s.slug + "/")}">${s.title}</a></li>`).join("")}
            <li><a href="${u("services/")}">All services →</a></li>
          </ul></div>
        </li>
        <li><a href="${u("packages/")}">Packages</a></li>
        <li><a href="${u("about/")}">About</a></li>
        <li><a href="${u("contact/")}">Contact</a></li>
      </ul>
    </nav>
    <div class="m-foot">
      <a class="btn" href="${u("contact/")}">Start a Project <span class="arr" aria-hidden="true"></span></a>
      <a class="mono muted" href="${C.brand.instagramUrl}" target="_blank" rel="noopener">${C.brand.instagramHandle} ↗</a>
    </div>`;

  /* ---------- Footer ---------- */
  const footer = document.createElement("footer");
  footer.className = "site-footer";
  const contactLines = [
    C.brand.email ? `<li><a href="mailto:${C.brand.email}">${C.brand.email}</a></li>` : "",
    C.brand.phone ? `<li><a href="tel:${C.brand.phone.replace(/[^0-9+]/g, "")}">${C.brand.phone}</a></li>` : "",
    `<li><a href="${C.brand.instagramUrl}" target="_blank" rel="noopener">Instagram ${C.brand.instagramHandle}</a></li>`,
    ...C.brand.otherSocials.map((s) => `<li><a href="${s.url}" target="_blank" rel="noopener">${s.label}</a></li>`),
  ].join("");
  footer.innerHTML = `
    <div class="wrap">
      ${PAGE === "contact" ? "" : `
      <div class="footer-cta">
        <h2 class="display d-xl"><a href="${u("contact/")}">Let's make<br>something <span class="accent-hi">worth watching.</span></a></h2>
        <div>
          <p class="lead" style="margin-bottom:28px">Tell me about your brand. I'll come back with how we make it feel like something.</p>
          <a class="btn" href="${u("contact/")}">Start a Project <span class="arr" aria-hidden="true"></span></a>
        </div>
      </div>`}
      <div class="footer-cols">
        <div class="footer-brand">
          <img src="${u("assets/img/logo-dvd.png")}" alt="${C.brand.name}" width="600" height="329" loading="lazy">
          <p>Cinematic visual content, creative advertising and product imagery. Based in ${C.brand.location} — working with the ${C.brand.serviceArea.toLowerCase()}.</p>
        </div>
        <div>
          <h3>Studio</h3>
          <ul>
            <li><a href="${u("work/")}">Selected Work</a></li>
            <li><a href="${u("about/")}">About</a></li>
            <li><a href="${u("packages/")}">Monthly Packages</a></li>
            <li><a href="${u("packages/#faq")}">FAQ</a></li>
          </ul>
        </div>
        <div>
          <h3>Services</h3>
          <ul>${services.slice(0, 5).map((s) => `<li><a href="${u("services/" + s.slug + "/")}">${s.title}</a></li>`).join("")}
            <li><a href="${u("services/")}">All services</a></li></ul>
        </div>
        <div>
          <h3>Contact</h3>
          <ul>${contactLines}<li><a href="${u("contact/")}">Project inquiry form</a></li></ul>
        </div>
      </div>
      <div class="footer-base">
        <span>© ${new Date().getFullYear()} ${C.brand.name}</span>
        <span>${C.brand.location} · ${C.brand.serviceArea}</span>
        <a href="#top" class="link-u">Back to top ↑</a>
      </div>
      <div class="footer-giant" aria-hidden="true">DVD VISUALS</div>
    </div>`;

  /* ---------- Mount ---------- */
  const skip = document.createElement("a");
  skip.className = "skip-link"; skip.href = "#main"; skip.textContent = "Skip to content";
  const curtain = document.createElement("div");
  curtain.className = "page-curtain out"; curtain.setAttribute("aria-hidden", "true");
  body.prepend(curtain);
  body.prepend(mm);
  body.prepend(header);
  body.prepend(skip);
  body.id = body.id || "top";
  document.getElementById("main").after(footer);

  /* ---------- Behaviour ---------- */
  // Dropdowns: hover on desktop pointer, click/keyboard everywhere
  header.querySelectorAll(".dd").forEach((dd) => {
    const btn = dd.querySelector(".dd-toggle");
    const set = (o) => { dd.classList.toggle("open", o); btn.setAttribute("aria-expanded", o); };
    btn.addEventListener("click", () => set(!dd.classList.contains("open")));
    if (matchMedia("(hover: hover)").matches) {
      dd.addEventListener("mouseenter", () => set(true));
      dd.addEventListener("mouseleave", () => set(false));
    }
    dd.addEventListener("focusout", (e) => { if (!dd.contains(e.relatedTarget)) set(false); });
    dd.addEventListener("keydown", (e) => { if (e.key === "Escape") { set(false); btn.focus(); } });
  });

  // Mobile menu
  const mbtn = header.querySelector(".menu-btn");
  const setMenu = (o) => {
    body.classList.toggle("menu-open", o);
    mbtn.setAttribute("aria-expanded", o);
    mbtn.setAttribute("aria-label", o ? "Close menu" : "Open menu");
    mm.setAttribute("aria-hidden", !o);
    if (o) mm.querySelector("a,button").focus({ preventScroll: true });
  };
  mbtn.addEventListener("click", () => setMenu(!body.classList.contains("menu-open")));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && body.classList.contains("menu-open")) { setMenu(false); mbtn.focus(); } });
  mm.querySelectorAll(".m-dd").forEach((d) => {
    const b = d.querySelector(".m-dd-toggle");
    b.addEventListener("click", () => { const o = !d.classList.contains("open"); d.classList.toggle("open", o); b.setAttribute("aria-expanded", o); });
  });
  mm.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  matchMedia("(min-width: 1080px)").addEventListener("change", (e) => { if (e.matches) setMenu(false); });

  // Header: solid after scroll, hides on scroll down, returns on scroll up
  let lastY = 0;
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle("scrolled", y > 40);
    header.classList.toggle("hide", y > 400 && y > lastY && !body.classList.contains("menu-open"));
    lastY = y;
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
