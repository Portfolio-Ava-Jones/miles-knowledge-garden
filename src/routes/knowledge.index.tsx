import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, BookOpen, FileText, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Footer, PageHeader } from "@/components/miles/common";
import { categories, searchDocuments } from "@/lib/miles/knowledge";
import { useSuspenseQuery } from "@tanstack/react-query";
import { knowledgeOptions } from "@/lib/miles/knowledge.functions";
import { pageHead } from "@/lib/miles/metadata";
export const Route = createFileRoute("/knowledge/")({
  head: () =>
    pageHead(
      "Knowledge Library",
      "Explore twelve approved synthetic nonprofit policies, procedures and program guides in the MILES knowledge library.",
    ),
  component: KnowledgeLibrary,
});
function KnowledgeLibrary() {
  const {data:documents}=useSuspenseQuery(knowledgeOptions);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All categories");
  const results = searchDocuments(query, category, documents);
  return (
    <main className="page">
      <PageHeader
        title="Knowledge Library"
        description="A shared source of truth for the people behind your mission."
      >
        <span className="badge indigo">
          <BookOpen className="size-3" />
          {documents.length} approved documents
        </span>
      </PageHeader>
      <div className="flex items-start gap-3 bg-warning-soft text-warning border border-border p-4 rounded-md text-xs leading-6">
        <ShieldLabel />
        All documents are synthetic demonstration content for the fictional Meridian Community
        Foundation.
      </div>
      <div className="library-toolbar">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 size-4 text-muted-foreground" />
          <Input
            className="pl-9 h-10"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search the knowledge library…"
            aria-label="Search the knowledge library"
          />
        </div>
        <select
          aria-label="Filter by category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="bg-card border border-border rounded-md px-3 py-2 text-xs max-w-full"
        >
          <option>All categories</option>
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>
      <div className="text-xs text-muted-foreground mb-4">
        {results.length} documents {category !== "All categories" && `in ${category}`}
      </div>
      <div className="document-grid">
        {results.map((d) => (
          <article key={d.id} className="panel document-card">
            <div className="flex items-center justify-between">
              <div className="doc-icon">
                <FileText className="size-4" />
              </div>
              <span className="badge success">Approved</span>
            </div>
            <h2 className="document-title">{d.title}</h2>
            <p className="text-xs text-muted-foreground leading-6">{d.summary}</p>
            <div className="mt-4 mb-5">
              <span className="badge">{d.category}</span>
            </div>
            <div className="flex justify-between items-center mt-auto pt-4 border-t border-border">
              <span className="text-[10px] text-muted-foreground">
                {d.owner} · v{d.version}
              </span>
              <Button variant="ghost" size="sm" asChild>
                <Link
                  to="/knowledge/$documentId"
                  params={{ documentId: d.id }}
                  aria-label={`Read ${d.title}`}
                >
                  <ArrowUpRight />
                </Link>
              </Button>
            </div>
          </article>
        ))}
      </div>
      {results.length === 0 && (
        <div className="py-16 text-center">
          <BookOpen className="size-8 mx-auto text-muted-foreground mb-4" />
          <h2 className="font-semibold">No matching documents</h2>
          <p className="text-muted-foreground text-sm mt-2">Try another search or category.</p>
          <Button
            variant="outline"
            className="mt-4"
            onClick={() => {
              setQuery("");
              setCategory("All categories");
            }}
          >
            Clear filters
          </Button>
        </div>
      )}
      <Footer />
    </main>
  );
}
function ShieldLabel() {
  return <BookOpen className="size-4 shrink-0 mt-1" />;
}
