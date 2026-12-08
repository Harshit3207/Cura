import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Generates repeating woven heather-knit diffuse + bump canvas textures
 * with stitched top/bottom border piping matching the EURA fabric strap.
 */
function createWovenTextures(hexColor) {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d');

  const base = new THREE.Color(hexColor);
  const r = Math.round(base.r * 255);
  const g = Math.round(base.g * 255);
  const b = Math.round(base.b * 255);

  const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));

  ctx.fillStyle = `rgb(${r},${g},${b})`;
  ctx.fillRect(0, 0, size, size);

  bCtx.fillStyle = 'rgb(128,128,128)';
  bCtx.fillRect(0, 0, size, size);

  // Knit weave cells (ribbed cross-hatch pattern)
  const cols = 64;
  const rows = 64;
  const cw = size / cols;
  const ch = size / rows;

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const x = col * cw;
      const y = row * ch;
      const offset = (row % 2) * (cw * 0.5);
      // Deterministic pseudo-random heather speckle
      const seed = Math.sin(col * 12.9898 + row * 78.233) * 43758.5453;
      const noise = (seed - Math.floor(seed) - 0.5) * 32;
      const shade = ((row + col) % 2 === 0 ? 14 : -14) + noise;

      ctx.fillStyle = `rgb(${clamp(r + shade)}, ${clamp(g + shade)}, ${clamp(b + shade)})`;
      ctx.beginPath();
      ctx.ellipse(
        (x + offset) % size,
        y + ch * 0.5,
        cw * 0.42,
        ch * 0.36,
        (row % 2 === 0 ? 1 : -1) * 0.35,
        0,
        Math.PI * 2
      );
      ctx.fill();

      const bVal = clamp(128 + ((row + col) % 2 === 0 ? 55 : -40) + noise * 0.9);
      bCtx.fillStyle = `rgb(${bVal},${bVal},${bVal})`;
      bCtx.beginPath();
      bCtx.ellipse(
        (x + offset) % size,
        y + ch * 0.5,
        cw * 0.4,
        ch * 0.34,
        (row % 2 === 0 ? 1 : -1) * 0.35,
        0,
        Math.PI * 2
      );
      bCtx.fill();
    }
  }

  // Subtle raised stitched border lines along top & bottom edges of strap (V near 0 and 1)
  const drawHem = (yCenter) => {
    ctx.fillStyle = `rgba(${clamp(r + 18)}, ${clamp(g + 18)}, ${clamp(b + 18)}, 0.55)`;
    ctx.fillRect(0, yCenter - 8, size, 16);
    bCtx.fillStyle = 'rgb(225,225,225)';
    bCtx.fillRect(0, yCenter - 6, size, 12);
  };
  drawHem(22);
  drawHem(size - 22);

  const map = new THREE.CanvasTexture(colorCanvas);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.ClampToEdgeWrapping;
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.ClampToEdgeWrapping;
  bumpMap.anisotropy = 4;

  return { map, bumpMap };
}

/**
 * Generates fine directional brushed metal bump texture for the titanium clasp.
 */
function createBrushedMetalTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = 'rgb(128,128,128)';
  ctx.fillRect(0, 0, size, size);

  for (let y = 0; y < size; y++) {
    const seed = Math.sin(y * 91.345) * 19384.23;
    const n = (seed - Math.floor(seed) - 0.5) * 44;
    const v = Math.max(85, Math.min(175, Math.round(128 + n)));
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(0, y, size, 1);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/**
 * Builds an elliptical wrist-band ExtrudeGeometry and remaps UVs cylindrically
 * so the knit weave & stitched border piping follow the loop smoothly.
 */
function createStrapGeometry({ rx, ry, thickness, width, startAngle = 0, endAngle = Math.PI * 2, segments = 96 }) {
  const outerPts = [];
  const innerPts = [];

  for (let i = 0; i <= segments; i++) {
    const t = startAngle + (i / segments) * (endAngle - startAngle);
    const cos = Math.cos(t);
    const sin = Math.sin(t);
    outerPts.push(new THREE.Vector2((rx + thickness) * cos, (ry + thickness) * sin));
    innerPts.push(new THREE.Vector2(rx * cos, ry * sin));
  }

  const shape = new THREE.Shape();
  if (Math.abs(endAngle - Math.PI * 2 - startAngle) < 0.01) {
    shape.moveTo(outerPts[0].x, outerPts[0].y);
    for (let i = 1; i < outerPts.length; i++) {
      shape.lineTo(outerPts[i].x, outerPts[i].y);
    }
    shape.closePath();

    const hole = new THREE.Path();
    hole.moveTo(innerPts[0].x, innerPts[0].y);
    for (let i = innerPts.length - 1; i >= 0; i--) {
      hole.lineTo(innerPts[i].x, innerPts[i].y);
    }
    hole.closePath();
    shape.holes.push(hole);
  } else {
    shape.moveTo(outerPts[0].x, outerPts[0].y);
    for (let i = 1; i < outerPts.length; i++) {
      shape.lineTo(outerPts[i].x, outerPts[i].y);
    }
    for (let i = innerPts.length - 1; i >= 0; i--) {
      shape.lineTo(innerPts[i].x, innerPts[i].y);
    }
    shape.closePath();
  }

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: width,
    bevelEnabled: true,
    bevelSegments: 4,
    steps: 1,
    bevelSize: 0.02,
    bevelThickness: 0.022,
    curveSegments: 64,
  });

  // Center along Z
  geom.translate(0, 0, -width * 0.5);

  // Remap UVs cylindrically so U wraps along circumference & V runs across strap Z width
  const pos = geom.attributes.position;
  const uv = geom.attributes.uv;
  const totalZ = width + 0.044;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const angle = Math.atan2(y, x);
    const u = ((angle + Math.PI) / (Math.PI * 2)) * 5.0;
    const v = (z + totalZ * 0.5) / totalZ;
    uv.setXY(i, u, Math.max(0.01, Math.min(0.99, v)));
  }
  uv.needsUpdate = true;
  geom.computeVertexNormals();
  return geom;
}

/**
 * Builds the curved chamfered titanium clasp shell conforming to the right side of the strap.
 */
function createCurvedClaspGeometry({ rx, ry, arcSpan = 0.88, width = 0.80, thickness = 0.13 }) {
  // Build an octagonal/chamfered extruded plate and bend vertices onto the wrist ellipse
  const plateHeight = 1.08;
  const chamfer = 0.09;
  const hw = width * 0.5;
  const hh = plateHeight * 0.5;

  const shape = new THREE.Shape();
  shape.moveTo(-hw + chamfer, -hh);
  shape.lineTo(hw - chamfer, -hh);
  shape.lineTo(hw, -hh + chamfer);
  shape.lineTo(hw, hh - chamfer);
  shape.lineTo(hw - chamfer, hh);
  shape.lineTo(-hw + chamfer, hh);
  shape.lineTo(-hw, hh - chamfer);
  shape.lineTo(-hw, -hh + chamfer);
  shape.closePath();

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelSegments: 5,
    bevelSize: 0.032,
    bevelThickness: 0.035,
    curveSegments: 16,
  });

  // Subdivide isn't needed if we sample or use enough segments? Wait: ExtrudeGeometry front/back faces
  // only have corner vertices unless we bend a BoxGeometry or custom grid!
  // Let's bend a high-resolution rounded box / curved slab so the curve along Y is silky smooth!
  geom.dispose();

  const segX = 24;
  const segY = 36;
  const segZ = 8;
  const box = new THREE.BoxGeometry(width, plateHeight, thickness, segX, segY, segZ);
  const pos = box.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    const px = pos.getX(i); // across strap width (-hw..hw)
    const py = pos.getY(i); // along arc (-hh..hh)
    const pz = pos.getZ(i); // radial thickness (-thickness/2..thickness/2)

    // Chamfer the 4 corners & outer top bezel
    const nx = Math.abs(px) / hw;
    const ny = Math.abs(py) / hh;
    const cornerDist = Math.max(0, nx + ny - 1.72);
    const edgeBevel = pz > 0 ? Math.max(0, Math.max(nx, ny) - 0.82) * 0.24 : 0;

    const clampedX = px * (1 - cornerDist * 0.35);
    const clampedY = py * (1 - cornerDist * 0.35);
    const shapedZ = pz - edgeBevel - cornerDist * 0.05;

    // Map clampedY (-hh..hh) onto wrist ellipse angle (-arcSpan/2 .. arcSpan/2)
    const theta = (clampedY / hh) * (arcSpan * 0.5);
    const rOffset = shapedZ + 0.045;
    const worldX = (rx + rOffset) * Math.cos(theta);
    const worldY = (ry + rOffset) * Math.sin(theta);
    const worldZ = clampedX;

    pos.setXYZ(i, worldX, worldY, worldZ);
  }

  pos.needsUpdate = true;
  box.computeVertexNormals();
  return box;
}

