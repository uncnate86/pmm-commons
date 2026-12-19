export interface CompetitorRow {
  name: string;
  category: string;
  strength: string;
  weakness: string;
}

export interface CompanyContextFields {
  productName: string;
  productSentence: string;
  buyer: string;
  pricing: string;
  segment: string;
  trigger: string;
  jobs: string;
  objections: string;
  competitors: CompetitorRow[];
  voice: string;
  wordsUse: string;
  wordsAvoid: string;
  proof: string;
  category: string;
  wedge: string;
  alternative: string;
  message: string;
}

export const EMPTY_COMPANY_CONTEXT: CompanyContextFields = {
  productName: '',
  productSentence: '',
  buyer: '',
  pricing: '',
  segment: '',
  trigger: '',
  jobs: '',
  objections: '',
  competitors: [
    { name: '', category: '', strength: '', weakness: '' },
    { name: '', category: '', strength: '', weakness: '' },
    { name: '', category: '', strength: '', weakness: '' },
  ],
  voice: '',
  wordsUse: '',
  wordsAvoid: '',
  proof: '',
  category: '',
  wedge: '',
  alternative: '',
  message: '',
};

function row(cells: string[]): string {
  return `| ${cells.map((cell) => cell.replace(/\|/g, '/').replace(/\n+/g, ' ').trim()).join(' | ')} |`;
}

/** Build a filled company-context.md from the builder fields. */
export function buildCompanyContext(fields: CompanyContextFields): string {
  const competitors = fields.competitors.filter((c) =>
    [c.name, c.category, c.strength, c.weakness].some((v) => v.trim().length > 0)
  );
  const tableRows = (competitors.length > 0 ? competitors : EMPTY_COMPANY_CONTEXT.competitors).map((c) =>
    row([c.name, c.category, c.strength, c.weakness])
  );
  const lines = [
    '# Company Context',
    '',
    '> Fill in this file once. Every item with `context_file: true` tells the agent to read it before it starts.',
    '> Generated with the pmm-commons company context builder. Keep this file out of public repos if it contains confidential material.',
    '',
    '## Product',
    '',
    `- **Product name:** ${fields.productName.trim()}`,
    `- **What it does (one sentence):** ${fields.productSentence.trim()}`,
    `- **Who buys it:** ${fields.buyer.trim()}`,
    `- **How it is priced:** ${fields.pricing.trim()}`,
    '',
    '## ICP',
    '',
    `- **Primary segment:** ${fields.segment.trim()}`,
    `- **Trigger event (what makes a buyer look):** ${fields.trigger.trim()}`,
    `- **Jobs to be done:** ${fields.jobs.trim()}`,
    `- **Common objections:** ${fields.objections.trim()}`,
    '',
    '## Competitors',
    '',
    '| Competitor | Category | Strength | Weakness |',
    '|---|---|---|---|',
    ...tableRows,
    '',
    '## Voice and proof',
    '',
    `- **Voice (three adjectives):** ${fields.voice.trim()}`,
    `- **Words we use:** ${fields.wordsUse.trim()}`,
    `- **Words we avoid:** ${fields.wordsAvoid.trim()}`,
    `- **Proof points (metrics, logos, quotes that are public):** ${fields.proof.trim()}`,
    '',
    '## Positioning',
    '',
    `- **Category we compete in:** ${fields.category.trim()}`,
    `- **Our wedge (one sentence):** ${fields.wedge.trim()}`,
    `- **Primary alternative (including "do nothing"):** ${fields.alternative.trim()}`,
    `- **Message we repeat everywhere:** ${fields.message.trim()}`,
    '',
  ];
  return lines.join('\n');
}
