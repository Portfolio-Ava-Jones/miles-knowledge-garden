import { Link } from "@tanstack/react-router";
import { ArrowUpRight, LockKeyhole } from "lucide-react";
import { Button } from "@/components/ui/button";
export function PageHeader({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="page-header">
      <div>
        <div className="page-eyebrow">
          <span className="size-1.5 rounded-full bg-primary" />
          MERIDIAN COMMUNITY FOUNDATION
        </div>
        <h1 className="page-title">{title}</h1>
        <p className="page-description">{description}</p>
      </div>
      {children}
    </div>
  );
}
export function Footer() {
  return (
    <footer className="footer">
      <span>MILES · Institutional knowledge. Human impact.</span>
      <span className="flex gap-2 items-center">
        <span className="size-1.5 rounded-full bg-warning" />
        Synthetic demonstration workspace
      </span>
    </footer>
  );
}
export function ConfigurationState({ title, description }: { title: string; description: string }) {
  return (
    <div className="configuration">
      <div className="configuration-icon">
        <LockKeyhole className="size-7" />
      </div>
      <span className="badge warning mb-4">Configuration required</span>
      <h2 className="text-xl font-semibold mb-3">{title}</h2>
      <p className="text-muted-foreground text-sm leading-7 mb-6">{description}</p>
      <Button asChild variant="outline">
        <Link to="/settings">
          View configuration <ArrowUpRight />
        </Link>
      </Button>
    </div>
  );
}
