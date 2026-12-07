import type { ReactNode } from "react";
import { Marquee as SharedMarquee } from "@/app/marquee";

export function Marquee({ children, speed = 35 }: { children: ReactNode; speed?: number }) {
  return (
    <SharedMarquee
      label="Selected clients"
      className="cinematic-logo-cloud-marquee"
      scrollOnOverflow
      duration={speed}
    >
      {children}
    </SharedMarquee>
  );
}
