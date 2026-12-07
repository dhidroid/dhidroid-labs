"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import styles from "./grid-testimonials-marquee.module.css";

export interface TestimonialItem {
  id: string;
  name: string;
  handle?: string;
  avatar?: string;
  content: string;
  highlights?: string[];
}

export interface TestimonialsMarqueeProps extends React.HTMLAttributes<HTMLDivElement> {
  firstRow?: TestimonialItem[];
  secondRow?: TestimonialItem[];
  duration?: number;
  pauseOnHover?: boolean;
}

const initials = (value: string) => value.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();

function HighlightedText({ text, highlights = [] }: { text: string; highlights?: string[] }) {
  const matches = highlights.filter(Boolean).sort((a, b) => b.length - a.length);
  if (!matches.length) return <>{text}</>;
  const regex = new RegExp(`(${matches.map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "gi");
  return <>{text.split(regex).map((part, index) => matches.some((value) => value.toLocaleLowerCase() === part.toLocaleLowerCase()) ? <strong className={styles.highlight} key={index}>{part}</strong> : part)}</>;
}

export function TestimonialCard({ item, className }: { item: TestimonialItem; className?: string }) {
  return (
    <figure className={cn(styles.card, className)}>
      <figcaption className={styles.author}>
        {item.avatar ? <img className={styles.avatar} src={item.avatar} alt="" width={42} height={42} loading="lazy" /> : <span className={styles.avatarFallback} aria-hidden="true">{initials(item.name)}</span>}
        <span className={styles.byline}><strong>{item.name}</strong>{item.handle && <span>{item.handle}</span>}</span>
      </figcaption>
      <blockquote className={styles.quote}>“<HighlightedText text={item.content} highlights={item.highlights} />”</blockquote>
    </figure>
  );
}

function MarqueeRow({ items, reverse, duration, pauseOnHover, label }: { items: TestimonialItem[]; reverse?: boolean; duration: number; pauseOnHover: boolean; label: string }) {
  if (!items.length) return null;
  const repeated = [...items, ...items];
  return (
    <div className={cn(styles.row, pauseOnHover && styles.pauseOnHover)} role="group" aria-label={label}>
      <div className={cn(styles.track, reverse && styles.reverse)} style={{ animationDuration: `${duration}s` }}>
        <div className={styles.group}>{repeated.map((item, index) => <TestimonialCard key={`${item.id}-${index}`} item={item} />)}</div>
        <div className={styles.group} aria-hidden="true">{repeated.map((item, index) => <TestimonialCard key={`copy-${item.id}-${index}`} item={item} />)}</div>
      </div>
    </div>
  );
}

export const TestimonialsMarquee = React.forwardRef<HTMLDivElement, TestimonialsMarqueeProps>(
  ({ firstRow = [], secondRow = [], duration = 42, pauseOnHover = true, className, ...props }, ref) => {
    const rows = firstRow.length + secondRow.length;
    if (!rows) return null;
    return (
      <div ref={ref} role="region" aria-label="Client testimonials" className={cn(styles.marquee, className)} {...props}>
        <MarqueeRow items={firstRow} duration={Math.max(10, duration)} pauseOnHover={pauseOnHover} label="Client testimonials, first row" />
        <MarqueeRow items={secondRow} reverse duration={Math.max(10, duration)} pauseOnHover={pauseOnHover} label="Client testimonials, second row" />
      </div>
    );
  },
);

TestimonialsMarquee.displayName = "TestimonialsMarquee";

export const Component = TestimonialsMarquee;
export default TestimonialsMarquee;
