import type { ApprovalRequest, AuditEvent, PlanStep, Report, Workflow } from "../schemas";

/**
 * Synthetic demo data. Company and customer names are fictional; timestamps
 * are relative to `now` so the demo always looks current.
 */

export const DEMO_USER = "You (demo)";
export const APPROVAL_TIMEOUT_MS = 15 * 60_000;

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

export type MockDb = {
  workflows: Workflow[];
  approvals: ApprovalRequest[];
  reports: Report[];
  audit: AuditEvent[];
};

type StepSeed = [title: string, tool: string, risk: PlanStep["riskLevel"], status: PlanStep["status"], output?: string];

export function buildSteps(workflowId: string, seeds: StepSeed[]): PlanStep[] {
  return seeds.map(([title, tool, riskLevel, status, output], index) => ({
    id: `${workflowId}-s${index + 1}`,
    order: index + 1,
    title,
    tool,
    riskLevel,
    status,
    output: output ?? null,
  }));
}

export function createSeed(now: number): MockDb {
  const at = (offsetMs: number) => new Date(now - offsetMs).toISOString();

  const workflows: Workflow[] = [
    {
      id: "wf-1042",
      title: "Sales performance review — last 30 days",
      request:
        "Analyze our sales performance for the last 30 days, identify inactive customers, investigate possible reasons for the decline, and prepare an action plan.",
      status: "awaiting_approval",
      requestedBy: DEMO_USER,
      createdAt: at(26 * MINUTE),
      updatedAt: at(3 * MINUTE),
      reportId: null,
      steps: buildSteps("wf-1042", [
        ["Retrieve orders for the last 30 days", "business_db.query", "safe", "completed", "4,812 orders across 1,206 customers"],
        ["Identify inactive customers", "analytics.segment", "safe", "completed", "38 customers with no order in 45+ days"],
        ["Investigate reasons for the decline", "analytics.compare", "safe", "completed", "Decline concentrated in the Northeast region (−18%)"],
        ["Draft re-engagement emails", "llm.draft", "safe", "completed", "38 personalized drafts ready for review"],
        ["Send re-engagement emails", "email.send", "sensitive", "awaiting_approval"],
        ["Compile report with evidence", "report.compile", "safe", "pending"],
      ]),
    },
    {
      id: "wf-1041",
      title: "Mark churned accounts in CRM",
      request: "Find accounts with cancelled subscriptions this month and mark them as churned in the CRM with the cancellation reason.",
      status: "awaiting_approval",
      requestedBy: DEMO_USER,
      createdAt: at(41 * MINUTE),
      updatedAt: at(11 * MINUTE),
      reportId: null,
      steps: buildSteps("wf-1041", [
        ["Find cancelled subscriptions this month", "billing.query", "safe", "completed", "12 cancelled subscriptions"],
        ["Match subscriptions to CRM accounts", "crm.lookup", "safe", "completed", "12 of 12 accounts matched"],
        ["Update CRM status to churned", "crm.update", "sensitive", "awaiting_approval"],
      ]),
    },
    {
      id: "wf-1040",
      title: "Weekly pipeline summary",
      request: "Summarize this week's sales pipeline changes by stage and flag deals at risk.",
      status: "running",
      requestedBy: DEMO_USER,
      createdAt: at(6 * MINUTE),
      updatedAt: at(1 * MINUTE),
      reportId: null,
      steps: buildSteps("wf-1040", [
        ["Load pipeline snapshot", "crm.query", "safe", "completed", "214 open deals"],
        ["Compare with last week", "analytics.compare", "safe", "running"],
        ["Flag deals at risk", "analytics.score", "safe", "pending"],
        ["Compile summary", "report.compile", "safe", "pending"],
      ]),
    },
    {
      id: "wf-1039",
      title: "Q3 regional revenue analysis",
      request: "Break down Q3 revenue by region, compare with Q2, and explain the largest changes.",
      status: "completed",
      requestedBy: DEMO_USER,
      createdAt: at(1 * DAY + 3 * HOUR),
      updatedAt: at(1 * DAY + 2 * HOUR),
      reportId: "rep-311",
      steps: buildSteps("wf-1039", [
        ["Retrieve Q2 and Q3 revenue", "business_db.query", "safe", "completed", "2 quarters, 5 regions"],
        ["Compare regions", "analytics.compare", "safe", "completed", "West +12%, Northeast −9%"],
        ["Explain largest changes", "llm.analyze", "safe", "completed", "3 drivers identified"],
        ["Compile report with evidence", "report.compile", "safe", "completed", "Report rep-311"],
      ]),
    },
    {
      id: "wf-1038",
      title: "Invoice reconciliation — October",
      request: "Reconcile October invoices against payments received and list mismatches.",
      status: "failed",
      requestedBy: DEMO_USER,
      createdAt: at(2 * DAY),
      updatedAt: at(2 * DAY - 4 * MINUTE),
      reportId: null,
      steps: buildSteps("wf-1038", [
        ["Load October invoices", "billing.query", "safe", "completed", "1,904 invoices"],
        ["Load payments from bank feed", "bank.fetch", "safe", "failed", "Bank connector timed out after 30 s (3 retries)"],
        ["Match invoices to payments", "analytics.match", "safe", "skipped"],
      ]),
    },
    {
      id: "wf-1037",
      title: "Discount campaign for dormant accounts",
      request: "Offer a 20% discount to accounts dormant for 90 days.",
      status: "rejected",
      requestedBy: DEMO_USER,
      createdAt: at(3 * DAY),
      updatedAt: at(3 * DAY - 20 * MINUTE),
      reportId: null,
      steps: buildSteps("wf-1037", [
        ["Find dormant accounts", "crm.query", "safe", "completed", "64 accounts"],
        ["Create discount codes", "billing.create_coupon", "sensitive", "skipped"],
        ["Email discount offer", "email.send", "sensitive", "skipped"],
      ]),
    },
    {
      id: "wf-1036",
      title: "Customer churn drivers",
      request: "Identify the main drivers of customer churn over the last 90 days.",
      status: "completed",
      requestedBy: DEMO_USER,
      createdAt: at(5 * DAY),
      updatedAt: at(5 * DAY - 30 * MINUTE),
      reportId: "rep-310",
      steps: buildSteps("wf-1036", [
        ["Retrieve churned accounts", "crm.query", "safe", "completed", "87 accounts"],
        ["Correlate with support tickets", "analytics.correlate", "safe", "completed", "Strong link to onboarding tickets"],
        ["Compile report with evidence", "report.compile", "safe", "completed", "Report rep-310"],
      ]),
    },
  ];

  const approvals: ApprovalRequest[] = [
    {
      id: "ap-207",
      workflowId: "wf-1042",
      workflowTitle: "Sales performance review — last 30 days",
      stepId: "wf-1042-s5",
      action: "Send re-engagement emails",
      reason:
        "38 customers have not ordered in 45+ days. A personalized check-in referencing their last purchase recovered 22% of similar accounts last quarter.",
      riskLevel: "sensitive",
      rollbackPlan: "Emails cannot be recalled once sent. A follow-up correction can be sent to the same list if needed.",
      affectedCount: 38,
      affectedLabel: "customers",
      preview: ["Harbor & Pine Outfitters", "Lumen Dental Group", "Brightwater Cafés", "Northgate Supply Co."],
      status: "pending",
      requestedAt: at(3 * MINUTE),
      expiresAt: new Date(now - 3 * MINUTE + APPROVAL_TIMEOUT_MS).toISOString(),
      decidedAt: null,
      decidedBy: null,
      decisionNote: null,
    },
    {
      id: "ap-206",
      workflowId: "wf-1041",
      workflowTitle: "Mark churned accounts in CRM",
      stepId: "wf-1041-s3",
      action: "Update CRM status to churned",
      reason: "12 subscriptions were cancelled this month but the accounts are still marked active, which inflates the pipeline forecast.",
      riskLevel: "sensitive",
      rollbackPlan: "Each record's previous status is stored in the audit log and can be restored in one step.",
      affectedCount: 12,
      affectedLabel: "CRM records",
      preview: ["Oakridge Analytics", "Pebble Street Bakery", "Vantage Freight"],
      status: "pending",
      requestedAt: at(11 * MINUTE),
      expiresAt: new Date(now - 11 * MINUTE + APPROVAL_TIMEOUT_MS).toISOString(),
      decidedAt: null,
      decidedBy: null,
      decisionNote: null,
    },
    {
      id: "ap-205",
      workflowId: "wf-1037",
      workflowTitle: "Discount campaign for dormant accounts",
      stepId: "wf-1037-s2",
      action: "Create 64 discount codes and email the offer",
      reason: "Dormant accounts responded to discounts in a past campaign.",
      riskLevel: "sensitive",
      rollbackPlan: "Codes can be deactivated; sent emails cannot be recalled.",
      affectedCount: 64,
      affectedLabel: "accounts",
      preview: ["Fieldstone Interiors", "Copperline Studio"],
      status: "rejected",
      requestedAt: at(3 * DAY - 5 * MINUTE),
      expiresAt: new Date(now - 3 * DAY - 5 * MINUTE + APPROVAL_TIMEOUT_MS).toISOString(),
      decidedAt: at(3 * DAY - 20 * MINUTE),
      decidedBy: DEMO_USER,
      decisionNote: "Margin too thin this quarter. Revisit in January.",
    },
  ];

  const reports: Report[] = [
    {
      id: "rep-311",
      workflowId: "wf-1039",
      title: "Q3 regional revenue analysis",
      summary:
        "Q3 revenue grew 4.1% over Q2. Growth came from the West region's new enterprise accounts, partly offset by a decline in the Northeast where two large customers paused orders.",
      createdAt: at(1 * DAY + 2 * HOUR),
      metrics: [
        { label: "Q3 revenue", value: "$2.84M", change: "+4.1%", trend: "up" },
        { label: "West region", value: "$918K", change: "+12.3%", trend: "up" },
        { label: "Northeast region", value: "$402K", change: "−9.2%", trend: "down" },
        { label: "Average order value", value: "$1,240", change: "+0.4%", trend: "flat" },
      ],
      findings: [
        {
          title: "Enterprise deals drove West growth",
          detail: "Three new enterprise accounts contributed 71% of the West region's increase.",
          evidence: "business_db.query · orders where region = West and segment = Enterprise",
        },
        {
          title: "Two customers explain most of the Northeast decline",
          detail: "Northgate Supply Co. and Lumen Dental Group paused recurring orders in August.",
          evidence: "analytics.compare · customer-level revenue delta Q2 → Q3",
        },
      ],
      recommendations: [
        "Schedule account reviews with the two paused Northeast customers.",
        "Replicate the West enterprise playbook in the Central region.",
      ],
    },
    {
      id: "rep-310",
      workflowId: "wf-1036",
      title: "Customer churn drivers",
      summary: "Churned customers were 3.2× more likely to have open onboarding tickets in their first 30 days.",
      createdAt: at(5 * DAY - 30 * MINUTE),
      metrics: [
        { label: "Churned accounts", value: "87", change: "+11", trend: "up" },
        { label: "Churn rate (90 days)", value: "4.6%", change: "+0.7 pt", trend: "up" },
        { label: "With onboarding tickets", value: "61%", change: null, trend: "flat" },
      ],
      findings: [
        {
          title: "Onboarding friction predicts churn",
          detail: "Accounts with unresolved onboarding tickets after 14 days churned at 3.2× the base rate.",
          evidence: "analytics.correlate · support tickets × churn flag",
        },
      ],
      recommendations: ["Escalate onboarding tickets older than 7 days.", "Add a day-14 check-in call for new accounts."],
    },
  ];

  const audit: AuditEvent[] = [
    { id: "ev-1", workflowId: "wf-1042", at: at(26 * MINUTE), actor: "user", message: "Task submitted" },
    { id: "ev-2", workflowId: "wf-1042", at: at(25 * MINUTE), actor: "agent", message: "Plan proposed with 6 steps (1 sensitive)" },
    { id: "ev-3", workflowId: "wf-1042", at: at(25 * MINUTE), actor: "system", message: "Plan validated by policy engine" },
    { id: "ev-4", workflowId: "wf-1042", at: at(21 * MINUTE), actor: "agent", message: "business_db.query returned 4,812 rows" },
    { id: "ev-5", workflowId: "wf-1042", at: at(9 * MINUTE), actor: "agent", message: "38 email drafts created" },
    { id: "ev-6", workflowId: "wf-1042", at: at(3 * MINUTE), actor: "system", message: "Paused for approval: Send re-engagement emails" },
    { id: "ev-7", workflowId: "wf-1041", at: at(41 * MINUTE), actor: "user", message: "Task submitted" },
    { id: "ev-8", workflowId: "wf-1041", at: at(11 * MINUTE), actor: "system", message: "Paused for approval: Update CRM status to churned" },
    { id: "ev-9", workflowId: "wf-1038", at: at(2 * DAY - 4 * MINUTE), actor: "system", message: "bank.fetch failed after 3 retries; workflow stopped" },
    { id: "ev-10", workflowId: "wf-1037", at: at(3 * DAY - 20 * MINUTE), actor: "user", message: "Approval rejected: Margin too thin this quarter" },
  ];

  return { workflows, approvals, reports, audit };
}
