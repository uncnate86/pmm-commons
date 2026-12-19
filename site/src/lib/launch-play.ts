export interface PlaySkill {
  id: string;
  title: string;
  body: string;
}

export interface PlayData {
  workflow: { id: string; title: string; body: string };
  skills: PlaySkill[];
}

/** Build the copy-ready prompt pack for the Launch in a Box run-it-now page. */
export function buildPrompt(
  data: PlayData,
  product: string,
  audience: string,
  proof: string,
  companyContext?: string
): string {
  const lines: string[] = [];
  lines.push('# Launch in a Box — prompt pack');
  lines.push('');
  lines.push(
    'Paste this whole message into Claude, Codex, Hermes, ChatGPT, Gemini, or another agent. It runs the pmm-commons "Launch in a Box" workflow for the launch below, stops at two human checkpoints, and returns one launch pack.'
  );
  lines.push('');
  lines.push('## Your launch');
  lines.push('');
  lines.push('**1. What are you launching, and when?**');
  lines.push(product);
  lines.push('');
  lines.push('**2. Who is it for, and what do they use today?**');
  lines.push(audience);
  lines.push('');
  lines.push('**3. What proof or notes can you use?**');
  lines.push(proof);
  lines.push('');
  if (companyContext && companyContext.trim()) {
    lines.push('## Company context (from your builder)');
    lines.push('');
    lines.push(companyContext.trim());
    lines.push('');
  }
  lines.push('## How to run this');
  lines.push('');
  lines.push(
    'If a `company-context.md` file exists in this workspace, read it first and let it fill gaps in the three answers above. If a required section is missing, ask once and continue with a labeled assumption.'
  );
  lines.push('');
  lines.push(
    'Follow the workflow and the three skill instructions below in order. Do not invent metrics, customers, quotes, or sources; mark unknowns `[to verify]`. Stop at both human checkpoints and wait for my explicit approval. Do not publish or schedule anything.'
  );
  lines.push('');
  lines.push(`## Workflow: ${data.workflow.title}`);
  lines.push('');
  lines.push(data.workflow.body);
  lines.push('');
  for (const skill of data.skills) {
    lines.push(`## Skill: ${skill.title} (\`${skill.id}\`)`);
    lines.push('');
    lines.push(skill.body);
    lines.push('');
  }
  lines.push('## Required final output');
  lines.push('');
  lines.push('Return one markdown file named `launch-pack-<id>.md` with these sections in this order:');
  lines.push('');
  lines.push('1. `## Positioning canvas` (approved version, with approver and date)');
  lines.push('2. `## Launch brief` (approved version)');
  lines.push('3. `## Announcement copy` (audited version)');
  lines.push('4. `## Messaging audit` (scorecard and issues fixed)');
  lines.push('5. `## Readiness checklist` (table: item, status, owner, due date)');
  lines.push('');
  lines.push(
    'A ready item is `Pass` or has a named owner and a due date before launch. Mark every unproven claim `[to verify]`.'
  );
  return lines.join('\n');
}
