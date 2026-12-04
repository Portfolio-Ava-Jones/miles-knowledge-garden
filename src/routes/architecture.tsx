import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Database,
  FileText,
  FlaskConical,
  LayoutDashboard,
  Server,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { PageHeader, Footer } from "@/components/miles/common";
import { pageHead } from "@/lib/miles/metadata";
export const Route = createFileRoute("/architecture")({
  head: () =>
    pageHead(
      "System Architecture",
      "MILES implementation status, planned retrieval-augmented generation architecture, evaluation methodology and current limitations.",
    ),
  component: Architecture,
});
function Architecture() {
  return (
    <main className="page">
      <PageHeader
        title="System Architecture"
        description="A transparent look at how MILES is built—and what comes next."
      />
      <div className="flex gap-2 mb-5">
        <span className="badge success">Implemented: interface & synthetic library</span>
        <span className="badge warning">AI pipeline: awaiting approval</span>
      </div>
      <h2 className="text-sm font-semibold">Planned grounded-answer pipeline</h2>
      <div className="architecture-flow">
        {[
          { name: "User interface", icon: LayoutDashboard, live: true },
          { name: "Server request handler", icon: Server, live: false },
          { name: "Retrieval engine", icon: Workflow, live: false },
          { name: "Knowledge database", icon: Database, live: false },
          { name: "AI model", icon: ShieldCheck, live: false },
          { name: "Grounded response", icon: FileText, live: false },
          { name: "Evaluation & feedback", icon: FlaskConical, live: false },
        ].map((n, i) => (
          <div key={n.name} className="contents">
            <div className="architecture-node">
              <n.icon className="size-5 text-primary mb-4" />
              <div className="text-xs font-semibold mb-3">{n.name}</div>
              <span className={`badge ${n.live ? "success" : "warning"}`}>
                {n.live ? "Implemented" : "Planned"}
              </span>
            </div>
            {i < 6 && <ArrowRight className="size-4 text-muted-foreground shrink-0" />}
          </div>
        ))}
      </div>
      <div className="grid md:grid-cols-2 gap-x-12 gap-y-8 mt-5">
        {[
          [
            "Technology stack",
            "Implemented",
            "React 19 and TypeScript with TanStack Start and Router. Tailwind CSS v4 defines semantic design tokens. Lucide supplies interface icons. The app is prepared for an edge-hosted deployment.",
          ],
          [
            "Knowledge & database schema",
            "Partially implemented",
            "Twelve synthetic approved documents currently ship as read-only application data. Planned database entities: documents, chunks, conversations, messages, retrieval records, feedback, evaluation cases and runs. No database is connected and no records are persisted.",
          ],
          [
            "Retrieval methodology",
            "Planned",
            "Normalize approved content, divide it into source-identifiable chunks and create embeddings using google/gemini-embedding-2 at native vector size. Retrieve by semantic similarity; exclude archived and unapproved documents. Keyword library filtering is implemented, but it is not semantic retrieval or RAG.",
          ],
          [
            "AI integration",
            "Planned",
            "Use server-side Lovable AI Gateway with the workspace-default text model openai/gpt-6-astra, subject to confirmed availability. Stream responses and validate citation identifiers against retrieved sources. Unsupported queries must receive a clear limitation, not invented policy. No model calls are active.",
          ],
          [
            "Security & responsible AI",
            "Partially implemented",
            "Current content is synthetic and rendered as escaped text. No credentials or real personnel records are present. Planned: sign-in, role-scoped administrative actions, database access policies, input validation, durable rate limiting and separation of instructions from untrusted retrieved text. No compliance certification is claimed.",
          ],
          [
            "Evaluation methodology",
            "Dataset implemented",
            "Thirty unexecuted cases cover direct retrieval, multi-document answers, ambiguity, unsupported questions, conflicting claims, outdated policies and prompt injection. Planned checks include expected-source recall, citation validity, unsupported handling and latency. Correctness requires documented human review; no automated score currently exists.",
          ],
          [
            "Current limitations",
            "Known",
            "No live AI, database, login, editing, uploading, indexing, saved chat, execution, analytics or feedback recording. Search is simple substring filtering. Separate database-saved conversations are selected but not implemented. All displayed evaluation cases remain pending.",
          ],
          [
            "Next implementation phase",
            "Awaiting approval",
            "Approve usage-billed Cloud and AI services. User profiles and separate database-saved conversations are selected. Then implement profiles, persistent documents and access controls, conversation history, source-aware retrieval, grounded streaming, feedback and evaluation execution. Verify with actual stored activity before reporting performance.",
          ],
        ].map(([title, status, text]) => (
          <section className="border-t border-border pt-6" key={title}>
            <div className="flex justify-between items-start gap-3 mb-4">
              <h2 className="text-sm font-semibold">{title}</h2>
              <span className="badge">{status}</span>
            </div>
            <p className="text-xs text-muted-foreground leading-7">{text}</p>
          </section>
        ))}
      </div>
      <Footer />
    </main>
  );
}
