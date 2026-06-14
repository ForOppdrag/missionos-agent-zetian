import type { ZetianInput, ZetianOutput, AgentContext, AgentResult, ZetianTaskType } from "./types";

export type { ZetianInput, ZetianOutput, AgentContext, AgentResult, ZetianTaskType };
export { ZETIAN_TASK_TYPES } from "./types";

/**
 * Zetian — Product Engineering Lead
 *
 * Audits product pages for SEO, performance, accessibility, and technical debt.
 * Generates structured tickets (Jira/Linear ready) with priority, category,
 * and description. Produces an effort vs. impact priority matrix.
 *
 * ⚠️  requiresHumanReview is ALWAYS true for Zetian.
 * Zetian never modifies code, database, or infrastructure directly.
 * All suggestions must be reviewed and approved before implementation.
 *
 * Supports form mode, chat mode, and manual task mode.
 *
 * Licensed implementation — available via the MissionOS platform.
 * Contact: team@oppdrag.tech | https://oppdrag.tech/missionos
 */
export async function runZetianAgent(
  _input: ZetianInput,
  _context?: AgentContext,
  _userId?: string
): Promise<AgentResult<ZetianOutput>> {
  throw new Error(
    "Zetian requires a MissionOS license. See https://oppdrag.tech/missionos"
  );
}

export async function runZetianChat(params: {
  message: string;
  conversationId?: string;
  context?: AgentContext;
  userId?: string;
}): Promise<{ conversationId: string; reply: string; requiresHumanReview: true }> {
  void params;
  throw new Error(
    "Zetian chat mode requires a MissionOS license. See https://oppdrag.tech/missionos"
  );
}

export async function runZetianTask(params: {
  taskType: ZetianTaskType;
  instruction: string;
  input: ZetianInput;
  context?: AgentContext;
  userId?: string;
}): Promise<AgentResult<ZetianOutput>> {
  void params;
  throw new Error(
    "Zetian task mode requires a MissionOS license. See https://oppdrag.tech/missionos"
  );
}
