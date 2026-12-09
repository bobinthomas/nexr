"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { tokens } from "@/lib/tokens";

gsap.registerPlugin(Draggable, ScrollTrigger);

type ProcessStage = {
  number: string;
  label: string;
  speed: number;
  turbulence: number;
  warp: number;
  accentMix: number;
};

const STAGES: ProcessStage[] = [
  { number: "01", label: "Concept", speed: 0.34, turbulence: 1.45, warp: 0.95, accentMix: 0.15 },
  { number: "02", label: "Pattern", speed: 0.48, turbulence: 1.85, warp: 1.25, accentMix: 0.38 },
  { number: "03", label: "Structure", speed: 0.56, turbulence: 2.1, warp: 1.4, accentMix: 0.55 },
  { number: "04", label: "Motion", speed: 0.72, turbulence: 2.35, warp: 1.65, accentMix: 0.78 },
  { number: "05", label: "Discovery", speed: 0.42, turbulence: 1.65, warp: 1.15, accentMix: 0.92 },
];

const VERTEX_SHADER = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec3 vWorldPos;

  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPosition = -mvPosition.xyz;
    vWorldPos = position;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform float uSpeed;
  uniform float uTurbulence;
  uniform float uWarp;
  uniform float uAccentMix;
  uniform vec3 uCobalt;
  uniform vec3 uRoyal;
  uniform vec3 uPeriwinkle;
  uniform vec3 uMilky;

  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec3 vWorldPos;

  // 3D Simplex Noise (Ashima Arts)
  vec4 permute(vec4 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);

    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);

    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;

    i = mod(i, 289.0);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));

    float n_ = 1.0 / 7.0;
    vec3 ns = n_ * D.wyz - D.xzx;

    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);

    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);

    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);

    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));

    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);

    vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
    p0 *= norm.x;
    p1 *= norm.y;
    p2 *= norm.z;
    p3 *= norm.w;

    vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
  }

  float fbm(vec3 p) {
    float value = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 4; i++) {
      value += amp * snoise(p);
      p = p * 2.04 + vec3(1.7, 9.2, 3.4);
      amp *= 0.5;
    }
    return value;
  }

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPosition);
    float t = uTime * uSpeed;

    // Domain-warped 3D fluid coordinates
    vec3 p = vWorldPos * uTurbulence;
    vec3 q = vec3(
      fbm(p + vec3(0.0, t * 0.45, t * 0.2)),
      fbm(p + vec3(4.2, -t * 0.35, 1.8)),
      fbm(p + vec3(-2.4, 3.1, t * 0.4))
    );
    vec3 r = vec3(
      fbm(p + uWarp * q + vec3(1.7, 9.2, t * 0.32)),
      fbm(p + uWarp * q + vec3(8.3, 2.8, -t * 0.28)),
      fbm(p + uWarp * q + vec3(2.9, 5.1, t * 0.24))
    );

    float fluid = fbm(p + uWarp * r);
    float ridge = smoothstep(-0.28, 0.36, fluid);
    float swirl = smoothstep(0.08, 0.42, length(q));

    // Blend deep cobalt -> royal blue -> soft periwinkle -> milky white highlights
    vec3 baseCol = mix(uCobalt, uRoyal, clamp(ridge * 1.1 + uAccentMix * 0.22, 0.0, 1.0));
    baseCol = mix(baseCol, uPeriwinkle, smoothstep(0.28, 0.78, swirl) * 0.85);
    float highlightMask = smoothstep(0.55, 0.92, ridge * 0.6 + swirl * 0.5);
    baseCol = mix(baseCol, uMilky, highlightMask * 0.9);

    // Subtle 3D specular & soft edge Fresnel glow
    vec3 lightDir = normalize(vec3(-0.55, 0.72, 0.65));
    float diffuse = max(dot(normal, lightDir), 0.0);
    vec3 halfVec = normalize(lightDir + viewDir);
    float spec = pow(max(dot(normal, halfVec), 0.0), 36.0);
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.4);

    vec3 color = baseCol * (0.82 + 0.28 * diffuse);
    color += uMilky * spec * 0.42;
    color = mix(color, mix(uPeriwinkle, uMilky, 0.65), fresnel * 0.82);

    gl_FragColor = vec4(color, 1.0);
  }
