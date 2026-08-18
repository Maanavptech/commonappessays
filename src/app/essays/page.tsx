"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { College } from "~/data/colleges";
import { COLLEGES } from "~/data/colleges";

type Prompt = {
  id: string;
  group: string;
  label: string;
  text: string;
  wordLimit: number;
};

type GradeResult = {
  promptAlignment: number;
  authenticVoice: number;
  specificityDetail: number;
  reflectionInsight: number;
  storytelling: number;
  structureFlow: number;
  clarityConcision: number;
  originality: number;
  grammarMechanics: number;
};

const RUBRIC_FACTORS: { key: keyof GradeResult; name: string; max: number }[] =
  [
    { key: "promptAlignment", name: "Prompt Alignment", max: 15 },
    { key: "authenticVoice", name: "Authentic Voice", max: 15 },
    { key: "specificityDetail", name: "Specificity & Detail", max: 15 },
    { key: "reflectionInsight", name: "Reflection & Insight", max: 20 },
    { key: "storytelling", name: "Storytelling", max: 10 },
    { key: "structureFlow", name: "Structure & Flow", max: 10 },
    { key: "clarityConcision", name: "Clarity & Concision", max: 5 },
    { key: "originality", name: "Originality", max: 5 },
    { key: "grammarMechanics", name: "Grammar & Mechanics", max: 5 },
  ];

const PROMPTS: Prompt[] = [
  {
    id: "ca-1",
    group: "Common App — Personal Statement",
    label: "Prompt 1 · Background or identity",
    text: "Some students have a background, identity, interest, or talent that is so meaningful they believe their application would be incomplete without it. If this sounds like you, then please share your story.",
    wordLimit: 650,
  },
  {
    id: "ca-2",
    group: "Common App — Personal Statement",
    label: "Prompt 2 · Challenge or failure",
    text: "The lessons we take from obstacles we encounter can be fundamental to our later success. Recount a time when you faced a challenge, setback, or failure. How did it affect you, and what did you learn from the experience?",
    wordLimit: 650,
  },
  {
    id: "ca-3",
    group: "Common App — Personal Statement",
    label: "Prompt 3 · Belief you questioned",
    text: "Reflect on a time when you questioned or challenged a belief or idea. What prompted your thinking? What was the outcome?",
    wordLimit: 650,
  },
  {
    id: "ca-4",
    group: "Common App — Personal Statement",
    label: "Prompt 4 · Gratitude",
    text: "Reflect on something that someone has done for you that has made you grateful and indifferent. Does gratitude have value even when it is not shown?",
    wordLimit: 650,
  },
  {
    id: "ca-5",
    group: "Common App — Personal Statement",
    label: "Prompt 5 · Problem you solved",
    text: "Describe a problem you've solved or a problem you'd like to solve. It can be an intellectual challenge, a research query, an ethical dilemma — anything that is of personal importance, no matter the scale. Explain its significance to you and what steps you took or could take to address it.",
    wordLimit: 650,
  },
  {
    id: "ca-6",
    group: "Common App — Personal Statement",
    label: "Prompt 6 · Captivating topic",
    text: "Describe a topic, idea, or concept you find so engaging that it makes you lose all track of time. Why does it captivate you? What or who do you turn to when you want to learn more?",
    wordLimit: 650,
  },
  {
    id: "ca-7",
    group: "Common App — Personal Statement",
    label: "Prompt 7 · Topic of your choice",
    text: "Share an essay on any topic of your choice. It can be one you've already written, one that responds to a different college's application prompt, or one of your own design.",
    wordLimit: 650,
  },
];

