import type { Metadata } from "next";
import Link from "next/link";
import { BottomNav, SidebarNav } from "@/components/app/app-nav";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";

export const metadata: Metadata = {
  title: { default: "Overview", template: "%s · Preview · Autonomous Business Agent" },
  // The preview is a demo on mock data; keep it out of search results.
  robots: { index: false, follow: false },
};

export default function AppLayout({ children }: LayoutProps<"/app">) {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-sunken/50">
      <a
        href="#app-main"
        className="sr-only rounded-full bg-ink px-4 py-2 text-sm text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50"
      >
        Skip to content
      </a>
      <div role="note" className="border-b border-accent/20 bg-accent/8 px-6 py-2 text-center text-xs text-ink">
        <strong className="font-semibold">Product preview.</strong> Runs on mock data in your browser; decisions
        here change nothing real.{" "}
        <Link href="/" className="font-medium underline underline-offset-2 hover:text-accent">
          Back to the site
        </Link>
      </div>

      <div className="mx-auto flex w-full max-w-7xl flex-1">
        <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col gap-8 px-4 py-6 lg:flex">
          <Logo href="/app" className="px-2" />
          <SidebarNav />
          <div className="mt-auto flex items-center justify-between rounded-xl px-2 text-xs text-muted">
            <span>Signed in as demo</span>
            <ThemeToggle />
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="flex items-center justify-between px-6 pt-5 lg:hidden">
            <Logo href="/app" />
            <ThemeToggle />
          </header>
          <main id="app-main" className="flex-1 px-4 pt-6 pb-28 sm:px-6 lg:px-8 lg:py-8">
            {children}
          </main>
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
