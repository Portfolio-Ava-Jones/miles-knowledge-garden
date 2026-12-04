import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Download, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { knowledgeOptions } from "@/lib/miles/knowledge.functions";
import { pageHead } from "@/lib/miles/metadata";
import { Footer } from "@/components/miles/common";
export const Route = createFileRoute("/knowledge/$documentId")({
  loader: async ({ params, context }) => {
    const documents = await context.queryClient.ensureQueryData(knowledgeOptions);
    const doc = documents.find((d) => d.id === params.documentId);
    if (!doc) throw notFound();
    return doc;
  },
  head: ({ loaderData }) =>
    pageHead(
      loaderData?.title ?? "Document unavailable",
      loaderData?.summary ?? "This MILES knowledge document is unavailable.",
    ),
  component: DocumentDetail,
});
function DocumentDetail() {
  const d = Route.useLoaderData();
  function download() {
    const blob = new Blob(
      [
        `${d.title}\nSynthetic demonstration content\nVersion ${d.version} | Effective ${d.effectiveDate}\nOwner: ${d.owner}\n\n${d.content}`,
      ],
      { type: "text/plain" },
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `meridian-${d.id}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }
  return (
    <main className="page">
      <Button asChild variant="ghost" size="sm" className="mb-7">
        <Link to="/knowledge">
          <ArrowLeft />
          Knowledge Library
        </Link>
      </Button>
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-wrap justify-between gap-4 items-center mb-5">
          <span className="badge indigo">
            <FileText className="size-3" />
            {d.category}
          </span>
          <Button variant="outline" size="sm" onClick={download}>
            <Download />
            Download document
          </Button>
        </div>
        <h1 className="page-title">{d.title}</h1>
        <p className="page-description">{d.summary}</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 py-6 my-6 border-y border-border">
          {[
            ["Owner", d.owner],
            ["Version", `v${d.version}`],
            ["Effective date", d.effectiveDate],
            ["Last updated", d.updatedAt],
          ].map(([label, value]) => (
            <div key={label}>
              <p className="text-[10px] text-muted-foreground mb-2">{label}</p>
              <p className="text-xs font-medium">{value}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 mb-8">
          <span className="badge success">Approved</span>
          <span className="badge warning">Synthetic demonstration content</span>
        </div>
        <article className="document-content">
          {d.content.split("\n\n").map((section, i) => {
            const [heading, ...paragraph] = section.split("\n");
            return (
              <section key={i} className="mb-7">
                <h2 className="text-base font-semibold mb-3">{heading}</h2>
                <p>{paragraph.join("\n")}</p>
              </section>
            );
          })}
        </article>
      </div>
      <Footer />
    </main>
  );
}
