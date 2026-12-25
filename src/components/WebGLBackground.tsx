import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useReducedMotion } from '../hooks/useReducedMotion';

const VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = position.xy * 0.5 + 0.5;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  varying vec2 vUv;

  uniform float uTime;
  uniform vec2 uResolution;
  uniform float uScroll;
  uniform vec2 uPointer;
  uniform vec2 uWake;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      v += a * vnoise(p);
      p = rot * p * 2.02 + vec2(17.1, 31.7);
      a *= 0.5;
    }
    return v;
  }

  // FIVEFOLD Palette
  const vec3 C_BLACK   = vec3(0.0274, 0.0078, 0.0118); // #070203
  const vec3 C_EMBER   = vec3(0.2275, 0.0235, 0.0196); // #3A0605
  const vec3 C_DEEP    = vec3(0.4784, 0.0392, 0.0314); // #7A0A08
  const vec3 C_RED     = vec3(0.7686, 0.0784, 0.0549); // #C4140E
  const vec3 C_HOT     = vec3(1.0000, 0.1647, 0.0706); // #FF2A12
  const vec3 C_ORANGE  = vec3(1.0000, 0.4784, 0.0000); // #FF7A00
  const vec3 C_AMBER   = vec3(1.0000, 0.7020, 0.0000); // #FFB300

  vec3 palette(float f, float heatShift, float orangeShift) {
    float x = clamp(f * 1.15 + heatShift, 0.0, 1.0);
    vec3 col = mix(C_BLACK, C_EMBER, smoothstep(0.00, 0.28, x));
    col = mix(col, C_DEEP, smoothstep(0.24, 0.50, x));
    col = mix(col, C_RED, smoothstep(0.46, 0.72, x));
    col = mix(col, C_HOT, smoothstep(0.68, 0.88, x));
    vec3 hotTop = mix(C_ORANGE, C_AMBER, orangeShift * 0.35);
    col = mix(col, hotTop, smoothstep(0.84, 1.00, x));
    return col;
  }

  void main() {
    vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
    vec2 uv = (vUv - 0.5) * aspect;
    float t = uTime;

    // Pointer wake shear
    vec2 wakeShear = uWake * 0.65 * exp(-length(vUv - uPointer) * 2.2);
    vec2 pUv = uv + wakeShear;

    // Domain-warped fbm flow field
    vec2 q = vec2(
      fbm(pUv * 1.4 + t * 0.04),
      fbm(pUv * 1.4 + vec2(5.2, 1.3) + t * 0.04)
    );
    vec2 r = vec2(
      fbm(pUv * 1.4 + q * 1.6 - t * 0.03),
      fbm(pUv * 1.4 + q * 1.6 + vec2(8.3, 2.8) - t * 0.03)
    );
    float f = fbm(pUv * 1.4 + r * 1.2);

    // Subtle chapter mood evolution as user scrolls (deep hero -> darker mid -> hot contact)
    float s = clamp(uScroll, 0.0, 1.0);
    float heatShift = -0.10 * sin(s * 3.14159) + 0.08 * smoothstep(0.75, 1.0, s);
    float orangeShift = 0.25 + 0.65 * smoothstep(0.68, 1.0, s);
    float poolIntensity = mix(1.0, 0.72, sin(s * 3.14159));

    vec3 col = palette(f, heatShift, orangeShift);

    // Darker centre band on middle sections for crystal-clear readability
    float radialDist = length((vUv - 0.5) * vec2(1.15, 1.0));
    float centerMask = smoothstep(0.0, 0.62, radialDist);
    col = mix(col, mix(C_BLACK, C_EMBER, 0.28), (1.0 - centerMask) * 0.42 * sin(s * 3.14159));

    // 3 soft light pools on slow Lissajous paths (periods 23-41 s)
    float tau = 6.28318530718;
    vec2 l0 = vec2(
      0.50 + 0.22 * sin(t * tau / 29.0 + 0.4),
      0.20 + 0.10 * cos(t * tau / 23.0 + 0.8) - s * 0.08
    );
    vec2 l1 = vec2(
      0.22 + 0.25 * sin(t * tau / 37.0 + 2.1),
      0.66 + 0.18 * sin(t * tau / 31.0 + 1.0)
    );
    vec2 l2 = vec2(
      0.78 + 0.22 * cos(t * tau / 41.0 + 0.7),
      0.58 + 0.20 * sin(t * tau / 27.0 + 3.4)
    );

    // Nearest pool bends toward pointer by up to 0.08 UV
    float d0 = length(l0 - uPointer);
    float d1 = length(l1 - uPointer);
    float d2 = length(l2 - uPointer);
    if (d0 <= d1 && d0 <= d2) {
      vec2 toPtr = uPointer - l0;
      float len = length(toPtr);
      l0 += len > 0.0001 ? normalize(toPtr) * min(len * 0.22, 0.08) : vec2(0.0);
    } else if (d1 <= d0 && d1 <= d2) {
      vec2 toPtr = uPointer - l1;
      float len = length(toPtr);
      l1 += len > 0.0001 ? normalize(toPtr) * min(len * 0.22, 0.08) : vec2(0.0);
    } else {
      vec2 toPtr = uPointer - l2;
      float len = length(toPtr);
      l2 += len > 0.0001 ? normalize(toPtr) * min(len * 0.22, 0.08) : vec2(0.0);
    }

    vec2 dv0 = (vUv - l0) * aspect;
    vec2 dv1 = (vUv - l1) * aspect;
    vec2 dv2 = (vUv - l2) * aspect;

    float g0 = exp(-dot(dv0, dv0) / (2.0 * 0.30 * 0.30));
    float g1 = exp(-dot(dv1, dv1) / (2.0 * 0.34 * 0.34));
    float g2 = exp(-dot(dv2, dv2) / (2.0 * 0.32 * 0.32));

    vec3 pools = (
      g0 * mix(C_ORANGE, C_AMBER, 0.28) * 0.50 +
      g1 * C_HOT * 0.46 +
      g2 * mix(C_RED, C_ORANGE, orangeShift * 0.55) * 0.44
    ) * poolIntensity;

    col = 1.0 - (1.0 - col) * (1.0 - clamp(pools, 0.0, 0.88));
    col = mix(C_BLACK, col, 0.92);

    // Vignette (0.5)
    float vigDist = length(vUv - 0.5) * 1.4142;
    float vig = 1.0 - 0.5 * smoothstep(0.28, 1.05, vigDist);
    col *= vig;

    // Triangular dither at 1.2 / 255.0
    float rnd1 = hash21(gl_FragCoord.xy + fract(t * 0.13) * 100.0);
    float rnd2 = hash21(gl_FragCoord.xy + 19.7 + fract(t * 0.17) * 100.0);
    float triDither = (rnd1 + rnd2 - 1.0) * (1.2 / 255.0);
    col = clamp(col + triDither, 0.0, 1.0);

    gl_FragColor = vec4(col, 1.0);
  }
