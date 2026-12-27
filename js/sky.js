// Cache the distant stars and render the nearer stars and orbit in motion.
(() => {
  const stars = document.getElementById("stars").getContext("2d");
  const dust = document.getElementById("stardust").getContext("2d");
  if (!stars || !dust) return;

  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const tau = 2 * Math.PI;
  const orbitSeconds = 60;
  const viewportsPerOrbit = 5;
  let angle = -0.18, direction = -1, trailDirection = -1;
  let lastScroll = window.scrollY, scrollOffset = 0;
  const colors = ["#dcedff", "#dceeff", "#8cbde5", "#76aedf", "#eab68c"];
  // Right, bottom, left and top of the ring. Both the dust and light sample this palette.
  const stops = [[200, 226, 255], [101, 194, 255], [255, 164, 87], [95, 159, 255]];
  const palette = Array.from({ length: 256 }, (_, i) => {
    const position = i / 256 * stops.length;
    const index = Math.floor(position);
    const next = stops[(index + 1) % stops.length];
    const weight = (1 - Math.cos((position - index) * Math.PI)) / 2;
    return stops[index].map((v, k) => Math.round(v + (next[k] - v) * weight)).join(" ");
  });
  function ringColor(angle) {
    const turns = angle / tau;
    return palette[Math.floor((turns - Math.floor(turns)) * palette.length) % palette.length];
  }
  const motes = [], nearStars = [];
  let w, h, radiusY, centerY, scale, frameId, lastFrame, elapsed = 0;
  const pauseKey = "portfolio.sky.paused";
  let pausedByVisitor = false;
  try {
    pausedByVisitor = localStorage.getItem(pauseKey) === "1";
  } catch {
    // Local files and privacy settings may disable storage.
  }
  let playing = !reduced.matches && !pausedByVisitor;
  const toggle = document.getElementById("sky-toggle");

  // Reuse a soft glow instead of applying a blur to each moving star every frame.
  const glow = document.createElement("canvas");
  glow.width = glow.height = 64;
  const brush = glow.getContext("2d");
  const light = brush.createRadialGradient(32, 32, 0, 32, 32, 32);
  light.addColorStop(0, "#a9d8ff80");
  light.addColorStop(0.35, "#87bbff30");
  light.addColorStop(1, "#87bbff00");
  brush.fillStyle = light;
  brush.fillRect(0, 0, 64, 64);

  // Keep the same constellations when a phone's address bar expands or collapses.
  let seed;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }

  function point(ctx, x, y, radius, color, alpha) {
    ctx.fillStyle = color;
    ctx.globalAlpha = alpha;
    if (radius < 1) {
      ctx.fillRect(x - radius, y - radius, 2 * radius, 2 * radius);
    } else {
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, tau);
      ctx.fill();
    }
  }

  function orbit(angle, offset) {
    return [
      w / 2 + (w * 0.463 + offset) * Math.cos(angle),
      centerY + (radiusY + offset) * Math.sin(angle),
    ];
  }

  function drawSky() {
    w = stars.canvas.clientWidth;
    h = stars.canvas.clientHeight;
    // Keep the entire path in view, clear of the fixed navigation.
    const top = Math.min(h * 0.22, Math.max(78, h * 0.08));
    const bottom = h - Math.max(18, h * 0.025);
    radiusY = (bottom - top) / 2;
    centerY = top + radiusY;
    const ratio = Math.min(devicePixelRatio || 1, 2, Math.sqrt(4000000 / (w * h)));
    scale = Math.min(1.05, Math.max(0.68, Math.sqrt(w * h / 740000)));
    for (const ctx of [stars, dust]) {
      ctx.canvas.width = Math.round(w * ratio);
      ctx.canvas.height = Math.round(h * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    }
    seed = 127;
    motes.length = 0;
    nearStars.length = 0;
    const count = Math.min(5000, Math.round(w * h / 290));
    for (let i = 0; i < count; i++) {
      const x = random() * w;
      const y = random() * h;
      const size = random();
      const r = (0.36 + size ** 4 * 1.35 + size ** 105 * 3.35) * scale;
      const color = colors[Math.floor(random() * 4.08)];
      const brightness = 0.15 + random() * 0.56 + size ** 10 * 0.26;
      if (size > 0.76) {
        nearStars.push({ x, y, r, color, brightness, phase: x + y, speed: 5 + r * 4 });
        continue;
      }
      const edge = Math.min(1, Math.hypot(x / w - 0.5, y / h - 0.54) * 2);
      point(stars, x, y, r, color, brightness * (0.27 + 0.73 * edge));
    }

    // Scale particle count with the band width to preserve the density of the ring.
    const bandWidth = 1.65;
    const grains = Math.round(Math.min(14000, (w + h) * 4.5) * bandWidth);
    for (let i = 0; i < grains; i++) {
      const angle = random() * tau;
      const offset = (random() + random() - 1) * (random() < 0.76 ? 16 : 54) * scale * bandWidth;
      const r = (0.28 + random() ** 2 * 0.82 + random() ** 80 * 1.9) * scale;
      const color = colors[Math.floor(random() * 3.4) + 1];
      const alpha = (0.23 + random() * 0.66) * Math.exp(-Math.abs(offset) / (33 * scale * bandWidth));
      if (i % 4 === 0) {
        motes.push({ angle, offset, r, color, alpha, speed: 0.08 + random() * 0.16 });
      } else {
        const [x, y] = orbit(angle, offset);
        const tint = i % 3 ? `rgb(${ringColor(angle)})` : color;
        point(stars, x, y, r, tint, alpha * (0.38 + 0.56 * (x / w) ** 3));
      }
    }
    drawMotion(elapsed);
  }

  function flare(x, y, pulse, tint) {
    dust.save();
    dust.translate(x, y);
    dust.scale(scale * 0.95, scale * 0.95);
    dust.globalCompositeOperation = "lighter";
    dust.globalAlpha = pulse;
    const halo = dust.createRadialGradient(0, 0, 0, 0, 0, 88);
    halo.addColorStop(0, "#ffffff");
    halo.addColorStop(0.09, `rgb(${tint})`);
    halo.addColorStop(0.2, `rgb(${tint} / 55%)`);
    halo.addColorStop(0.45, `rgb(${tint} / 16%)`);
    halo.addColorStop(1, `rgb(${tint} / 0%)`);
    dust.fillStyle = halo;
    dust.fillRect(-88, -88, 176, 176);
    for (let axis = 0; axis < 2; axis++) {
      dust.rotate(Math.PI / 2);
      const ray = dust.createLinearGradient(-150, 0, 150, 0);
      ray.addColorStop(0, `rgb(${tint} / 0%)`);
      ray.addColorStop(0.5, `rgb(${tint} / 60%)`);
      ray.addColorStop(1, `rgb(${tint} / 0%)`);
      dust.fillStyle = ray;
      dust.beginPath();
      dust.moveTo(-150, 0);
      dust.lineTo(0, -1.35);
      dust.lineTo(150, 0);
      dust.lineTo(0, 1.35);
      dust.fill();
    }
    dust.restore();
  }

  function drawComet(angle, time) {
    const [fx, fy] = orbit(angle, 0);
    const tint = ringColor(angle);
    const trailColor = `rgb(${tint})`;
    for (let i = 0; i < 240; i++) {
      const age = (i / 240 + time * 0.54) % 1;
      const spread = Math.sin(i * 2.4) + Math.cos(i * 4.1);
      const [x, y] = orbit(angle - trailDirection * age * 0.38, (4 + 12 * age) * scale * spread);
      point(dust, x, y, scale * (0.6 + (i % 5) * 0.34), i % 3 ? trailColor : colors[i % 5], 1 - age);
    }
    flare(fx, fy, 0.86 + 0.04 * Math.cos(time * 3), tint);
  }

  function drawMotion(seconds) {
    // Keep star drift, twinkling and particle speeds in sync with the orbit.
    const turns = seconds / orbitSeconds;
    const time = turns * 24;
    dust.clearRect(0, 0, w, h);
    for (const p of nearStars) {
      const distance = time * p.speed;
      const x = (p.x + distance * 0.55) % (w + 32) - 16;
      const y = h + 16 - ((h - p.y + distance) % (h + 32));
      const edge = Math.min(1, Math.hypot(x / w - 0.5, y / h - 0.54) * 2);
      const twinkle = 0.74 + 0.26 * Math.sin(p.phase + time * (1.4 + p.r * 0.5));
      const alpha = 0.8 * p.brightness * twinkle * (0.24 + 0.76 * edge);
      if (p.r > 1.15) {
        const radius = 6 * p.r;
        dust.globalAlpha = alpha * 0.65;
        dust.drawImage(glow, x - radius, y - radius, 2 * radius, 2 * radius);
      }
      point(dust, x, y, p.r, p.color, alpha);
    }
    for (const p of motes) {
      const a = p.angle - time * p.speed;
      const [x, y] = orbit(a, p.offset);
      const shimmer = 0.72 + 0.28 * Math.sin(2 * time + p.angle * 91);
      point(dust, x, y, p.r * 1.35, p.color, 0.8 * p.alpha * (0.4 + 0.6 * x / w) * shimmer);
    }
    drawComet(angle, time);
  }

  // Follow actual page movement so mouse wheels, trackpads and touch behave alike.
  function moveLight(dt) {
    const scroll = Math.max(0, window.scrollY);
    const delta = scroll - lastScroll;
    lastScroll = scroll;
    if (delta) {
      direction = Math.sign(delta);
      scrollOffset += delta / (h * viewportsPerOrbit) * tau;
    }
    const step = scrollOffset * (1 - Math.exp(-dt * 10));
    scrollOffset -= step;
    angle += step + direction * dt * tau / orbitSeconds;
    trailDirection += (direction - trailDirection) * (1 - Math.exp(-dt * 8));
  }

  function animate(now) {
    frameId = requestAnimationFrame(animate);
    if (now - lastFrame < 1000 / 30 - 1) return;
    const dt = Math.min(now - lastFrame, 100) / 1000;
    elapsed += dt;
    moveLight(dt);
    lastFrame = now;
    drawMotion(elapsed);
  }

  function updateMotion() {
    cancelAnimationFrame(frameId);
    toggle.setAttribute("aria-label", playing ? "Pause background animation" : "Play background animation");
    toggle.classList.toggle("paused", !playing);
    if (playing && !document.hidden) {
      lastScroll = window.scrollY;
      scrollOffset = 0;
      lastFrame = performance.now();
      frameId = requestAnimationFrame(animate);
    }
  }

  drawSky();
  updateMotion();
  window.addEventListener("resize", drawSky);
  toggle.hidden = false;
  toggle.addEventListener("click", () => {
    playing = !playing;
    pausedByVisitor = !playing;
    try {
      if (pausedByVisitor) localStorage.setItem(pauseKey, "1");
      else localStorage.removeItem(pauseKey);
    } catch {
      // Keep the current choice for this visit.
    }
    updateMotion();
  });
  reduced.addEventListener("change", () => {
    playing = !reduced.matches && !pausedByVisitor;
    updateMotion();
  });
  document.addEventListener("visibilitychange", updateMotion);
})();
