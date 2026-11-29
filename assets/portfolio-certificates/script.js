/* Gauri Savale portfolio: small, dependency-free script. */

/* ---------- data: edit here ---------- */

const DEMOS = {
  crx: {
    name: "CodeReviewX",
    url: "https://code-review-x-one.vercel.app/dashboard/analyze?demo=1",
    display: "code-review-x-one.vercel.app",
    posterTitle: "Review a Python file",
    posterNote: "Loads a sample order-processing script and scores every function. The real Python analyzer runs inside your browser, so nothing is uploaded.",
    run: "Run CodeReviewX",
    title: "CodeReviewX: code review you can check",
    body: "Paste Python and get a health score for every function, with the reason behind each number. A deterministic analyzer measures the code first; explanations only describe what it found.",
    points: [
      "Defect-risk model trained on 147,097 functions from 11 open-source repos: AUC 0.722 on unseen repos, catching 49% of buggy functions in the riskiest 20%",
      "Call graph, factor heat map and a measured, behaviour-preserving refactor",
      "This demo runs the same Python code as the server, compiled to WebAssembly",
    ],
    stack: ["Python AST", "FastAPI", "Next.js", "TypeScript", "scikit-learn", "Pyodide"],
    code: "https://github.com/gaurisavale/CodeReviewX",
  },
  me: {
    name: "MindEase",
    url: "https://mindease-xqbz.vercel.app/#chat",
    display: "mindease-xqbz.vercel.app",
    posterTitle: "Talk to a wellness companion",
    posterNote: "Try the chat, a guided thought record, the PHQ-9 and GAD-7 self-checks, or paced breathing. Works in English, Hindi, Marathi and Hinglish.",
    run: "Run MindEase",
    title: "MindEase: a companion that knows its limits",
    body: "A CBT-informed chatbot for students, with its own language model: MindEase-GPT, a small transformer I trained from scratch. It runs in your browser, and crisis phrases are caught by rules before the model ever sees them.",
    points: [
      "MindEase-GPT: about 1.5M parameters, trained on 75,000 conversations in English, Hinglish, Hindi and Marathi",
      "Writes the reply and labels its intent and risk, so helplines appear when they're needed",
      "Live NLP inspector shows tokens, sentiment, routing and the model's output for each message",
    ],
    stack: ["PyTorch", "Transformer", "JavaScript", "NLP", "CBT"],
    code: "https://github.com/gaurisavale/mindease",
  },
  vt: {
    name: "VisionTale",
    url: "https://shader-hero-two.vercel.app",
    display: "shader-hero-two.vercel.app",
    posterTitle: "Turn a paragraph into a short film",
    posterNote: "Write a short scene and watch it become narrated, illustrated beats. Turn your sound on: the browser reads the story aloud.",
    run: "Run VisionTale",
    title: "VisionTale: short films from a paragraph",
    body: "Write a scene and it becomes a narrated mini film: the text is split into story beats, each gets a generated image, and the browser reads it aloud while highlighting every spoken word.",
    points: [
      "Factual text is detected first and skips image generation",
      "Scenes generate in parallel, cutting the wait from about 20 seconds to 4",
      "Word-by-word highlighting synced to the Web Speech API",
    ],
    stack: ["Next.js", "React", "Tailwind CSS", "Pollinations.ai", "Web Speech API"],
    code: "https://github.com/gaurisavale/visiontale",
  },
  mu: {
    name: "Musify",
    url: "https://gaurisavale.github.io/Musify/",
    display: "gaurisavale.github.io/Musify",
    posterTitle: "Analyze a playlist",
    posterNote: "Pick a demo playlist or upload a CSV to see its genres, moods, artists and eras. To log in with Spotify, open it in a new tab.",
    run: "Run Musify",
    title: "Musify: what your playlist says",
    body: "Breaks a playlist down by genre, mood, artist and era with hand-drawn SVG charts. Log in with Spotify, upload a CSV or try a demo playlist.",
    points: [
      "Suggests new songs and reorders tracks into a smooth energy arc",
      "Compares two playlists side by side",
      "Began as a Python and Spotipy notebook, rebuilt as a web app",
    ],
    stack: ["JavaScript", "Spotify Web API", "OAuth PKCE", "SVG charts"],
    code: "https://github.com/gaurisavale/Musify",
  },
};

