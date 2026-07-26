/* ═══ Akshit Malik · SRE Portfolio · vanilla JS ═══ */
"use strict";
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ───────────── 1. BOOT SEQUENCE ───────────── */
(() => {
  const boot = $("#boot"), log = $("#boot-log");
  if (!boot) return;
  if (reduceMotion || sessionStorage.getItem("booted")) { boot.remove(); return; }

  const lines = [
    ["info", "[    0.000000] akshit-portfolio v3.0 booting..."],
    ["ok",   "[  OK  ] Mounted /dev/experience (5+ years, journaled)"],
    ["ok",   "[  OK  ] Started kubelet.service — 150+ clusters remembered"],
    ["ok",   "[  OK  ] Loaded module: kafka_topology_mapper.ko"],
    ["ok",   "[  OK  ] Loaded module: secesc_agent.ko (GPU acceleration: on)"],
    ["ok",   "[  OK  ] Reached target: Observability (grafana, prometheus, otel)"],
    ["ok",   "[  OK  ] error_budget.service: healthy — burn rate nominal"],
    ["dim",  "[ SKIP ] toil.service masked by user preference"],
    ["ok",   "[  OK  ] Started pagerduty-listener (ack SLO < 2 min)"],
    ["info", "[  UP  ] All systems operational. Welcome, visitor."],
  ];

  let i = 0;
  const typeLine = () => {
    if (i >= lines.length) {
      setTimeout(finish, 550);
      return;
    }
    const [cls, text] = lines[i++];
    const div = document.createElement("span");
    div.className = cls;
    div.textContent = text + "\n";
    log.appendChild(div);
    setTimeout(typeLine, 130 + Math.random() * 170);
  };
  const finish = () => {
    boot.classList.add("done");
    sessionStorage.setItem("booted", "1");
    setTimeout(() => boot.remove(), 700);
  };
  boot.addEventListener("click", finish);
  addEventListener("keydown", e => { if (e.key === "Escape") finish(); }, { once: true });
  setTimeout(typeLine, 350);
})();

/* ───────────── 2. BACKGROUND: floating nodes + links ───────────── */
(() => {
  const cv = $("#bg-canvas");
  if (!cv || reduceMotion) return;
  const ctx = cv.getContext("2d");
  let w, h, nodes;
  const N = () => Math.min(70, Math.floor(innerWidth / 22));

  const resize = () => {
    w = cv.width = innerWidth * devicePixelRatio;
    h = cv.height = innerHeight * devicePixelRatio;
    cv.style.width = innerWidth + "px";
    cv.style.height = innerHeight + "px";
  };
  const init = () => {
    nodes = Array.from({ length: N() }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - .5) * .18 * devicePixelRatio,
      vy: (Math.random() - .5) * .18 * devicePixelRatio,
      r: (Math.random() * 1.6 + .6) * devicePixelRatio,
    }));
  };
  resize(); init();
  addEventListener("resize", () => { resize(); init(); });

  const LINK = 150 * devicePixelRatio;
  let last = 0;
  const tick = (t) => {
    requestAnimationFrame(tick);
    if (t - last < 33) return; // ~30fps, easy on battery
    last = t;
    ctx.clearRect(0, 0, w, h);
    for (const n of nodes) {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > w) n.vx *= -1;
      if (n.y < 0 || n.y > h) n.vy *= -1;
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, 7);
      ctx.fillStyle = "rgba(34,211,238,.5)";
      ctx.fill();
    }
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], b = nodes[j];
        const dx = a.x - b.x, dy = a.y - b.y, d = Math.hypot(dx, dy);
        if (d < LINK) {
          ctx.strokeStyle = `rgba(52,211,153,${(1 - d / LINK) * .14})`;
          ctx.lineWidth = devicePixelRatio * .6;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
    }
  };
  requestAnimationFrame(tick);
})();

/* ───────────── 3. CURSOR GLOW ───────────── */
(() => {
  const glow = $("#cursor-glow");
  if (!glow || reduceMotion || matchMedia("(pointer:coarse)").matches) { glow?.remove(); return; }
  addEventListener("pointermove", e => {
    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";
  });
})();

