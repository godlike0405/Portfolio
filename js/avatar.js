/* =========================================================
   Hero avatar: animated "universe"
   A rotating three-arm spiral galaxy with a glowing core,
   drifting nebula clouds and twinkling background stars.
   Tilts slightly with the pointer. Pauses off-screen.
   ========================================================= */
(function () {
  const canvas = document.getElementById("universe-avatar");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const TAU = Math.PI * 2;
  const rand = Math.random;
  const gauss = () => {
    let u = 0, v = 0;
    while (!u) u = rand();
    while (!v) v = rand();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(TAU * v);
  };

  let S = 192;
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    S = canvas.clientWidth || 192;
    canvas.width = Math.round(S * dpr);
    canvas.height = Math.round(S * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener("resize", resize);

  /* ---------- build the galaxy ---------- */
  const ARMS = 3;
  const TWIST = Math.PI * 2.1;
  const galaxy = [];
  for (let i = 0; i < 1700; i++) {
    const t = Math.pow(rand(), 1.45); // radius fraction, denser toward the core
    const arm = i % ARMS;
    const spread = 0.2 * (1 - t * 0.5) + 0.05;
    const angle = (arm / ARMS) * TAU + t * TWIST + gauss() * spread;
    const r = Math.max(0, t + gauss() * 0.025);
    const pick = rand();
    let color;
    if (t < 0.12) color = "255, 236, 205"; // warm core
    else if (t < 0.5) color = pick < 0.65 ? "125, 225, 255" : "220, 235, 255"; // cyan / white
    else color = pick < 0.55 ? "185, 140, 255" : pick < 0.8 ? "125, 200, 255" : "244, 150, 210"; // purple / blue / pink
    galaxy.push({
      r,
      angle,
      size: 0.5 + rand() * 1.2 * (1 - t * 0.4),
      alpha: 0.5 + rand() * 0.5,
      phase: rand() * TAU,
      color,
    });
  }

  const field = Array.from({ length: 70 }, () => ({
    x: rand(),
    y: rand(),
    size: rand() * 0.9 + 0.2,
    alpha: rand() * 0.6 + 0.2,
    phase: rand() * TAU,
  }));

  const nebulae = [
    { angle: 0.4, dist: 0.18, radius: 0.55, color: "168, 85, 247", alpha: 0.17 },
    { angle: 2.5, dist: 0.22, radius: 0.5, color: "6, 182, 212", alpha: 0.15 },
    { angle: 4.4, dist: 0.25, radius: 0.42, color: "244, 114, 182", alpha: 0.14 },
  ];

  /* ---------- pointer tilt ---------- */
  let tilt = 0.62, tiltTarget = 0.62;
  let spinBias = 0, spinBiasTarget = 0;
  window.addEventListener("mousemove", (e) => {
    tiltTarget = 0.5 + (e.clientY / window.innerHeight) * 0.3;
    spinBiasTarget = (e.clientX / window.innerWidth - 0.5) * 0.25;
  });

  let visible = true;
  new IntersectionObserver(([entry]) => (visible = entry.isIntersecting)).observe(canvas);

  /* ---------- draw ---------- */
  let rotation = 0;
  let time = 0;
  let last = performance.now();

  function draw() {
    const cx = S / 2, cy = S / 2;
    const R = S * 0.6;

    ctx.globalCompositeOperation = "source-over";

    // deep-space background
    const bg = ctx.createRadialGradient(cx * 0.9, cy * 0.85, 0, cx, cy, S * 0.75);
    bg.addColorStop(0, "#111a3d");
    bg.addColorStop(0.55, "#080c22");
    bg.addColorStop(1, "#03040c");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, S, S);

    // background stars
    for (const s of field) {
      const tw = 0.55 + 0.45 * Math.sin(time * 1.6 + s.phase);
      ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha * tw})`;
      ctx.fillRect(s.x * S, s.y * S, s.size, s.size);
    }

    ctx.globalCompositeOperation = "lighter";

    // nebula clouds drifting with the galaxy
    for (const n of nebulae) {
      const a = n.angle + rotation * 0.35;
      const x = cx + Math.cos(a) * n.dist * S;
      const y = cy + Math.sin(a) * n.dist * S * tilt;
      const g = ctx.createRadialGradient(x, y, 0, x, y, n.radius * S);
      g.addColorStop(0, `rgba(${n.color}, ${n.alpha})`);
      g.addColorStop(1, `rgba(${n.color}, 0)`);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, S, S);
    }

    // spiral galaxy (tilted disc, rotated -25deg on screen)
    const tiltRot = -0.45;
    const cosT = Math.cos(tiltRot), sinT = Math.sin(tiltRot);
    for (const s of galaxy) {
      const a = s.angle + rotation;
      const px = Math.cos(a) * s.r * R;
      const py = Math.sin(a) * s.r * R * tilt;
      const x = cx + px * cosT - py * sinT;
      const y = cy + px * sinT + py * cosT;
      const tw = reduceMotion ? 1 : 0.7 + 0.3 * Math.sin(time * 2.2 + s.phase);
      ctx.fillStyle = `rgba(${s.color}, ${s.alpha * tw})`;
      if (s.size > 1) {
        ctx.beginPath();
        ctx.arc(x, y, s.size * 0.6, 0, TAU);
        ctx.fill();
      } else {
        ctx.fillRect(x, y, s.size, s.size);
      }
    }

    // glowing core
    const pulse = 1 + 0.06 * Math.sin(time * 1.3);
    const core = ctx.createRadialGradient(cx, cy, 0, cx, cy, S * 0.24 * pulse);
    core.addColorStop(0, "rgba(255, 250, 238, 0.95)");
    core.addColorStop(0.12, "rgba(200, 238, 255, 0.6)");
    core.addColorStop(0.4, "rgba(120, 100, 255, 0.18)");
    core.addColorStop(1, "rgba(120, 100, 255, 0)");
    ctx.fillStyle = core;
    ctx.fillRect(0, 0, S, S);

    // edge vignette for depth
    ctx.globalCompositeOperation = "source-over";
    const v = ctx.createRadialGradient(cx, cy, S * 0.3, cx, cy, S * 0.72);
    v.addColorStop(0, "rgba(0, 0, 0, 0)");
    v.addColorStop(1, "rgba(0, 0, 0, 0.6)");
    ctx.fillStyle = v;
    ctx.fillRect(0, 0, S, S);
  }

  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (!visible || document.hidden) return;
    time += dt;
    tilt += (tiltTarget - tilt) * 0.04;
    spinBias += (spinBiasTarget - spinBias) * 0.04;
    rotation += (0.16 + spinBias) * dt;
    draw();
  }

  if (reduceMotion) {
    draw(); // single static frame
    window.addEventListener("resize", draw);
  } else {
    requestAnimationFrame(frame);
  }
})();
