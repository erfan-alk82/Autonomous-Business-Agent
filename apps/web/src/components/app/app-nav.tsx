"use client";

import { ClipboardCheck, FileText, LayoutDashboard, Plus, Workflow } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { useApprovals } from "@/lib/api/queries";
import { cn } from "@/lib/cn";

type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  /** Exact match for the overview, prefix match for sections. */
  isExact?: boolean;
};

const APP_NAV: readonly NavItem[] = [
  { href: "/app", label: "Overview", icon: LayoutDashboard, isExact: true },
  { href: "/app/workflows", label: "Workflows", icon: Workflow },
  { href: "/app/approvals", label: "Approvals", icon: ClipboardCheck },
  { href: "/app/reports", label: "Reports", icon: FileText },
];

/** `pathname` is null in the prerendered shell, where no item is marked active yet. */
function isActiveFor(pathname: string | null) {
  return (item: NavItem) =>
    pathname !== null && (item.isExact ? pathname === item.href : pathname.startsWith(item.href));
}

function SidebarNavWithPathname() {
  return <SidebarNavContent pathname={usePathname()} />;
}

function BottomNavWithPathname() {
  return <BottomNavContent pathname={usePathname()} />;
}

/**
 * The pathname is request data, so the active state streams in behind
 * Suspense; the static shell shows the same nav without a highlight.
 */
export function SidebarNav() {
  return (
    <Suspense fallback={<SidebarNavContent pathname={null} />}>
      <SidebarNavWithPathname />
    </Suspense>
  );
}

export function BottomNav() {
  return (
    <Suspense fallback={<BottomNavContent pathname={null} />}>
      <BottomNavWithPathname />
    </Suspense>
  );
}

function usePendingApprovalCount(): number {
  const { data } = useApprovals();
  return data?.filter((approval) => approval.status === "pending").length ?? 0;
}

function PendingCount({ count, className }: { count: number; className?: string }) {
  if (count === 0) return null;
  return (
    <span
      className={cn(
        "inline-flex min-w-5 items-center justify-center rounded-full bg-accent px-1.5 text-[11px] font-semibold text-accent-ink tabular-nums",
        className,
      )}
    >
      {count}
      <span className="sr-only"> waiting for your decision</span>
    </span>
  );
}

/** Vertical navigation for wide screens. */
function SidebarNavContent({ pathname }: { pathname: string | null }) {
  const isActive = isActiveFor(pathname);
  const pendingCount = usePendingApprovalCount();

  return (
    <nav aria-label="App">
      <Link
        href="/app/tasks/new"
        className="mb-6 flex h-10 items-center justify-center gap-2 rounded-full bg-ink text-sm font-medium text-paper transition-colors hover:bg-ink/85"
      >
        <Plus aria-hidden="true" className="size-4" />
        New task
      </Link>
      <ul className="space-y-0.5">
        {APP_NAV.map((item) => {
          const active = isActive(item);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition-colors",
                  active ? "bg-surface font-medium text-ink shadow-card" : "text-muted hover:bg-surface/60 hover:text-ink",
                )}
              >
                <item.icon aria-hidden="true" className="size-4" />
                <span className="flex-1">{item.label}</span>
                {item.href === "/app/approvals" && <PendingCount count={pendingCount} />}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** Bottom tab bar for narrow screens; keeps the main action within thumb reach. */
function BottomNavContent({ pathname }: { pathname: string | null }) {
  const isActive = isActiveFor(pathname);
  const pendingCount = usePendingApprovalCount();

  return (
    <nav
      aria-label="App"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
    >
      <ul className="mx-auto grid max-w-md grid-cols-5">
        {APP_NAV.slice(0, 2).map((item) => (
          <BottomNavLink key={item.href} item={item} isActive={isActive(item)} />
        ))}
        <li className="flex items-center justify-center">
          <Link
            href="/app/tasks/new"
            aria-label="New task"
            className="flex size-11 items-center justify-center rounded-full bg-ink text-paper shadow-card"
          >
            <Plus aria-hidden="true" className="size-5" />
          </Link>
        </li>
        {APP_NAV.slice(2).map((item) => (
          <BottomNavLink
            key={item.href}
            item={item}
            isActive={isActive(item)}
            badge={item.href === "/app/approvals" ? pendingCount : 0}
          />
        ))}
      </ul>
    </nav>
  );
}

function BottomNavLink({ item, isActive, badge = 0 }: { item: NavItem; isActive: boolean; badge?: number }) {
  return (
    <li>
      <Link
        href={item.href}
        aria-current={isActive ? "page" : undefined}
        className={cn(
          "relative flex flex-col items-center gap-1 py-2.5 text-[11px]",
          isActive ? "font-medium text-ink" : "text-muted",
        )}
      >
        <item.icon aria-hidden="true" className="size-5" />
        {item.label}
        <PendingCount count={badge} className="absolute top-1 left-1/2 ml-1.5" />
      </Link>
    </li>
  );
}
