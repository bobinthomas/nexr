"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type V2FilmProps = {
  label: string;
  poster: string;
  src: string;
  mobileSrc: string;
};

/* Full-bleed brand film. The poster is in the server HTML; the video loads only near
   the viewport, plays only while visible, and never under reduced motion. */
export default function V2Film({ label, poster, src, mobileSrc }: V2FilmProps) {
  const rootRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activeSrc, setActiveSrc] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        const video = videoRef.current;
        if (entry.isIntersecting) {
          setActiveSrc((current) => current ?? (window.innerWidth < 768 ? mobileSrc : src));
          video?.play().catch(() => {});
        } else {
          video?.pause();
        }
      },
      { rootMargin: "200px 0px" }
    );
    io.observe(root);
    return () => io.disconnect();
  }, [src, mobileSrc]);

  // iOS Safari autoplays only with the muted attribute present, which React does not write.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    video.setAttribute("muted", "");
    video.play().catch(() => {});
  }, [activeSrc]);

  return (
    <section ref={rootRef} aria-label={label} className="relative w-full overflow-hidden bg-nexr-canvas">
      <div className="relative aspect-video w-full">
        <Image src={poster} alt="" fill loading="eager" sizes="100vw" className="object-cover" />
        {activeSrc ? (
          <video
            ref={videoRef}
            src={activeSrc}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            width={1920}
            height={1080}
            aria-hidden="true"
            onPlaying={() => setReady(true)}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
              ready ? "opacity-100" : "opacity-0"
            }`}
          />
        ) : null}
      </div>
    </section>
  );
}
