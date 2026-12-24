import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { useTheme, type ScenePalette } from '../context/ThemeContext';

function detectSoftwareGl(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function hasWebGLSupport(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (canvas.getContext('webgl2') || canvas.getContext('webgl')));
  } catch {
    return false;
  }
}

function drawModuleCanvas(canvas: HTMLCanvasElement, palette: ScenePalette, label: string) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.fillStyle = palette.plateBg;
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = palette.plateGrid;
  ctx.lineWidth = 1;
  for (let i = 0; i <= 256; i += 32) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 256);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(256, i);
    ctx.stroke();
  }

  ctx.strokeStyle = palette.plateAccent;
  ctx.lineWidth = 2;
  ctx.strokeRect(24, 24, 208, 208);

  ctx.fillStyle = palette.plateAccent;
  ctx.fillRect(48, 86, 68, 6);
  ctx.fillStyle = palette.plateText;
  ctx.globalAlpha = 0.55;
  ctx.fillRect(48, 108, 140, 5);
  ctx.fillRect(48, 126, 108, 5);
  ctx.fillRect(64, 144, 96, 5);
  ctx.globalAlpha = 1;

  ctx.fillStyle = palette.plateText;
  ctx.font = '600 22px Inter, sans-serif';
  ctx.fillText(label, 48, 194);
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 10, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(0, 0, 0, 0.65)');
    grad.addColorStop(0.5, 'rgba(0, 0, 0, 0.22)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createHexagonShape(radius: number): THREE.Shape {
  const shape = new THREE.Shape();
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i - Math.PI / 6;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  return shape;
}

function ArchitecturalFallback() {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center"
      aria-label="تصميم هندسي تفاعلي يمثل هندسة البرمجيات"
    >
      <svg
        viewBox="0 0 420 420"
        className="h-full max-h-[420px] w-full max-w-[420px]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="210" cy="210" r="168" stroke="var(--border-subtle)" strokeWidth="1" />
        <ellipse
          cx="210"
          cy="210"
          rx="168"
          ry="64"
          transform="rotate(-24 210 210)"
          stroke="var(--accent-primary)"
          strokeOpacity="0.7"
          strokeWidth="1.25"
        />
        <ellipse
          cx="210"
          cy="210"
          rx="140"
          ry="52"
          transform="rotate(38 210 210)"
          stroke="var(--accent-secondary)"
          strokeOpacity="0.35"
          strokeWidth="1"
        />
        <polygon
          points="210,112 295,161 295,259 210,308 125,259 125,161"
          fill="var(--bg-secondary)"
          stroke="var(--border-subtle)"
          strokeWidth="1.5"
        />
        <polygon
          points="210,138 272,174 272,246 210,282 148,246 148,174"
          fill="var(--bg-primary)"
          stroke="var(--accent-primary)"
          strokeOpacity="0.85"
          strokeWidth="1.25"
        />
        <line x1="210" y1="138" x2="210" y2="282" stroke="var(--border-subtle)" strokeWidth="1" />
        <line x1="148" y1="174" x2="272" y2="246" stroke="var(--border-subtle)" strokeWidth="1" />
        <line x1="272" y1="174" x2="148" y2="246" stroke="var(--border-subtle)" strokeWidth="1" />
        <circle cx="210" cy="210" r="14" fill="var(--accent-primary)" fillOpacity="0.9" />
        <circle cx="352" cy="148" r="4" fill="var(--accent-primary)" />
        <circle cx="82" cy="272" r="3" fill="var(--accent-secondary)" />
        <circle cx="290" cy="86" r="3" fill="var(--accent-secondary)" fillOpacity="0.7" />
      </svg>
    </div>
  );
}

const _dummy = new THREE.Object3D();
const _tempColor = new THREE.Color();