`;

export default function OrbProcessShowcase({ serifClassName }: { serifClassName?: string }) {
  const palette = tokens.orbShowcase;
  const stageCount = STAGES.length;
  const stepAngle = 360 / stageCount;

  const [activeIndex, setActiveIndex] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dragProxyRef = useRef<HTMLDivElement>(null);

  const rotationProxy = useRef({ angle: 0 });
  const shaderUniformsRef = useRef<{
    uTime: { value: number };
    uSpeed: { value: number };
    uTurbulence: { value: number };
    uWarp: { value: number };
    uAccentMix: { value: number };
  } | null>(null);

  const applyRingAngle = useCallback((angle: number) => {
    rotationProxy.current.angle = angle;
    if (ringRef.current) {
      ringRef.current.style.setProperty("--ring-rot", `${angle}deg`);
      ringRef.current.style.transform = `rotate(${angle}deg)`;
    }
  }, []);

  const rotateToStage = useCallback(
    (index: number) => {
      const normalized = ((index % stageCount) + stageCount) % stageCount;
      setActiveIndex(normalized);

      const targetMod = -normalized * stepAngle;
      const current = rotationProxy.current.angle;
      const delta = ((((targetMod - current) % 360) + 540) % 360) - 180;
      const nextAngle = current + delta;

      gsap.to(rotationProxy.current, {
        angle: nextAngle,
        duration: 0.9,
        ease: "power3.out",
        overwrite: true,
        onUpdate: () => {
          applyRingAngle(rotationProxy.current.angle);
        },
      });

      const stage = STAGES[normalized];
      const uniforms = shaderUniformsRef.current;
      if (uniforms) {
        gsap.to(uniforms.uSpeed, { value: stage.speed, duration: 0.9, ease: "power3.out" });
        gsap.to(uniforms.uTurbulence, { value: stage.turbulence, duration: 0.9, ease: "power3.out" });
        gsap.to(uniforms.uWarp, { value: stage.warp, duration: 0.9, ease: "power3.out" });
        gsap.to(uniforms.uAccentMix, { value: stage.accentMix, duration: 0.9, ease: "power3.out" });
      }
    },
    [applyRingAngle, stageCount, stepAngle]
  );

  // WebGL Three.js Fluid Shader Orb
  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const size = host.clientWidth || 260;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(size, size);
    host.innerHTML = "";
    host.appendChild(renderer.domElement);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    renderer.domElement.style.borderRadius = "9999px";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.z = 3.9;

    const initial = STAGES[0];
    const uniforms = {
      uTime: { value: 0 },
      uSpeed: { value: initial.speed },
      uTurbulence: { value: initial.turbulence },
      uWarp: { value: initial.warp },
      uAccentMix: { value: initial.accentMix },
      uCobalt: { value: new THREE.Color(palette.cobalt) },
      uRoyal: { value: new THREE.Color(palette.royalBlue) },
      uPeriwinkle: { value: new THREE.Color(palette.periwinkle) },
      uMilky: { value: new THREE.Color(palette.milkyWhite) },
    };
    shaderUniformsRef.current = uniforms;

    const geometry = new THREE.SphereGeometry(1, 96, 96);
    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
    });
    const sphere = new THREE.Mesh(geometry, material);
    scene.add(sphere);

    const handleResize = () => {
      if (!host) return;
      const nextSize = host.clientWidth || 260;
      renderer.setSize(nextSize, nextSize);
    };
    window.addEventListener("resize", handleResize);

    const clock = new THREE.Clock();
    let rafId = 0;

    const renderLoop = () => {
      const elapsed = clock.getElapsedTime();
      uniforms.uTime.value = reducedMotion ? 1.25 : elapsed;
      sphere.rotation.y = reducedMotion ? 0.2 : elapsed * 0.08;
      renderer.render(scene, camera);
      if (!reducedMotion) {
        rafId = requestAnimationFrame(renderLoop);
      }
    };
    renderLoop();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      shaderUniformsRef.current = null;
    };
  }, [palette.cobalt, palette.milkyWhite, palette.periwinkle, palette.royalBlue]);

  // GSAP Draggable on detached proxy (orb stays centered while ring rotates)
  useEffect(() => {
    const triggerEl = dragProxyRef.current;
    if (!triggerEl) return;

    const dummy = document.createElement("div");
    let startAngle = 0;

    const [draggable] = Draggable.create(dummy, {
      type: "x",
      trigger: triggerEl,
      inertia: false,
      onPress: () => {
        gsap.killTweensOf(rotationProxy.current);
        startAngle = rotationProxy.current.angle;
      },
      onDrag: function () {
        const nextAngle = startAngle + this.x * 0.5;
        applyRingAngle(nextAngle);

        const rawIdx = Math.round(-nextAngle / stepAngle);
        const normalized = ((rawIdx % stageCount) + stageCount) % stageCount;
        setActiveIndex(normalized);
      },
      onRelease: function () {
        gsap.set(dummy, { x: 0 });
        const rawIdx = Math.round(-rotationProxy.current.angle / stepAngle);
        rotateToStage(rawIdx);
      },
    });

    const ctx = gsap.context(() => {
      if (cardRef.current) {
        gsap.from(cardRef.current, {
          y: 16,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 92%",
            once: true,
          },
        });
      }
    }, containerRef);

    return () => {
      draggable.kill();
      ctx.revert();
    };
  }, [applyRingAngle, rotateToStage, stageCount, stepAngle]);

  return (
    <div
      ref={containerRef}
      style={{ backgroundColor: palette.canvas, color: palette.ink }}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden px-6 py-6 sm:px-10 sm:py-8"
    >
      {/* Top Swiss-Editorial Header */}
      <header className="flex w-full items-center justify-between">
        <div className="flex items-center gap-2.5">
          {/* Minimalist Triple-Arch SVG Logo */}
          <svg
            width="28"
            height="18"
            viewBox="0 0 28 18"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <path
              d="M2 15C2 8.925 6.925 4 13 4C19.075 4 24 8.925 24 15"
              stroke={palette.ink}
              strokeWidth="1.75"
              strokeLinecap="round"
            />
            <path
              d="M6 15C6 11.134 9.134 8 13 8C16.866 8 20 11.134 20 15"
              stroke={palette.ink}
              strokeWidth="1.75"
              strokeLinecap="round"
            />
            <path
              d="M10 15C10 13.343 11.343 12 13 12C14.657 12 16 13.343 16 15"
              stroke={palette.ink}
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          </svg>
          <span className="text-[15px] font-medium tracking-[-0.015em]" style={{ color: palette.ink }}>
            Annnimate
          </span>
        </div>

        <span className="text-[13px] font-normal tracking-[-0.01em]" style={{ color: palette.muted }}>
          GSAP component
        </span>
      </header>

      {/* Centered Component Card */}
      <main className="my-8 flex flex-1 items-center justify-center">
        <div
          ref={cardRef}
          style={{
            backgroundColor: palette.surface,
            borderRadius: "16px",
          }}
          className="relative flex w-full max-w-[660px] flex-col items-center justify-center px-6 py-14 shadow-[0_18px_50px_-24px_rgb(var(--nexr-ink-primary-rgb)/0.08)] sm:px-12 sm:py-16"
        >
          {/* Orbital Stage */}
          <div className="relative flex h-[340px] w-[340px] items-center justify-center sm:h-[430px] sm:w-[430px]">
            {/* Faint 1px Circular Track */}
            <div
              aria-hidden="true"
              style={{ borderColor: palette.track }}
              className="pointer-events-none absolute inset-[26px] rounded-full border sm:inset-[34px]"
            />

            {/* Rotating Orbital Ring with 5 Evenly Spaced Step Nodes */}
            <div
              ref={ringRef}
              className="pointer-events-none absolute inset-0"
            >
              {STAGES.map((stage, idx) => {
                const angleRad = ((idx * stepAngle - 90) * Math.PI) / 180;
                const radiusPct = 42.1;
                const left = 50 + Math.cos(angleRad) * radiusPct;
                const top = 50 + Math.sin(angleRad) * radiusPct;
                const isActive = idx === activeIndex;

                return (
                  <button
                    key={stage.number}
                    type="button"
                    onClick={() => rotateToStage(idx)}
                    style={{
                      left: `${left}%`,
                      top: `${top}%`,
                      transform: "translate(-50%, -50%) rotate(calc(var(--ring-rot, 0deg) * -1))",
                      backgroundColor: isActive ? palette.ink : palette.surface,
                      color: isActive ? palette.surface : palette.ink,
                      borderColor: isActive ? palette.ink : palette.track,
                    }}
                    className="pointer-events-auto absolute flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1 text-[11px] font-medium tracking-[0.01em] shadow-sm transition-colors duration-300 hover:opacity-90"
                  >
                    <span
                      style={{ color: isActive ? palette.periwinkle : palette.muted }}
                      className="font-mono text-[10px]"
                    >
                      {stage.number}
                    </span>
                    <span>{stage.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Interactive Fluid Shader Orb (drag to rotate ring) */}
            <div
              ref={dragProxyRef}
              role="slider"
              aria-label="Drag orb to rotate process stages"
              aria-valuemin={1}
              aria-valuemax={stageCount}
              aria-valuenow={activeIndex + 1}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") rotateToStage(activeIndex + 1);
                if (e.key === "ArrowLeft") rotateToStage(activeIndex - 1);
              }}
              className="relative z-10 h-[200px] w-[200px] cursor-grab select-none rounded-full active:cursor-grabbing sm:h-[252px] sm:w-[252px]"
              style={{
                boxShadow: "0 20px 44px -18px rgb(var(--nexr-accent-rgb) / 0.35)",
              }}
            >
              <div ref={canvasHostRef} className="h-full w-full overflow-hidden rounded-full" />
            </div>
          </div>

          {/* Subtle Active Stage Caption */}
          <div className="mt-4 flex items-center gap-2 text-[12px] tracking-[0.02em]" style={{ color: palette.muted }}>
            <span className="font-mono" style={{ color: palette.cobalt }}>
              {STAGES[activeIndex].number}
            </span>
            <span>·</span>
            <span style={{ color: palette.ink }}>{STAGES[activeIndex].label}</span>
          </div>
        </div>
      </main>

      {/* Bottom-Left Editorial Serif Display Typography */}
      <footer className="w-full pt-2">
        <div className={serifClassName}>
          <h1
            style={{ color: palette.ink }}
            className="text-[clamp(44px,6.2vw,76px)] font-normal leading-[0.95] tracking-[-0.03em]"
          >
            Orb Process
          </h1>
          <p
            style={{ color: palette.muted }}
            className="mt-1 text-[clamp(30px,4.4vw,54px)] font-normal leading-[1.02] tracking-[-0.025em]"
          >
            on annnimate.com
          </p>
        </div>
      </footer>
    </div>
  );
}
