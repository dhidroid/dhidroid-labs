import { Dev } from "./dev";
import { Marquee } from "./marquee";
import { clients, reviews, type Client, type Review } from "./data";
import { queryPublished } from "../lib/sanity";
import Testimonials, { type Testimonial } from "@/components/ui/testimonials-13";
import { CinematicLogoCloud } from "@/components/ui/cinematic-logo-cloud";

// Sample entries (sample: true) show only in development, so no placeholder names reach production.
const live = process.env.NODE_ENV === "production";
const tech: [string, string][] = [["React", "react"], ["TypeScript", "typescript"], ["Next.js", "nextjs"], ["Node.js", "nodejs"], ["Python", "python"], ["PostgreSQL", "postgresql"], ["Docker", "docker"], ["Git", "git"], ["GitHub", "github"], ["Figma", "figma"]];

export function TechMarquee() {
  return <Marquee label="Technologies we build with">{tech.map(([t, d]) => <span className="tl" key={t}><Dev n={d} />{t}</span>)}</Marquee>;
}

export async function getSocialContent() {
  const content = await queryPublished<{ clients: Client[]; reviews: Testimonial[] }>(`{
    "clients": *[_type == "client" && defined(name)] | order(coalesce(order, 9999) asc, name asc){name, sample},
    "reviews": *[_type in ["review", "testimonial"] && defined(name) && defined(coalesce(quote, testimonial))]
      | order(_createdAt desc){
        "id": _id, name, "quote": coalesce(quote, testimonial), "role": coalesce(role, designation), company, sample,
        "avatar": coalesce(avatar.asset->url, image.asset->url, avatar), "logo": coalesce(logo.asset->url, logo),
        "href": select(defined(project->slug.current) => "/projects/" + project->slug.current)
      }
  }`);
  const resolvedReviews = content?.reviews.length ? content.reviews : reviews;
  const consistentReviews = resolvedReviews.map((review) => review.name === "Kalai Coco Products"
    ? { ...review, name: "Kamal Coco Products", quote: review.quote.replaceAll("Kalai Coco Products", "Kamal Coco Products") }
    : review);
  return {
    clients: content?.clients.length ? content.clients : clients,
    reviews: consistentReviews,
  };
}

export function Clients({ entries }: { entries: Client[] }) {
  const list = entries.filter((c) => !live || !c.sample);
  if (!list.length) return null;
  const logoClients = list.map((client) => ({ name: client.name, text: true }));
  return (
    <section className="clients">
      <CinematicLogoCloud
        clients={logoClients}
        variant="grid"
        className="py-2 md:py-4"
        eyebrow={logoClients.length === 1 ? "Selected client" : "Selected clients"}
      />
    </section>
  );
}

export function Reviews({ entries }: { entries: (Review | Testimonial)[] }) {
  const list = entries.filter((entry) => !live || !entry.sample);
  if (!list.length) return null;
  const items: Testimonial[] = list.map((entry) => ({
    id: "id" in entry ? entry.id : `${entry.name}-${entry.quote}`,
    name: entry.name,
    quote: entry.quote,
    role: "role" in entry ? entry.role : undefined,
    company: "company" in entry ? entry.company : undefined,
    avatar: "avatar" in entry ? entry.avatar : undefined,
    logo: "logo" in entry ? entry.logo : undefined,
    href: "href" in entry ? entry.href : undefined,
    sample: entry.sample,
  }));
  return (
    <Testimonials items={items} />
  );
}