export default function EssaysPage() {
  const searchParams = useSearchParams();
  const type = searchParams.get("type");

  // Personal statement prompts
  const visiblePersonalPrompts = PROMPTS.filter(
    (p) => p.group === "Common App — Personal Statement",
  );
  const visiblePersonalGroups = [
    ...new Set(visiblePersonalPrompts.map((p) => p.group)),
  ];

  // College search state (supplemental only)
  const [selectedCollege, setSelectedCollege] = useState<College | null>(null);
  const [collegeSearch, setCollegeSearch] = useState("");
  const [collegeOpen, setCollegeOpen] = useState(false);
  const collegeDropdownRef = useRef<HTMLDivElement>(null);

  const matchingColleges = COLLEGES.filter((c) =>
    c.name.toLowerCase().includes(collegeSearch.toLowerCase()),
  );

  // Supplemental prompts from selected college
  const supplementalPrompts: Prompt[] =
    selectedCollege?.prompts.map((p) => ({
      ...p,
      group: selectedCollege.name,
    })) ?? [];

  // Active prompts and groups depending on type
  const activePrompts =
    type === "supplemental" ? supplementalPrompts : visiblePersonalPrompts;
  const activeGroups =
    type === "supplemental"
      ? [...new Set(supplementalPrompts.map((p) => p.group))]
      : visiblePersonalGroups;

  // Essay state
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Prompt | null>(null);
  const [essay, setEssay] = useState("");
  const [grading, setGrading] = useState(false);
  const [grades, setGrades] = useState<GradeResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const wordCount = essay.trim() === "" ? 0 : essay.trim().split(/\s+/).length;
  const limit = selected?.wordLimit ?? 650;
  const over = wordCount - limit;

  const totalScore = grades
    ? RUBRIC_FACTORS.reduce((sum, f) => sum + grades[f.key], 0)
    : 0;

  // biome-ignore lint/correctness/useExhaustiveDependencies: type from useSearchParams is reactive; reset state on route param change
  useEffect(() => {
    setSelected(null);
    setEssay("");
    setGrades(null);
    setError(null);
    setSelectedCollege(null);
    setCollegeSearch("");
    setCollegeOpen(false);
    setOpen(false);
  }, [type]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
      if (
        collegeDropdownRef.current &&
        !collegeDropdownRef.current.contains(e.target as Node)
      ) {
        setCollegeOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function selectCollege(college: College) {
    setSelectedCollege(college);
    setCollegeOpen(false);
    setCollegeSearch("");
    setSelected(null);
    setEssay("");
    setGrades(null);
    setError(null);
  }

  function clearCollege() {
    setSelectedCollege(null);
    setCollegeSearch("");
    setSelected(null);
    setEssay("");
    setGrades(null);
    setError(null);
  }

  function selectPrompt(prompt: Prompt) {
    setSelected(prompt);
    setEssay("");
    setGrades(null);
    setError(null);
    setOpen(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!essay.trim() || !selected) return;
    setGrading(true);
    setError(null);
    try {
      const res = await fetch("/api/grade", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ essay, prompt: selected.text }),
      });
      if (!res.ok) throw new Error("Grading failed");
      const data = (await res.json()) as GradeResult;
      setGrades(data);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setGrading(false);
    }
  }

  function handleReset() {
    setEssay("");
    setGrades(null);
    setError(null);
  }

  const isSupplemental = type === "supplemental";
  const showNoSupplements =
    isSupplemental && selectedCollege && selectedCollege.prompts.length === 0;
  const showPromptDropdown =
    !isSupplemental ||
    (selectedCollege !== null && selectedCollege.prompts.length > 0);

  const subtitle = isSupplemental
    ? selectedCollege
      ? `Showing prompts for ${selectedCollege.name}.`
      : "Search for a college to see its Common App supplemental essay prompts."
    : "Choose the prompt you're responding to, then paste your draft below.";

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <div className="mb-10">
        <p className="mb-2 text-xs font-medium uppercase tracking-widest text-muted-foreground">
          Essay Review
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          {isSupplemental
            ? "Supplemental Essays"
            : "Select a prompt to get started"}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>
      </div>

      {/* College search — supplemental only */}
      {isSupplemental && (
        <div className="relative mb-6" ref={collegeDropdownRef}>
          {selectedCollege ? (
            <div className="flex items-center justify-between rounded-md border border-border bg-background px-4 py-3">
              <span className="text-sm text-foreground">
                {selectedCollege.name}
              </span>
              <button
                type="button"
                onClick={clearCollege}
                aria-label="Clear college selection"
                className="ml-3 shrink-0 text-muted-foreground transition-colors hover:text-foreground"
              >
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          ) : (
            <>
              <input
                type="text"
                value={collegeSearch}
                onChange={(e) => {
                  setCollegeSearch(e.target.value);
                  setCollegeOpen(true);
                }}
                onFocus={() => setCollegeOpen(true)}
                placeholder="Search for a college…"
                className="w-full rounded-md border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-foreground"
              />
              {collegeOpen && (
                <div className="absolute left-0 right-0 top-full z-10 mt-1 max-h-72 overflow-y-auto rounded-md border border-border bg-background shadow-lg">
                  {matchingColleges.length > 0 ? (
                    matchingColleges.map((college) => (
                      <button
                        key={college.id}
                        type="button"
                        onClick={() => selectCollege(college)}
                        className="w-full px-4 py-2.5 text-left text-sm text-muted-foreground transition-colors hover:bg-border/30 hover:text-foreground"
                      >
                        {college.name}
                      </button>
                    ))
                  ) : (
                    <p className="px-4 py-3 text-sm text-muted-foreground">
                      College not found. Visit commonapp.org to view this
                      school's requirements.
                    </p>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* No supplemental essays message */}
      {showNoSupplements && (
        <p className="mb-8 rounded-md border border-border px-4 py-3 text-sm text-muted-foreground">
          No supplemental essays found for this college on Common App.
        </p>
      )}

      {/* Prompt selector */}
      {showPromptDropdown && (
        <div className="relative mb-8" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="flex w-full items-center justify-between rounded-md border border-border bg-background px-4 py-3 text-left text-sm transition-colors hover:bg-border/30"
          >
            <span
              className={selected ? "text-foreground" : "text-muted-foreground"}
            >
              {selected ? selected.label : "Select a prompt…"}
            </span>
            <svg
              className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>

          {open && (
            <div className="absolute left-0 right-0 top-full z-10 mt-1 max-h-80 overflow-y-auto rounded-md border border-border bg-background shadow-lg">
              {activeGroups.map((group) => (
                <div key={group}>
                  <p className="px-4 pb-1 pt-3 text-xs font-medium uppercase tracking-widest text-muted-foreground">
                    {group}
                  </p>
                  {activePrompts
                    .filter((p) => p.group === group)
                    .map((prompt) => (
                      <button
                        key={prompt.id}
                        type="button"
                        onClick={() => selectPrompt(prompt)}
                        className={`w-full px-4 py-2 text-left text-sm transition-colors hover:bg-border/30 ${
                          selected?.id === prompt.id
                            ? "text-foreground"
                            : "text-muted-foreground"
                        }`}
                      >
                        {prompt.label}
                      </button>
                    ))}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Prompt text + essay input */}
      {selected && !grading && !grades && (
        <>
          <div className="mb-6 rounded-md border border-border bg-background px-4 py-3">
            <p className="text-sm leading-relaxed text-muted-foreground">
              {selected.text}
            </p>
            <p className="mt-2 text-xs text-muted-foreground/60">
              Word limit: {selected.wordLimit}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="relative">
              <textarea
                value={essay}
                onChange={(e) => setEssay(e.target.value)}
                placeholder="Paste your essay here…"
                rows={18}
                className="w-full resize-none rounded-md border border-border bg-background px-4 py-3 text-sm leading-relaxed text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-foreground"
              />
              <span className="absolute bottom-3 right-4 text-xs text-muted-foreground">
                {wordCount} {wordCount === 1 ? "word" : "words"}
              </span>
            </div>

            {error && <p className="text-sm text-foreground/70">{error}</p>}

            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground">
                {over > 0 ? (
                  <span className="text-foreground">
                    {over} {over === 1 ? "word" : "words"} over the {limit}-word
                    limit
                  </span>
                ) : wordCount > 0 ? (
                  `${limit - wordCount} words remaining`
                ) : (
                  `Aim for up to ${limit} words`
                )}
              </p>
              <button
                type="submit"
                disabled={!essay.trim()}
                className="rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-30"
              >
                Submit for review →
              </button>
            </div>
          </form>
        </>
      )}

      {/* Loading state */}
      {grading && (
        <div className="flex flex-col items-center gap-4 py-20 text-center">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-border border-t-foreground" />
          <p className="text-sm text-muted-foreground">Grading your essay…</p>
        </div>
      )}

      {/* Grade results */}
      {grades && !grading && (
        <div className="flex flex-col gap-6">
          {/* Essay preview */}
          <div className="rounded-md border border-border bg-background px-4 py-3">
            <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground">
              {essay}
            </p>
          </div>

          {/* Grade breakdown */}
          <div className="rounded-md border border-border bg-background px-4 py-4">
            <p className="mb-5 text-xs font-medium uppercase tracking-widest text-muted-foreground">
              Grade Breakdown
            </p>

            <div className="flex flex-col gap-4">
              {RUBRIC_FACTORS.map((factor) => {
                const score = grades[factor.key];
                const pct = (score / factor.max) * 100;
                return (
                  <div key={factor.key}>
                    <div className="mb-1.5 flex items-center justify-between">
                      <span className="text-sm text-foreground">
                        {factor.name}
                      </span>
                      <span className="text-xs tabular-nums text-muted-foreground">
                        {score} / {factor.max}
                      </span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-border">
                      <div
                        className="h-full rounded-full bg-foreground"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Total */}
            <div className="mt-6 border-t border-border pt-5">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-semibold text-foreground">
                  Total Score
                </span>
                <span className="text-sm font-semibold tabular-nums text-foreground">
                  {totalScore} / 100
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-border">
                <div
                  className="h-full rounded-full bg-foreground"
                  style={{ width: `${totalScore}%` }}
                />
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="self-start text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            ← Paste a different essay
          </button>
        </div>
      )}
    </main>
  );
}
