import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { queryOptions } from "@tanstack/react-query";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { Database } from "@/integrations/supabase/types";
import { documentSchema, sourceSchema } from "./contracts";
import { z } from "zod";
export const listKnowledge = createServerFn({ method: "GET" }).handler(async () => {
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) throw new Error("Knowledge connection unavailable");
  const client = createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (headers.get("Authorization") === `Bearer ${key}`) headers.delete("Authorization");
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });
  const { data, error } = await client
    .from("knowledge_documents")
    .select("*")
    .eq("status", "Approved")
    .eq("synthetic", true)
    .order("title");
  if (error) throw new Error("Could not load approved knowledge");
  return data.map(d => ({...d,effectiveDate:d.effective_date,updatedAt:d.updated_at.slice(0,10)}));
});
export const knowledgeOptions = queryOptions({
  queryKey: ["knowledge"],
  queryFn: () => listKnowledge(),
  staleTime: 30000,
});
export const listManagedDocuments = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data: admin } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (!admin) throw new Error("Administrator access required");
    const { data, error } = await context.supabase
      .from("knowledge_documents")
      .select("*")
      .order("updated_at", { ascending: false });
    if (error) throw new Error("Could not load documents");
    return data;
  });
export const saveDocument = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(documentSchema)
  .handler(async ({ data, context }) => {
    const { data: admin } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (!admin) throw new Error("Administrator access required");
    const id = data.id ?? crypto.randomUUID();
    const existing = await context.supabase
      .from("knowledge_documents")
      .select("version")
      .eq("id", id)
      .maybeSingle();
    if (existing.error) throw new Error("Could not inspect document");
    const version = existing.data ? `${Number.parseInt(existing.data.version, 10) + 1}.0` : "1.0";
    const { error } = await context.supabase
      .from("knowledge_documents")
      .upsert({
        ...data,
        id,
        version,
        created_by: context.userId,
        synthetic: true,
        processing_status: "Not indexed",
        indexed_version: null,
        updated_at: new Date().toISOString(),
      });
    if (error) throw new Error("Could not save document");
    return { id };
  });
export const createThread = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase
      .from("threads")
      .insert({ user_id: context.userId })
      .select("id")
      .single();
    if (error) throw new Error("Could not create conversation");
    return data;
  });
export const listThreads = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase
      .from("threads")
      .select("*")
      .eq("user_id", context.userId)
      .order("updated_at", { ascending: false })
      .limit(100);
    if (error) throw new Error("Could not load conversations");
    return data;
  });
export const getThread = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator(z.object({ id: z.string().uuid() }))
  .handler(async ({ data, context }) => {
    const thread = await context.supabase
      .from("threads")
      .select("*")
      .eq("id", data.id)
      .eq("user_id", context.userId)
      .single();
    if (thread.error) throw new Error("Conversation unavailable");
    const messages = await context.supabase
      .from("messages")
      .select("*")
      .eq("thread_id", data.id)
      .eq("user_id", context.userId)
      .order("created_at");
    if (messages.error) throw new Error("Could not restore conversation");
    return {
      thread: thread.data,
      messages: messages.data.map((m) => ({
        id: m.id,
        role: m.role === "user" ? ("user" as const) : ("assistant" as const),
        parts: z.array(z.object({ type: z.literal("text"), text: z.string() })).parse(m.parts),
        metadata: {
          sources: z.array(sourceSchema).parse(m.sources),
          ...(m.latency_ms !== null ? { latencyMs: m.latency_ms } : {}),
          unsupported: m.unsupported,
          citationsValid: m.citations_valid === true,
        },
      })),
    };
  });
export const deleteThread = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(z.object({ id: z.string().uuid() }))
  .handler(async ({ data, context }) => {
    const { error } = await context.supabase
      .from("threads")
      .delete()
      .eq("id", data.id)
      .eq("user_id", context.userId);
    if (error) throw new Error("Could not delete conversation");
    return { ok: true };
  });
