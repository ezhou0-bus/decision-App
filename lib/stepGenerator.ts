export type GeneratedStep = {
  order: number;
  title: string;
  explanation: string;
};

/**
 * Task 3.1 (mock): split a goal into 5–9 executable steps.
 *
 * Hard constraints (by design of these mock steps):
 * - Step 1: ≤60s physical action
 * - Steps 2+: ≤5 minutes each
 * - Each step: emoji + verb start, plus one-line 💡 explanation
 */
export function generateSteps(goalRaw: string): GeneratedStep[] {
  const goal = goalRaw.trim() || "your goal";

  const steps: Omit<GeneratedStep, "order">[] = [
    {
      title: "🧍 Stand up and clear your desk for 30 seconds",
      explanation: "💡 A tiny physical reset breaks inertia with near-zero decisions.",
    },
    {
      title: `📝 Write one sentence: “Done means …” for ${goal}`,
      explanation: "💡 Defining “done” removes ambiguity—the biggest procrastination trigger.",
    },
    {
      title: "🔍 List 3 obvious sub-tasks (no perfection)",
      explanation: "💡 A short list reduces cognitive load without opening a rabbit hole.",
    },
    {
      title: "📦 Pick the easiest sub-task and gather only the needed materials",
      explanation: "💡 Environment design makes starting automatic and reduces friction.",
    },
    {
      title: "⏱️ Do a 5-minute first pass (ugly is allowed)",
      explanation: "💡 Timeboxing lowers stakes—progress beats planning.",
    },
    {
      title: "✅ Mark one visible win and decide the next 5-minute move",
      explanation: "💡 Closing the loop rewards action and keeps momentum without re-deciding.",
    },
  ];

  return steps.map((s, i) => ({ order: i + 1, ...s }));
}

