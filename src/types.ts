// ─── Zetian — Product Engineering Lead ────────────────────────────────────────
// Part of the MissionOS AI Agent Platform by Oppdrag
// IMPORTANT: requiresHumanReview is ALWAYS true for Zetian.
// Zetian never modifies code or infrastructure directly.

export type FocusArea = "seo" | "performance" | "accessibility" | "product" | "all";
export type Priority = "critical" | "high" | "medium" | "low";
export type EffortLevel = "low" | "medium" | "high";

export interface ZetianInput {
  /** URL of the page to audit */
  pageUrl?: string;
  /** Textual description of the page/feature to audit */
  pageDescription?: string;
  /** Focus area for the audit */
  focusArea?: FocusArea;
  /** Known issues to investigate */
  currentIssues?: string[];
}

export interface SuggestedTicket {
  title: string;
  priority: Priority;
  category: string;
  description: string;
}

export interface PriorityMatrixItem {
  item: string;
  effort: EffortLevel;
  impact: EffortLevel;
}

export interface ZetianOutput {
  productAuditSummary: string;
  seoFindings: string[];
  performanceFindings: string[];
  accessibilityFindings: string[];
  technicalDebt: string[];
  /** Structured tickets ready for Jira/Linear import */
  suggestedTickets: SuggestedTicket[];
  /** Effort vs. impact prioritization */
  priorityMatrix: PriorityMatrixItem[];
  /** Always true — Zetian never makes product decisions autonomously */
  requiresHumanReview: true;
  confidenceScore: number;
}

export interface AgentContext {
  missionId?: string;
  expertId?: string;
  companyId?: string;
  freeTextContext?: string;
  source?: "manual_chat" | "form" | "admin" | "cockpit";
}

export interface AgentResult<T = Record<string, unknown>> {
  success: boolean;
  agentRunId: string;
  output: T;
  requiresHumanReview: true;
  error?: string;
}

export const ZETIAN_TASK_TYPES = [
  "audit_product_page",
  "generate_technical_tickets",
  "analyze_seo_structure",
  "propose_ui_ux_improvements",
  "prioritize_product_backlog",
] as const;

export type ZetianTaskType = (typeof ZETIAN_TASK_TYPES)[number];
