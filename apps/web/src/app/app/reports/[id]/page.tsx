import type { Metadata } from "next";
import { ReportDetailView } from "@/components/app/report-detail-view";

export const metadata: Metadata = { title: "Report" };

export default async function ReportPage({ params }: PageProps<"/app/reports/[id]">) {
  const { id } = await params;
  return <ReportDetailView id={id} />;
}
