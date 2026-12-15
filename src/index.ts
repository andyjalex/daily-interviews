import { readFile, writeFile } from "node:fs/promises";
import { topicForToday } from "./topics.js";
import { generateQuestion } from "./generate.js";
import { formatEmail, sendEmail } from "./email.js";

// The agent's "memory": titles of past questions, so it doesn't repeat itself.
// GitHub Actions commits this file back after each run.
const HISTORY_FILE = "history.json";

type HistoryEntry = { date: string; title: string };

async function main() {
  const history: HistoryEntry[] = JSON.parse(await readFile(HISTORY_FILE, "utf8"));
  const recentTitles = history.slice(-30).map((h) => h.title);

  const topic = topicForToday();
  console.log(`Topic: ${topic}`);

  const question = await generateQuestion(topic, recentTitles);
  const { subject, text } = formatEmail(question, topic);

  if (process.env.DRY_RUN === "true") {
    console.log(`\n${subject}\n\n${text}`);
    return; // don't send or save when testing
  }

  await sendEmail(subject, text);
  history.push({ date: new Date().toISOString().slice(0, 10), title: question.title });
  await writeFile(HISTORY_FILE, JSON.stringify(history, null, 2) + "\n");
  console.log(`Sent: ${subject}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
