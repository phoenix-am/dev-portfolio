import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

// Blocks stack up into a building on a sheet of paper, then settle on it as the words of a page.

const PAGE = { width: 6, height: 7 };

// How many blocks stand on each spot of the building
const BUILDING = [
  [1, 2, 1, 0],
  [2, 4, 3, 1],
  [3, 5, 4, 2],
  [1, 3, 2, 1],
];
const CELL = 0.94;
const CUBE = 0.86;

// Word lengths, line by line. There are as many words as blocks.
const LINES = [
  { kind: "title", words: [1.5, 2.2] },
  { kind: "title", words: [1.9, 1.1], after: 0.24 },
  { kind: "text", words: [0.7, 1.1, 0.5, 1.3, 0.6] },
  { kind: "text", words: [1.2, 0.5, 0.9, 0.7, 0.8] },
  { kind: "mark", words: [0.5, 1.4, 0.6, 1, 0.7] },
  { kind: "text", words: [0.9, 0.4, 1.2, 0.6], after: 0.3 },
  { kind: "text", words: [1, 0.6, 0.8, 1.2, 0.5] },
  { kind: "text", words: [0.6, 1.3, 0.5, 0.9, 0.7] },
  { kind: "link", words: [1.1, 0.7] },
];

const COLORS = {
  light: {
    page: "#ffffff",
    title: "#17201c",
    text: "#aab4ae",
    mark: "#b9adeb",
    link: "#0f4c3a",
    building: ["#0f4c3a", "#2b6a56", "#cfc6f2", "#dde2de"],
  },
  dark: {
    page: "#26332d",
    title: "#edf1ee",
    text: "#74827a",
    mark: "#a99ce0",
    link: "#93d2b8",
    building: ["#93d2b8", "#4f8f78", "#a99ce0", "#dde2de"],
  },
};

// Seconds
const BUILD = 2.1;
const HOLD = 0.7;
const WRITE = 1.8;

const clamp = (value) => Math.min(1, Math.max(0, value));
const smooth = (value) => value * value * (3 - 2 * value);
const settle = (value) => 1 - (1 - value) ** 4;
const mix = (from, to, amount) => from + (to - from) * amount;
const follow = (from, to, speed, delta) =>
  Math.abs(to - from) < 0.0005 ? to : mix(from, to, 1 - Math.exp(-speed * delta));

const buildingSpots = () => {
  const spots = [];
  BUILDING.forEach((row, y) =>
    row.forEach((count, x) => {
      for (let level = 0; level < count; level++) {
        spots.push({
          position: [(x - 1.5) * CELL, (y - 1.5) * CELL, (level + 0.5) * CELL],
          color: (x * 2 + y * 3 + level * 5) % 4,
          level,
        });
      }
    })
  );
  // The top comes off first
  return spots.sort((a, b) => b.level - a.level);
};

const wordSpots = () => {
  const words = [];
  let y = PAGE.height / 2 - 0.95;
  LINES.forEach(({ kind, words: lengths, after = 0 }) => {
    const height = kind === "title" ? 0.5 : 0.25;
    let x = -PAGE.width / 2 + 0.62;
    lengths.forEach((length) => {
      words.push({ kind, position: [x + length / 2, y, 0.09], size: [length, height, 0.16] });
      x += length + 0.14;
    });
    y -= (kind === "title" ? 0.76 : 0.49) + after;
  });
  return words;
};

/**
 * Draws the scene in an element. `still` shows the finished page without any movement.
 * Throws if the browser can't draw 3D.
 */
