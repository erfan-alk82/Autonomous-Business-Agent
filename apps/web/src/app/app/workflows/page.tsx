import type { Metadata } from "next";
import { Suspense } from "react";
import { WorkflowsView } from "@/components/app/workflows-view";
import AppLoading from "../loading";

export const metadata: Metadata = { title: "Workflows" };

export default function WorkflowsPage() {
  // Filters are read from the URL, which is request data: stream it behind Suspense.
  return (
    <Suspense fallback={<AppLoading />}>
      <WorkflowsView />
    </Suspense>
  );
}
