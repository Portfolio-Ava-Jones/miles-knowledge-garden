import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Search, LockKeyhole } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PageHeader, Footer } from "@/components/miles/common";
import { searchDocuments } from "@/lib/miles/knowledge";
import { pageHead } from "@/lib/miles/metadata";
export const Route = createFileRoute("/documents")({
  head: () =>
    pageHead(
      "Document Management",
      "Inspect synthetic document metadata. Persistent editing, uploads and indexing require Lovable Cloud configuration.",
    ),
  component: DocumentManagement,
});
function DocumentManagement() {
  const [query, setQuery] = useState("");
  return (
    <main className="page">
      <PageHeader
        title="Document Management"
        description="Govern the knowledge your team relies on."
      />
      <div className="bg-warning-soft text-warning rounded-md border border-border p-4 text-xs flex items-start gap-3 leading-6 mb-6">
        <LockKeyhole className="size-4 shrink-0 mt-1" />
        <span>
          Read-only demonstration. Creating, editing, uploading, publishing and archiving require
          approved Cloud services and administrative sign-in. These workflows are not enabled.
        </span>
      </div>
      <div className="relative max-w-md mb-6">
        <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Find a document…"
          aria-label="Find a document"
          className="pl-9"
        />
      </div>
      <div className="panel overflow-auto">
        <table className="data-table">
          <thead>
            <tr>
              <th>Document</th>
              <th>Owner</th>
              <th>Version</th>
              <th>Status</th>
              <th>Processing</th>
              <th>
                <span className="sr-only">Open document</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {searchDocuments(query).map((d) => (
              <tr key={d.id}>
                <td className="min-w-56">
                  <span className="font-semibold">{d.title}</span>
                  <span className="block text-[10px] text-muted-foreground mt-1">
                    {d.category} · Synthetic
                  </span>
                </td>
                <td>{d.owner}</td>
                <td>v{d.version}</td>
                <td>
                  <span className="badge success">Approved</span>
                </td>
                <td>
                  <span className="badge warning">Not indexed</span>
                </td>
                <td>
                  <Button variant="ghost" size="icon" asChild>
                    <Link
                      to="/knowledge/$documentId"
                      params={{ documentId: d.id }}
                      aria-label={`Open ${d.title}`}
                    >
                      <ArrowUpRight />
                    </Link>
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {searchDocuments(query).length === 0 && (
          <p className="p-8 text-center text-muted-foreground">No matching documents.</p>
        )}
      </div>
      <Footer />
    </main>
  );
}
