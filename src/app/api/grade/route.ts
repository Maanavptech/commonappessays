import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";
import { env } from "~/env";

const GRADE_SCHEMA = {
  type: "object",
  properties: {
    promptAlignment: { type: "number" },
    authenticVoice: { type: "number" },
    specificityDetail: { type: "number" },
    reflectionInsight: { type: "number" },
    storytelling: { type: "number" },
    structureFlow: { type: "number" },
    clarityConcision: { type: "number" },
    originality: { type: "number" },
    grammarMechanics: { type: "number" },
  },
  required: [
    "promptAlignment",
    "authenticVoice",
    "specificityDetail",
    "reflectionInsight",
    "storytelling",
    "structureFlow",
    "clarityConcision",
    "originality",
    "grammarMechanics",
  ],
  additionalProperties: false,
};

export async function POST(req: Request) {
  try {
    if (!env.ANTHROPIC_API_KEY) {
      return NextResponse.json(
        {
          error:
            "Grading is not configured. Add ANTHROPIC_API_KEY to .env.local.",
        },
        { status: 503 },
      );
    }

    const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY });
    const body = (await req.json()) as { essay?: string; prompt?: string };
    const { essay, prompt } = body;

    if (!essay?.trim() || !prompt?.trim()) {
      return NextResponse.json(
        { error: "Missing essay or prompt" },
        { status: 400 },
      );
    }

    const response = await client.messages.create({
      model: "claude-opus-5",
      max_tokens: 1024,
      system:
        "You are an expert college admissions essay evaluator. Score the student essay on each rubric factor. Each score must be a whole number within the stated range. A perfect score requires truly exceptional work.",
      messages: [
        {
          role: "user",
          content: `PROMPT: ${prompt}\n\nESSAY:\n${essay}\n\nScore each factor from 0 to its maximum:\n- promptAlignment (0–15): does the essay directly address the prompt?\n- authenticVoice (0–15): does it sound genuinely like the student?\n- specificityDetail (0–15): are there vivid, concrete details and examples?\n- reflectionInsight (0–20): is there genuine self-reflection and insight?\n- storytelling (0–10): is the narrative engaging and well-paced?\n- structureFlow (0–10): is the essay well-organized with smooth transitions?\n- clarityConcision (0–5): is the writing clear and free of wordiness?\n- originality (0–5): is the perspective fresh or unexpected?\n- grammarMechanics (0–5): is grammar, punctuation, and mechanics correct?`,
        },
      ],
      output_config: {
        format: {
          type: "json_schema",
          schema: GRADE_SCHEMA,
        },
      },
    });

    const block = response.content.find((b) => b.type === "text");
    if (!block || block.type !== "text") {
      return NextResponse.json(
        { error: "No text in response" },
        { status: 500 },
      );
    }

    const grades = JSON.parse(block.text);
    return NextResponse.json(grades);
  } catch (error) {
    console.error("Grade error:", error);
    return NextResponse.json(
      { error: "Failed to grade essay" },
      { status: 500 },
    );
  }
}
