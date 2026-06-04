/* ============================================================
   Balakumar J P — Portfolio
   main.js — orchestrates content, interactions, animation, 3D
   ============================================================ */

/* Reduced-motion + touch detection */
const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isTouch = window.matchMedia("(pointer: coarse)").matches;

/* ============================================================
   1. CONTENT DATA  (edit here to update the site)
   ============================================================ */
const ROLES = [
  "React · Angular · Node.js",
  "Real-Time & Blockchain Systems",
  "Building production crypto platforms",
];

const SKILLS = [
  { icon: "⚛", title: "Frontend",            tags: ["React.js", "Angular", "TypeScript", "JavaScript (ES6+)", "HTML5", "SCSS/CSS3"] },
  { icon: "🪝", title: "React Ecosystem",     tags: ["Hooks", "Redux", "Context API", "React Router", "MUI", "Styled Components"] },
  { icon: "🅰", title: "Angular Ecosystem",   tags: ["RxJS", "Signals", "Angular Material", "Reactive Forms", "Route Guards", "Interceptors", "Web Workers"] },
  { icon: "🧱", title: "Full Stack / Backend", tags: ["Node.js", "Express.js", "MongoDB", "REST APIs", "GraphQL", "Apollo Client"] },
  { icon: "⚡", title: "Real-Time & Auth",     tags: ["WebSockets", "Socket.IO", "JWT", "OAuth 2.0 (Google & Apple)", "Sumsub KYC", "reCAPTCHA"] },
  { icon: "📈", title: "Performance",          tags: ["OnPush Change Detection", "Web Vitals (LCP/FCP/CLS)", "Lazy Loading", "Code Splitting", "Big.js"] },
  { icon: "🤖", title: "AI & Dev Tools",       tags: ["Claude", "BMAD", "Antigravity", "Git", "GitHub", "Postman", "Jenkins", "Chrome DevTools"] },
  { icon: "🌱", title: "Currently Learning",   tags: ["Micro-Frontend (Module Federation)", "Nx Monorepo", "Advanced RxJS", "Next.js", "React Advanced Patterns"] },
];

const PROJECTS = [
  {
    title: "Crypto Exchange Platform",
    tech: ["Angular", "React", "WebSockets", "GraphQL", "Web Workers", "Big.js"],
    desc: "Full-scale Binance-equivalent exchange: real-time order books, trading dashboards and live price tickers (Binance/OKX WebSocket feeds) — a production platform served to 5–6 enterprise clients. Precision-sensitive financial maths with Big.js; OnPush change detection + Web Workers for performance under high-frequency loads.",
  },
  {
    title: "Off-Ramp Platform — Crypto to Fiat",
    tech: ["React", "JWT", "OAuth 2.0", "Sumsub KYC", "REST APIs"],
    desc: "Primary frontend developer — built complete payment/withdrawal flows, bank/fiat integration screens and transaction-history dashboards from scratch. OAuth 2.0 social login (Google & Apple), Sumsub KYC iframe, full JWT auth with access/refresh token management, HTTP interceptors and protected routes.",
  },
  {
    title: "Crypto Wallet Admin Panel — AI-Assisted",
    tech: ["React", "BMAD", "Claude", "Antigravity", "REST APIs"],
    desc: "Built with the BMAD methodology + Claude + Antigravity — codebase scaffolded at 90%+ accuracy as part of a team; reviewed, validated and integrated AI-generated components to production quality. Role-based admin screens with REST integrations and access control.",
  },
  {
    title: "Jira Clone — Project Management App",
    badge: "Self-Initiated · In Progress",
    tech: ["React", "Node.js", "Express", "MongoDB", "Socket.IO"],
    desc: "MERN side project — ticket creation, task assignment, project management and real-time team chat. REST API with Express/Node.js, real-time messaging via Socket.IO, persistence with MongoDB.",
    live: "https://zira-2h3w.onrender.com",
  },
];

/* ============================================================
   2. RENDER CONTENT
   ============================================================ */
function renderSkills() {
  const grid = document.getElementById("skillsGrid");
  if (!grid) return;
  grid.innerHTML = SKILLS.map((s) => `
    <article class="skill-card glass" data-reveal data-tilt>
      <div class="skill-card__head">
        <span class="skill-card__icon" aria-hidden="true">${s.icon}</span>
        <h3 class="skill-card__title">${s.title}</h3>
      </div>
      <div class="skill-card__tags">
        ${s.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
      </div>
    </article>
  `).join("");
}

