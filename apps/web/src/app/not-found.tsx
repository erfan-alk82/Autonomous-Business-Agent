import Link from "next/link";
import { Logo } from "@/components/logo";
import { buttonStyles } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="bg-grid flex flex-1 flex-col items-center justify-center gap-6 px-6 py-24 text-center">
      <Logo />
      <p className="font-display text-8xl leading-none text-line">404</p>
      <h1 className="font-display text-4xl">This page doesn&apos;t exist</h1>
      <p className="max-w-md text-muted">The link may be mistyped, or the page moved while the project is in development.</p>
      <div className="flex flex-wrap justify-center gap-2">
        <Link href="/" className={buttonStyles()}>
          Go to the homepage
        </Link>
        <Link href="/app" className={buttonStyles({ variant: "outline" })}>
          Open the product preview
        </Link>
      </div>
    </main>
  );
}
