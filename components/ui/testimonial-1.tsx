"use client";

import { ArrowDown, ArrowUp, Quote } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import styles from "./testimonial-1.module.css";

export interface TestimonialStat {
  value: string;
  label: string;
  direction?: "up" | "down";
  logo?: string;
}

export interface Testimonial1Props {
  name: string;
  quote: string;
  role?: string;
  company?: string;
  avatar?: string;
  logo?: string;
  stats?: TestimonialStat[];
  className?: string;
}

const initials = (value: string) => value.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();

export default function Testimonial1({ name, quote, role, company, avatar, logo, stats = [], className }: Testimonial1Props) {
  return (
    <TooltipProvider delayDuration={250}>
      <article className={cn(styles.card, className)}>
        <div className={styles.copy}>
          <div className={styles.eyebrow}><span /> Client feedback</div>
          <Quote className={styles.quoteMark} aria-hidden="true" />
          <blockquote className={styles.quote}>{quote}</blockquote>
          <div className={styles.author}>
            <Tooltip>
              <TooltipTrigger asChild>
                <Avatar className={styles.avatar}>
                  {avatar && <AvatarImage src={avatar} alt="" />}
                  <AvatarFallback className={styles.avatarFallback}>{initials(name)}</AvatarFallback>
                </Avatar>
              </TooltipTrigger>
              <TooltipContent>
                <p>{[role, company].filter(Boolean).join(" · ") || name}</p>
              </TooltipContent>
            </Tooltip>
            <div className={styles.byline}>
              <strong>{name}</strong>
              {(role || company) && <span>{[role, company].filter(Boolean).join(" · ")}</span>}
            </div>
            {logo && <img className={styles.companyLogo} src={logo} alt={company ? `${company} logo` : "Client logo"} loading="lazy" />}
          </div>
        </div>

        {stats.length > 0 && (
          <div className={styles.stats} aria-label="Verified project outcomes">
            {stats.map((stat) => (
              <div className={styles.stat} key={`${stat.value}-${stat.label}`}>
                {stat.logo && <img src={stat.logo} alt="" loading="lazy" />}
                <div className={styles.statValue}>
                  {stat.direction === "up" ? <ArrowUp aria-hidden="true" /> : stat.direction === "down" ? <ArrowDown aria-hidden="true" /> : null}
                  <strong>{stat.value}</strong>
                </div>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        )}
      </article>
    </TooltipProvider>
  );
}
