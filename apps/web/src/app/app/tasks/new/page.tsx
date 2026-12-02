import type { Metadata } from "next";
import { NewTaskView } from "@/components/app/new-task-view";

export const metadata: Metadata = { title: "New task" };

export default function NewTaskPage() {
  return <NewTaskView />;
}
