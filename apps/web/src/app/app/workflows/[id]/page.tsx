import type { Metadata } from "next";
import { WorkflowDetailView } from "@/components/app/workflow-detail-view";

export const metadata: Metadata = { title: "Workflow" };

export default async function WorkflowPage({ params }: PageProps<"/app/workflows/[id]">) {
  const { id } = await params;
  return <WorkflowDetailView id={id} />;
}