/* ───────────── 4. NAV: scroll state, mobile, active link, progress ───────────── */
(() => {
  const nav = $("#nav"), links = $("#nav-links"), toggle = $("#nav-toggle"), prog = $("#scrollbar-progress");
  addEventListener("scroll", () => {
    nav.classList.toggle("scrolled", scrollY > 20);
    const p = scrollY / (document.documentElement.scrollHeight - innerHeight);
    prog.style.width = (p * 100).toFixed(2) + "%";
  }, { passive: true });

  toggle?.addEventListener("click", () => links.classList.toggle("open"));
  $$("#nav-links a").forEach(a => a.addEventListener("click", () => links.classList.remove("open")));

  const secs = $$("main .section, header.section");
  const navMap = new Map($$("#nav-links a").map(a => [a.getAttribute("href").slice(1), a]));
  const obs = new IntersectionObserver(es => {
    es.forEach(e => {
      if (e.isIntersecting) {
        $$("#nav-links a").forEach(a => a.classList.remove("active"));
        navMap.get(e.target.id)?.classList.add("active");
      }
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  secs.forEach(s => obs.observe(s));
})();

/* ───────────── 5. TYPED ROLES ───────────── */
(() => {
  const el = $("#typed");
  if (!el) return;
  const roles = [
    "Site Reliability Engineer @ Akamai",
    "I keep 20+ GiB/s pipelines boring.",
    "Kubernetes wrangler · 150+ clusters touched",
    "AIOps & AI-agent builder (GPU-backed)",
    "MTTR assassin · postmortem author",
    "kubectl apply -f career/sre-iii.yaml",
  ];
  if (reduceMotion) { el.textContent = roles[0]; return; }
  let ri = 0, ci = 0, deleting = false;
  const step = () => {
    const cur = roles[ri];
    el.textContent = cur.slice(0, ci);
    if (!deleting) {
      if (ci++ < cur.length) return setTimeout(step, 42 + Math.random() * 45);
      deleting = true; return setTimeout(step, 2100);
    }
    if (ci-- > 0) return setTimeout(step, 22);
    deleting = false; ri = (ri + 1) % roles.length;
    setTimeout(step, 350);
  };
  step();
})();

/* ───────────── 6. UPTIME COUNTER (since Oct 2021 — career start) ───────────── */
(() => {
  const el = $("#uptime-badge");
  if (!el) return;
  const start = new Date("2021-10-01T09:00:00+05:30").getTime();
  const fmt = () => {
    let s = Math.floor((Date.now() - start) / 1000);
    const d = Math.floor(s / 86400); s %= 86400;
    const h = Math.floor(s / 3600); s %= 3600;
    const m = Math.floor(s / 60); s %= 60;
    el.textContent = `⏱ uptime: ${d}d ${h}h ${m}m ${s}s`;
  };
  fmt(); setInterval(fmt, 1000);
})();

/* ───────────── 7. REVEAL ON SCROLL ───────────── */
(() => {
  const obs = new IntersectionObserver(es => {
    es.forEach((e, idx) => {
      if (e.isIntersecting) {
        e.target.style.transitionDelay = `${(idx % 6) * 60}ms`;
        e.target.classList.add("visible");
        obs.unobserve(e.target);
      }
    });
  }, { threshold: .12 });
  $$(".reveal").forEach(el => obs.observe(el));
})();

/* ───────────── 8. COUNTERS + GAUGES ───────────── */
(() => {
  const animCount = (el) => {
    const target = parseFloat(el.dataset.target);
    const dec = parseInt(el.dataset.decimals || "0", 10);
    if (reduceMotion) { el.textContent = target.toFixed(dec); return; }
    const dur = 1500, t0 = performance.now();
    const frame = (t) => {
      const p = Math.min((t - t0) / dur, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * ease).toFixed(dec);
      if (p < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  };
  const obs = new IntersectionObserver(es => {
    es.forEach(e => {
      if (!e.isIntersecting) return;
      $$(".count", e.target).forEach(animCount);
      $$(".gauge", e.target).forEach(g => {
        const v = parseFloat(g.dataset.value);
        const c = 2 * Math.PI * 52;
        $(".gauge-fill", g).style.strokeDashoffset = c * (1 - v / 100);
      });
      obs.unobserve(e.target);
    });
  }, { threshold: .3 });
  ["#metrics .gauges", "#metrics .stat-grid"].forEach(sel => { const el = $(sel); el && obs.observe(el); });
})();

/* ───────────── 9. PIPELINE FILL ON SCROLL ───────────── */
(() => {
  const pipe = $(".pipeline"), fill = $(".pipe-fill");
  if (!pipe || !fill) return;
  addEventListener("scroll", () => {
    const r = pipe.getBoundingClientRect();
    const visible = Math.min(Math.max((innerHeight * .75 - r.top) / r.height, 0), 1);
    fill.style.height = (visible * 100).toFixed(1) + "%";
  }, { passive: true });
})();

/* ───────────── 10. 3D TILT CARDS ───────────── */
(() => {
  if (reduceMotion || matchMedia("(pointer:coarse)").matches) return;
  $$(".tilt").forEach(card => {
    card.addEventListener("pointermove", e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5;
      const y = (e.clientY - r.top) / r.height - .5;
      card.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-3px)`;
    });
    card.addEventListener("pointerleave", () => { card.style.transform = ""; });
  });
})();

/* ───────────── 11. INTERACTIVE TERMINAL ───────────── */
(() => {
  const body = $("#term-body"), hist = $("#term-hist"), input = $("#term-input");
  if (!body) return;
  const history = []; let hIdx = -1;

  const P = "visitor@akshit:~$ ";
  const print = (text, cls = "t-out") => {
    const d = document.createElement("div");
    d.className = cls;
    d.innerHTML = text;
    hist.appendChild(d);
    body.scrollTop = body.scrollHeight;
  };

  const CMDS = {
    help: () => print(
`Available commands:
  <span class="t-ok">whoami</span>        — who is this guy anyway
  <span class="t-ok">skills</span>        — kubectl get skills
  <span class="t-ok">experience</span>    — career history
  <span class="t-ok">projects</span>      — flagship work
  <span class="t-ok">metrics</span>       — impact numbers
  <span class="t-ok">resume</span>        — download resume.pdf
  <span class="t-ok">contact</span>       — open a connection
  <span class="t-ok">uptime</span>        — career uptime
  <span class="t-ok">sudo hire-me</span>  — recommended ✨
  <span class="t-ok">chaos</span>         — inject a chaos experiment (careful)
  <span class="t-ok">clear</span>         — clear terminal`),
    whoami: () => print(`Akshit Malik — Site Reliability Engineer II @ Akamai.
5+ years keeping mission-critical platforms up across AWS & Azure.
Currently reliability-engineering a 20+ GiB/s Web Security Analytics platform.
Builds AI agents (SECESC, TMA, PD-triage) so humans can sleep during on-call.`),
    skills: () => print(
`NAME            READY   STATUS    NOTABLE
kubernetes      15/15   Running   EKS, AKS, Helm, ArgoCD, operators
observability   8/8     Running   Grafana, Prometheus, Datadog, OTel
cloud           3/3     Running   AWS, Azure, GCP
ai-infra        5/5     Running   GPU clusters, LLM/MCP, inference CI/CD
automation      4/4     Running   Python, Bash, GitHub Actions, Terraform
networking      7/7     Running   Linux, TCP/IP, gRPC, WebSocket, OAuth/OIDC`),
    experience: () => print(
`* <span class="t-ok">Sep 2025 → now</span>   SRE II @ Akamai — 20+ GiB/s platform, SLOs, AI agents
* <span class="t-ok">Oct 2023 → 2025</span>  SRE @ Innovaccer — 50+ services, 100+ Helm charts, $40k saved
* <span class="t-ok">Oct 2021 → 2023</span>  DevOps @ Unthinkable — 10+ monolith E2E deploys, zero-touch CI/CD`),
    projects: () => print(
`#PROJ-001  SECESC Agent — GPU-backed AI orchestration for incident triage
#PROJ-002  Topology Mapping Agent — Kafka consumer↔app mapping, 100% manual triage killed
#PROJ-003  SRE Agent for PagerDuty — alert triage & remediation assist
#PROJ-004  EKS Fleet Upgrade — 100+ clusters, $40k+ saved
Scroll to <a class="t-link" href="#projects">./projects</a> for full postmortem-style writeups.`),
    metrics: () => print(
`99%+ SLA · 80% faster deploys · 40% less troubleshooting time
$40k+ saved · 100+ Helm charts · 50+ microservices · 24/7 support`),
    resume: () => {
      print("Fetching resume.pdf ... <span class='t-ok'>200 OK</span>");
      const a = document.createElement("a");
      a.href = "resume/Akshit_Malik_SRE_Resume_ATS.pdf"; a.download = "";
      document.body.appendChild(a); a.click(); a.remove();
    },
    contact: () => print(
`email:     <a class="t-link" href="mailto:career.akshit@gmail.com">career.akshit@gmail.com</a>
linkedin:  <a class="t-link" href="https://linkedin.com/in/careerakshit" target="_blank" rel="noopener">/in/careerakshit</a>
whatsapp:  <a class="t-link" href="https://wa.me/919719129353" target="_blank" rel="noopener">+91 97191 29353</a>
mentorship:<a class="t-link" href="https://topmate.io/akshit_malik/" target="_blank" rel="noopener">topmate.io/akshit_malik</a>`),
    uptime: () => {
      const d = Math.floor((Date.now() - new Date("2021-10-01").getTime()) / 86400000);
      print(`career uptime: ${d} days, 0 unplanned outages, 100% curiosity availability`);
    },
    chaos: () => { chaosMonkey(); print("<span class='t-warn'>⚠ chaos experiment injected...</span> <span class='t-ok'>self-healed in 2.3s ✓</span>"); },
    clear: () => { hist.innerHTML = ""; },
    ls: () => print("home/  metrics/  experience/  projects/  skills/  beyond/  contact/  resume.pdf"),
    pwd: () => print("/portfolio/akshit-malik"),
    date: () => print(new Date().toString()),
    echo: (args) => print(args.join(" ") || ""),
    ping: () => print("PING akshit (0.0.0.0): 56 data bytes\n64 bytes: icmp_seq=0 ttl=64 time=0.042 ms — <span class='t-ok'>always reachable</span>"),
    exit: () => print("Nice try. SREs never log off. <span class='t-warn'>(session persists)</span>"),
  };
  CMDS["sudo"] = (args) => {
    if (args.join(" ") === "hire-me") {
      print(`<span class="t-ok">[sudo] permission granted — excellent judgement.</span>
Initiating hiring workflow...
  ✓ resume attached
  ✓ 5+ yrs SRE experience verified
  ✓ references: production itself
→ Next step: <a class="t-link" href="mailto:career.akshit@gmail.com?subject=Let's talk — SRE role">email me</a> or <a class="t-link" href="https://linkedin.com/in/careerakshit" target="_blank" rel="noopener">connect on LinkedIn</a>`);
    } else print("visitor is not in the sudoers file. This incident will be reported. 😏", "t-err");
  };
  CMDS["rm"] = () => print("rm: cannot remove anything: this portfolio has 3-2-1 backups.", "t-err");
  CMDS["kubectl"] = (a) => print(a[0] === "get" ? CMDShelp() : "try: kubectl get skills");
  const CMDShelp = () => { CMDS.skills(); return ""; };

  const run = (raw) => {
    const val = raw.trim();
    print(P + val, "t-cmd");
    if (!val) return;
    history.unshift(val); hIdx = -1;
    const [cmd, ...args] = val.split(/\s+/);
    const fn = CMDS[cmd.toLowerCase()];
    if (fn) fn(args);
    else print(`command not found: ${cmd} — try <span class="t-ok">help</span>`, "t-err");
  };

  input.addEventListener("keydown", e => {
    if (e.key === "Enter") { run(input.value); input.value = ""; }
    else if (e.key === "ArrowUp") { e.preventDefault(); if (hIdx < history.length - 1) input.value = history[++hIdx]; }
    else if (e.key === "ArrowDown") { e.preventDefault(); input.value = hIdx > 0 ? history[--hIdx] : (hIdx = -1, ""); }
    else if (e.key === "l" && e.ctrlKey) { e.preventDefault(); CMDS.clear(); }
  });
  body.addEventListener("click", () => input.focus());

  print("Welcome to Akshit's production terminal. Type <span class='t-ok'>help</span> to see commands.", "t-ok");
})();

/* ───────────── 12. CHAOS MONKEY (konami + command) ───────────── */
const chaosMonkey = () => {
  document.body.classList.add("chaos");
  setTimeout(() => document.body.classList.remove("chaos"), 1100);
  toast("🐒 Chaos Monkey released a pod-kill... self-healed in 2.3s. That's SRE, baby. ✓");
};
const toast = (msg) => {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(t._h);
  t._h = setTimeout(() => t.classList.remove("show"), 4200);
};
(() => {
  const seq = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];
  let idx = 0;
  addEventListener("keydown", e => {
    idx = (e.key === seq[idx]) ? idx + 1 : (e.key === seq[0] ? 1 : 0);
    if (idx === seq.length) { idx = 0; chaosMonkey(); }
  });
})();

/* ───────────── 13. MISC ───────────── */
$("#year").textContent = new Date().getFullYear();

/* console easter egg for fellow engineers */
console.log(
  "%c⚡ akshit@sre %c\n\nInspecting the console? You're my kind of visitor.\nThis site: vanilla JS, zero frameworks, <40KB total.\nLet's talk reliability → career.akshit@gmail.com",
  "font-size:20px;font-weight:bold;color:#22d3ee", "color:#8296ad;font-size:12px"
);
