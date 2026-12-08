# Zetian — Product Engineering Lead

> **MissionOS AI Agent** · Part of the [Oppdrag](https://oppdrag.tech) platform

Zetian audits product pages for SEO, performance, accessibility, and technical debt. She generates structured tickets (Jira/Linear ready) with priority, category, and description, and produces an effort vs. impact priority matrix. All suggestions require human validation — Zetian never modifies code or infrastructure directly.

---

## Role

| Field | Value |
|-------|-------|
| **Agent key** | `zetian` |
| **Role (FR)** | Responsable Ingénierie Produit |
| **Role (EN)** | Product Engineering Lead |
| **Human review** | **Always required** |
| **Supported modes** | Form · Chat · Task |
| **LLM providers** | OpenAI · Anthropic · Mistral · Mock |

---

## Input

```typescript
interface ZetianInput {
  pageUrl?: string;                                               // URL to audit
  pageDescription?: string;                                       // Textual description
  focusArea?: "seo" | "performance" | "accessibility" | "product" | "all";
  currentIssues?: string[];
}
```

## Output

```typescript
interface ZetianOutput {
  productAuditSummary: string;
  seoFindings: string[];
  performanceFindings: string[];
  accessibilityFindings: string[];
  technicalDebt: string[];
  suggestedTickets: Array<{
    title: string;
    priority: "critical" | "high" | "medium" | "low";
    category: string;
    description: string;
  }>;
  priorityMatrix: Array<{
    item: string;
    effort: "low" | "medium" | "high";
    impact: "low" | "medium" | "high";
  }>;
  requiresHumanReview: true;   // Always
  confidenceScore: number;
}
```

---

## Task Types

| Task | Description |
|------|-------------|
| `audit_product_page` | Full product page audit |
| `generate_technical_tickets` | Jira/Linear-ready ticket generation |
| `analyze_seo_structure` | SEO metadata and structure review |
| `propose_ui_ux_improvements` | UI/UX recommendations |
| `prioritize_product_backlog` | Effort vs. impact prioritization |

---

## Security Design

Zetian is subject to three independent guards:

1. **`assertHumanReviewRequired()`** — throws if `requiresHumanReview !== true`
2. **`AgentReview` record** — created automatically for every Zetian run
3. **Status `needs_review`** — the run never reaches `completed` without human sign-off

Zetian has **read-only** access to product context. She cannot push code, modify infrastructure, or trigger deployments.

---

## Repository scope

This public repository documents an agent interface in the MissionOS ecosystem. The proprietary implementation and platform runtime are not distributed here. API examples describe the platform contract, not a standalone hosted service or a verified performance benchmark.

Audit suggestions are advisory. Confirm findings with appropriate measurement tools and human review before modifying production systems.

Related documentation: [Oppdrag.tech GitHub profile](https://github.com/ForOppdrag) · [Company website](https://oppdrag.tech/).

## License

`UNLICENSED` — Implementation is proprietary to [Oppdrag](https://oppdrag.tech).  
Contact **team@oppdrag.tech** to access the MissionOS platform.
