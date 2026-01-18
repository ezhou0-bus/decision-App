"use server";

import { createSupabaseServerClient } from "@/lib/supabaseServer";

export type CreatePlanResult =
  | { ok: true; planId: string }
  | { ok: false; error: string };

export async function createPlan(goalRaw: string): Promise<CreatePlanResult> {
  const goal = goalRaw.trim();
  if (!goal) return { ok: false, error: "Goal is required." };

  const supabase = createSupabaseServerClient();

  // Ensure we have a user (anonymous is fine for MVP).
  let { data } = await supabase.auth.getUser();
  if (!data.user) {
    const anon = await supabase.auth.signInAnonymously();
    if (anon.error) return { ok: false, error: "Anonymous sign-in is disabled." };
    data = (await supabase.auth.getUser()).data;
  }

  const user = data.user;
  if (!user) return { ok: false, error: "Not signed in." };

  const { data: plan, error } = await supabase
    .from("plans")
    .insert({ user_id: user.id, goal })
    .select("id")
    .single();

  if (error || !plan) return { ok: false, error: "Failed to create plan." };

  return { ok: true, planId: plan.id };
}

