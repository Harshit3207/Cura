import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const fragmentShader = `
  precision highp float;

  uniform sampler2D uTexture;
  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uImageSize;

  varying vec2 vUv;

  // Aspect-cover UV mapping anchored right (100%) and top-offset (18%) and mirrored horizontally
  vec2 getCoverUv(vec2 screenUv) {
    float canvasAspect = uResolution.x / max(1.0, uResolution.y);
    float imgAspect = uImageSize.x / max(1.0, uImageSize.y);

    vec2 uv = screenUv;
    if (canvasAspect < imgAspect) {
      float scale = canvasAspect / imgAspect;
      // Anchor to right side of raw image before horizontal flip (matches object-[100%_18%])
      uv.x = (1.0 - scale) + screenUv.x * scale;
    } else {
      float scale = imgAspect / canvasAspect;
      // Anchor at 18% from top (in WebGL v=1 is top)
      uv.y = (1.0 - scale) * 0.82 + screenUv.y * scale;
    }
    return uv;
  }

  // Smooth Gaussian lobe helper for soft biomechanical joint articulation
  float lobe(vec2 p, vec2 center, vec2 radii) {
    vec2 d = (p - center) / radii;
    return exp(-dot(d, d) * 1.4);
  }

  // Applies slow-motion stride kinematics + dreadlock/aura flow to mirrored runner UVs
  vec2 deformRunner(vec2 rawUv, float phase, float strideBoost) {
    // rawUv.x in [0..1] (before flip: face~0.59, hand~0.49, dreads~0.72, legs~0.65..0.90)
    // Flip horizontally so runner faces right
    float mirroredX = 1.0 - rawUv.x;
    vec2 p = vec2(mirroredX, rawUv.y);

    // Note: original image coordinates inside mirrored space:
    // orig.x = 1.0 - p.x
    // In original unflipped image:
    // - Front hand: orig.x ~ 0.49, y ~ 0.65
    // - Head / face: orig.x ~ 0.59, y ~ 0.74
    // - Dreadlocks + smoke trails: orig.x ~ 0.65..0.92, y ~ 0.60..0.92
    // - Front bent knee / thigh: orig.x ~ 0.62, y ~ 0.22
    // - Back pushing leg: orig.x ~ 0.84, y ~ 0.16
    vec2 orig = vec2(1.0 - p.x, p.y);

    // 1. Slow-motion running stride cadence (2x bounce per full L/R cycle)
    float bounce = sin(phase * 2.0) * 0.018;
    float leanAngle = sin(phase) * 0.028;

    // Rotate gently around torso pivot (orig ~ 0.66, 0.46)
    vec2 pivot = vec2(0.66, 0.46);
    vec2 rel = orig - pivot;
    float c = cos(leanAngle);
    float s = sin(leanAngle);
    vec2 rotOrig = pivot + vec2(rel.x * c - rel.y * s, rel.x * s + rel.y * c);
    rotOrig.y += bounce;

    // 2. Front arm pump (counter-phase to front leg)
    float armMask = lobe(orig, vec2(0.50, 0.64), vec2(0.12, 0.17));
    rotOrig.x += sin(phase) * 0.032 * armMask * strideBoost;
    rotOrig.y += cos(phase) * 0.026 * armMask * strideBoost;

    // 3. Back arm trailing motion
    float backArmMask = lobe(orig, vec2(0.84, 0.52), vec2(0.13, 0.15));
    rotOrig.x -= sin(phase) * 0.028 * backArmMask * strideBoost;
    rotOrig.y -= cos(phase) * 0.022 * backArmMask * strideBoost;

    // 4. Front leg drive (knee lift & pump)
    float frontLegMask = lobe(orig, vec2(0.62, 0.20), vec2(0.15, 0.21));
    rotOrig.x -= sin(phase) * 0.038 * frontLegMask * strideBoost;
    rotOrig.y += cos(phase) * 0.032 * frontLegMask * strideBoost;

    // 5. Rear leg push-off
    float backLegMask = lobe(orig, vec2(0.84, 0.15), vec2(0.15, 0.21));
    rotOrig.x += sin(phase) * 0.040 * backLegMask * strideBoost;
    rotOrig.y -= cos(phase) * 0.030 * backLegMask * strideBoost;

    // 6. Flowing dreadlocks & trailing aura wind ripple
    float dreadMask = lobe(orig, vec2(0.75, 0.76), vec2(0.19, 0.19));
    float trailMask = lobe(orig, vec2(0.80, 0.58), vec2(0.24, 0.28));
    float windWave = sin(phase * 1.6 - orig.x * 16.0 + orig.y * 8.0);
    float windWave2 = cos(phase * 1.2 - orig.x * 11.0 - orig.y * 6.0);
    rotOrig.y += (windWave * 0.018 * dreadMask + windWave2 * 0.015 * trailMask);
    rotOrig.x += windWave2 * 0.012 * (dreadMask + trailMask);

    // Clamp safely inside texture bounds
    return clamp(rotOrig, vec2(0.002), vec2(0.998));
  }

  vec3 sampleRunner(vec2 rawUv, float phase, float strideBoost) {
    vec2 uv = deformRunner(rawUv, phase, strideBoost);
    return texture2D(uTexture, uv).rgb;
  }

  void main() {
    vec2 mirroredScreen = vec2(1.0 - vUv.x, vUv.y);
    vec2 rawUv = getCoverUv(mirroredScreen);

    // Slow-motion cycle speed (~1.05 rad/sec -> ~6 sec per hypnotic slow-mo stride)
    float slowPhase = uTime * 1.05;

    // Primary slow-motion runner
    vec3 baseCol = sampleRunner(rawUv, slowPhase, 1.0);

    // Phase-lagged trailing aura echoes behind & subtle leading shimmer ahead (same person aura)
    vec2 lag1 = vec2(-0.016, 0.002);
    vec2 lag2 = vec2(-0.036, 0.005);
    vec2 lead1 = vec2(0.010, 0.001);

    vec3 echo1 = sampleRunner(rawUv + lag1, slowPhase - 0.45, 1.15);
    vec3 echo2 = sampleRunner(rawUv + lag2, slowPhase - 0.92, 1.30);
    vec3 echoLead = sampleRunner(rawUv + lead1, slowPhase + 0.22, 1.05);

    // Extract luminous highlights & edges from echoes to form the pulsing cyan-white aura
    float lum1 = smoothstep(0.24, 0.80, dot(echo1, vec3(0.299, 0.587, 0.114)));
    float lum2 = smoothstep(0.28, 0.84, dot(echo2, vec3(0.299, 0.587, 0.114)));
    float lumLead = smoothstep(0.32, 0.86, dot(echoLead, vec3(0.299, 0.587, 0.114)));

    float auraPulse = 0.76 + 0.24 * sin(slowPhase * 1.5);
    vec3 auraTint1 = vec3(0.58, 0.88, 1.0) * lum1 * 0.46 * auraPulse;
    vec3 auraTint2 = vec3(0.30, 0.70, 1.0) * lum2 * 0.30 * auraPulse;
    vec3 auraTintLead = vec3(0.75, 0.94, 1.0) * lumLead * 0.24 * auraPulse;

    // Combine base slow-motion runner + glowing cyan-white aura echoes
    vec3 col = baseCol + auraTint1 + auraTint2 + auraTintLead;
    col = min(col, vec3(1.0));

    // Smooth edge fade on left and right edges so hero backdrop blends seamlessly into navy gradient
    float edgeMask = smoothstep(0.0, 0.24, vUv.x) * smoothstep(1.0, 0.90, vUv.x);

    gl_FragColor = vec4(col * edgeMask, edgeMask * 0.98);
  }
`;

