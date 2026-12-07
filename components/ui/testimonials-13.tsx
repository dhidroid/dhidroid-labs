import Link from "next/link";
import { ArrowUpRight, Quote } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { CompanyLogo } from "@/components/ui/testimonials-13-utils/logos";
import { Marquee } from "@/components/ui/testimonials-13-utils/marquee";
import { cn } from "@/lib/utils";
import styles from "./testimonials-13.module.css";

export type Testimonial = {
  id: string;
  name: string;
  role?: string;
  company?: string;
  quote: string;
  avatar?: string;
  logo?: string;
  href?: string;
  sample?: boolean;
};

type TestimonialsProps = {
  items: readonly Testimonial[];
  heading?: string;
  description?: string;
};

function TestimonialCard({ item, single }: { item: Testimonial; single: boolean }) {
  const { name, role, company, quote, avatar, logo, href, sample } = item;
  const projectHref = href && /^\/projects\/[a-z0-9-]+$/i.test(href) ? href : undefined;

  return (
    <figure
      className={cn(
        "flex min-w-0 shrink-0 flex-col overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--card)] text-[var(--ink)] shadow-sm",
        styles.card,
        single ? "w-full" : styles.carouselCard,
      )}
    >
      <figcaption className="flex items-center gap-3 px-5 pt-5 md:px-6 md:pt-6">
        <Avatar aria-hidden="true" className="border border-[var(--line)]">
          {typeof avatar === "string" && avatar.startsWith("https://") && (
            <AvatarImage className="object-cover" src={avatar} alt="" />
          )}
          <AvatarFallback className="bg-[#ebeae5] text-lg font-medium text-[var(--ink)]">
            {name.trim().charAt(0).toUpperCase()}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 grow">
          <p className="font-medium text-[var(--ink)]">{name}</p>
          {role && <p className="text-sm text-[var(--mute)]">{role}</p>}
        </div>
        {projectHref && (
          <Button asChild size="icon" variant="ghost" className="text-[var(--ink)] hover:bg-[#ebeae5]">
            <Link href={projectHref} aria-label={`View the project for ${name}`}>
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </Button>
        )}
      </figcaption>
      <div className="px-5 pb-5 md:px-6 md:pb-6">
        <Quote aria-hidden="true" className="mt-5 size-5 text-[var(--mute)]" />
        <blockquote className="mt-2 font-[var(--serif)] text-[19px] leading-snug text-[var(--ink)] md:text-[21px]">
          {quote}
        </blockquote>
        {sample && <p className="mt-3 text-xs text-[var(--mute)]">Sample testimonial</p>}
      </div>
      {(company || typeof logo === "string") && (
        <div className="testimonial-company mt-auto flex min-h-20 items-center justify-center border-t border-[var(--line)] bg-[var(--paper)] px-6 py-4">
          <CompanyLogo name={company ?? ""} src={logo} />
        </div>
      )}
    </figure>
  );
}

export default function Testimonials({
  items,
  heading = "What clients say",
  description = "First-hand feedback from project partners.",
}: TestimonialsProps) {
  if (!items.length) return null;
  const single = items.length === 1;
  const cards = items.map((item) => <TestimonialCard key={item.id} item={item} single={single} />);

  return (
    <section data-slot="testimonials" aria-labelledby="testimonials-heading" className="wrap py-14 md:py-20">
      <h2
        id="testimonials-heading"
        className="text-center font-[var(--serif)] text-4xl font-normal tracking-[-0.035em] text-[var(--ink)] md:text-[2.75rem]"
      >
        {heading}
      </h2>
      {description && (
        <p className="mx-auto mt-3 max-w-2xl text-center text-[15px] text-[var(--mute)] md:text-base">
          {description}
        </p>
      )}
      <div
        className={cn(
          "mx-auto mt-10 max-w-6xl overflow-hidden rounded-2xl border border-[var(--line)] bg-[#ebeae5] p-2 md:mt-12 md:p-3",
          !single && styles.carousel,
        )}
      >
        {single ? <div className="mx-auto max-w-3xl" role="group" aria-label="Client testimonials">{cards}</div> : <Marquee>{cards}</Marquee>}
      </div>
    </section>
  );
}