function renderProjects() {
  const grid = document.getElementById("projectsGrid");
  if (!grid) return;
  grid.innerHTML = PROJECTS.map((p, i) => `
    <article class="project glass" data-reveal data-tilt>
      <div class="project__glare"></div>
      <span class="project__index">0${i + 1}</span>
      <h3 class="project__title">${p.title}</h3>
      ${p.badge ? `<span class="project__badge">${p.badge}</span>` : ""}
      <p class="project__desc">${p.desc}</p>
      <div class="project__tags">
        ${p.tech.map((t) => `<span class="tag">${t}</span>`).join("")}
      </div>
      ${p.live ? `
      <a class="project__live" href="${p.live}" target="_blank" rel="noopener"
         data-cursor="hover" data-magnetic>
        <span class="project__live-dot"></span>
        Live Demo <span class="btn__arrow">↗</span>
      </a>` : ""}
    </article>
  `).join("");
}

/* ============================================================
   3. TYPEWRITER ROTATOR
   ============================================================ */
function initRotator() {
  const el = document.getElementById("rotator");
  if (!el) return;

  if (prefersReduced) {
    el.textContent = ROLES[0];
    el.style.removeProperty("--caret");
    return;
  }

  let roleIdx = 0, charIdx = 0, deleting = false;

  function tick() {
    const full = ROLES[roleIdx];
    charIdx += deleting ? -1 : 1;
    el.textContent = full.slice(0, charIdx);

    let delay = deleting ? 35 : 70;
    if (!deleting && charIdx === full.length) {
      delay = 1900;            // hold full word
      deleting = true;
    } else if (deleting && charIdx === 0) {
      deleting = false;
      roleIdx = (roleIdx + 1) % ROLES.length;
      delay = 350;
    }
    setTimeout(tick, delay);
  }
  tick();
}

/* ============================================================
   4. CUSTOM CURSOR  (skipped on touch)
   ============================================================ */
function initCursor() {
  if (isTouch) return;
  const cursor = document.getElementById("cursor");
  const dot = document.getElementById("cursorDot");
  const ring = document.getElementById("cursorRing");
  if (!cursor || !dot || !ring) return;

  document.body.classList.add("cursor-on");

  let mx = window.innerWidth / 2, my = window.innerHeight / 2;
  let rx = mx, ry = my;

  window.addEventListener("pointermove", (e) => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
  });

  function loop() {
    rx += (mx - rx) * 0.18;
    ry += (my - ry) * 0.18;
    ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
    requestAnimationFrame(loop);
  }
  loop();

  // Hover state on interactive elements
  document.querySelectorAll('a, button, [data-cursor="hover"], [data-tilt]').forEach((el) => {
    el.addEventListener("pointerenter", () => cursor.classList.add("cursor--hover"));
    el.addEventListener("pointerleave", () => cursor.classList.remove("cursor--hover"));
  });
  window.addEventListener("pointerdown", () => cursor.classList.add("cursor--down"));
  window.addEventListener("pointerup",   () => cursor.classList.remove("cursor--down"));
}

/* ============================================================
   5. MAGNETIC BUTTONS  (skipped on touch / reduced motion)
   ============================================================ */
function initMagnetic() {
  if (isTouch || prefersReduced) return;
  document.querySelectorAll("[data-magnetic]").forEach((el) => {
    const strength = 0.35;
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2);
      const y = e.clientY - (r.top + r.height / 2);
      el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
    });
    el.addEventListener("pointerleave", () => { el.style.transform = ""; });
  });
}

/* ============================================================
   6. TILT + GLARE on cards
   ============================================================ */
