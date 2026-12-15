import Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";

// The shape we want back from Claude. Validating it means a bad response
// fails loudly instead of sending you a broken email.
export const Question = z.object({
  title: z.string(),
  task: z.string(), // what the interviewer says, plus starter code in markdown
  lookingFor: z.array(z.string()),
  hint: z.string(),
  solution: z.string(), // TypeScript in a markdown code block
  complexity: z.string(),
  followUp: z.string(),
});
export type Question = z.infer<typeof Question>;

const client = new Anthropic(); // reads ANTHROPIC_API_KEY from the environment

export async function generateQuestion(topic: string, recentTitles: string[]): Promise<Question> {
  const prompt = `You write practice questions for a UK frontend/full-stack engineer (React, TypeScript, Node) preparing for live technical interviews. Interviews there are usually practical refactors or small features, not algorithm puzzles.

Today's topic: ${topic}

Rules:
- Use realistic business data (orders, users, products, bookings), not abstract puzzles.
- It should take 10-20 minutes.
- Don't repeat any of these recent questions: ${recentTitles.length ? recentTitles.join("; ") : "(none yet)"}

Reply with ONLY a JSON object, no other text, with these keys:
title (short), task (markdown, include starter code), lookingFor (array of 2-3 strings, don't give the answer away), hint, solution (TypeScript in a markdown code block, brief comments), complexity (before vs after if relevant), followUp (one follow-up question an interviewer might ask).`;

  const response = await client.messages.create({
    model: "claude-sonnet-5-5",
    max_tokens: 4000,
    messages: [{ role: "user", content: prompt }],
  });

  const text = response.content
    .filter((block) => block.type === "text")
    .map((block) => block.text)
    .join("");

  // Pull out the JSON even if the model wraps it in a code fence
  const json = text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1);
  return Question.parse(JSON.parse(json));
}
