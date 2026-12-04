import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { z } from "zod";
import { evaluationCases } from "./evaluations";
export const reindexDocument = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(z.object({ id: z.string().max(100) }))
  .handler(async ({ data, context }) => {
    const { assertAdmin, indexDocument, safeAIError } = await import("./rag.server");
    await assertAdmin(context.supabase, context.userId);
    try {
      return await indexDocument(context.supabase, data.id);
    } catch (error) {
      throw new Error(safeAIError(error));
    }
  });
export const runEvaluation = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(z.object({ id: z.string() }))
  .handler(async ({ data, context }) => {
    const { assertAdmin, groundedAnswer, safeAIError } = await import("./rag.server");
    await assertAdmin(context.supabase, context.userId);
    const test = evaluationCases.find((c) => c.id === data.id);
    if (!test) throw new Error("Unknown evaluation case");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const reservation = await supabaseAdmin.rpc("reserve_miles_request", {
      _user: context.userId,
      _question: test.question,
      _key: crypto.randomUUID(),
    });
    if (reservation.error) throw new Error(reservation.error.message);
    const row = await supabaseAdmin
      .from("evaluation_results")
      .insert({
        case_id: test.id,
        user_id: context.userId,
        question: test.question,
        expected_sources: test.sources,
      })
      .select("id")
      .single();
    if (row.error) throw new Error("Could not record evaluation");
    try {
      const result = await groundedAnswer(
        context.supabase,
        test.question,
        () => {},
        () => {},
      );
      const ids = [...new Set(result.sources.map((s) => s.documentId))];
      const saved = await supabaseAdmin
        .from("evaluation_results")
        .update({
          answer: result.text,
          retrieved_sources: ids,
          source_recall: test.sources.every((s) => ids.includes(s)),
          citations_valid: result.citationsValid,
          unsupported_handled: test.kind !== "Unsupported" || result.unsupported,
          latency_ms: result.latencyMs,
          status: "completed",
        })
        .eq("id", row.data.id);
      if (saved.error) throw new Error("Could not save evaluation result");
      await supabaseAdmin
        .from("ai_requests")
        .update({
          status: "completed",
          latency_ms: result.latencyMs,
          retrieved_sources: result.sources,
        })
        .eq("id", reservation.data);
      return { id: row.data.id };
    } catch (error) {
      const message = safeAIError(error);
      await supabaseAdmin
        .from("evaluation_results")
        .update({ status: "failed", error: message })
        .eq("id", row.data.id);
      await supabaseAdmin
        .from("ai_requests")
        .update({ status: "failed", error_code: message })
        .eq("id", reservation.data);
      throw new Error(message);
    }
  });