`;

function canUseWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

export function WebGLBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [fallbackActive, setFallbackActive] = useState<boolean>(() => !canUseWebGL());

  useEffect(() => {
    const container = containerRef.current;
    if (!container || fallbackActive) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: false,
        powerPreference: 'high-performance',
        stencil: false,
        depth: false,
      });
    } catch {
      setFallbackActive(true);
      return;
    }

    const isPhone = () => window.innerWidth <= 767;
    const isTablet = () => window.innerWidth > 767 && window.innerWidth <= 1023;
    const getDpr = () => (isPhone() ? 0.45 : isTablet() ? 0.6 : 0.72);

    renderer.setPixelRatio(getDpr());
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      'position',
      new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3),
    );

    const uniforms = {
      uTime: { value: 2.5 },
      uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
      uScroll: { value: 0 },
      uPointer: { value: new THREE.Vector2(0.5, 0.5) },
      uWake: { value: new THREE.Vector2(0, 0) },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      depthTest: false,
      depthWrite: false,
    });

    scene.add(new THREE.Mesh(geometry, material));

    const ptrTarget = { x: 0.5, y: 0.5 };
    const ptrLead = { x: 0.5, y: 0.5 };
    const ptrBody = { x: 0.5, y: 0.5 };
    let targetScroll = 0;
    let currentScroll = 0;
    let elapsed = 2.5;
    let lastTime = performance.now();
    let rafId = 0;
    let resizeRaf = 0;

    const handleResize = () => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        const w = window.innerWidth;
        const h = Math.max(window.innerHeight, 1);
        renderer.setPixelRatio(getDpr());
        renderer.setSize(w, h, false);
        uniforms.uResolution.value.set(w, h);
        if (reducedMotion) renderer.render(scene, camera);
      });
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || isPhone()) return;
      ptrTarget.x = e.clientX / Math.max(window.innerWidth, 1);
      ptrTarget.y = 1 - e.clientY / Math.max(window.innerHeight, 1);
    };

    const handleScroll = () => {
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      targetScroll = window.scrollY / maxScroll;
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(rafId);
      setFallbackActive(true);
    };

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    handleScroll();
    renderer.render(scene, camera);

    if (!reducedMotion) {
      const tick = () => {
        rafId = requestAnimationFrame(tick);
        if (document.hidden) {
          lastTime = performance.now();
          return;
        }
        const now = performance.now();
        const dtMs = Math.max(4.2, Math.min(50, now - lastTime));
        lastTime = now;
        const dt = dtMs / 1000;
        elapsed += dt;

        const frames = dt * 60;
        const leadAlpha = 1 - Math.pow(1 - 0.105, frames);
        const bodyAlpha = 1 - Math.pow(1 - 0.043, frames);
        ptrLead.x += (ptrTarget.x - ptrLead.x) * leadAlpha;
        ptrLead.y += (ptrTarget.y - ptrLead.y) * leadAlpha;
        ptrBody.x += (ptrTarget.x - ptrBody.x) * bodyAlpha;
        ptrBody.y += (ptrTarget.y - ptrBody.y) * bodyAlpha;
        currentScroll += (targetScroll - currentScroll) * 0.06;

        uniforms.uTime.value = elapsed;
        uniforms.uScroll.value = currentScroll;
        uniforms.uPointer.value.set(ptrLead.x, ptrLead.y);
        uniforms.uWake.value.set(ptrLead.x - ptrBody.x, ptrLead.y - ptrBody.y);

        renderer.render(scene, camera);
      };
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(resizeRaf);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [fallbackActive, reducedMotion]);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div
        ref={containerRef}
        className={`absolute inset-0 ${fallbackActive ? 'webgl-fallback-bg' : ''}`}
      />
      <div className="ambient-grid absolute inset-0 opacity-45" />
      <div className="noise-overlay absolute inset-0" />
    </div>
  );
}
