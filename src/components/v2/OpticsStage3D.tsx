"use client";

import { useEffect, useRef } from "react";
import { tokens } from "@/lib/tokens";

type Props = {
  /** Scroll progress 0..1 from parent section to drive 360° 3D rotation. */
  progressRef?: React.MutableRefObject<number>;
};

export default function OpticsStage3D({ progressRef }: Props) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let disposed = false;
    let cleanup = () => {};

    import("three")
      .then((THREE) => {
        if (disposed || !host) return;

        const width = host.clientWidth || 620;
        const height = host.clientHeight || 440;

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(width, height);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.25;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
        camera.position.set(0, 2.2, 6.4);
        camera.lookAt(0, 0, 0);

        const ambient = new THREE.AmbientLight(tokens.colors.studioLight, 1.3);
        scene.add(ambient);

        const keyLight = new THREE.DirectionalLight(tokens.colors.studioLight, 2.6);
        keyLight.position.set(4, 7, 6);
        scene.add(keyLight);

        const rimLight = new THREE.DirectionalLight(tokens.colors.accentBright, 2.0);
        rimLight.position.set(-5, 2, -4);
        scene.add(rimLight);

        const fillLight = new THREE.PointLight(tokens.colors.accentIce, 1.5, 16);
        fillLight.position.set(0, -2, 5);
        scene.add(fillLight);

        // Tactical Multi-Beam EO / Laser Illuminator 3D Model
        const unit = new THREE.Group();
        unit.rotation.set(0.22, -0.55, 0);
        scene.add(unit);

        const bodyMat = new THREE.MeshStandardMaterial({
          color: tokens.colors.slateCard,
          metalness: 0.72,
          roughness: 0.36,
        });
        const trimMat = new THREE.MeshStandardMaterial({
          color: tokens.colors.line,
          metalness: 0.8,
          roughness: 0.25,
        });
        const silverMat = new THREE.MeshStandardMaterial({
          color: tokens.colors.studioSilverTop,
          metalness: 0.85,
          roughness: 0.18,
        });
        const glassMat = new THREE.MeshPhysicalMaterial({
          color: tokens.colors.accentIce,
          metalness: 0.05,
          roughness: 0.05,
          transmission: 0.55,
          transparent: true,
          opacity: 0.82,
          ior: 1.52,
        });
        const accentMat = new THREE.MeshStandardMaterial({
          color: tokens.colors.accentBright,
          emissive: tokens.colors.accent,
          emissiveIntensity: 0.9,
          metalness: 0.4,
          roughness: 0.2,
        });

        // Main milled chassis
        const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.72, 2.1), bodyMat);
        unit.add(chassis);

        // Top battery housing rib
        const batteryHousing = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.26, 0.58), trimMat);
        batteryHousing.position.set(-0.05, 0.44, -0.68);
        unit.add(batteryHousing);

        // Two rotary mode selector dials on top
        [-0.45, 0.35].forEach((xPos, idx) => {
          const dialBase = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.12, 32), trimMat);
          dialBase.position.set(xPos, 0.41, 0.12);
          const dialKnob = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.14, 0.42), bodyMat);
          dialKnob.position.set(xPos, 0.49, 0.12);
          dialKnob.rotation.y = idx === 0 ? 0.5 : -0.4;
          const marker = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.04, 0.14), accentMat);
          marker.position.set(xPos, 0.56, 0.12 + (idx === 0 ? -0.1 : 0.1));
          unit.add(dialBase, dialKnob, marker);
        });

        // Right-side parabolic illuminator barrel + reflector
        const illumBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.48, 0.85, 36), bodyMat);
        illumBarrel.rotation.z = Math.PI / 2;
        illumBarrel.position.set(1.22, 0.06, 0.65);
        const illumBezel = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.05, 16, 40), trimMat);
        illumBezel.rotation.y = Math.PI / 2;
        illumBezel.position.set(1.64, 0.06, 0.65);
        const reflector = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.22, 0.16, 32), silverMat);
        reflector.rotation.z = Math.PI / 2;
        reflector.position.set(1.56, 0.06, 0.65);
        const illumLens = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.04, 32), glassMat);
        illumLens.rotation.z = Math.PI / 2;
        illumLens.position.set(1.63, 0.06, 0.65);
        unit.add(illumBarrel, illumBezel, reflector, illumLens);

        // Front-left 3-aperture laser emitter turret
        const emitterBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.72, 36), trimMat);
        emitterBarrel.rotation.z = Math.PI / 2;
        emitterBarrel.position.set(1.18, -0.02, -0.45);
        unit.add(emitterBarrel);

        const apertureOffsets: [number, number][] = [
          [0.14, 0.12],
          [-0.14, 0.12],
          [0, -0.15],
        ];
        apertureOffsets.forEach(([dy, dz]) => {
          const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.06, 24), accentMat);
          lens.rotation.z = Math.PI / 2;
          lens.position.set(1.54, -0.02 + dy, -0.45 + dz);
          unit.add(lens);
        });

        // Side windage/elevation turret
        const sideTurret = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.14, 28), silverMat);
        sideTurret.rotation.x = Math.PI / 2;
        sideTurret.position.set(0.2, 0.02, 1.1);
        unit.add(sideTurret);

        // Picatinny rail clamp base
        const railClamp = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.18, 1.15), trimMat);
        railClamp.position.set(-0.15, -0.44, 0);
        unit.add(railClamp);

        host.innerHTML = "";
        host.appendChild(renderer.domElement);
        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";

        let dragging = false;
        let lastX = 0;
        let dragYaw = 0;
        let autoYaw = 0;
        let targetPitch = 0.22;

        const onDown = (e: PointerEvent) => {
          dragging = true;
          lastX = e.clientX;
        };
        const onMove = (e: PointerEvent) => {
          if (dragging) {
            dragYaw += (e.clientX - lastX) * 0.01;
            lastX = e.clientX;
            return;
          }
          const rect = host.getBoundingClientRect();
          const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
          targetPitch = 0.22 + ny * 0.25;
        };
        const onUp = () => {
          dragging = false;
        };

        host.addEventListener("pointerdown", onDown);
        window.addEventListener("pointermove", onMove, { passive: true });
        window.addEventListener("pointerup", onUp, { passive: true });

        const onResize = () => {
          if (!host) return;
          const w = host.clientWidth || 620;
          const h = host.clientHeight || 440;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        };
        window.addEventListener("resize", onResize);

        const render = () => {
          if (!dragging) autoYaw += 0.005;
          const scrollYaw = (progressRef?.current ?? 0) * Math.PI * 2;
          const targetYaw = -0.55 + autoYaw + dragYaw + scrollYaw;

          unit.rotation.y += (targetYaw - unit.rotation.y) * 0.08;
          unit.rotation.x += (targetPitch - unit.rotation.x) * 0.08;

          renderer.render(scene, camera);
          raf = requestAnimationFrame(render);
        };
        raf = requestAnimationFrame(render);

        cleanup = () => {
          cancelAnimationFrame(raf);
          host.removeEventListener("pointerdown", onDown);
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("pointerup", onUp);
          window.removeEventListener("resize", onResize);
          renderer.dispose();
        };
      })
      .catch(() => {});

    return () => {
      disposed = true;
      cleanup();
    };
  }, [progressRef]);

  return (
    <div
      ref={hostRef}
      className="relative h-[320px] w-full cursor-grab select-none active:cursor-grabbing md:h-[420px] lg:h-[460px]"
      aria-hidden="true"
    />
  );
}
