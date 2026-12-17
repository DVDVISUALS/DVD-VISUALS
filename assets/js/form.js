/* =====================================================================
   DVD VISUALS — project inquiry form
   • Fills dropdowns from site-config.js
   • Pre-selects a package from ?package=drop|monthly-kit|full-slate
   • Pre-selects a service from ?service=<slug>
   • Conditional fields (package picker only for monthly content)
   • Sends to Web3Forms or Formspree. Shows success ONLY when the
     provider confirms delivery. If no key is configured, it says so.
   ===================================================================== */
(function () {
  const C = window.DVD;
  const form = document.getElementById("inquiry-form");
  if (!form) return;
  const $ = (s) => form.querySelector(s);
  const $$ = (s) => [...form.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const status = document.getElementById("form-status");
  const services = C.services.filter((s) => s.approved || C.settings.previewMode);

  /* ---------- populate options ---------- */
  $("#f-services").innerHTML = services.map((s) =>
    `<label class="pill"><input type="checkbox" name="services" value="${esc(s.title)}" data-slug="${s.slug}"><span>${esc(s.title)}</span></label>`).join("") +
    `<label class="pill"><input type="checkbox" name="services" value="Not sure yet"><span>Not sure yet</span></label>`;
  const fill = (sel, arr) => { $(sel).insertAdjacentHTML("beforeend", arr.map((v) => `<option>${esc(v)}</option>`).join("")); };
  fill("#f-budget", C.budgets);
  fill("#f-timeline", C.timelines);
  fill("#f-source", C.referralSources);
  $("#f-package").insertAdjacentHTML("beforeend",
    C.packages.map((p) => `<option value="${esc(p.name)} — $${p.price.toLocaleString("en-US")}/mo" data-id="${p.id}">${esc(p.name)} — $${p.price.toLocaleString("en-US")}/month</option>`).join("") +
    `<option value="Not sure — help me choose">Not sure — help me choose</option>`);

  /* ---------- conditional package field ---------- */
  const pkgWrap = document.getElementById("pkg-cond");
  const syncEngagement = () => {
    const v = (form.querySelector('input[name="engagement"]:checked') || {}).value;
    const show = v === "Monthly content package";
    pkgWrap.classList.toggle("show", show);
    pkgWrap.setAttribute("aria-hidden", !show);
    $("#f-package").disabled = !show;
  };
  $$('input[name="engagement"]').forEach((r) => r.addEventListener("change", syncEngagement));

  /* ---------- prefill from URL ---------- */
  const q = new URLSearchParams(location.search);
  const pkg = q.get("package");
  if (pkg) {
    const opt = [...$("#f-package").options].find((o) => o.dataset.id === pkg);
    if (opt) {
      form.querySelector('input[name="engagement"][value="Monthly content package"]').checked = true;
      opt.selected = true;
      const note = document.getElementById("pkg-note");
      if (note) { note.textContent = `You selected the ${opt.textContent} package — it's filled in below.`; note.hidden = false; }
    }
  }
  if (pkg === "custom") {
    form.querySelector('input[name="engagement"][value="One-time project"]').checked = true;
    const note = document.getElementById("pkg-note");
    if (note) { note.textContent = "Custom project — describe what you need and your budget range below."; note.hidden = false; }
  }
  const svc = q.get("service");
  if (svc) { const cb = form.querySelector(`input[data-slug="${CSS.escape(svc)}"]`); if (cb) cb.checked = true; }
  syncEngagement();

  /* ---------- validation ---------- */
  const rules = {
    name: (v) => v.trim().length > 1 || "Please enter your name.",
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || "Please enter a valid email address.",
    brand: (v) => v.trim().length > 0 || "Please enter your business or brand name.",
    budget: (v) => !!v || "Please choose a budget range.",
    message: (v) => v.trim().length >= 10 || "Tell me a little more about the project (10+ characters).",
    url: (v) => !v || /^(https?:\/\/)?[\w.-]+\.[a-z]{2,}(\/\S*)?$|^@[\w.]+$/i.test(v.trim()) || "Enter a URL (e.g. yourbrand.com) or @handle.",
  };
  const check = (name) => {
    const el = form.elements[name]; if (!el) return true;
    const res = rules[name](el.value);
    const field = el.closest(".field");
    const ok = res === true;
    field.classList.toggle("invalid", !ok);
    el.setAttribute("aria-invalid", !ok);
    field.querySelector(".err").textContent = ok ? "" : res;
    return ok;
  };
  Object.keys(rules).forEach((n) => { const el = form.elements[n]; el && el.addEventListener("blur", () => check(n)); });

  const show = (cls, html) => { status.className = "form-status show " + cls; status.innerHTML = html; status.focus(); };
  const ig = `<a href="${C.brand.instagramUrl}" target="_blank" rel="noopener">DM ${esc(C.brand.instagramHandle)} on Instagram</a>`;

  /* ---------- submit ---------- */
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const bad = Object.keys(rules).filter((n) => !check(n));
    if (bad.length) { form.elements[bad[0]].focus(); return; }
    if (form.elements.botcheck && form.elements.botcheck.checked) return; // honeypot

    const f = C.form;
    const useW3 = f.provider === "web3forms" && f.web3formsKey;
    const useFs = f.provider === "formspree" && /^https:\/\/formspree\.io\/f\/\w+/.test(f.formspreeEndpoint);
    if (!useW3 && !useFs) {
      show("warn", `The inquiry form isn't connected yet, so your message was <strong>not</strong> sent. Please ${ig} for now.`);
      return;
    }

    const data = new FormData(form);
    data.delete("botcheck");
    const svcs = data.getAll("services"); data.delete("services"); data.set("services", svcs.join(", ") || "—");
    const payload = Object.fromEntries(data.entries());
    payload.subject = f.subjectLine;
    payload.page = location.href;

    const btn = form.querySelector('button[type="submit"]');
    const label = btn.innerHTML;
    btn.disabled = true; btn.innerHTML = "Sending…";
    try {
      let res, json = {};
      if (useW3) {
        payload.access_key = f.web3formsKey;
        payload.from_name = "DVD VISUALS website";
        res = await fetch("https://api.web3forms.com/submit", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(payload) });
        json = await res.json().catch(() => ({}));
        if (!res.ok || json.success !== true) throw new Error(json.message || "Delivery failed");
      } else {
        payload._subject = f.subjectLine;
        payload._replyto = payload.email;
        res = await fetch(f.formspreeEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(payload) });
        json = await res.json().catch(() => ({}));
        if (!res.ok || json.ok === false || json.errors) throw new Error((json.errors && json.errors.map((x) => x.message).join(", ")) || "Delivery failed");
      }
      form.reset(); syncEngagement();
      show("ok", `<strong>Inquiry received.</strong> Thanks, ${esc(payload.name.split(" ")[0])} — I'll reply to ${esc(payload.email)} soon. Next up: a short brand questionnaire to kick off the intake.`);
    } catch (err) {
      show("bad", `Sorry — your inquiry could not be sent (${esc(err.message)}). Nothing was delivered. Please try again, or ${ig}.`);
    } finally {
      btn.disabled = false; btn.innerHTML = label;
    }
  });
})();
