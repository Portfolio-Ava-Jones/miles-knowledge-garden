import { createFileRoute } from "@tanstack/react-router";
import { Check, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader, Footer } from "@/components/miles/common";
import { useAppearance } from "@/components/miles/shell";
import { pageHead } from "@/lib/miles/metadata";
export const Route = createFileRoute("/settings")({
  head: () =>
    pageHead(
      "Settings",
      "MILES workspace appearance and transparent Cloud, AI, authentication and conversation configuration status.",
    ),
  component: Settings,
});
function Settings() {
  const { dark, toggle } = useAppearance();
  return (
    <main className="page">
      <PageHeader title="Settings" description="A workspace aligned with your organization." />
      <div className="max-w-3xl">
        <section className="border-t border-border py-7">
          <h2 className="text-base font-semibold mb-5">Workspace</h2>
          <dl className="grid grid-cols-2 gap-y-5 text-xs">
            <dt className="text-muted-foreground">Organization</dt>
            <dd>Meridian Community Foundation</dd>
            <dt className="text-muted-foreground">Environment</dt>
            <dd>
              <span className="badge warning">Synthetic demonstration</span>
            </dd>
            <dt className="text-muted-foreground">Current user</dt>
            <dd>Workspace visitor · not signed in</dd>
          </dl>
        </section>
        <section className="border-t border-border py-7">
          <h2 className="text-base font-semibold mb-2">Appearance</h2>
          <p className="text-xs text-muted-foreground mb-5">Current workspace theme</p>
          <div className="flex gap-3">
            <Button
              variant={dark ? "outline" : "default"}
              aria-pressed={!dark}
              onClick={() => {
                if (dark) toggle();
              }}
            >
              <Sun />
              Light{!dark && <Check />}
            </Button>
            <Button
              variant={dark ? "default" : "outline"}
              aria-pressed={dark}
              onClick={() => {
                if (!dark) toggle();
              }}
            >
              <Moon />
              Dark{dark && <Check />}
            </Button>
          </div>
        </section>
        <section className="border-t border-border py-7">
          <h2 className="text-base font-semibold mb-5">Service configuration</h2>
          <div className="space-y-5">
            {[
              [
                "Lovable Cloud",
                "Not connected",
                "Database, storage and administrative accounts await service approval.",
              ],
              [
                "AI & semantic retrieval",
                "Not configured",
                "Model calls and embeddings are usage-billed and require approval before activation.",
              ],
              [
                "Conversations",
                "Awaiting setup",
                "Separate conversations with database-saved history selected. Implementation awaits service approval.",
              ],
              [
                "User profiles",
                "Decision required",
                "Confirm whether display names, roles, avatars or preferences are needed before sign-in is built.",
              ],
            ].map(([title, status, description]) => (
              <div key={title} className="flex justify-between gap-5">
                <div>
                  <h3 className="text-xs font-semibold">{title}</h3>
                  <p className="text-[11px] text-muted-foreground mt-2 leading-6">{description}</p>
                </div>
                <span className="badge warning self-start">{status}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground leading-7 mt-7 border-t border-border pt-5">
            Cloud and AI use the workspace credit balance. Most Free and paid workspaces receive 20
            Cloud credits and 4 AI credits monthly; contract Enterprise workspaces do not. Beyond
            applicable allowances, charges depend on Cloud resources and model usage. No billable
            service has been enabled for this build.
          </p>
        </section>
      </div>
      <Footer />
    </main>
  );
}
