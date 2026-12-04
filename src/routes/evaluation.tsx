import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronDown, ChevronUp, FlaskConical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader, Footer } from "@/components/miles/common";
import { evaluationCases } from "@/lib/miles/evaluations";
import { documents } from "@/lib/miles/knowledge";
import { pageHead } from "@/lib/miles/metadata";
export const Route = createFileRoute("/evaluation")({
  head: () =>
    pageHead(
      "AI Evaluation Laboratory",
      "Review thirty pending test cases for retrieval, citations, unsupported answers and prompt injection. No fabricated evaluation scores.",
    ),
  component: Evaluation,
});
function Evaluation() {
  const [kind, setKind] = useState("All cases");
  const [open, setOpen] = useState<string | null>(null);
  const results = evaluationCases.filter((c) => kind === "All cases" || c.kind === kind);
  return (
    <main className="page">
      <PageHeader
        title="AI Evaluation Laboratory"
        description="Trust is earned. Measure the answers, not the promises."
      >
        <span className="badge indigo">
          <FlaskConical className="size-3" />
          30 test cases
        </span>
      </PageHeader>
      <div className="metric-grid">
        {[
          ["Dataset size", "30", "Synthetic evaluation questions"],
          ["Executed", "0", "All cases are pending"],
          ["Pass rate", "—", "No executed evaluations"],
          ["Citation validity", "—", "No generated citations"],
        ].map(([label, value, note]) => (
          <div className="panel metric" key={label}>
            <p className="metric-label">{label}</p>
            <p className="metric-value">{value}</p>
            <p className="metric-foot">{note}</p>
          </div>
        ))}
      </div>
      <div className="bg-warning-soft text-warning p-4 rounded-md border border-border text-xs leading-6 mb-6">
        Evaluation execution requires live AI and database configuration. No cases have been run.
        Answer correctness will require human review; expected sources and citation validity will be
        checked separately.
      </div>
      <div className="flex justify-between flex-wrap gap-4 items-center mb-5">
        <h2 className="font-semibold">Evaluation dataset</h2>
        <select
          value={kind}
          onChange={(e) => setKind(e.target.value)}
          aria-label="Filter evaluation cases"
          className="bg-card border border-border p-2 rounded-md text-xs"
        >
          <option>All cases</option>
          {Array.from(new Set(evaluationCases.map((c) => c.kind))).map((k) => (
            <option key={k}>{k}</option>
          ))}
        </select>
      </div>
      <div className="panel overflow-auto">
        <table className="data-table">
          <thead>
            <tr>
              <th>Test case</th>
              <th>Question</th>
              <th>Category</th>
              <th>Status</th>
              <th>
                <span className="sr-only">Expected behavior</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {results.map((c) => (
              <EvaluationRow
                key={c.id}
                item={c}
                open={open === c.id}
                toggle={() => setOpen(open === c.id ? null : c.id)}
              />
            ))}
          </tbody>
        </table>
      </div>
      <Footer />
    </main>
  );
}
function EvaluationRow({
  item,
  open,
  toggle,
}: {
  item: (typeof evaluationCases)[number];
  open: boolean;
  toggle: () => void;
}) {
  return (
    <>
      <tr>
        <td className="text-muted-foreground whitespace-nowrap text-[10px]">{item.id}</td>
        <td className="min-w-64">{item.question}</td>
        <td>
          <span className="badge">{item.kind}</span>
        </td>
        <td>
          <span className="badge warning">Pending</span>
        </td>
        <td>
          <Button
            variant="ghost"
            size="icon"
            aria-label={`Expected behavior for ${item.id}`}
            aria-expanded={open}
            onClick={toggle}
          >
            {open ? <ChevronUp /> : <ChevronDown />}
          </Button>
        </td>
      </tr>
      {open && (
        <tr>
          <td colSpan={5} className="bg-muted">
            <p className="text-xs font-semibold mb-2">Expected behavior</p>
            <p className="text-xs leading-6">{item.expected}</p>
            <p className="text-[11px] text-muted-foreground mt-3">
              Expected sources:{" "}
              {item.sources.map((s) => documents.find((d) => d.id === s)?.title ?? s).join("; ") ||
                "No supporting source expected"}
            </p>
          </td>
        </tr>
      )}
    </>
  );
}
