import { Link, createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/testimonials")({ component: TestimonialsPage });

const STORIES = [
  { name: "Selamawit Tadesse", location: "Bole, Addis Ababa", amount: "ETB 250,000", quote: "Applying with my CbeBirr Plus number was straightforward and transparent from start to finish." },
  { name: "Gemechu Tolera", location: "Adama, Oromia", amount: "ETB 120,000", quote: "Having Afaan Oromoo support and clear monthly ETB calculations made planning my shop restock easy." },
  { name: "Dawit Mekonnen", location: "Bahir Dar, Amhara", amount: "ETB 500,000", quote: "The 5% flat annual rate and 18-month schedule fit my business cash flow cleanly." }
];

function TestimonialsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-2xl font-extrabold text-foreground">Customer Stories</h1>
      <p className="mt-1 text-sm text-foreground/70">How borrowers across Ethiopia use CBE LOANS CREDIT.</p>
      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {STORIES.map((s) => (
          <div key={s.name} className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <p className="text-sm leading-relaxed text-foreground/80">“{s.quote}”</p>
            <div className="mt-4 border-t border-border pt-3 text-xs">
              <p className="font-bold text-foreground">{s.name}</p>
              <p className="text-foreground/60">{s.location} · {s.amount}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-8">
        <Link to="/apply" className="inline-block rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground">
          Apply Now
        </Link>
      </div>
    </div>
  );
}