export const startHeroScene = (host, { dark, still }) => {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  host.append(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(26, 1, 1, 80);

  const sky = new THREE.HemisphereLight("#ffffff", "#cfd6d1", 1.9);
  const sun = new THREE.DirectionalLight("#ffffff", 2);
  sun.position.set(-5, 9, 10);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.radius = 5;
  sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 1, far: 30 });
  scene.add(sky, sun);

  const sheet = new THREE.Group();
  scene.add(sheet);

  const pageGeometry = new RoundedBoxGeometry(PAGE.width, PAGE.height, 0.2, 3, 0.09);
  const pageMaterial = new THREE.MeshStandardMaterial({ roughness: 0.9 });
  const page = new THREE.Mesh(pageGeometry, pageMaterial);
  page.position.z = -0.1;
  page.receiveShadow = true;
  sheet.add(page);

  const from = buildingSpots();
  const to = wordSpots();
  const count = to.length;
  const blockGeometry = new RoundedBoxGeometry(1, 1, 1, 3, 0.07);
  const blockMaterial = new THREE.MeshStandardMaterial({ roughness: 0.65 });
  const blocks = new THREE.InstancedMesh(blockGeometry, blockMaterial, count);
  blocks.castShadow = blocks.receiveShadow = true;
  blocks.frustumCulled = false;
  // The blocks move, so the pointer looks for them in all the space they use
  blocks.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 12);
  sheet.add(blocks);

  let colors;
  const setDark = (isDark) => {
    const set = COLORS[isDark ? "dark" : "light"];
    pageMaterial.color.set(set.page);
    colors = to.map(({ kind }, i) => ({
      building: new THREE.Color(set.building[from[i].color]),
      page: new THREE.Color(set[kind]),
    }));
  };

  let built = still ? BUILD : 0;
  let held = still ? HOLD : 0;
  let written = still ? 1 : 0;
  let target = 1;
  let touched = -1;
  const lift = new Array(count).fill(0);
  const pointer = new THREE.Vector2();
  const turn = { x: 0, y: 0 };
  let inside = false;

  const block = new THREE.Object3D();
  const color = new THREE.Color();

  const place = () => {
    const whole = smooth(written);
    sheet.rotation.set(
      mix(-1.02, -0.2, whole) + turn.y * 0.12,
      mix(0, -0.42, whole) + turn.x * 0.22,
      mix(0.78, 0.05, whole)
    );
    sheet.position.y = mix(-1.1, 0, whole) + Math.sin(whole * Math.PI) * 0.6;

    for (let i = 0; i < count; i++) {
      const a = from[i];
      const b = to[i];
      const drop = settle(clamp((built - (1 - i / count) * (BUILD - 0.8)) / 0.8));
      const move = smooth(clamp(written * 1.7 - (i / count) * 0.7));
      const flight = Math.sin(move * Math.PI);
      block.position.set(
        mix(a.position[0], b.position[0], move),
        mix(a.position[1], b.position[1], move),
        mix(a.position[2] + (1 - drop) * 2.6, b.position[2], move) + flight * 1.1 + lift[i]
      );
      block.rotation.z = flight * 0.5;
      // A size of nothing keeps blocks out of sight until they fall
      const grown = Math.max(0.001, clamp(drop * 4));
      block.scale.set(
        mix(CUBE, b.size[0], move) * grown,
        mix(CUBE, b.size[1], move) * grown,
        mix(CUBE, b.size[2], move) * grown
      );
      block.updateMatrix();
      blocks.setMatrixAt(i, block.matrix);
      blocks.setColorAt(i, color.lerpColors(colors[i].building, colors[i].page, move));
    }
    blocks.instanceMatrix.needsUpdate = true;
    blocks.instanceColor.needsUpdate = true;
  };

  const draw = () => {
    place();
    renderer.render(scene, camera);
  };

  const ray = new THREE.Raycaster();
  const step = (delta) => {
    if (built < BUILD) built = Math.min(BUILD, built + delta);
    else if (held < HOLD) held += delta;
    else if (written !== target) {
      const by = delta / WRITE;
      written = target > written ? Math.min(target, written + by) : Math.max(target, written - by);
    }

    const resting = built === BUILD && held >= HOLD && written === target;
    if (resting && inside) {
      ray.setFromCamera(pointer, camera);
      touched = ray.intersectObject(blocks)[0]?.instanceId ?? -1;
    } else touched = -1;

    const x = inside ? pointer.x : 0;
    const y = inside ? -pointer.y : 0;
    turn.x = follow(turn.x, x, 4, delta);
    turn.y = follow(turn.y, y, 4, delta);
    let moving = !resting || turn.x !== x || turn.y !== y;
    for (let i = 0; i < count; i++) {
      const height = i === touched ? 0.4 : 0;
      lift[i] = follow(lift[i], height, 9, delta);
      moving ||= lift[i] !== height;
    }
    return moving;
  };

  let frame = 0;
  let last = 0;
  let visible = false;
  let started = false;
  const loop = (now) => {
    const delta = Math.min(0.05, Math.max(0, (now - last) / 1000));
    last = now;
    const moving = step(delta);
    draw();
    // Nothing is drawn while nothing moves
    frame = moving ? requestAnimationFrame(loop) : 0;
  };
  const wake = () => {
    if (frame || still || !visible) return;
    last = performance.now();
    frame = requestAnimationFrame(loop);
  };

  const resize = () => {
    const { clientWidth: width, clientHeight: height } = host;
    if (!width || !height) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(width, height);
    camera.aspect = width / height;
    camera.position.z = 4.75 / Math.tan((camera.fov * Math.PI) / 360) / Math.min(1, camera.aspect * 0.98);
    camera.updateProjectionMatrix();
    draw();
  };

  const onMove = (event) => {
    if (event.pointerType !== "mouse") return;
    const box = host.getBoundingClientRect();
    pointer.set(((event.clientX - box.left) / box.width) * 2 - 1, 1 - ((event.clientY - box.top) / box.height) * 2);
    inside = Math.abs(pointer.x) <= 1 && Math.abs(pointer.y) <= 1;
    wake();
  };
  const onLeave = () => {
    inside = false;
    wake();
  };

  const sizes = new ResizeObserver(resize);
  // It starts once half of it is on screen, so phones don't miss the building
  const views = new IntersectionObserver(
    ([entry]) => {
      visible = started ? entry.isIntersecting : entry.intersectionRatio >= 0.5;
      started ||= visible;
      if (visible) return wake();
      cancelAnimationFrame(frame);
      frame = 0;
    },
    { threshold: [0, 0.5] }
  );

  setDark(dark);
  resize();
  sizes.observe(host);
  views.observe(host);
  window.addEventListener("pointermove", onMove, { passive: true });
  document.addEventListener("pointerleave", onLeave);

  return {
    /** Turns the page back into the building, or the other way. */
    write: (isPage) => {
      target = isPage ? 1 : 0;
      if (still) {
        written = target;
        draw();
      } else wake();
    },
    setDark: (isDark) => {
      setDark(isDark);
      draw();
    },
    stop: () => {
      cancelAnimationFrame(frame);
      visible = false;
      sizes.disconnect();
      views.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      [pageGeometry, pageMaterial, blockGeometry, blockMaterial, blocks, sun].forEach((item) => item.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
};
