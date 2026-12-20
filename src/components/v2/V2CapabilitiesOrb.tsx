"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { HOME_V2 } from "@/content/home-v2";
import { SITE } from "@/content/site";
import { loadGsap, useScrollMotion } from "@/lib/motion";
import { tokens } from "@/lib/tokens";
import GradientHeading from "./GradientHeading";

type GsapInstance = Awaited<ReturnType<typeof loadGsap>>["gsap"];

type StepShaderParams = {
  speed: number;
  turbulence: number;
  warp: number;
  accentMix: number;
};

const STEP_SHADER_PARAMS: StepShaderParams[] = [
  { speed: 0.18, turbulence: 0.95, warp: 0.55, accentMix: 0.15 },
  { speed: 0.21, turbulence: 1.05, warp: 0.62, accentMix: 0.28 },
  { speed: 0.24, turbulence: 1.15, warp: 0.7, accentMix: 0.42 },
  { speed: 0.27, turbulence: 1.25, warp: 0.78, accentMix: 0.54 },
  { speed: 0.3, turbulence: 1.35, warp: 0.85, accentMix: 0.65 },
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
    float ridge = smoothstep(-0.45, 0.55, fluid);
    float swirl = smoothstep(0.05, 0.55, length(q));

    // Subtle, silky NEXR blue-on-blue fluid movements
    vec3 baseCol = mix(uRoyal, uCobalt, clamp(ridge * 0.85 + uAccentMix * 0.2, 0.0, 1.0));
    baseCol = mix(baseCol, uPeriwinkle, smoothstep(0.25, 0.9, swirl) * 0.38);
    float highlightMask = smoothstep(0.6, 1.0, ridge * 0.5 + swirl * 0.45);
    baseCol = mix(baseCol, uMilky, highlightMask * 0.22);

    vec3 lightDir = normalize(vec3(-0.55, 0.72, 0.65));
    float diffuse = max(dot(normal, lightDir), 0.0);
    vec3 halfVec = normalize(lightDir + viewDir);
    float spec = pow(max(dot(normal, halfVec), 0.0), 42.0);
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.8);

    vec3 color = baseCol * (0.78 + 0.26 * diffuse);
    color += uMilky * spec * 0.24;
    color = mix(color, mix(uPeriwinkle, uMilky, 0.4), fresnel * 0.48);

    gl_FragColor = vec4(color, 1.0);
  }
