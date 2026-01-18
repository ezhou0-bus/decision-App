"use client";

import { useState } from "react";
import { createPlan } from "@/app/actions/createPlan";

export default function GoalInput() {
  const [goal, setGoal] = useState("");
  const [status, setStatus] = useState<"idle" | "saving" | "done" | "error">(
    "idle",
  );
  const [message, setMessage] = useState<string>("");

  return (
    <form
      className="relative z-10 w-full max-w-xl space-y-2"
      onSubmit={(e) => {
        e.preventDefault();
        setStatus("saving");
        setMessage("");
        createPlan(goal)
          .then((res) => {
            if (!res.ok) {
              setStatus("error");
              setMessage(res.error);
              return;
            }
            setStatus("done");
            setMessage(`Plan created: ${res.planId}`);
          })
          .catch(() => {
            setStatus("error");
            setMessage("Unexpected error.");
          });
      }}
    >
      <label className="block text-sm font-medium text-slate-900" htmlFor="goal">
        One-sentence goal
      </label>
      <input
        id="goal"
        name="goal"
        type="text"
        value={goal}
        onChange={(e) => setGoal(e.target.value)}
        placeholder="e.g., Finish the first draft of my presentation"
        className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
      />
      <button
        type="submit"
        disabled={status === "saving"}
        className="inline-flex items-center justify-center rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-50"
      >
        Create plan
      </button>
      {message ? (
        <p
          className={
            status === "error"
              ? "text-sm text-red-700"
              : "text-sm text-emerald-700"
          }
        >
          {message}
        </p>
      ) : null}
    </form>
  );
}

