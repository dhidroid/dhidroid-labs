import { Ico } from "../icons";
import { pageMetadata } from "../../lib/seo";

export function generateMetadata() {
  return pageMetadata("/newsletter", {
    title: "Notes from the lab | Dhidroid Labs",
    description: "Practical product engineering notes and experiments from Dhidroid Labs.",
  }).then((metadata) => ({ ...metadata, robots: { index: false, follow: true } }));
}

const gets = [
  ["pen", "Practical engineering notes", "Decision frameworks and checklists you can use on your own product."],
  ["flask", "Experiments from the lab", "What we tried, what worked and what did not."],
  ["bulb", "Useful ideas", "Concrete takeaways you can apply to your product work."],
];

export default function Newsletter() {
  return (
    <main className="sub">
      <header className="sh"><h1>Notes from the lab.</h1><p>Read practical notes on product decisions, software engineering and experiments from the Dhidroid Labs build process.</p></header>
      <div className="cards">{gets.map(([i, t, b]) => <div className="c" key={t}><span className="ic"><Ico n={i} /></span><h3>{t}</h3><p>{b}</p></div>)}</div>
      <p className="cap2" style={{ marginTop: 32 }}>Browse the <a href="/blog">engineering notes and articles</a>.</p>
    </main>
  );
}
