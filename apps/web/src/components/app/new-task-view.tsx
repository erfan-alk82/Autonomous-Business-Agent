"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Hand, ListChecks, Send, Sparkles } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field, Textarea } from "@/components/ui/field";
import { useCreateTask } from "@/lib/api/queries";
import { createTaskSchema, type CreateTaskInput } from "@/lib/api/schemas";
import { cn } from "@/lib/cn";
import { useToast } from "@/lib/stores/toast-store";
import { PageHeader } from "./page-header";

const MAX_REQUEST_LENGTH = 2000;

const TIMEFRAMES: readonly { value: CreateTaskInput["timeframe"]; label: string }[] = [
  { value: "7d", label: "Last 7 days" },
  { value: "30d", label: "Last 30 days" },
  { value: "90d", label: "Last 90 days" },
];

const EXAMPLES = [
  "Analyze our sales performance, identify inactive customers, investigate the decline, and prepare an action plan.",
  "Find customers whose order volume dropped by more than 30% and draft a check-in email for each.",
  "Summarize support tickets by topic and flag recurring product issues for the product team.",
] as const;

const NEXT_STEPS = [
  { icon: Sparkles, text: "An agent drafts a step-by-step plan from your request." },
  { icon: ListChecks, text: "The policy engine checks every step. Safe, read-only steps run automatically." },
  { icon: Hand, text: "Anything that changes data or contacts people waits for your approval." },
] as const;

export function NewTaskView() {
  const router = useRouter();
  const showToast = useToast();
  const createTask = useCreateTask();

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors },
  } = useForm<CreateTaskInput>({
    resolver: zodResolver(createTaskSchema),
    defaultValues: { request: "", timeframe: "30d" },
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const requestValue = useWatch({ control, name: "request" });
  const selectedTimeframe = useWatch({ control, name: "timeframe" });

  function onSubmit(values: CreateTaskInput) {
    createTask.mutate(values, {
      onSuccess: (workflow) => {
        showToast({ tone: "success", message: `Task submitted. The agent is planning “${workflow.title}”.` });
        router.push(`/app/workflows/${workflow.id}`);
      },
      onError: () =>
        showToast({ tone: "error", message: "The task could not be submitted. Your text is still here; try again." }),
    });
  }

  return (
    <>
      <PageHeader
        eyebrow={
          <Link href="/app" className="inline-flex items-center gap-1.5 hover:text-accent">
            <ArrowLeft aria-hidden="true" className="size-3.5" />
            Overview
          </Link>
        }
        title="New task"
        description="Describe what you need in plain language, the way you would brief a colleague."
      />

      <div className="grid gap-8 xl:grid-cols-[1.6fr_1fr]">
        <Card className="p-6">
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-7">
            <Field
              label="What should the agent do?"
              hint="Include the goal, the data to look at, and what you want back."
              error={errors.request?.message}
            >
              {(control) => (
                <div>
                  <Textarea
                    {...control}
                    {...register("request")}
                    rows={6}
                    maxLength={MAX_REQUEST_LENGTH}
                    placeholder="e.g. Analyze our sales for the last 30 days and identify customers who stopped ordering"
                  />
                  <p className="mt-1.5 text-right text-xs text-muted tabular-nums" aria-hidden="true">
                    {requestValue.length.toLocaleString("en")} / {MAX_REQUEST_LENGTH.toLocaleString("en")}
                  </p>
                </div>
              )}
            </Field>

            <div>
              <p className="text-sm font-medium" id="examples-label">
                Or start from an example
              </p>
              <ul aria-labelledby="examples-label" className="mt-2 flex flex-col gap-2">
                {EXAMPLES.map((example) => (
                  <li key={example}>
                    <button
                      type="button"
                      onClick={() => setValue("request", example, { shouldValidate: Boolean(errors.request) })}
                      className="w-full rounded-xl border border-dashed border-line px-3.5 py-2.5 text-left text-sm text-muted transition-colors hover:border-ink/30 hover:text-ink"
                    >
                      {example}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <fieldset>
              <legend className="text-sm font-medium">Time period</legend>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {TIMEFRAMES.map(({ value, label }) => (
                  <label
                    key={value}
                    className={cn(
                      "flex cursor-pointer items-center justify-center rounded-xl border px-3 py-2.5 text-sm transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent",
                      selectedTimeframe === value
                        ? "border-ink bg-ink font-medium text-paper"
                        : "border-line bg-surface text-muted hover:text-ink",
                    )}
                  >
                    <input type="radio" value={value} {...register("timeframe")} className="sr-only" />
                    {label}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="flex flex-col-reverse gap-2 border-t border-line pt-6 sm:flex-row sm:justify-end">
              <Link href="/app" className="inline-flex h-10 items-center justify-center px-4 text-sm text-muted hover:text-ink">
                Cancel
              </Link>
              <Button type="submit" isLoading={createTask.isPending}>
                <Send aria-hidden="true" className="size-4" />
                Submit task
              </Button>
            </div>
          </form>
        </Card>

        <aside aria-labelledby="next-heading" className="h-fit rounded-2xl border border-line p-6">
          <h2 id="next-heading" className="font-display text-2xl">
            What happens next
          </h2>
          <ol className="mt-5 space-y-5">
            {NEXT_STEPS.map(({ icon: Icon, text }, index) => (
              <li key={text} className="flex gap-3 text-sm leading-6">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-sunken">
                  <Icon aria-hidden="true" className={cn("size-3.5", index === 2 ? "text-accent" : "text-muted")} />
                </span>
                {text}
              </li>
            ))}
          </ol>
          <p className="mt-6 border-t border-line pt-5 text-xs leading-5 text-muted">
            In this preview, agents work on mock data and finish in a few seconds. You can follow every step live.
          </p>
        </aside>
      </div>
    </>
  );
}