export function HeroRunnerCanvas() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let rafId = null;
    let isDisposed = false;

    const width = container.clientWidth || 1000;
    const height = container.clientHeight || 900;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.domElement.style.mixBlendMode = 'lighten';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const uniforms = {
      uTexture: { value: null },
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(width, height) },
      uImageSize: { value: new THREE.Vector2(1600, 900) },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms,
      transparent: true,
    });

    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    scene.add(quad);

    const loader = new THREE.TextureLoader();
    loader.load('/images/hero-runner-raw.jpg', (texture) => {
      if (isDisposed) {
        texture.dispose();
        return;
      }
      texture.minFilter = THREE.LinearFilter;
      texture.magFilter = THREE.LinearFilter;
      texture.wrapS = THREE.ClampToEdgeWrapping;
      texture.wrapT = THREE.ClampToEdgeWrapping;
      uniforms.uTexture.value = texture;
      if (texture.image) {
        uniforms.uImageSize.value.set(
          texture.image.width || 1600,
          texture.image.height || 900
        );
      }

      const start = performance.now();
      const tick = (now) => {
        if (isDisposed) return;
        uniforms.uTime.value = (now - start) * 0.001;
        renderer.render(scene, camera);
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    });

    const handleResize = () => {
      if (!container || isDisposed) return;
      const w = container.clientWidth || 1000;
      const h = container.clientHeight || 900;
      renderer.setSize(w, h);
      uniforms.uResolution.value.set(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      isDisposed = true;
      window.removeEventListener('resize', handleResize);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (uniforms.uTexture.value) uniforms.uTexture.value.dispose();
      quad.geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full"
      aria-hidden="true"
    />
  );
}
