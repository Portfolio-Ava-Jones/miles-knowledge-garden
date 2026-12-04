import { createFileRoute } from "@tanstack/react-router";
import { ConfigurationState, Footer, PageHeader } from "@/components/miles/common";
import { pageHead } from "@/lib/miles/metadata";
export const Route = createFileRoute("/ask")({
  head: () =>
    pageHead(
      "Ask MILES",
      "Grounded nonprofit knowledge assistance. Live AI and conversation history are awaiting configuration approval.",
    ),
  component: Ask,
});
function Ask() {
  return (
    <main className="page">
      <PageHeader title="Ask MILES" description="Reliable answers begin with reliable sources." />
      <ConfigurationState
        title="Your knowledge assistant is not connected yet"
        description="Live AI requires approval to enable usage-billed services. Separate conversations with database-saved history are selected and will be implemented after setup. MILES will not substitute scripted responses for real, source-grounded answers."
      />
      <Footer />
    </main>
  );
}
