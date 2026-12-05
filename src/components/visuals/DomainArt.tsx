import type { DomainSlug } from "@/content/types";
import { tokens } from "@/lib/tokens";

const LINE = tokens.colors.textSecondary;
const BLUE = tokens.colors.accentBright;
const FAINT = tokens.colors.lineFaint;

/** Paths marked data-draw can be drawn in with stroke-dashoffset (pathLength is 1). */
const d = { pathLength: 1, "data-draw": "" } as const;

function WeaponMountedEO() {
  return (
    <>
      {/* rail */}
      <path {...d} d="M60 196 H330 M70 196 v10 M100 196 v10 M130 196 v10 M160 196 v10 M190 196 v10 M220 196 v10 M250 196 v10 M280 196 v10 M310 196 v10" stroke={FAINT} />
      {/* mounts */}
      <path {...d} d="M130 196 v-22 h28 v22 M240 196 v-22 h28 v22" stroke={LINE} />
      {/* body tube */}
      <path {...d} d="M96 150 H286 V174 H96 Z" stroke={LINE} />
      {/* objective bell */}
      <path {...d} d="M286 150 L320 136 V188 L286 174" stroke={LINE} />
      {/* eyepiece */}
      <path {...d} d="M96 152 L70 146 V178 L96 172" stroke={LINE} />
      {/* turret */}
      <path {...d} d="M180 150 V136 H206 V150" stroke={LINE} />
      {/* reticle inset */}
      <circle {...d} cx="320" cy="76" r="40" stroke={LINE} />
      <path {...d} d="M280 76 H306 M334 76 H360 M320 36 V62 M320 90 V116" stroke={LINE} />
      <path d="M320 104 v12" stroke={FAINT} />
      <circle cx="320" cy="76" r="3" fill={BLUE} stroke="none" />
      <path d="M320 116 L304 150" stroke={FAINT} strokeDasharray="3 4" />
    </>
  );
}

function NightVision() {
  const stars = [
    [62, 52],
    [118, 34],
    [196, 64],
    [258, 28],
    [330, 58],
    [356, 98],
  ];
  return (
    <>
      {stars.map(([x, y], i) => (
        <path key={i} d={`M${x - 4} ${y} H${x + 4} M${x} ${y - 4} V${y + 4}`} stroke={i === 3 ? BLUE : FAINT} />
      ))}
      {/* horizon and hills */}
      <path {...d} d="M20 176 C80 160 120 168 170 172 C220 176 260 150 310 156 C340 160 360 168 380 166" stroke={FAINT} />
      <path {...d} d="M20 190 H380" stroke={LINE} />
      {/* binocular outline */}
      <circle {...d} cx="156" cy="238" r="36" stroke={LINE} />
      <circle {...d} cx="244" cy="238" r="36" stroke={LINE} />
      <circle cx="156" cy="238" r="22" stroke={FAINT} />
      <circle cx="244" cy="238" r="22" stroke={BLUE} />
      <path {...d} d="M188 226 H212 M188 250 H212" stroke={LINE} />
      <path d="M232 228 a14 14 0 0 1 10 -6" stroke={BLUE} />
    </>
  );
}

function LaserSystems() {
  return (
    <>
      {/* rangefinder housing */}
      <path {...d} d="M40 120 H130 V180 H40 Z" stroke={LINE} />
      <circle {...d} cx="110" cy="138" r="10" stroke={LINE} />
      <circle {...d} cx="110" cy="164" r="7" stroke={LINE} />
      <path {...d} d="M56 136 H86 M56 150 H80" stroke={FAINT} />
      {/* beam */}
      <path d="M120 138 H340" stroke={BLUE} strokeDasharray="8 6" />
      {/* distance ticks */}
      <path {...d} d="M140 206 H340 M140 200 v12 M190 202 v8 M240 200 v12 M290 202 v8 M340 200 v12" stroke={FAINT} />
      {/* target marker */}
      <circle {...d} cx="350" cy="138" r="16" stroke={LINE} />
      <path {...d} d="M350 114 V124 M350 152 V162 M326 138 H336 M364 138 H374" stroke={LINE} />
      <circle cx="350" cy="138" r="3" fill={BLUE} stroke="none" />
    </>
  );
}

function Surveillance() {
  return (
    <>
      {/* scanning arcs */}
      <path d="M200 96 L330 40 A142 142 0 0 1 330 152 Z" fill={BLUE} fillOpacity="0.08" stroke="none" />
      <path {...d} d="M262 69 A68 68 0 0 1 262 123" stroke={BLUE} />
      <path {...d} d="M296 54 A104 104 0 0 1 296 138" stroke={BLUE} strokeOpacity="0.6" />
      <path {...d} d="M330 40 A142 142 0 0 1 330 152" stroke={BLUE} strokeOpacity="0.35" />
      {/* camera head */}
      <path {...d} d="M168 82 H222 V110 H168 Z" stroke={LINE} />
      <path {...d} d="M222 88 L234 84 V108 L222 104" stroke={LINE} />
      <path {...d} d="M186 110 V124 H204 V110" stroke={LINE} />
      {/* mast */}
      <path {...d} d="M195 124 V246" stroke={LINE} />
      <path {...d} d="M195 150 H206 M195 180 H206 M195 210 H206" stroke={FAINT} />
      {/* tripod base */}
      <path {...d} d="M195 246 L150 280 M195 246 L240 280 M195 246 V284" stroke={LINE} />
      <path {...d} d="M120 284 H280" stroke={FAINT} />
    </>
  );
}

function AirbornePayloads() {
  return (
    <>
      {/* rotors */}
      <path {...d} d="M56 70 H136 M264 70 H344" stroke={LINE} />
      <path {...d} d="M96 70 V84 M304 70 V84" stroke={LINE} />
      {/* arms and fuselage */}
      <path {...d} d="M96 84 L162 112 M304 84 L238 112" stroke={LINE} />
      <path {...d} d="M162 104 H238 L228 136 H172 Z" stroke={LINE} />
      {/* gimbal yoke */}
      <path {...d} d="M200 136 V150 M174 150 H226 M174 150 V196 M226 150 V196" stroke={LINE} />
      {/* gimbal ball */}
      <circle {...d} cx="200" cy="196" r="34" stroke={LINE} />
      <path {...d} d="M166 196 H234" stroke={FAINT} />
      <circle cx="200" cy="200" r="13" stroke={BLUE} />
      <circle cx="200" cy="200" r="4" fill={BLUE} stroke="none" />
      {/* line of sight */}
      <path d="M200 234 L178 290 M200 234 L222 290" stroke={FAINT} strokeDasharray="4 6" />
    </>
  );
}

const ART: Record<DomainSlug, () => React.ReactElement> = {
  "weapon-mounted-eo": WeaponMountedEO,
  "night-vision": NightVision,
  "laser-systems": LaserSystems,
  surveillance: Surveillance,
  "airborne-payloads": AirbornePayloads,
};

export default function DomainArt({ slug, className = "" }: { slug: DomainSlug; className?: string }) {
  const Art = ART[slug];
  return (
    <svg
      viewBox="0 0 400 300"
      aria-hidden="true"
      focusable="false"
      fill="none"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      data-domain-art={slug}
    >
      <Art />
    </svg>
  );
}
