import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { z } from "zod";

type MatchResult =
  | { ok: true; recommendations: { projectId: string; title: string; href: string; evidence: string[] }[] }
  | { ok: false; error: string };

export const findRelevantProjects = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => z.object({
    roleDescription: z.string().trim().min(8, "Please add a little more detail (at least 8 characters).")
      .max(800, "Please keep your description under 800 characters."),
  }).parse(data))
  .handler(async ({ data }): Promise<MatchResult> => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: state, error: stateError } = await supabaseAdmin
      .from("ai_gateway_access_state")
      .select("paused, reason")
      .eq("state_id", 1)
      .maybeSingle();

    if (stateError) {
      console.error("[project matcher] Unable to read the persisted AI access state.");
      return { ok: false, error: "Project recommendations are temporarily unavailable. Please try again later." };
    }
    if (state?.paused) {
      return {
        ok: false,
        error: state.reason || "Project recommendations are paused until AI access is restored.",
      };
    }

    let recommendProjects: typeof import("./project-matcher.server")["recommendProjects"];
    let ProjectMatcherError: typeof import("./project-matcher.server")["ProjectMatcherError"];
    try {
      ({ recommendProjects, ProjectMatcherError } = await import("./project-matcher.server"));
    } catch {
      return { ok: false, error: "Project recommendations are temporarily unavailable. Please try again later." };
    }
    try {
      const result = await recommendProjects(data.roleDescription, getRequest());
      return { ok: true, recommendations: result.recommendations };
    } catch (error) {
      const failure = error instanceof ProjectMatcherError
        ? error
        : new ProjectMatcherError("Project recommendations are temporarily unavailable. Please try again later.");

      if (failure.statusCode === 402 || failure.statusCode === 403) {
        const { error: saveError } = await supabaseAdmin.from("ai_gateway_access_state").upsert({
          state_id: 1,
          paused: true,
          reason: failure.safeMessage,
          updated_at: new Date().toISOString(),
        });
        if (saveError) console.error("[project matcher] Unable to persist the AI access pause.");
      }

      return { ok: false, error: failure.safeMessage };
    }
  });