// One topic per day of the week (0 = Sunday). Edit freely.
export const TOPICS: Record<number, string> = {
  0: "Mixed live-coding task: refactor a small piece of messy React/TS code, as an interviewer would set it",
  1: "Set/Map lookup pattern: replace nested loops or .includes/.find inside .filter with a Set or Map",
  2: "TypeScript: generics, utility types, narrowing, or typing an API response",
  3: "React: state, effects, derived state, a buggy component to fix, or a custom hook",
  4: "Set/Map lookup pattern again, in a different real-world setting",
  5: "Data transformation in JS/TS: grouping, deduping, merging arrays of objects, reduce",
  6: "Async JavaScript: promises, async/await, race conditions, debouncing, fetch error handling",
};

export function topicForToday(date = new Date()): string {
  return TOPICS[date.getDay()];
}
