import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/lib/supabase/types";
import type { Run } from "@/types";

export interface AuthenticatedContext {
  supabase: SupabaseClient<Database>;
  userId: string;
  runId: string;
  run: Run;
}

/**
 * Authenticates the user, loads their active run, and redirects if
 * they are not logged in or haven't completed onboarding.
 */
export async function getAuthenticatedContext(): Promise<AuthenticatedContext> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("active_run_id")
    .eq("id", user.id)
    .single();

  const runId = profile?.active_run_id;
  if (!runId) redirect("/onboarding");

  const { data: run } = await supabase.from("runs").select("*").eq("id", runId).single();

  if (!run?.start_date) redirect("/onboarding");

  return { supabase, userId: user.id, runId, run: run as Run };
}
