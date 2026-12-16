/* =========================================================
   Background canvas: parallax starfield + glowing cursor
   - white glowing dot at the pointer
   - three cyan particles orbiting the pointer
   - cyan particle trail that grows with pointer speed
   - translucent clear each frame for a soft motion-blur
   ========================================================= */
(function () {
  const canvas = document.getElementById("fluid-bg");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const dot = document.createElement("div");
  dot.className = "cursor-dot";
  dot.setAttribute("aria-hidden", "true");
  document.body.append(dot);

  const ACCENT = { r: 6, g: 182, b: 212 };
  const STAR_COUNT = window.innerWidth < 768 ? 220 : 400;

  let w = (canvas.width = window.innerWidth);
  let h = (canvas.height = window.innerHeight);

  const mouse = { x: w / 2, y: h / 2 };
  const lagged = { x: w / 2, y: h / 2 };
  let pointerActive = false;

  const orbiters = [
    { angle: 0, radius: 20, speed: 0.15, size: 3 },
    { angle: Math.PI, radius: 20, speed: 0.15, size: 3 },
    { angle: Math.PI / 2, radius: 35, speed: -0.1, size: 2 },
  ];
  const trail = [];

  const makeStars = () =>
    Array.from({ length: STAR_COUNT }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      size: Math.random() * 1.5 + 0.2,
      depth: Math.random() * 0.8 + 0.2,
      alpha: Math.random() * 0.6 + 0.1,
    }));
  let stars = makeStars();

  function hideCursor() {
    pointerActive = false;
    document.documentElement.classList.remove("custom-cursor");
  }

  window.addEventListener("pointermove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    if (!finePointer.matches || e.pointerType !== "mouse") return hideCursor();
    dot.style.transform = `translate(${mouse.x}px, ${mouse.y}px)`;
    if (!pointerActive) {
      lagged.x = mouse.x;
      lagged.y = mouse.y;
      pointerActive = true;
      document.documentElement.classList.add("custom-cursor");
    }
  });
  document.addEventListener("pointerleave", hideCursor);
  finePointer.addEventListener("change", hideCursor);

  window.addEventListener("resize", () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    stars = makeStars();
  });

  let t = 0;
  let last = 0;

  function frame(now) {
    requestAnimationFrame(frame);
    if (document.hidden) return;
    if (now - last < 15) return; // ~60fps cap
    last = now;
    t += 0.01;

    // soft clear -> motion blur
    ctx.fillStyle = "rgba(5, 5, 5, 0.15)";
    ctx.fillRect(0, 0, w, h);

    // parallax offset driven by pointer position
    const px = (mouse.x - w / 2) * 0.05;
    const py = (mouse.y - h / 2) * 0.05;

    // stars
    for (const s of stars) {
      let x = (s.x - px * s.depth) % w;
      let y = (s.y - py * s.depth) % h;
      if (x < 0) x += w;
      if (y < 0) y += h;
      const twinkle = reduceMotion ? 1 : Math.sin(t * 5 + s.x) * 0.3 + 0.7;
      ctx.beginPath();
      ctx.arc(x, y, s.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha * twinkle})`;
      ctx.fill();
    }

    if (!pointerActive || reduceMotion) return;

    // orbiting particles
    for (const o of orbiters) {
      o.angle += o.speed;
      ctx.beginPath();
      ctx.arc(mouse.x + Math.cos(o.angle) * o.radius, mouse.y + Math.sin(o.angle) * o.radius, o.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${ACCENT.r}, ${ACCENT.g}, ${ACCENT.b}, 0.8)`;
      ctx.fill();
    }

    // spawn trail particles proportional to pointer speed
    const dist = Math.hypot(mouse.x - lagged.x, mouse.y - lagged.y);
    const spawn = Math.min(dist * 0.5, 6) + 1;
    for (let i = 0; i < spawn; i++) {
      trail.push({
        x: mouse.x + (Math.random() - 0.5) * 8,
        y: mouse.y + (Math.random() - 0.5) * 8,
        vx: (Math.random() - 0.5) * 1.5,
        vy: (Math.random() - 0.5) * 1.5,
        life: 1,
        size: Math.random() * 2 + 1,
      });
    }
    lagged.x += (mouse.x - lagged.x) * 0.15;
    lagged.y += (mouse.y - lagged.y) * 0.15;

    // update + draw trail
    for (let i = trail.length - 1; i >= 0; i--) {
      const p = trail[i];
      p.x += p.vx - px * 0.05;
      p.y += p.vy - py * 0.05;
      p.life -= 0.015;
      if (p.life <= 0) {
        trail.splice(i, 1);
        continue;
      }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${ACCENT.r}, ${ACCENT.g}, ${ACCENT.b}, ${p.life * 0.7})`;
      ctx.fill();
    }
  }

  // paint solid background once so the first frames aren't transparent
  ctx.fillStyle = "#050505";
  ctx.fillRect(0, 0, w, h);
  requestAnimationFrame(frame);
})();