// Images live in assets/certificates/ (full size) and assets/certificates/thumbs/.
const CERTIFICATES = [
  // Same list and order as the résumé, newest first. Entries without `file` show a text card until an image is added.
  { title: "Mastering Agentic AI: From Prompt to Protocols to Production", issuer: "Udemy", date: "Aug 2026", file: "udemy-agentic-ai.jpg",
    verify: "https://ude.my/UC-79f26fb9-40d7-47e3-8d02-edf84ce5c157" },
  { title: "Network Automation with Red Hat Ansible Automation Platform (DO457)", issuer: "Red Hat", date: "Jul 2026", file: "redhat-do457.jpg",
    verify: "https://www.credly.com/badges/72f47bc8-1907-4037-9d03-9d4f9d2e2ea2" },
  { title: "Virtual Internship Program", issuer: "ServiceNow University, AICTE and SmartBridge", date: "Jun 2026", file: "servicenow-virtual-internship.jpg" },
  { title: "Cybersecurity Essentials", issuer: "Cisco Networking Academy", date: "Jun 2026" },
  { title: "Red Hat System Administration I (RH124)", issuer: "Red Hat", date: "Apr 2026", file: "redhat-rh124.jpg" },
  { title: "Data Structures and Algorithms using Python, Part 1", issuer: "Infosys Springboard", date: "Nov 2025", file: "infosys-dsa.jpg" },
  { title: "Cloud Security Essentials for Executives", issuer: "AWS Training & Certification", date: "Jul 2025", file: "aws-cloud-security.jpg" },
  { title: "AI for Beginners", issuer: "HP LIFE", date: "Jul 2025", file: "hp-ai-beginners.jpg" },
  { title: "Python Programming with Red Hat (AD141)", issuer: "Red Hat", date: "Apr 2025", file: "redhat-ad141.jpg" },
];

/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

function h(tag, attrs = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "text") el.textContent = v;
    else el.setAttribute(k, v);
  }
  el.append(...kids.filter(Boolean));
  return el;
}

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove("show"), 2200);
}

