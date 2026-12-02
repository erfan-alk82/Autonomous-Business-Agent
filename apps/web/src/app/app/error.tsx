"use client";

import { CircleAlert } from "lucide-react";
import Link from "next/link";
import { Button, buttonStyles } from "@/components/ui/button";
import { StatePanel } from "@/components/ui/state-panel";

type AppErrorProps = {
  error: unknown;
  retry: () => void;
};

/** Keeps the app frame (navigation stays) and offers a retry or a way home. */
export default function AppError({ retry }: AppErrorProps) {
  return (
    <StatePanel
      icon={CircleAlert}
      tone="danger"
      title="This page ran into a problem"
      description="Your other workflows are not affected. Try again, or go back to the overview."
      action={
        <div className="flex flex-wrap justify-center gap-2">
          <Button onClick={() => retry()}>Try again</Button>
          <Link href="/app" className={buttonStyles({ variant: "outline" })}>
            Go to overview
          </Link>
        </div>
      }
    />
  );
}
