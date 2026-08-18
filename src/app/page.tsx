import Link from "next/link";

const features = [
  {
    title: "Personal Statement",
    description:
      "Refine your 650-word story. Get feedback on structure, voice, and clarity.",
  },
  {
    title: "Supplemental Essays",
    description:
      "Tackle school-specific prompts with targeted guidance for each question.",
  },
  {
    title: "Revision History",
    description:
      "Track every draft. See how your writing evolves from first pass to final.",
  },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-24">
      <div className="max-w-2xl">
        <p className="mb-4 text-xs font-medium uppercase tracking-widest text-muted-foreground">
          College Application Essays
        </p>
        <h1 className="mb-6 text-4xl font-semibold tracking-tight text-foreground">
          Write essays that sound like you.
        </h1>
        <p className="mb-10 text-lg leading-relaxed text-muted-foreground">
          commonappessays helps you revise your personal statement and
          supplemental essays — one prompt at a time, without the noise.
        </p>
        <div className="flex items-center gap-3">
          <Link
            href="/essays?type=personal"
            className="rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-80"
          >
            Personal Statement
          </Link>
          <Link
            href="/essays?type=supplemental"
            className="rounded-md border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-border/30"
          >
            Supplemental Essays
          </Link>
        </div>
      </div>

      <div className="mt-24 grid gap-px border border-border bg-border sm:grid-cols-3">
        {features.map((f) => (
          <div key={f.title} className="bg-background p-6">
            <h3 className="mb-2 text-sm font-semibold text-foreground">
              {f.title}
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {f.description}
            </p>
          </div>
        ))}
      </div>
    </main>
  );
}