interface LiveSceneHandles {
  graphiteMetalMat: THREE.MeshStandardMaterial;
  warmSteelMat: THREE.MeshStandardMaterial;
  accentMat: THREE.MeshStandardMaterial;
  matteDarkMat: THREE.MeshStandardMaterial;
  crystalCoreMat: THREE.MeshPhysicalMaterial;
  wireAccentMat: THREE.LineBasicMaterial;
  wireSecondaryMat: THREE.LineBasicMaterial;
  shadowPlaneMat: THREE.MeshBasicMaterial;
  rimLight: THREE.DirectionalLight;
  ticks: THREE.InstancedMesh;
  particles: THREE.InstancedMesh;
  plateCanvases: { canvas: HTMLCanvasElement; tex: THREE.CanvasTexture; label: string }[];
  renderNow: () => void;
}

export default function HeroScene3D() {
  const { scenePalette } = useTheme();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const handlesRef = useRef<LiveSceneHandles | null>(null);
  const initialPaletteRef = useRef<ScenePalette>(scenePalette);
  const [fallbackActive, setFallbackActive] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);

  // Sync live material colors whenever the active theme changes (without destroying WebGL!)
  useEffect(() => {
    const h = handlesRef.current;
    if (!h) return;

    h.graphiteMetalMat.color.setHex(scenePalette.graphite);
    h.warmSteelMat.color.setHex(scenePalette.warmSteel);
    h.accentMat.color.setHex(scenePalette.accent);
    h.accentMat.emissive.setHex(scenePalette.accentEmissive);
    h.matteDarkMat.color.setHex(scenePalette.matteDark);
    h.crystalCoreMat.color.setHex(scenePalette.crystal);
    h.wireAccentMat.color.setHex(scenePalette.wireAccent);
    h.wireSecondaryMat.color.setHex(scenePalette.wireSecondary);
    h.shadowPlaneMat.opacity = scenePalette.shadowOpacity;
    h.rimLight.color.setHex(scenePalette.accent);

    // Update instanced tick colors
    for (let i = 0; i < 36; i++) {
      _tempColor.setHex(i % 3 === 0 ? scenePalette.accent : scenePalette.warmSteel);
      h.ticks.setColorAt(i, _tempColor);
    }
    if (h.ticks.instanceColor) h.ticks.instanceColor.needsUpdate = true;

    // Update instanced particle colors
    const count = h.particles.count;
    for (let i = 0; i < count; i++) {
      _tempColor.setHex(
        i % 4 === 0
          ? scenePalette.accent
          : i % 3 === 0
            ? scenePalette.warmSteel
            : scenePalette.graphite,
      );
      h.particles.setColorAt(i, _tempColor);
    }
    if (h.particles.instanceColor) h.particles.instanceColor.needsUpdate = true;

    // Redraw hexagonal module textures
    h.plateCanvases.forEach(({ canvas, tex, label }) => {
      drawModuleCanvas(canvas, scenePalette, label);
      tex.needsUpdate = true;
    });

    h.renderNow();
  }, [scenePalette]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const palette = initialPaletteRef.current;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!hasWebGLSupport()) {
      setFallbackActive(true);
      return;
    }

    const isSoftwareGl = detectSoftwareGl();
    const isNarrow = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallbackActive(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setClearColor(0x000000, 0);
    const maxPixelRatio = isSoftwareGl ? 1 : isNarrow ? 1.5 : 2;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxPixelRatio));
    renderer.shadowMap.enabled = !isSoftwareGl && !isNarrow;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 480;
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.25, isNarrow ? 9.4 : 8.2);

    const hemiLight = new THREE.HemisphereLight(0xd2d6cc, 0x161916, 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xf6f3e8, 2.3);
    keyLight.position.set(5, 6.5, 5.5);
    keyLight.castShadow = !isSoftwareGl && !isNarrow;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -4;
    keyLight.shadow.camera.right = 4;
    keyLight.shadow.camera.top = 4;
    keyLight.shadow.camera.bottom = -4;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(palette.accent, 1.85);
    rimLight.position.set(-5.5, 2.2, -4.5);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0xc7c8be, 0.75);
    fillLight.position.set(-4, -3.5, 4);
    scene.add(fillLight);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };
    const trackTex = <T extends THREE.Texture>(t: T): T => {
      textures.push(t);
      return t;
    };

    const graphiteMetalMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: palette.graphite,
        metalness: 0.85,
        roughness: 0.34,
      }),
    );

    const warmSteelMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: palette.warmSteel,
        metalness: 0.9,
        roughness: 0.22,
      }),
    );

    const accentMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: palette.accent,
        metalness: 0.55,
        roughness: 0.28,
        emissive: palette.accentEmissive,
        emissiveIntensity: 0.42,
      }),
    );

    const matteDarkMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: palette.matteDark,
        metalness: 0.2,
        roughness: 0.72,
      }),
    );

    const crystalCoreMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: palette.crystal,
        metalness: 0.15,
        roughness: 0.14,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
        transmission: isSoftwareGl ? 0 : 0.45,
        thickness: 1.1,
        ior: 1.55,
        transparent: true,
        opacity: isSoftwareGl ? 0.72 : 0.92,
      }),
    );

    const wireAccentMat = trackMat(
      new THREE.LineBasicMaterial({
        color: palette.wireAccent,
        transparent: true,
        opacity: 0.65,
      }),
    );

    const wireSecondaryMat = trackMat(
      new THREE.LineBasicMaterial({
        color: palette.wireSecondary,
        transparent: true,
        opacity: 0.28,
      }),
    );

    const heroGroup = new THREE.Group();
    scene.add(heroGroup);

    const coreGroup = new THREE.Group();
    heroGroup.add(coreGroup);

    const innerOctaGeo = trackGeo(new THREE.OctahedronGeometry(0.62, 0));
    const innerOcta = new THREE.Mesh(innerOctaGeo, accentMat);
    innerOcta.castShadow = true;
    coreGroup.add(innerOcta);

    const midIcoGeo = trackGeo(new THREE.IcosahedronGeometry(1.06, 0));
    const midIco = new THREE.Mesh(midIcoGeo, crystalCoreMat);
    midIco.renderOrder = 2;
    coreGroup.add(midIco);

    const midWireGeo = trackGeo(new THREE.EdgesGeometry(midIcoGeo));
    const midWire = new THREE.LineSegments(midWireGeo, wireAccentMat);
    midWire.scale.setScalar(1.04);
    coreGroup.add(midWire);

    const outerCageGeo = trackGeo(new THREE.EdgesGeometry(new THREE.DodecahedronGeometry(1.48, 0)));
    const outerCage = new THREE.LineSegments(outerCageGeo, wireSecondaryMat);
    coreGroup.add(outerCage);

    const innerRingGroup = new THREE.Group();
    innerRingGroup.rotation.set(Math.PI * 0.22, -Math.PI * 0.14, 0);
    heroGroup.add(innerRingGroup);

    const innerRingGeo = trackGeo(new THREE.TorusGeometry(1.92, 0.048, 16, 96));
    const innerRing = new THREE.Mesh(innerRingGeo, warmSteelMat);
    innerRing.castShadow = true;
    innerRingGroup.add(innerRing);

    const lugGeo = trackGeo(new THREE.BoxGeometry(0.16, 0.14, 0.18));
    for (let i = 0; i < 4; i++) {
      const a = (Math.PI / 2) * i;
      const lug = new THREE.Mesh(lugGeo, graphiteMetalMat);
      lug.position.set(Math.cos(a) * 1.92, Math.sin(a) * 1.92, 0);
      lug.rotation.z = a;
      innerRingGroup.add(lug);
    }

    const accentRingGroup = new THREE.Group();
    accentRingGroup.rotation.set(-Math.PI * 0.34, Math.PI * 0.18, 0.2);
    heroGroup.add(accentRingGroup);

    const accentRingGeo = trackGeo(new THREE.TorusGeometry(2.34, 0.022, 12, 120));
    const accentRing = new THREE.Mesh(accentRingGeo, accentMat);
    accentRingGroup.add(accentRing);

    const nodeGeo = trackGeo(new THREE.SphereGeometry(0.085, 16, 16));
    for (let i = 0; i < 2; i++) {
      const angle = i * Math.PI + 0.5;
      const node = new THREE.Mesh(nodeGeo, warmSteelMat);
      node.position.set(Math.cos(angle) * 2.34, Math.sin(angle) * 2.34, 0);
      accentRingGroup.add(node);
    }

    const outerRingGroup = new THREE.Group();
    outerRingGroup.rotation.set(Math.PI * 0.42, 0.12, -0.35);
    heroGroup.add(outerRingGroup);

    const outerRingGeo = trackGeo(new THREE.TorusGeometry(2.74, 0.036, 14, 120));
    const outerRing = new THREE.Mesh(outerRingGeo, graphiteMetalMat);
    outerRingGroup.add(outerRing);

    const tickCount = 36;
    const tickGeo = trackGeo(new THREE.BoxGeometry(0.025, 0.13, 0.025));
    const ticks = new THREE.InstancedMesh(tickGeo, warmSteelMat, tickCount);
    for (let i = 0; i < tickCount; i++) {
      const angle = (Math.PI * 2 * i) / tickCount;
      const isMajor = i % 3 === 0;
      _dummy.position.set(Math.cos(angle) * 2.84, Math.sin(angle) * 2.84, 0);
      _dummy.rotation.set(0, 0, angle - Math.PI / 2);
      _dummy.scale.set(isMajor ? 1.5 : 0.85, isMajor ? 1.45 : 0.72, 1);
      _dummy.updateMatrix();
      ticks.setMatrixAt(i, _dummy.matrix);
      _tempColor.setHex(isMajor ? palette.accent : palette.warmSteel);
      ticks.setColorAt(i, _tempColor);
    }
    ticks.instanceMatrix.needsUpdate = true;
    if (ticks.instanceColor) ticks.instanceColor.needsUpdate = true;
    ticks.computeBoundingSphere();
    ticks.visible = !isNarrow;
    outerRingGroup.add(ticks);

    const hexShape = createHexagonShape(0.46);
    const hexPlateGeo = trackGeo(
      new THREE.ExtrudeGeometry(hexShape, {
        depth: 0.07,
        bevelEnabled: true,
        bevelThickness: 0.018,
        bevelSize: 0.018,
        bevelSegments: 2,
      }),
    );
    hexPlateGeo.center();

    const plateLabels: { label: string; angle: number; radius: number; y: number }[] = [
      { label: 'PY', angle: 0.4, radius: 2.55, y: 0.95 },
      { label: 'JS', angle: 2.5, radius: 2.75, y: -0.55 },
      { label: 'C++', angle: 4.6, radius: 2.45, y: 0.45 },
    ];

    const plateGroups: THREE.Group[] = [];
    const plateCanvases: { canvas: HTMLCanvasElement; tex: THREE.CanvasTexture; label: string }[] = [];

    plateLabels.forEach((cfg) => {
      const pGroup = new THREE.Group();
      const plate = new THREE.Mesh(hexPlateGeo, matteDarkMat);
      pGroup.add(plate);

      const canvas = document.createElement('canvas');
      canvas.width = 256;
      canvas.height = 256;
      drawModuleCanvas(canvas, palette, cfg.label);

      const badgeTex = trackTex(new THREE.CanvasTexture(canvas));
      badgeTex.colorSpace = THREE.SRGBColorSpace;
      badgeTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
      plateCanvases.push({ canvas, tex: badgeTex, label: cfg.label });

      const decalGeo = trackGeo(new THREE.PlaneGeometry(0.56, 0.56));
      const decalMat = trackMat(
        new THREE.MeshBasicMaterial({
          map: badgeTex,
          transparent: true,
          opacity: 0.94,
          polygonOffset: true,
          polygonOffsetFactor: -1,
          polygonOffsetUnits: -1,
        }),
      );
      const frontDecal = new THREE.Mesh(decalGeo, decalMat);
      frontDecal.position.z = 0.056;
      pGroup.add(frontDecal);

      const backDecal = new THREE.Mesh(decalGeo, decalMat);
      backDecal.position.z = -0.056;
      backDecal.rotation.y = Math.PI;
      pGroup.add(backDecal);

      const rimEdgesGeo = trackGeo(new THREE.EdgesGeometry(hexPlateGeo));
      const rimEdges = new THREE.LineSegments(rimEdgesGeo, wireAccentMat);
      pGroup.add(rimEdges);

      pGroup.userData = { baseAngle: cfg.angle, radius: cfg.radius, baseY: cfg.y };
      heroGroup.add(pGroup);
      plateGroups.push(pGroup);
    });

    const particleCount = isNarrow ? 28 : 44;
    const particleGeo = trackGeo(new THREE.OctahedronGeometry(0.045, 0));
    const particleMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.35,
        metalness: 0.55,
      }),
    );
    const particles = new THREE.InstancedMesh(particleGeo, particleMat, particleCount);
    const particleMeta: { radius: number; theta: number; y: number; speed: number; scale: number }[] = [];

    for (let i = 0; i < particleCount; i++) {
      const seed = (i + 1) * 1.6180339;
      const radius = 2.95 + ((seed * 3.7) % 1.45);
      const theta = (Math.PI * 2 * i) / particleCount + ((seed * 1.3) % 0.4);
      const y = (((seed * 5.3) % 2) - 1) * 2.1;
      const speed = 0.08 + ((seed * 2.1) % 0.14);
      const scale = 0.65 + ((seed * 4.3) % 0.85);
      particleMeta.push({ radius, theta, y, speed, scale });

      _tempColor.setHex(
        i % 4 === 0 ? palette.accent : i % 3 === 0 ? palette.warmSteel : palette.graphite,
      );
      particles.setColorAt(i, _tempColor);
    }
    if (particles.instanceColor) particles.instanceColor.needsUpdate = true;
    particles.frustumCulled = false;
    particles.visible = !isNarrow;
    scene.add(particles);

    const shadowTex = trackTex(createContactShadowTexture());
    const shadowPlaneGeo = trackGeo(new THREE.PlaneGeometry(5.6, 5.6));
    const shadowPlaneMat = trackMat(
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        opacity: palette.shadowOpacity,
        depthWrite: false,
      }),
    );
    const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -2.85;
    scene.add(shadowPlane);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let targetPtrX = 0;
    let targetPtrY = 0;
    let curPtrX = 0;
    let curPtrY = 0;
    let scrollFactor = 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (isNarrow || prefersReducedMotion) return;
      targetPtrX = (e.clientX / window.innerWidth) * 2 - 1;
      targetPtrY = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const handleScroll = () => {
      scrollFactor = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.5);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(entry.contentRect.width, 1);
      const h = Math.max(entry.contentRect.height, 1);
      camera.aspect = w / h;
      camera.position.z = w < 380 ? 9.6 : 8.2;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    });
    resizeObserver.observe(container);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setFallbackActive(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    let isVisible = true;
    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    visibilityObserver.observe(container);

    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();
    let elapsed = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function updateScene(dt: number) {
      if (!prefersReducedMotion) {
        elapsed += dt;
      }

      curPtrX = THREE.MathUtils.damp(curPtrX, targetPtrX, 4.5, dt);
      curPtrY = THREE.MathUtils.damp(curPtrY, targetPtrY, 4.5, dt);

      heroGroup.rotation.y = curPtrX * 0.34 + elapsed * 0.09;
      heroGroup.rotation.x = curPtrY * 0.18 + scrollFactor * 0.25;
      heroGroup.position.y = Math.sin(elapsed * 0.9) * 0.12 - scrollFactor * 0.45;

      innerOcta.rotation.y = -elapsed * 0.55;
      innerOcta.rotation.x = elapsed * 0.35;

      midIco.rotation.y = elapsed * 0.22;
      midIco.rotation.z = -elapsed * 0.15;
      midWire.rotation.copy(midIco.rotation);
      outerCage.rotation.y = -elapsed * 0.14;
      outerCage.rotation.x = elapsed * 0.08;

      innerRingGroup.rotation.z = elapsed * 0.24;
      accentRingGroup.rotation.y = Math.PI * 0.18 - elapsed * 0.28;
      outerRingGroup.rotation.z = -0.35 + elapsed * 0.07;

      for (let i = 0; i < plateGroups.length; i++) {
        const pg = plateGroups[i];
        const { baseAngle, radius, baseY } = pg.userData as {
          baseAngle: number;
          radius: number;
          baseY: number;
        };
        const a = baseAngle + elapsed * 0.22;
        pg.position.set(
          Math.cos(a) * radius,
          baseY + Math.sin(elapsed * 1.1 + i * 2) * 0.18,
          Math.sin(a) * radius * 0.52,
        );
        pg.lookAt(camera.position);
      }

      for (let i = 0; i < particleMeta.length; i++) {
        const m = particleMeta[i];
        const a = m.theta + elapsed * m.speed;
        _dummy.position.set(
          Math.cos(a) * m.radius,
          m.y + Math.sin(elapsed * 0.8 + i) * 0.18,
          Math.sin(a) * m.radius * 0.72,
        );
        _dummy.rotation.set(elapsed * 0.5 + i, elapsed * 0.3, 0);
        _dummy.scale.setScalar(m.scale);
        _dummy.updateMatrix();
        particles.setMatrixAt(i, _dummy.matrix);
      }
      particles.instanceMatrix.needsUpdate = true;
    }

    updateScene(0.016);
    renderer.render(scene, camera);
    setSceneReady(true);

    handlesRef.current = {
      graphiteMetalMat,
      warmSteelMat,
      accentMat,
      matteDarkMat,
      crystalCoreMat,
      wireAccentMat,
      wireSecondaryMat,
      shadowPlaneMat,
      rimLight,
      ticks,
      particles,
      plateCanvases,
      renderNow: () => {
        if (!disposed) renderer.render(scene, camera);
      },
    };

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (isVisible) {
        updateScene(dt);
        renderer.render(scene, camera);
      }

      if (prefersReducedMotion) return;

      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    };

    if (!prefersReducedMotion) {
      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      handlesRef.current = null;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative h-[360px] w-full sm:h-[420px] lg:h-[520px] xl:h-[560px]">
      {!fallbackActive && !sceneReady && (
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="relative flex h-44 w-44 items-center justify-center sm:h-56 sm:w-56">
            <div className="absolute inset-0 animate-pulse rounded-full border border-[var(--border-subtle)]" />
            <div className="absolute inset-6 animate-pulse rounded-full border border-dashed border-[var(--accent-primary)]/40" />
            <div className="h-7 w-7 animate-spin rounded-full border-2 border-[var(--border-subtle)] border-t-[var(--accent-primary)]" />
          </div>
        </div>
      )}

      {fallbackActive ? (
        <ArchitecturalFallback />
      ) : (
        <div
          ref={containerRef}
          className={`h-full w-full transition-opacity duration-500 ${
            sceneReady ? 'opacity-100' : 'opacity-0'
          }`}
          aria-label="مجسم ثلاثي الأبعاد يمثل هندسة البرمجيات وتطوير الأنظمة"
        />
      )}
    </div>
  );
}
