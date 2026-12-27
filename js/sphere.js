/* =========================================================
   Hero: wireframe "neural core" sphere (three.js)
   Rotates slowly and tilts toward the pointer.
   ========================================================= */
if (typeof THREE !== "undefined") {
  startHeroSphere();
} else {
  document.getElementById("three-library").addEventListener("load", startHeroSphere, { once: true });
}

function startHeroSphere() {
  const host = document.getElementById("profile-sphere");
  if (!host || typeof THREE === "undefined") return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  } catch (e) {
    return; // no WebGL — page still works without the sphere
  }

  const size = () => {
    const r = host.getBoundingClientRect();
    return { w: r.width || 500, h: r.height || 500 };
  };
  let { w, h } = size();

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, w / h, 0.1, 1000);
  camera.position.z = 3.8;

  renderer.setSize(w, h);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.domElement.style.pointerEvents = "none";
  host.appendChild(renderer.domElement);

  const geometry = new THREE.IcosahedronGeometry(2, 15);
  const material = new THREE.ShaderMaterial({
    vertexShader: `
      uniform float uTime;
      void main() {
        vec3 pos = position;
        pos += normal * sin(pos.x * 2.0 + uTime) * 0.1;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,
    fragmentShader: `
      void main() {
        gl_FragColor = vec4(0.02, 0.71, 0.83, 0.3);
      }
    `,
    uniforms: { uTime: { value: 0 } },
    wireframe: true,
    transparent: true,
  });
  const mesh = new THREE.Mesh(geometry, material);
  scene.add(mesh);

  let mx = 0, my = 0;
  window.addEventListener("mousemove", (e) => {
    mx = (e.clientX / window.innerWidth) * 2 - 1;
    my = -(e.clientY / window.innerHeight) * 2 + 1;
  });

  let visible = true;
  let frame = null;
  let t = 0;
  function animate() {
    t += 0.01;
    material.uniforms.uTime.value = t;
    mesh.rotation.y += 0.002 + (mx * 0.5 - mesh.rotation.y) * 0.05;
    mesh.rotation.x += (my * 0.5 - mesh.rotation.x) * 0.05;
    renderer.render(scene, camera);
    frame = requestAnimationFrame(animate);
  }
  function updateRendering() {
    cancelAnimationFrame(frame);
    if (!visible || document.hidden) return;
    if (reduceMotion.matches) renderer.render(scene, camera);
    else frame = requestAnimationFrame(animate);
  }
  if (window.IntersectionObserver) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updateRendering();
    }).observe(host);
  }
  document.addEventListener("visibilitychange", updateRendering);
  reduceMotion.addEventListener("change", updateRendering);
  updateRendering();

  window.addEventListener("resize", () => {
    ({ w, h } = size());
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    updateRendering();
  });
}
