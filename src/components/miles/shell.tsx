import { createContext, useContext, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  ArrowUpRight,
  BookOpen,
  Building2,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  FileStack,
  FlaskConical,
  LayoutDashboard,
  Menu,
  MessageSquare,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Settings,
  ShieldCheck,
  Sun,
  Workflow,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { MilesMark } from "./brand";
import { searchDocuments } from "@/lib/miles/knowledge";
import { useSuspenseQuery } from "@tanstack/react-query";
import { knowledgeOptions } from "@/lib/miles/knowledge.functions";
import { useMilesAuth } from "@/lib/miles/auth-context";
import { supabase } from "@/integrations/supabase/client";
const navigation = [
  { label: "Overview", to: "/" as const, icon: LayoutDashboard },
  { label: "Ask MILES", to: "/ask" as const, icon: MessageSquare },
  { label: "Knowledge Library", to: "/knowledge" as const, icon: BookOpen },
  { label: "Document Management", to: "/documents" as const, icon: FileStack },
  { label: "AI Evaluation", to: "/evaluation" as const, icon: FlaskConical },
  { label: "Feedback & Insights", to: "/insights" as const, icon: MessageSquare },
  { label: "System Architecture", to: "/architecture" as const, icon: Workflow },
  { label: "Settings", to: "/settings" as const, icon: Settings },
];
const AppearanceContext = createContext({ dark: false, toggle: () => {} });
export const useAppearance = () => useContext(AppearanceContext);
export function AppShell({ children }: { children: ReactNode }) {
  const {data:documents}=useSuspenseQuery(knowledgeOptions);
  const {user,profile,admin}=useMilesAuth();
  const [collapsed, setCollapsed] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [dark, setDark] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [profileOpen, setProfileOpen] = useState(false);
  const [organizationOpen, setOrganizationOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const active = navigation.find((n) =>
    n.to === "/" ? pathname === "/" : pathname.startsWith(n.to) || (n.to === '/ask' && pathname.startsWith('/chat/')),
  );
  const toggle = () => setDark((v) => !v);
  return (
    <AppearanceContext.Provider value={{ dark, toggle }}>
      <div className={`app-shell ${dark ? "dark" : ""}`}>
        {mobile && (
          <div
            className="fixed inset-0 z-30 bg-overlay md:hidden"
            onClick={() => setMobile(false)}
            aria-hidden="true"
          />
        )}
        <aside
          className={`app-sidebar ${collapsed ? "collapsed" : ""} ${mobile ? "mobile-open" : ""}`}
          aria-label="Main navigation"
        >
          <Link to="/" className="brand" aria-label="MILES home">
            <MilesMark className="size-8 shrink-0" />
            <div className="hide-collapsed">
              <div className="brand-word">
                MILES<span className="text-sidebar-muted">.</span>
              </div>
              <div className="brand-label">KNOWLEDGE INTELLIGENCE</div>
            </div>
          </Link>
          <Button
            variant="sidebar"
            className="sidebar-org hide-collapsed h-auto justify-start text-left"
            onClick={() => setOrganizationOpen(true)}
          >
            <span className="org-icon">
              <Building2 className="size-4" />
            </span>
            <span className="flex-1">
              <span className="block text-xs font-semibold">Meridian Community</span>
              <span className="block text-[10px] text-sidebar-muted mt-1">
                Foundation workspace
              </span>
            </span>
            <ChevronDown className="size-3" />
          </Button>
          <div className="nav-section-label hide-collapsed">WORKSPACE</div>
          <nav>
            {navigation.slice(0, 6).map((n) => (
              <Link
                key={n.to}
                to={n.to}
                title={n.label}
                onClick={() => setMobile(false)}
                className={`nav-item ${active?.to === n.to ? "active" : ""}`}
              >
                <n.icon className="size-[17px] shrink-0" />
                <span className="hide-collapsed">{n.label}</span>
                {n.to === "/ask" && (
                  <span className="hide-collapsed ml-auto text-[8px] px-1.5 py-0.5 border border-sidebar-muted rounded-sm">
                    AI
                  </span>
                )}
              </Link>
            ))}
            <div className="nav-section-label hide-collapsed mt-8">ADMINISTRATION</div>
            {navigation.slice(6).map((n) => (
              <Link
                key={n.to}
                to={n.to}
                title={n.label}
                onClick={() => setMobile(false)}
                className={`nav-item ${active?.to === n.to ? "active" : ""}`}
              >
                <n.icon className="size-[17px] shrink-0" />
                <span className="hide-collapsed">{n.label}</span>
              </Link>
            ))}
          </nav>
          <div className="sidebar-bottom">
            <div className="sidebar-status hide-collapsed">
              <div className="flex items-center gap-2 text-[11px]">
                <span className="size-1.5 rounded-full bg-warning" />
                Demo workspace
              </div>
              <p className="text-[10px] text-sidebar-muted mt-2 leading-relaxed">
                Synthetic knowledge. No real personal data.
              </p>
              <Link to="/architecture" className="text-[10px] mt-3 flex gap-2 items-center">
                View system details <ArrowUpRight className="size-3" />
              </Link>
            </div>
            <div className="flex items-center justify-between">
              <span className="hide-collapsed text-[10px] text-sidebar-muted">MILES v0.1</span>
              <Button
                variant="sidebar"
                size="icon"
                title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                onClick={() => setCollapsed(!collapsed)}
              >
                {collapsed ? <PanelLeftOpen /> : <PanelLeftClose />}
              </Button>
              <Button
                variant="sidebar"
                size="icon"
                className="mobile-close"
                aria-label="Close navigation"
                onClick={() => setMobile(false)}
              >
                <X />
              </Button>
            </div>
          </div>
        </aside>
        <div className={`app-main ${collapsed ? "collapsed" : ""}`}>
          <header className="app-topbar">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                aria-label="Open navigation"
                onClick={() => setMobile(true)}
              >
                <Menu />
              </Button>
              <div className="breadcrumb">
                <span className="breadcrumb-org">Workspace</span>
                <ChevronRight className="size-3 breadcrumb-org" />
                <span className="text-foreground font-medium">
                  {active?.label ?? "Knowledge Library"}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                className="text-muted-foreground text-xs desktop-search"
                onClick={() => setSearchOpen(true)}
              >
                <Search />
                <span>Search knowledge</span>
                <span className="border border-border rounded-sm p-0.5 text-[9px] ml-4">⌕</span>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                aria-label="Search knowledge"
                onClick={() => setSearchOpen(true)}
              >
                <Search />
              </Button>
              <span className="h-5 border-l border-border hidden sm:block" />
              <Button
                variant="ghost"
                size="icon"
                title={dark ? "Use light theme" : "Use dark theme"}
                aria-label={dark ? "Use light theme" : "Use dark theme"}
                onClick={toggle}
              >
                {dark ? <Sun /> : <Moon />}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Workspace information"
                title="Workspace information"
                onClick={() => setOrganizationOpen(true)}
              >
                <CircleHelp />
              </Button>
              <Button
                variant="secondary"
                size="icon"
                aria-label="User profile"
                title="User profile"
                onClick={() => setProfileOpen(true)}
                className="rounded-full text-[11px] font-semibold"
              >
                MC
              </Button>
            </div>
          </header>
          {children}
        </div>
        <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
          <DialogContent>
            <DialogTitle>Search knowledge</DialogTitle>
            <DialogDescription>
              Meridian Community Foundation · synthetic documents
            </DialogDescription>
            <Input
              autoFocus
              placeholder="Search policies, programs, or procedures…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <div className="max-h-80 overflow-y-auto">
              {searchDocuments(query, 'All categories', documents).map((d) => (
                <Link
                  key={d.id}
                  to="/knowledge/$documentId"
                  params={{ documentId: d.id }}
                  onClick={() => setSearchOpen(false)}
                  className="flex items-center gap-3 py-3 border-b border-border hover:text-primary"
                >
                  <BookOpen className="size-4 shrink-0" />
                  <div>
                    <div className="text-xs font-semibold">{d.title}</div>
                    <div className="text-[10px] text-muted-foreground mt-1">{d.category}</div>
                  </div>
                </Link>
              ))}
              {searchDocuments(query, 'All categories', documents).length === 0 && (
                <p className="py-8 text-muted-foreground text-center">No matching documents.</p>
              )}
            </div>
          </DialogContent>
        </Dialog>
        <Dialog open={profileOpen} onOpenChange={setProfileOpen}>
          <DialogContent>
            <DialogTitle>{user ? profile?.display_name || 'Your profile' : 'Workspace visitor'}</DialogTitle>
            <DialogDescription>
              {user ? `Signed in · ${admin ? 'Administrator' : 'Member'} access` : 'Sign in to save conversations and manage your profile.'}
            </DialogDescription>
            <Button asChild onClick={() => setProfileOpen(false)}>
              <Link to={user ? '/settings' : '/auth'}>{user ? 'View settings' : 'Sign in'}</Link>
            </Button>
            {user && <Button variant="outline" onClick={async()=>{await supabase.auth.signOut();setProfileOpen(false);}}>Sign out</Button>}
          </DialogContent>
        </Dialog>
        <Dialog open={organizationOpen} onOpenChange={setOrganizationOpen}>
          <DialogContent>
            <DialogTitle>Meridian Community Foundation</DialogTitle>
            <DialogDescription>
              A fictional nonprofit demonstration organization. All twelve knowledge documents are
              synthetic; no real employee or community member records are included.
            </DialogDescription>
            <div className="flex items-center gap-2 text-success text-sm">
              <ShieldCheck className="size-4" />
              Synthetic content only
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </AppearanceContext.Provider>
  );
}