`;

export default function V2CapabilitiesOrb() {
  const steps = HOME_V2.capabilities.items;
  const stageCount = steps.length;
  const stepAngle = 360 / stageCount;

  const [activeIdx, setActiveIdx] = useState(0);
  const [trailFraction, setTrailFraction] = useState(1 / stageCount);
  const activeIdxRef = useRef(0);
  const isDraggingRef = useRef(false);

  useEffect(() => {
    activeIdxRef.current = activeIdx;
  }, [activeIdx]);

  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dragProxyRef = useRef<HTMLDivElement>(null);

  const gsapRef = useRef<GsapInstance | null>(null);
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

  const morphShaderToStep = useCallback((idx: number) => {
    const stage = STEP_SHADER_PARAMS[idx] ?? STEP_SHADER_PARAMS[0];
    const uniforms = shaderUniformsRef.current;
    const gsap = gsapRef.current;
    if (uniforms && gsap) {
      gsap.to(uniforms.uSpeed, { value: stage.speed, duration: 0.9, ease: "power3.out" });
      gsap.to(uniforms.uTurbulence, { value: stage.turbulence, duration: 0.9, ease: "power3.out" });
      gsap.to(uniforms.uWarp, { value: stage.warp, duration: 0.9, ease: "power3.out" });
      gsap.to(uniforms.uAccentMix, { value: stage.accentMix, duration: 0.9, ease: "power3.out" });
    }
  }, []);

  const rotateToStage = useCallback(
    (index: number) => {
      const normalized = ((index % stageCount) + stageCount) % stageCount;
      setActiveIdx(normalized);
      setTrailFraction((normalized + 1) / stageCount);

      const targetMod = -normalized * stepAngle;
      const current = rotationProxy.current.angle;
      const delta = ((((targetMod - current) % 360) + 540) % 360) - 180;
      const nextAngle = current + delta;

      const gsap = gsapRef.current;
      if (gsap) {
        gsap.to(rotationProxy.current, {
          angle: nextAngle,
          duration: 0.9,
          ease: "power3.out",
          overwrite: true,
          onUpdate: () => {
            applyRingAngle(rotationProxy.current.angle);
          },
        });
      } else {
        applyRingAngle(nextAngle);
      }

      morphShaderToStep(normalized);
    },
    [applyRingAngle, morphShaderToStep, stageCount, stepAngle]
  );

  // ScrollTrigger-driven ring rotation, hairline trail scrub & shader morph
  useScrollMotion(
    wrapRef,
    ({ gsap: gsapInstance, pin }) => {
      gsapRef.current = gsapInstance;
      if (!wrapRef.current) return;
      const state = { p: 0 };
      gsapInstance.to(state, {
        p: 1,
        ease: "none",
        scrollTrigger: {
          trigger: wrapRef.current,
          start: pin ? "top top" : "top 70%",
          end: pin ? "bottom bottom" : "bottom 30%",
          scrub: 0.15,
          onUpdate: (self) => {
            const p = self.progress;
            const exactStep = p * (stageCount - 1);
            applyRingAngle(-exactStep * stepAngle);
            setTrailFraction((1 + exactStep) / stageCount);
            const nextIdx = Math.min(stageCount - 1, Math.round(exactStep));
            setActiveIdx(nextIdx);
            morphShaderToStep(nextIdx);
          },
        },
      });
    },
    [applyRingAngle, morphShaderToStep, stageCount, stepAngle]
  );

  // Dynamically load WebGL Three.js Fluid Shader Orb only when approaching viewport
  useEffect(() => {
    const host = canvasHostRef.current;
    const section = wrapRef.current;
    if (!host || !section) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let disposed = false;
    let visible = false;
    let rafId = 0;
    let cleanupThree: (() => void) | null = null;
    let startLoop: (() => void) | null = null;

    const initThree = () => {
      if (disposed || cleanupThree) return;
      import("three").then((THREE) => {
        if (disposed || cleanupThree) return;
        const size = host.clientWidth || 252;

        let renderer: InstanceType<typeof THREE.WebGLRenderer>;
        try {
          renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
        } catch {
          return;
        }
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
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

        const initial = STEP_SHADER_PARAMS[0];
        const uniforms = {
          uTime: { value: 0 },
          uSpeed: { value: initial.speed },
          uTurbulence: { value: initial.turbulence },
          uWarp: { value: initial.warp },
          uAccentMix: { value: initial.accentMix },
          uCobalt: { value: new THREE.Color(tokens.colors.gradEnd) },
          uRoyal: { value: new THREE.Color(tokens.colors.accent) },
          uPeriwinkle: { value: new THREE.Color(tokens.colors.accentBright) },
          uMilky: { value: new THREE.Color(tokens.colors.accentIce) },
        };
        shaderUniformsRef.current = uniforms;

        const geometry = new THREE.SphereGeometry(1, 48, 48);
        const material = new THREE.ShaderMaterial({
          vertexShader: VERTEX_SHADER,
          fragmentShader: FRAGMENT_SHADER,
          uniforms,
        });
        const sphere = new THREE.Mesh(geometry, material);
        scene.add(sphere);

        const handleResize = () => {
          const nextSize = host.clientWidth || 252;
          renderer.setSize(nextSize, nextSize);
        };
        window.addEventListener("resize", handleResize);

        const clock = new THREE.Clock();
        const renderOnce = () => {
          const elapsed = clock.getElapsedTime();
          uniforms.uTime.value = reducedMotion ? 1.25 : elapsed;
          sphere.rotation.y = reducedMotion ? 0.2 : elapsed * 0.04;
          renderer.render(scene, camera);
        };

        const renderLoop = () => {
          if (disposed || !visible) {
            rafId = 0;
            return;
          }
          renderOnce();
          if (!reducedMotion) {
            rafId = requestAnimationFrame(renderLoop);
          }
        };

        startLoop = () => {
          if (!rafId && !disposed) {
            renderLoop();
          }
        };

        renderOnce();
        if (visible && !reducedMotion) startLoop();

        cleanupThree = () => {
          cancelAnimationFrame(rafId);
          rafId = 0;
          window.removeEventListener("resize", handleResize);
          geometry.dispose();
          material.dispose();
          renderer.dispose();
          shaderUniformsRef.current = null;
        };
      });
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) {
          if (!cleanupThree) initThree();
          else startLoop?.();
        } else if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { rootMargin: "400px" }
    );
    io.observe(section);

    return () => {
      disposed = true;
      io.disconnect();
      cleanupThree?.();
    };
  }, []);

  // Dynamically load GSAP Draggable when approaching viewport
  useEffect(() => {
    const triggerEl = dragProxyRef.current;
    const section = wrapRef.current;
    if (!triggerEl || !section) return;

    let disposed = false;
    let visible = false;
    let initialized = false;
    let cleanupDrag: (() => void) | null = null;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const initDrag = () => {
      if (disposed || initialized) return;
      initialized = true;
      Promise.all([loadGsap(), import("gsap/Draggable")]).then(([{ gsap }, { Draggable }]) => {
        if (disposed) return;
        gsapRef.current = gsap;
        gsap.registerPlugin(Draggable);

        const dummy = document.createElement("div");
        let startAngle = 0;

        const [draggable] = Draggable.create(dummy, {
          type: "x",
          trigger: triggerEl,
          inertia: false,
          onPress: () => {
            isDraggingRef.current = true;
            gsap.killTweensOf(rotationProxy.current);
            startAngle = rotationProxy.current.angle;
          },
          onDrag: function () {
            const nextAngle = startAngle + this.x * 0.5;
            applyRingAngle(nextAngle);

            const rawIdx = Math.round(-nextAngle / stepAngle);
            const normalized = ((rawIdx % stageCount) + stageCount) % stageCount;
            setActiveIdx(normalized);
            setTrailFraction((normalized + 1) / stageCount);
          },
          onRelease: function () {
            isDraggingRef.current = false;
            gsap.set(dummy, { x: 0 });
            const rawIdx = Math.round(-rotationProxy.current.angle / stepAngle);
            rotateToStage(rawIdx);
          },
        });

        const autoTimer = reducedMotion
          ? null
          : window.setInterval(() => {
              if (visible && !isDraggingRef.current) {
                rotateToStage((activeIdxRef.current + 1) % stageCount);
              }
            }, 3200);

        cleanupDrag = () => {
          if (autoTimer !== null) window.clearInterval(autoTimer);
          draggable.kill();
        };
      });
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) initDrag();
      },
      { rootMargin: "400px" }
    );
    io.observe(section);

    return () => {
      disposed = true;
      io.disconnect();
      cleanupDrag?.();
    };
  }, [applyRingAngle, rotateToStage, stageCount, stepAngle]);

  const activeStep = steps[activeIdx] ?? steps[0];
  const radius = 165;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - trailFraction);

  return (
    <section className="border-t border-nexr-hairline bg-nexr-slate-dark text-nexr-text">
      <div ref={wrapRef} data-pin-wrap style={{ "--pin-length": "130svh" } as React.CSSProperties}>
        <div
          data-pin-stage
          className="mx-auto flex max-w-page flex-col justify-center px-inset pb-20 pt-28 lg:pb-24 lg:pt-28 pin:pt-24 pin:pb-12"
        >
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left column: Heading + Active Step Detail */}
            <div className="lg:col-span-5">
              <GradientHeading
                as="h2"
                tone="dark"
                text={HOME_V2.capabilities.headline}
                className="max-w-[16ch] text-[clamp(36px,4.1vw,58px)] font-semibold leading-[1.02] tracking-[-0.03em]"
              />
              <p className="type-body mt-5 max-w-[30rem] text-nexr-text-2">{HOME_V2.capabilities.intro}</p>

              <div className="mt-8 rounded-[14px] border border-nexr-hairline bg-nexr-slate-card p-6 transition-all duration-300">
                <p className="font-mono text-xs text-nexr-accent-bright">{activeStep.number}</p>
                <h3 className="type-h3 mt-2 text-nexr-text">{activeStep.title}</h3>
                <p className="type-small mt-2 text-nexr-text-2">{activeStep.body}</p>
              </div>

              <div className="mt-6">
                <Link
                  href={HOME_V2.capabilities.cta.href}
                  className="type-small inline-flex items-center gap-2 rounded-full bg-nexr-accent-bright px-6 py-3 font-semibold text-nexr-ink transition-transform duration-300 ease-nexr hover:-translate-y-0.5"
                >
                  {HOME_V2.capabilities.cta.label} →
                </Link>
              </div>
            </div>

            {/* Right column: Orbital Ring + Hairline Trail + Fluid Shader Orb with NEXR Logo */}
            <div className="flex flex-col items-center justify-center lg:col-span-7">
              <div className="relative flex h-[360px] w-[360px] items-center justify-center sm:h-[430px] sm:w-[430px]">
                {/* SVG Hairline Trail */}
                <svg
                  viewBox="0 0 380 380"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
                >
                  <circle
                    cx="190"
                    cy="190"
                    r={radius}
                    fill="none"
                    stroke="var(--nexr-hairline)"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="190"
                    cy="190"
                    r={radius}
                    fill="none"
                    stroke="var(--nexr-accent-bright)"
                    strokeWidth="2"
                    strokeDasharray={circumference}
                    strokeDashoffset={dashOffset}
                    strokeLinecap="round"
                    className="transition-[stroke-dashoffset] duration-500 ease-nexr"
                  />
                </svg>

                {/* Rotating Orbital Ring (GSAP power3.out & ScrollTrigger) */}
                <div ref={ringRef} className="pointer-events-none absolute inset-0">
                  {steps.map((step, idx) => {
                    const angleRad = ((idx * stepAngle - 90) * Math.PI) / 180;
                    const pctX = 50 + Math.cos(angleRad) * 43.4;
                    const pctY = 50 + Math.sin(angleRad) * 43.4;
                    const isActive = idx === activeIdx;

                    return (
                      <button
                        key={step.number}
                        type="button"
                        onClick={() => rotateToStage(idx)}
                        style={{
                          left: `${pctX}%`,
                          top: `${pctY}%`,
                          transform: "translate(-50%, -50%) rotate(calc(var(--ring-rot, 0deg) * -1))",
                        }}
                        className={`pointer-events-auto absolute whitespace-nowrap rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-medium transition-colors duration-300 ${
                          isActive
                            ? "border-nexr-accent-bright bg-nexr-accent-bright text-nexr-ink shadow-lg"
                            : "border-nexr-hairline bg-nexr-slate-card/90 text-nexr-text-2 hover:border-nexr-accent-bright hover:text-nexr-text"
                        }`}
                      >
                        {step.number} · {step.title.replace(/[,.:]/g, "").split(" ")[0]}
                      </button>
                    );
                  })}
                </div>

                {/* Interactive Fluid Shader Orb (drag to rotate ring) with centered NEXR Logo */}
                <div
                  ref={dragProxyRef}
                  role="slider"
                  aria-label="Drag orb to rotate process stages"
                  aria-valuemin={1}
                  aria-valuemax={stageCount}
                  aria-valuenow={activeIdx + 1}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowRight") rotateToStage(activeIdx + 1);
                    if (e.key === "ArrowLeft") rotateToStage(activeIdx - 1);
                  }}
                  style={{
                    boxShadow: "0 20px 44px -18px rgb(var(--nexr-accent-bright-rgb) / 0.35)",
                  }}
                  className="relative z-10 h-[200px] w-[200px] cursor-grab select-none rounded-full active:cursor-grabbing sm:h-[252px] sm:w-[252px]"
                >
                  <div ref={canvasHostRef} className="h-full w-full overflow-hidden rounded-full" />
                  <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    <Image
                      src="/images/v2/nexr-logo.webp"
                      alt={SITE.name}
                      width={116}
                      height={36}
                      className="h-6 w-auto object-contain brightness-0 invert drop-shadow-[0_2px_12px_rgb(var(--nexr-canvas-rgb)/0.85)]"
                    />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
