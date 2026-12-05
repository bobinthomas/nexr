"use client";

import { useRef } from "react";
import { JointBeams, useJointBeams } from "@/components/home/WhoWeAreSection";

/** About's signature effect: the two parent beams meeting in one point. */
export default function AboutBeams() {
  const ref = useRef<HTMLDivElement>(null);
  useJointBeams(ref);
  return (
    <div ref={ref}>
      <JointBeams />
    </div>
  );
}
