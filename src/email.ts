import { Resend } from "resend";
import type { Question } from "./generate.js";

export function formatEmail(q: Question, topic: string): { subject: string; text: string } {
  const subject = `Daily interview question – ${q.title}`;
  const text = [
    `TOPIC: ${topic}`,
    "",
    "THE TASK",
    q.task,
    "",
    "WHAT THEY'RE LOOKING FOR",
    ...q.lookingFor.map((item) => `- ${item}`),
    "",
    "----------------------------------------",
    "SPOILERS BELOW – try it first",
    ...Array(15).fill("."),
    "HINT",
    q.hint,
    "",
    "SOLUTION",
    q.solution,
    "",
    "COMPLEXITY",
    q.complexity,
    "",
    "FOLLOW-UP",
    q.followUp,
  ].join("\n");
  return { subject, text };
}

export async function sendEmail(subject: string, text: string): Promise<void> {
  const resend = new Resend(process.env.RESEND_API_KEY);
  const { error } = await resend.emails.send({
    from: process.env.EMAIL_FROM ?? "Interview Agent <onboarding@resend.dev>",
    to: process.env.EMAIL_TO!,
    subject,
    text,
  });
  if (error) throw new Error(`Email failed: ${error.message}`);
}
