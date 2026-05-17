"use client";

import { useCallback, useTransition } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/lib/supabase/types";

interface MutationResult {
  mutate: () => void;
  isPending: boolean;
}

/**
 * Wraps a Supabase mutation with automatic client creation and page refresh.
 */
export function useSupabaseMutation(
  fn: (supabase: SupabaseClient<Database>) => Promise<void>
): MutationResult {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const mutate = useCallback(() => {
    const supabase = createClient();
    fn(supabase).then(() => {
      startTransition(() => router.refresh());
    });
  }, [fn, router, startTransition]);

  return { mutate, isPending };
}