/**
 * Scroll-scrubbed 3D EURA wearable band.
 * Directly maps scrollProgress (0 -> 1) to 3D rotation & position and
 * halts immediately when scrolling stops.
 */
export function EuraBand3D({ scrollProgress = 0.5, bandColor = '#eae6de' }) {
  const mountRef = useRef(null);
  const progressRef = useRef(scrollProgress);
  progressRef.current = scrollProgress;

  const stateRef = useRef({
    renderer: null,
    scene: null,
    camera: null,
    bandGroup: null,
    strapMat: null,
    innerStrapMat: null,
    renderFrame: null,
  });

  // Initialize Three.js WebGL scene once
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 360;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 6.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Procedural Studio Softbox Environment for realistic brushed-titanium reflections
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color('#090b12');

    const softboxTop = new THREE.Mesh(
      new THREE.PlaneGeometry(10, 6),
      new THREE.MeshBasicMaterial({ color: '#ffffff', side: THREE.DoubleSide })
    );
    softboxTop.position.set(-2, 5, 4);
    softboxTop.lookAt(0, 0, 0);
    envScene.add(softboxTop);

    const softboxRight = new THREE.Mesh(
      new THREE.PlaneGeometry(6, 10),
      new THREE.MeshBasicMaterial({ color: '#a8c6ff', side: THREE.DoubleSide })
    );
    softboxRight.position.set(6, 0, 2);
    softboxRight.lookAt(0, 0, 0);
    envScene.add(softboxRight);

    const softboxRim = new THREE.Mesh(
      new THREE.PlaneGeometry(8, 8),
      new THREE.MeshBasicMaterial({ color: '#6b94ff', side: THREE.DoubleSide })
    );
    softboxRim.position.set(-4, -3, -5);
    softboxRim.lookAt(0, 0, 0);
    envScene.add(softboxRim);

    const envRT = pmrem.fromScene(envScene, 0.04);
    scene.environment = envRT.texture;

    // Studio Lighting
    const ambient = new THREE.AmbientLight('#c8d8ff', 0.55);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#ffffff', 2.4);
    keyLight.position.set(-3.5, 4.2, 4.5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight('#8bb4ff', 1.0);
    fillLight.position.set(4.5, -1.5, 3.0);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight('#dbeafe', 1.45);
    rimLight.position.set(0.5, 3.5, -4.5);
    scene.add(rimLight);

    // Group holding the complete 3D EURA Band
    const bandGroup = new THREE.Group();
    scene.add(bandGroup);

    // 1. Main Woven Knit Wrist Loop
    const { map, bumpMap } = createWovenTextures(bandColor);
    const strapMat = new THREE.MeshStandardMaterial({
      map,
      bumpMap,
      bumpScale: 0.025,
      roughness: 0.88,
      metalness: 0.04,
    });
    const strapGeom = createStrapGeometry({
      rx: 0.92,
      ry: 1.24,
      thickness: 0.088,
      width: 0.68,
    });
    const strapMesh = new THREE.Mesh(strapGeom, strapMat);
    bandGroup.add(strapMesh);

    // 2. Inner Folded Strap Detail (visible inside left curve)
    const innerStrapMat = new THREE.MeshStandardMaterial({
      map,
      bumpMap,
      bumpScale: 0.022,
      roughness: 0.9,
      metalness: 0.03,
      color: new THREE.Color('#e2e4e8'),
    });
    const innerGeom = createStrapGeometry({
      rx: 0.835,
      ry: 1.155,
      thickness: 0.068,
      width: 0.58,
      startAngle: Math.PI * 0.62,
      endAngle: Math.PI * 1.48,
      segments: 48,
    });
    const innerMesh = new THREE.Mesh(innerGeom, innerStrapMat);
    bandGroup.add(innerMesh);

    // 3. Small Side Clasp Clip (left outer edge)
    const brushedTex = createBrushedMetalTexture();
    const metalMat = new THREE.MeshStandardMaterial({
      color: '#cfd5df',
      metalness: 0.92,
      roughness: 0.24,
      bumpMap: brushedTex,
      bumpScale: 0.008,
      envMapIntensity: 1.4,
    });
    const sideClipGeom = new THREE.BoxGeometry(0.065, 0.14, 0.75);
    const sideClip = new THREE.Mesh(sideClipGeom, metalMat);
    sideClip.position.set(-1.015, 0.02, 0);
    bandGroup.add(sideClip);

    // 4. Curved Brushed Titanium Main Clasp (right/front face)
    const claspGeom = createCurvedClaspGeometry({
      rx: 0.965,
      ry: 1.285,
      arcSpan: 0.88,
      width: 0.78,
      thickness: 0.11,
    });
    const claspMesh = new THREE.Mesh(claspGeom, metalMat);
    bandGroup.add(claspMesh);

    // 5. Inner Biometric Sensor Pod & Optical PPG Lens Rings
    const sensorMat = new THREE.MeshStandardMaterial({
      color: '#111520',
      roughness: 0.35,
      metalness: 0.4,
    });
    const sensorPodGeom = new THREE.BoxGeometry(0.06, 0.52, 0.46);
    const sensorPod = new THREE.Mesh(sensorPodGeom, sensorMat);
    sensorPod.position.set(0.90, 0, 0);
    bandGroup.add(sensorPod);

    const ledMat = new THREE.MeshBasicMaterial({ color: '#38bdf8' });
    const ledRingGeom = new THREE.RingGeometry(0.032, 0.048, 24);
    const led1 = new THREE.Mesh(ledRingGeom, ledMat);
    led1.rotation.y = -Math.PI * 0.5;
    led1.position.set(0.868, 0.09, 0);
    bandGroup.add(led1);

    const led2 = new THREE.Mesh(ledRingGeom, ledMat);
    led2.rotation.y = -Math.PI * 0.5;
    led2.position.set(0.868, -0.09, 0);
    bandGroup.add(led2);

    const renderFrame = (prog) => {
      // Smoothly scrub 3D rotation & position from scrollProgress [0..1]
      // At prog = 0.5 (centered on screen), lands at the heroic 3/4 pose matching the design!
      const p = Math.max(0, Math.min(1, prog));
      const centered = p - 0.5; // -0.5 .. +0.5

      // Sweep ~210 degrees on Y across scroll, plus dynamic 3D X/Z tilt & depth arc
      bandGroup.rotation.y = -0.55 + centered * 3.6;
      bandGroup.rotation.x = 0.18 - centered * 0.65;
      bandGroup.rotation.z = 0.08 + Math.sin(centered * Math.PI) * 0.24;

      // Subtle 3D spatial translation so the object moves smoothly as a 3D object
      bandGroup.position.x = Math.sin(centered * Math.PI) * 0.28;
      bandGroup.position.y = -centered * 0.22;
      bandGroup.position.z = Math.cos(centered * Math.PI) * 0.32 - 0.15;

      renderer.render(scene, camera);
    };

    stateRef.current = {
      renderer,
      scene,
      camera,
      bandGroup,
      strapMat,
      innerStrapMat,
      renderFrame,
    };

    // Initial render at current scrollProgress
    renderFrame(progressRef.current);

    // Handle Resize cleanly
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 420;
      const h = container.clientHeight || 360;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderFrame(progressRef.current);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      strapGeom.dispose();
      innerGeom.dispose();
      sideClipGeom.dispose();
      claspGeom.dispose();
      sensorPodGeom.dispose();
      ledRingGeom.dispose();
      strapMat.dispose();
      innerStrapMat.dispose();
      metalMat.dispose();
      sensorMat.dispose();
      ledMat.dispose();
      map.dispose();
      bumpMap.dispose();
      brushedTex.dispose();
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, []);

  // Re-render exact 3D pose immediately whenever scrollProgress changes (stops immediately on scroll stop)
  useEffect(() => {
    const { renderFrame } = stateRef.current;
    if (renderFrame) {
      renderFrame(scrollProgress);
    }
  }, [scrollProgress]);

  // Update woven 3D strap texture when color swatch is clicked
  useEffect(() => {
    const { strapMat, innerStrapMat, renderFrame } = stateRef.current;
    if (!strapMat || !innerStrapMat || !renderFrame) return;

    const { map, bumpMap } = createWovenTextures(bandColor);
    const oldMap = strapMat.map;
    const oldBump = strapMat.bumpMap;

    strapMat.map = map;
    strapMat.bumpMap = bumpMap;
    strapMat.needsUpdate = true;

    innerStrapMat.map = map;
    innerStrapMat.bumpMap = bumpMap;
    innerStrapMat.needsUpdate = true;

    if (oldMap) oldMap.dispose();
    if (oldBump) oldBump.dispose();

    renderFrame(progressRef.current);
  }, [bandColor]);

  return (
    <div
      ref={mountRef}
      className="w-full h-full flex items-center justify-center"
      aria-label="Interactive 3D EURA wearable band"
    />
  );
}
