"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Marquee } from "@/components/ui/cinematic-logo-cloud-utils/marquee";

export type LogoCloudClient = {
  name: string;
  slug?: string;
  text?: boolean;
  className?: string;
  nameClassName?: string;
  invertDark?: boolean;
};

export interface CinematicLogoCloudProps {
  clients: LogoCloudClient[];
  variant?: "grid" | "marquee" | "marquee-named";
  className?: string;
  eyebrow?: string;
  description?: string;
}

const sectionClass = "w-full bg-[var(--paper)] py-12 md:py-16";
const logoCardClass = "flex shrink-0 items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--card)] px-5 py-3 shadow-sm";

export function CinematicLogoCloud({
  clients,
  variant = "grid",
  className,
  eyebrow = "Selected product partners",
  description = "",
}: CinematicLogoCloudProps) {
  const reduceMotion = useReducedMotion();

  const renderClient = (client: LogoCloudClient, size: "lg" | "sm" = "lg") => {
    if (client.text || !client.slug) {
      return (
        <span
          className={cn(
            size === "lg"
              ? "font-[var(--serif)] text-xl font-medium tracking-tight text-[var(--ink)]"
              : "text-sm font-semibold text-[var(--ink)]",
            client.className,
          )}
        >
          {client.name}
        </span>
      );
    }

    return (
      <img
        src={`https://cdn.simpleicons.org/${client.slug}`}
        alt={client.name}
        className={cn(size === "lg" ? "h-6 w-auto" : "h-5 w-auto", client.invertDark && "dark:invert")}
        loading="lazy"
      />
    );
  };

  if (variant === "marquee") {
    return (
      <div className={cn(sectionClass, className)}>
        <p className="mb-8 text-center text-xs font-semibold uppercase tracking-[0.16em] text-[var(--mute)]">
          {eyebrow}
        </p>
        <Marquee speed={35}>
          {clients.map((brand) => (
            <div key={brand.name} className={logoCardClass}>{renderClient(brand, "sm")}</div>
          ))}
        </Marquee>
      </div>
    );
  }

  if (variant === "marquee-named") {
    return (
      <div className={cn(sectionClass, className)}>
        <p className="mb-8 text-center text-xs font-semibold uppercase tracking-[0.16em] text-[var(--mute)]">
          {eyebrow}
        </p>
        <Marquee speed={40}>
          {clients.map((brand) => (
            <div key={brand.name} className="flex shrink-0 items-center gap-2.5 rounded-xl border border-[var(--line)] bg-[var(--card)] px-4 py-2.5 shadow-sm">
              {brand.slug && (
                <img
                  src={`https://cdn.simpleicons.org/${brand.slug}`}
                  alt=""
                  className={cn("h-4 w-4 shrink-0", brand.invertDark && "dark:invert")}
                  loading="lazy"
                />
              )}
              <span className={cn("text-sm text-[var(--ink)]", brand.nameClassName)}>{brand.name}</span>
            </div>
          ))}
        </Marquee>
      </div>
    );
  }

  return (
    <div className={cn(sectionClass, className)}>
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--mute)]">{eyebrow}</p>
        {description && <p className="mt-2 font-[var(--serif)] text-lg text-[var(--ink)]">{description}</p>}
        <motion.div
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{
            visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.1 } },
            hidden: {},
          }}
          className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-6"
          role="list"
        >
          {clients.map((brand) => (
            <motion.div
              key={brand.name}
              role="listitem"
              variants={{
                hidden: { opacity: 0, y: reduceMotion ? 0 : 20, filter: reduceMotion ? "blur(0px)" : "blur(12px)" },
                visible: {
                  opacity: 1,
                  y: 0,
                  filter: "blur(0px)",
                  transition: { duration: reduceMotion ? 0 : 0.8, ease: [0.16, 1, 0.3, 1] },
                },
              }}
              className="flex min-w-25 items-center justify-center px-2 sm:min-w-30"
            >
              {renderClient(brand)}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

export default CinematicLogoCloud;