/* ---------- live demo stage ---------- */
(function demos() {
  const tabs = $$(".switch [role=tab]");
  const frame = $("#demoFrame"), poster = $("#demoPoster"), info = $("#demoInfo");
  let current = "crx";

  function render(key) {
    current = key;
    const d = DEMOS[key];
    tabs.forEach(t => {
      const on = t.dataset.demo === key;
      t.setAttribute("aria-selected", on);
      t.tabIndex = on ? 0 : -1;
      if (on && t.parentElement.scrollWidth > t.parentElement.clientWidth)
        t.parentElement.scrollTo({ left: t.offsetLeft - 8, behavior: reduceMotion ? "auto" : "smooth" });
    });
    $("#demo-stage").setAttribute("aria-labelledby", "tab-" + key);
    $("#demoUrl").textContent = d.display;
    $("#demoOpen").href = d.url;
    $("#posterTitle").textContent = d.posterTitle;
    $("#posterNote").textContent = d.posterNote;
    $("#runDemo").lastChild.textContent = d.run;
    frame.hidden = true;
    frame.removeAttribute("src");
    poster.hidden = false;

    info.replaceChildren(
      h("h3", { text: d.title }),
      h("p", { text: d.body }),
      h("ul", { class: "points" }, ...d.points.map(p => h("li", { text: p }))),
      h("ul", { class: "stack" }, ...d.stack.map(s => h("li", { text: s }))),
      h("div", { class: "links" },
        h("a", { href: d.url, target: "_blank", rel: "noopener", text: "Open full screen" }),
        h("a", { href: d.code, target: "_blank", rel: "noopener", text: "Source on GitHub" }))
    );
  }

  $("#runDemo").addEventListener("click", () => {
    const d = DEMOS[current];
    frame.title = d.name + " live demo";
    frame.src = d.url;
    frame.hidden = false;
    poster.hidden = true;
    frame.focus();
  });

  tabs.forEach(t => t.addEventListener("click", () => render(t.dataset.demo)));
  $(".switch").addEventListener("keydown", e => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const i = tabs.findIndex(t => t.dataset.demo === current);
    const next = tabs[(i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
    render(next.dataset.demo);
    next.focus();
  });

  render("crx");
})();

/* ---------- certificates ---------- */
(function certificates() {
  const grid = $("#certGrid"), dlg = $("#certDialog");
  CERTIFICATES.forEach(c => {
    if (!c.file) { // no image yet: a text card, not clickable
      grid.append(h("li", { class: "cert" },
        h("span", { class: "cert-img cert-text" }, h("span", { text: c.issuer })),
        h("span", { class: "cert-title", text: c.title }),
        h("span", { class: "cert-meta", text: `${c.issuer}, ${c.date}` })));
      return;
    }
    const btn = h("button", { type: "button", "aria-label": `View certificate: ${c.title}, ${c.issuer}` },
      h("span", { class: "cert-img" },
        h("img", { src: "assets/certificates/thumbs/" + c.file, alt: "", loading: "lazy", width: "640", height: "480" }),
        h("span", { class: "det", "aria-hidden": "true" })),
      h("span", { class: "cert-title", text: c.title }),
      h("span", { class: "cert-meta", text: `${c.issuer}, ${c.date}` }));
    btn.addEventListener("click", () => open(c));
    grid.append(h("li", { class: "cert" }, btn));
  });

  function open(c) {
    $("#dlgTitle").textContent = c.title;
    $("#dlgMeta").textContent = `${c.issuer}, ${c.date}`;
    const img = $("#dlgImg");
    img.src = "assets/certificates/" + c.file;
    img.alt = `${c.title} certificate from ${c.issuer}`;
    $("#dlgFoot").replaceChildren(c.verify ? h("a", { href: c.verify, target: "_blank", rel: "noopener", text: "Verify this certificate" }) : "");
    dlg.showModal();
  }
  $("#dlgClose").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
})();

/* ---------- copy email ---------- */
$("#copyEmail").addEventListener("click", async () => {
  const email = "gauri.s.savale@gmail.com";
  try {
    await navigator.clipboard.writeText(email);
  } catch {
    const r = document.createRange();
    r.selectNodeContents($("#emailLink"));
    getSelection().removeAllRanges();
    getSelection().addRange(r);
    document.execCommand("copy");
  }
  toast("Email copied");
});

/* ---------- hero: the eyes box blinks now and then, like the drowsiness detector ---------- */
(function blink() {
  if (reduceMotion) return;
  const box = $(".det-eyes"), label = $(".det-eyes .det-label");
  setInterval(() => {
    if (document.hidden) return;
    box.classList.add("blink");
    label.textContent = "eyes closed · motor off";
    setTimeout(() => { box.classList.remove("blink"); label.textContent = "eyes open · motor on"; }, 1100);
  }, 7000);
})();

/* ---------- nav: highlight the section in view ---------- */
(function activeNav() {
  const links = $$(".nav a");
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(a => a.setAttribute("aria-current", a.getAttribute("href") === "#" + e.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  links.forEach(a => { const s = $(a.getAttribute("href")); if (s) io.observe(s); });
})();

/* ---------- live constellation background ----------
   Particles drift, link up like a network, and reach toward the cursor. */
(function constellation() {
  const canvas = $("#bgCanvas"), ctx = canvas.getContext("2d");
  const COLORS = ["#8B80FF", "#FF3D77"];   // lilac and signal pink, bright on the dark page
  const mouse = { x: -9999, y: -9999 };
  const LINK = 130, REACH = 170;
  let W, H, nodes = [], rafId = null;

  function resize() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round(Math.min(110, (W * H) / 13000));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.6 + 0.8, c: COLORS[Math.random() < 0.6 ? 0 : 1]
    }));
  }
  function move() {
    for (const p of nodes) {
      const dx = mouse.x - p.x, dy = mouse.y - p.y, d = Math.hypot(dx, dy);
      if (d < REACH && d > 1) { p.vx += (dx / d) * 0.012; p.vy += (dy / d) * 0.012; }
      const speed = Math.hypot(p.vx, p.vy);
      if (speed > 1.1) { p.vx *= 0.92; p.vy *= 0.92; }
      if (speed < 0.15) { p.vx *= 1.04; p.vy *= 1.04; }
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
    }
  }
  function draw() {
    ctx.clearRect(0, 0, W, H);
    ctx.lineWidth = 1;
    for (let i = 0; i < nodes.length; i++) {
      const p = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const q = nodes[j], d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < LINK) {
          ctx.globalAlpha = (1 - d / LINK) * 0.45;
          ctx.strokeStyle = p.c;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
        }
      }
      const dm = Math.hypot(p.x - mouse.x, p.y - mouse.y);
      if (dm < REACH) {
        ctx.globalAlpha = (1 - dm / REACH) * 0.75;
        ctx.strokeStyle = COLORS[1];
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
      }
    }
    ctx.globalAlpha = 0.85;
    for (const p of nodes) {
      ctx.fillStyle = p.c;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  function loop() { move(); draw(); rafId = requestAnimationFrame(loop); }
  function start() { if (!rafId && !reduceMotion) loop(); }
  function stop() { cancelAnimationFrame(rafId); rafId = null; }

  resize();
  reduceMotion ? draw() : start();      // reduced motion: one still frame
  window.addEventListener("resize", () => { resize(); if (reduceMotion) draw(); });
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start())); // save battery
  window.addEventListener("pointermove", e => { mouse.x = e.clientX; mouse.y = e.clientY; });
  document.addEventListener("pointerleave", () => { mouse.x = mouse.y = -9999; });
})();

$("#year").textContent = new Date().getFullYear();