function initTilt() {
  if (isTouch || prefersReduced) return;
  document.querySelectorAll("[data-tilt]").forEach((el) => {
    const max = 8; // degrees
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const rotX = (0.5 - py) * max;
      const rotY = (px - 0.5) * max;
      el.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px)`;
      el.style.setProperty("--mx", `${px * 100}%`);
      el.style.setProperty("--my", `${py * 100}%`);
    });
    el.addEventListener("pointerleave", () => { el.style.transform = ""; });
  });
}

/* ============================================================
   7. ANIMATED NUMBER COUNTERS
   ============================================================ */
function animateCounter(el) {
  const target = parseInt(el.dataset.count, 10);
  const suffix = el.dataset.suffix || "";
  const plain = el.hasAttribute("data-plain"); // e.g. years — no thousands sep
  const dur = 1600;
  const start = performance.now();

  function step(now) {
    const t = Math.min((now - start) / dur, 1);
    const eased = 1 - Math.pow(1 - t, 3); // ease-out cubic
    const val = Math.round(eased * target);
    el.textContent = (plain ? val : val.toLocaleString()) + suffix;
    if (t < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

/* ============================================================
   8. SCROLL ANIMATIONS — GSAP if available, else IO fallback
   ============================================================ */
function splitHeadingsIntoLines() {
  // Wrap each heading's words; CSS animates them up. Keeps it simple & robust.
  document.querySelectorAll("[data-split-lines]").forEach((h) => {
    const text = h.textContent.trim();
    h.innerHTML = `<span class="split-line"><span>${text}</span></span>`;
  });
}

function initScrollAnim() {
  splitHeadingsIntoLines();

  const counted = new WeakSet();

  const reveal = (el) => {
    el.classList.add("is-in");
    el.querySelectorAll?.("[data-count]").forEach((n) => {
      if (!counted.has(n)) { counted.add(n); animateCounter(n); }
    });
    if (el.matches?.("[data-count]") && !counted.has(el)) {
      counted.add(el); animateCounter(el);
    }
  };

  // IntersectionObserver covers reveals + counters universally.
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { reveal(e.target); io.unobserve(e.target); }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });

  document.querySelectorAll("[data-reveal], [data-split-lines]").forEach((el) => io.observe(el));

  // Stagger groups (skills / projects) for a nicer cascade
  if (window.gsap) {
    gsap.utils.toArray(".skills__grid > *").forEach((el, i) => {
      el.style.transitionDelay = `${(i % 4) * 80}ms`;
    });
    gsap.utils.toArray(".projects__grid > *").forEach((el, i) => {
      el.style.transitionDelay = `${(i % 2) * 100}ms`;
    });
  }

  // Timeline line draw + scroll progress (GSAP ScrollTrigger if present)
  if (window.gsap && window.ScrollTrigger && !prefersReduced) {
    gsap.registerPlugin(ScrollTrigger);

    const fill = document.getElementById("timelineFill");
    const timeline = document.getElementById("timeline");
    if (fill && timeline) {
      gsap.to(fill, {
        height: "100%",
        ease: "none",
        scrollTrigger: {
          trigger: timeline,
          start: "top 70%",
          end: "bottom 80%",
          scrub: 0.6,
        },
      });
    }

    // Subtle hero parallax on scroll
    gsap.to(".hero__inner", {
      y: 120, opacity: 0.6, ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.5 },
    });
  } else {
    // No GSAP: still draw the timeline line via scroll listener
    const fill = document.getElementById("timelineFill");
    const timeline = document.getElementById("timeline");
    if (fill && timeline) {
      const update = () => {
        const r = timeline.getBoundingClientRect();
        const vh = window.innerHeight;
        const prog = Math.min(Math.max((vh * 0.7 - r.top) / r.height, 0), 1);
        fill.style.height = `${prog * 100}%`;
      };
      window.addEventListener("scroll", update, { passive: true });
      update();
    }
  }
}

/* ============================================================
   9. LENIS SMOOTH SCROLL  + scroll-spy + progress + nav state
   ============================================================ */
let lenis = null;

function initSmoothScroll() {
  if (!prefersReduced && window.Lenis) {
    lenis = new Lenis({ duration: 1.1, smoothWheel: true, lerp: 0.1 });
    function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);

    if (window.ScrollTrigger) {
      lenis.on("scroll", ScrollTrigger.update);
    }
  }

  // Anchor links → smooth scroll (works with or without Lenis)
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      closeMobileMenu();
      if (lenis) lenis.scrollTo(target, { offset: -70 });
      else target.scrollIntoView({ behavior: "smooth" });
    });
  });

  // Nav background + scroll progress
  const nav = document.getElementById("nav");
  const progress = document.getElementById("progress");
  const onScroll = () => {
    const y = window.scrollY;
    nav?.classList.toggle("is-scrolled", y > 40);
    if (progress) {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = `${(y / h) * 100}%`;
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Scroll-spy nav highlight
  const sections = ["about", "skills", "experience", "projects", "contact"]
    .map((id) => document.getElementById(id)).filter(Boolean);
  const links = new Map();
  document.querySelectorAll(".nav__link").forEach((l) => {
    links.set(l.getAttribute("href").slice(1), l);
  });
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        links.forEach((l) => l.classList.remove("is-active"));
        links.get(e.target.id)?.classList.add("is-active");
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => spy.observe(s));
}

/* ============================================================
   10. MOBILE MENU
   ============================================================ */
function initMobileMenu() {
  const burger = document.getElementById("burger");
  const menu = document.getElementById("mobileMenu");
  if (!burger || !menu) return;
  burger.addEventListener("click", () => {
    const open = menu.classList.toggle("is-open");
    burger.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
  });
}
function closeMobileMenu() {
  const burger = document.getElementById("burger");
  const menu = document.getElementById("mobileMenu");
  menu?.classList.remove("is-open");
  burger?.classList.remove("is-open");
  burger?.setAttribute("aria-expanded", "false");
  menu?.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

/* ============================================================
   11. THREE.JS HERO SCENE
   Distorted glass-like icosahedron + particle field + bloom.
   Mouse parallax, pixel-ratio cap, IO pause, graceful fallback.
   ============================================================ */
async function initWebGL() {
  const canvas = document.getElementById("webgl");
  if (!canvas) return;

  // No-WebGL or reduced-motion → static gradient fallback (CSS body bg covers it)
  const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
  if (!gl || prefersReduced) {
    canvas.style.display = "none";
    return;
  }

  let THREE, EffectComposer, RenderPass, UnrealBloomPass;
  try {
    THREE = await import("three");
    ({ EffectComposer } = await import("three/addons/postprocessing/EffectComposer.js"));
    ({ RenderPass } = await import("three/addons/postprocessing/RenderPass.js"));
    ({ UnrealBloomPass } = await import("three/addons/postprocessing/UnrealBloomPass.js"));
  } catch (err) {
    console.warn("Three.js failed to load — using static fallback.", err);
    canvas.style.display = "none";
    return;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.z = 6;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));   // cap at 2
  renderer.setSize(window.innerWidth, window.innerHeight);

  /* ---- Lighting ---- */
  scene.add(new THREE.AmbientLight(0x88aaff, 0.4));
  const key = new THREE.PointLight(0x5eead4, 60, 50); key.position.set(5, 5, 5);
  const rim = new THREE.PointLight(0x60a5fa, 50, 50); rim.position.set(-5, -3, 4);
  scene.add(key, rim);

  /* ---- Environment for refraction-ish reflections ---- */
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  const gradTex = makeGradientEnv(THREE);
  envScene.background = gradTex;
  const envMap = pmrem.fromScene(envScene, 0.04).texture;

  /* ---- Distorted glass icosahedron (custom vertex displacement) ---- */
  const geo = new THREE.IcosahedronGeometry(1.55, 64);
  const mat = new THREE.MeshPhysicalMaterial({
    color: 0x0a1f24,
    metalness: 0.1,
    roughness: 0.05,
    transmission: 1.0,        // glass
    thickness: 1.6,
    ior: 1.4,
    envMap,
    envMapIntensity: 1.4,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1,
    transparent: true,
  });

  // Inject a noise-based vertex wobble into the physical material.
  const uniforms = { uTime: { value: 0 }, uAmp: { value: 0.28 } };
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uniforms.uTime;
    shader.uniforms.uAmp = uniforms.uAmp;
    shader.vertexShader = `
      uniform float uTime; uniform float uAmp;
      ${snoise}
      ${shader.vertexShader}
    `.replace(
      "#include <begin_vertex>",
      `
      #include <begin_vertex>
      float n = snoise(normal * 1.4 + uTime * 0.35);
      transformed += normal * n * uAmp;
      `
    );
  };

  const mesh = new THREE.Mesh(geo, mat);
  scene.add(mesh);

  // A thin glowing wireframe shell for extra edge definition + bloom catch
  const wire = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.62, 4),
    new THREE.MeshBasicMaterial({ color: 0x5eead4, wireframe: true, transparent: true, opacity: 0.07 })
  );
  scene.add(wire);

  /* ---- Particle field (~2000) ---- */
  const COUNT = window.innerWidth < 760 ? 800 : 2000;
  const positions = new Float32Array(COUNT * 3);
  for (let i = 0; i < COUNT; i++) {
    const r = 6 + Math.random() * 9;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const pMat = new THREE.PointsMaterial({
    size: 0.018, color: 0x9fb4d0, transparent: true, opacity: 0.7,
    blending: THREE.AdditiveBlending, depthWrite: false,
  });
  const points = new THREE.Points(pGeo, pMat);
  scene.add(points);

  /* ---- Post-processing: subtle bloom ---- */
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(
    new THREE.Vector2(window.innerWidth, window.innerHeight),
    0.55,  // strength (subtle)
    0.6,   // radius
    0.85   // threshold
  );
  composer.addPass(bloom);
  composer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  composer.setSize(window.innerWidth, window.innerHeight);

  /* ---- Mouse parallax (lerped) ---- */
  const pointer = { x: 0, y: 0 };
  const target = { x: 0, y: 0 };
  window.addEventListener("pointermove", (e) => {
    target.x = (e.clientX / window.innerWidth) * 2 - 1;
    target.y = (e.clientY / window.innerHeight) * 2 - 1;
  });

  /* ---- Pause rendering when hero off-screen ---- */
  let visible = true;
  const hero = document.getElementById("hero");
  if (hero) {
    new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      if (visible) clock.start();
    }, { threshold: 0 }).observe(hero);
  }

  /* ---- Resize ---- */
  const onResize = () => {
    const w = window.innerWidth, h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    composer.setSize(w, h);
  };
  window.addEventListener("resize", onResize);

  /* ---- Render loop ---- */
  const clock = new THREE.Clock();
  function tick() {
    requestAnimationFrame(tick);
    if (!visible) return;          // skip work when hero not visible

    const t = clock.getElapsedTime();
    uniforms.uTime.value = t;

    mesh.rotation.y = t * 0.18;
    mesh.rotation.x = t * 0.08;
    wire.rotation.copy(mesh.rotation);
    points.rotation.y = t * 0.02;

    // lerp parallax
    pointer.x += (target.x - pointer.x) * 0.04;
    pointer.y += (target.y - pointer.y) * 0.04;
    mesh.position.x = pointer.x * 0.5;
    mesh.position.y = -pointer.y * 0.5;
    wire.position.copy(mesh.position);
    camera.position.x = pointer.x * 0.4;
    camera.position.y = -pointer.y * 0.4;
    camera.lookAt(0, 0, 0);

    composer.render();
  }
  tick();
}

/* Build a soft two-color gradient cube texture for env reflections */
function makeGradientEnv(THREE) {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const ctx = c.getContext("2d");
  const g = ctx.createLinearGradient(0, 0, 256, 256);
  g.addColorStop(0, "#0a1418");
  g.addColorStop(0.5, "#13324a");
  g.addColorStop(1, "#5eead4");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  return tex;
}

/* GLSL simplex noise (Ashima) for vertex displacement */
const snoise = `
vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x,289.0);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+1.0*C.xxx; vec3 x2=x0-i2+2.0*C.xxx; vec3 x3=x0-1.0+3.0*C.xxx;
  i=mod(i,289.0);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=1.0/7.0; vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
`;

/* ============================================================
   12. LOADER
   ============================================================ */
function initLoader() {
  const loader = document.getElementById("loader");
  const fill = document.getElementById("loaderFill");
  const pct = document.getElementById("loaderPct");
  if (!loader) return;

  let p = 0;
  const fake = setInterval(() => {
    p = Math.min(p + Math.random() * 18, 96);
    if (fill) fill.style.width = `${p}%`;
    if (pct) pct.textContent = `${Math.round(p)}%`;
  }, 160);

  const finish = () => {
    clearInterval(fake);
    if (fill) fill.style.width = "100%";
    if (pct) pct.textContent = "100%";
    setTimeout(() => {
      loader.classList.add("is-done");
      document.body.style.overflow = "";
    }, 350);
  };

  window.addEventListener("load", () => setTimeout(finish, 400));
  // Safety: never trap the user behind the loader
  setTimeout(finish, 4000);
}

/* ============================================================
   BOOT
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();

  renderSkills();
  renderProjects();
  initRotator();
  initCursor();
  initMagnetic();
  initTilt();
  initScrollAnim();
  initSmoothScroll();
  initMobileMenu();
  initLoader();
  initWebGL();   // async — 3D layer
});
