import { createFileRoute } from "@tanstack/react-router";
import { MessageSquare, ShieldCheck, CircleHelp, Clock3 } from "lucide-react";
import { PageHeader, Footer } from "@/components/miles/common";
import { pageHead } from "@/lib/miles/metadata";
export const Route = createFileRoute("/insights")({
  head: () =>
    pageHead(
      "Feedback & Insights",
      "Transparent usage and feedback insights for MILES. No activity or feedback has been recorded yet.",
    ),
  component: Insights,
});
function Insights() {
  return (
    <main className="page">
      <PageHeader
        title="Feedback & Insights"
        description="Listen to your team. Close the gaps in your knowledge."
      />
      <div className="metric-grid">
        {[
          { label: "Feedback received", value: "0", icon: MessageSquare },
          { label: "Helpful responses", value: "—", icon: ShieldCheck },
          { label: "Unanswered questions", value: "0", icon: CircleHelp },
          { label: "Response latency", value: "—", icon: Clock3 },
        ].map((m) => (
          <div className="panel metric" key={m.label}>
            <div className="metric-label">
              {m.label}
              <m.icon className="size-4" />
            </div>
            <div className="metric-value">{m.value}</div>
            <div className="metric-foot">No live activity recorded</div>
          </div>
        ))}
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        {[
          [
            "Frequently requested information",
            "Topics will appear here after real questions are recorded.",
          ],
          [
            "Knowledge coverage gaps",
            "Unsupported questions will identify gaps once live AI is enabled.",
          ],
          [
            "User feedback",
            "Helpful and unhelpful ratings will appear after real feedback is submitted.",
          ],
          [
            "Recent system activity",
            "No stored application activity yet. Synthetic documents are not counted as user activity.",
          ],
        ].map(([title, description]) => (
          <section key={title} className="border-t border-border py-6">
            <h2 className="panel-title">{title}</h2>
            <div className="py-12 text-center">
              <MessageSquare className="size-6 text-muted-foreground mx-auto mb-4" />
              <p className="text-xs text-muted-foreground leading-6 max-w-xs mx-auto">
                {description}
              </p>
            </div>
          </section>
        ))}
      </div>
      <Footer />
    </main>
  );
}
