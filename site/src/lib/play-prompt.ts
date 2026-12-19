export interface PlayPromptSkill {
  id: string;
  title: string;
  body: string;
}

export interface PlayPromptInput {
  label: string;
}

export interface PlayPromptData {
  id: string;
  title: string;
  summary: string;
  body: string;
  workflowBody?: string;
  skills: PlayPromptSkill[];
  inputs: PlayPromptInput[];
  outputs: string[];
}

/** Build a copy-ready prompt pack for any one-install play. */
export function buildPlayPrompt(data: PlayPromptData, answers: string[], companyContext?: string): string {
  const lines: string[] = [];
  lines.push(`# ${data.title} — prompt pack`);
  lines.push('');
  lines.push(
    `Paste this whole message into Claude, Codex, Hermes, ChatGPT, Gemini, or another agent. It runs the pmm-commons "${data.title}" play for the answers below and carries the skill instructions it references.`
  );
  lines.push('');
  lines.push('## Your inputs');
  lines.push('');
  data.inputs.forEach((input, index) => {
    lines.push(`**${input.label}**`);
    lines.push((answers[index] ?? '').trim());
    lines.push('');
  });
  lines.push('## How to run this');
  lines.push('');
  lines.push(
    `${companyContext && companyContext.trim() ? 'Use the company context below' : 'If a `company-context.md` file exists in this workspace, read it'} and let it fill gaps in the inputs above. If a required input is missing, ask once and wait. Do not invent metrics, customers, quotes, sources, dates, or owners; mark unknowns \`[to verify]\` or a bracketed gap. Stop at every human checkpoint and wait for explicit approval unless the caller explicitly overrides the stops.`
  );
  lines.push('');
  if (companyContext && companyContext.trim()) {
    lines.push('## Company context (from your builder)');
    lines.push('');
    lines.push(companyContext.trim());
    lines.push('');
  }
  lines.push(`## Play instructions: ${data.title}`);
  lines.push('');
  lines.push(data.body);
  lines.push('');
  if (data.workflowBody) {
    lines.push('## Workflow reference');
    lines.push('');
    lines.push(data.workflowBody);
    lines.push('');
  }
  for (const skill of data.skills) {
    lines.push(`## Skill: ${skill.title} (\`${skill.id}\`)`);
    lines.push('');
    lines.push(skill.body);
    lines.push('');
  }
  lines.push('## Required final output');
  lines.push('');
  lines.push('Return one markdown file with these sections in order:');
  lines.push('');
  data.outputs.forEach((output, index) => {
    lines.push(`${index + 1}. ${output}`);
  });
  lines.push('');
  lines.push('Mark every unproven claim `[to verify]` or a bracketed gap that says what fills it. Do not publish or schedule anything.');
  return lines.join('\n');
}
