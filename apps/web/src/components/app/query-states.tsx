"use client";

import { CircleAlert, SearchX } from "lucide-react";
import Link from "next/link";
import { Button, buttonStyles } from "@/components/ui/button";
import { StatePanel } from "@/components/ui/state-panel";
import { ApiError } from "@/lib/api/client";

type QueryErrorProps = {
  error: Error;
  onRetry: () => void;
  /** Where to go when the item does not exist. */
  backHref?: string;
  backLabel?: string;
  what?: string;
};

/**
 * Error state for a data container: says what failed, keeps the page frame,
 * and offers a retry or a way back. Not-found gets its own wording.
 */
export function QueryError({ error, onRetry, backHref, backLabel = "Go back", what = "this data" }: QueryErrorProps) {
  if (error instanceof ApiError && error.status === 404) {
    return (
      <StatePanel
        icon={SearchX}
        title="Not found"
        description={`${error.message}. It may have been removed, or the link is mistyped.`}
        action={
          backHref ? (
            <Link href={backHref} className={buttonStyles({ variant: "outline" })}>
              {backLabel}
            </Link>
          ) : undefined
        }
      />
    );
  }

  return (
    <StatePanel
      icon={CircleAlert}
      tone="danger"
      title={`Couldn't load ${what}`}
      description="Check your connection and try again. Nothing you entered was lost."
      action={
        <Button variant="outline" onClick={onRetry}>
          Try again
        </Button>
      }
    />
  );
}
