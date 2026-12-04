import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Check,
  ChevronRight,
  Clock3,
  FileText,
  MessageSquare,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { MilesMark } from "@/components/miles/brand";
import { Footer, PageHeader } from "@/components/miles/common";
import { documents, categories } from "@/lib/miles/knowledge";
import { pageHead } from "@/lib/miles/metadata";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Overview",
      "MILES knowledge intelligence for Meridian Community Foundation. Explore synthetic policies and transparent system readiness.",
    ),
  component: Overview,
});
function Overview() {
  return (
    <main className="page">
      <PageHeader
        title="A clearer picture of your knowledge."
        description="Your organization’s knowledge, connected to the people who need it."
      >
        <Button asChild>
          <Link to="/ask">
            <MilesMark className="size-4" /> Ask MILES <ArrowUpRight />
          </Link>
        </Button>
      </PageHeader>
      <div className="flex justify-between items-center gap-3 mb-5">
        <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
          <span className="font-semibold text-foreground">Workspace overview</span>
          <span>·</span>
          <span>All activity</span>
        </div>
        <span className="badge">
          <CalendarDays className="size-3" /> No activity recorded
        </span>
      </div>
      <div className="metric-grid">
        {[
          {
            label: "Knowledge documents",
            value: String(documents.length),
            icon: BookOpen,
            foot: "Approved synthetic documents",
            success: true,
          },
          {
            label: "Questions submitted",
            value: "0",
            icon: MessageSquare,
            foot: "No live questions recorded",
            success: false,
          },
          {
            label: "Source-grounded responses",
            value: "—",
            icon: ShieldCheck,
            foot: "Awaiting first AI response",
            success: false,
          },
          {
            label: "Avg. response latency",
            value: "—",
            icon: Clock3,
            foot: "No measured responses yet",
            success: false,
          },
        ].map((m) => (
          <div className="panel metric" key={m.label}>
            <div className="metric-label">
              <span>{m.label}</span>
              <m.icon className="size-4" />
            </div>
            <div className="metric-value">{m.value}</div>
            <div className={`metric-foot ${m.success ? "text-success" : ""}`}>
              {m.success && <Check className="size-3" />}
              {m.foot}
            </div>
          </div>
        ))}
      </div>
      <div className="dashboard-row">
        <section className="panel">
          <div className="panel-header">
            <div>
              <h2 className="panel-title">Knowledge activity</h2>
              <p className="panel-subtitle">Questions and grounded responses over time</p>
            </div>
            <span className="badge">Live usage</span>
          </div>
          <div className="flex gap-5 px-6 mt-5 text-[10px] text-muted-foreground">
            <span className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-primary" />
              Questions
            </span>
            <span className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-success" />
              Grounded responses
            </span>
          </div>
          <div className="chart-empty">
            <span className="chart-zero">0</span>
            <div className="bg-card px-6 py-4">
              <MessageSquare className="size-5 text-muted-foreground mx-auto mb-3" />
              <p className="text-xs font-medium">Your knowledge story starts here</p>
              <p className="text-[10px] text-muted-foreground mt-2">
                Activity will appear after live AI is configured.
              </p>
            </div>
          </div>
          <div className="chart-labels">
            <span>First question</span>
            <span>Activity timeline</span>
            <span>Today</span>
          </div>
        </section>
        <section className="panel">
          <div className="panel-header">
            <div>
              <h2 className="panel-title">Knowledge coverage</h2>
              <p className="panel-subtitle">Approved documents by category</p>
            </div>
            <BookOpen className="size-4 text-muted-foreground" />
          </div>
          <div className="coverage-list">
            {categories.slice(0, 6).map((c) => {
              const count = documents.filter((d) => d.category === c).length;
              return (
                <div key={c} className="coverage-row">
                  <span>{c}</span>
                  <span className="text-muted-foreground">
                    {count} {count === 1 ? "doc" : "docs"}
                  </span>
                  <div className="coverage-bar" data-count={count}>
                    <span />
                  </div>
                </div>
              );
            })}
            <Link
              to="/knowledge"
              className="text-[11px] text-primary font-semibold flex items-center gap-2 mt-1"
            >
              Explore all 8 categories <ArrowRight className="size-3" />
            </Link>
          </div>
        </section>
      </div>
      <div className="dashboard-row">
        <section className="panel">
          <div className="panel-header pb-5">
            <div>
              <h2 className="panel-title">Inside your knowledge library</h2>
              <p className="panel-subtitle">A foundation of approved organizational policies</p>
            </div>
            <Link
              to="/knowledge"
              className="text-[11px] text-primary font-semibold flex gap-1 items-center"
            >
              View all <ChevronRight className="size-3" />
            </Link>
          </div>
          {documents.slice(0, 4).map((d) => (
            <Link
              key={d.id}
              to="/knowledge/$documentId"
              params={{ documentId: d.id }}
              className="doc-row hover:bg-muted/50"
            >
              <div className="doc-icon">
                <FileText className="size-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-semibold">{d.title}</div>
                <div className="text-[10px] text-muted-foreground mt-1.5">
                  {d.category} <span className="mx-1">·</span> v{d.version}
                </div>
              </div>
              <span className="badge success hidden sm:inline-flex">
                <span className="size-1 rounded-full bg-success" />
                Approved
              </span>
              <ChevronRight className="size-3 text-muted-foreground" />
            </Link>
          ))}
          <div className="px-6 py-3 text-[10px] text-muted-foreground border-t border-border">
            All documents shown are synthetic demonstration content.
          </div>
        </section>
        <section className="panel">
          <div className="panel-header pb-5">
            <div>
              <h2 className="panel-title">Good questions. Grounded answers.</h2>
              <p className="panel-subtitle">Start with what matters to your team</p>
            </div>
            <MilesMark className="size-6 text-primary" />
          </div>
          {[
            "How do I request paid time off?",
            "What is our volunteer onboarding process?",
            "What expenses can be reimbursed?",
            "How do I report a workplace incident?",
          ].map((q) => (
            <Link to="/ask" key={q} className="quick-question">
              <span>{q}</span>
              <ArrowUpRight className="size-3 text-muted-foreground shrink-0" />
            </Link>
          ))}
          <div className="px-6 py-4 border-t border-border flex gap-2 text-[10px] text-muted-foreground">
            <ShieldCheck className="size-3.5 shrink-0" />
            Live answers require approved AI configuration.
          </div>
        </section>
      </div>
      <div className="overview-banner">
        <MilesMark className="size-9 text-primary shrink-0" />
        <div className="flex-1">
          <h2 className="text-sm font-semibold">Institutional knowledge. Human impact.</h2>
          <p className="text-[11px] text-muted-foreground mt-1.5 leading-relaxed">
            Less time searching for information. More time serving your community.
          </p>
        </div>
        <Button variant="outline" size="sm" asChild>
          <Link to="/architecture">
            Explore the architecture <ArrowUpRight />
          </Link>
        </Button>
      </div>
      <Footer />
    </main>
  );
}
