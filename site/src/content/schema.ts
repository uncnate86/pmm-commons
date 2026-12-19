import { z } from 'zod';

export const ROLES = [
  'pmm',
  'pm',
  'enablement',
  'ci',
  'content',
  'devrel',
  'se',
  'revops',
  'founder',
] as const;

export const TOOLS = [
  'claude',
  'codex',
  'chatgpt',
  'hermes',
  'gemini',
  'generic',
] as const;

export const TYPES = ['skill', 'workflow', 'stack'] as const;

export const STATUSES = [
  'draft',
  'graded',
  'peer-tested',
  'approved',
  'deprecated',
] as const;

export const REVIEW_VERDICTS = ['pass', 'fail'] as const;

export const LICENSES = ['MIT', 'CC-BY-4.0'] as const;

export type Role = (typeof ROLES)[number];
export type Tool = (typeof TOOLS)[number];
export type ItemType = (typeof TYPES)[number];
export type Status = (typeof STATUSES)[number];

export const ID_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const SEMVER_RE =
  /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/;
export const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export const GRADER_THRESHOLD = 80;

/** Files every item folder must contain, keyed by type. */
export const REQUIRED_FILES: Record<ItemType, string[]> = {
  skill: ['SKILL.md', 'meta.yaml', 'README.md'],
  workflow: ['WORKFLOW.md', 'meta.yaml', 'README.md'],
  stack: ['STACK.md', 'meta.yaml', 'README.md'],
};

/** Folder under the repo root that holds each item type. */
export const TYPE_DIRS: Record<ItemType, string> = {
  skill: 'skills',
  workflow: 'workflows',
  stack: 'stacks',
};

const dateString = z.preprocess(
  (value) => (value instanceof Date ? value.toISOString().slice(0, 10) : value),
  z.string().regex(DATE_RE, 'must be a date in YYYY-MM-DD form')
);

export const LINKEDIN_RE =
  /^https:\/\/(?:[a-z]{2,3}\.)?linkedin\.com\/(?:in|company)\/[A-Za-z0-9._%\-]+\/?$/;

export const authorSchema = z.object({
  github: z.string().min(1, 'must be a GitHub handle'),
  name: z.string().min(1).optional(),
  role: z.string().min(1).optional(),
  company: z.string().min(1).optional(),
  linkedin: z
    .string()
    .regex(LINKEDIN_RE, 'must be a LinkedIn URL like https://www.linkedin.com/in/your-handle/')
    .optional(),
});

export const reviewSchema = z.object({
  github: z.string().min(1, 'must be a GitHub handle'),
  date: dateString,
  verdict: z.enum(REVIEW_VERDICTS),
  notes_url: z.string().url('must be a URL').optional(),
});

export function createMetaSchema(taxonomy: { jobs: string[] }) {
  const jobIds = taxonomy.jobs;
  if (jobIds.length === 0) {
    throw new Error('taxonomy.yaml must list at least one job');
  }

  return z
    .object({
      id: z.string().regex(ID_RE, 'must be kebab-case (lowercase letters, digits, single hyphens)'),
      type: z.enum(TYPES),
      title: z.string().min(2, 'must be at least 2 characters').max(80, 'must be 80 characters or fewer'),
      summary: z
        .string()
        .min(10, 'must be at least 10 characters')
        .max(140, 'must be 140 characters or fewer'),
      version: z.string().regex(SEMVER_RE, 'must be semver (for example 1.0.0)'),
      status: z.enum(STATUSES),
      roles: z.array(z.enum(ROLES)).min(1, 'must list at least one role'),
      jobs: z.array(z.enum(jobIds as [string, ...string[]])).min(1, 'must list at least one job'),
      tools: z.array(z.enum(TOOLS)).min(1, 'must list at least one tool'),
      inputs: z.array(z.string().min(1)).default([]),
      outputs: z.array(z.string().min(1)).default([]),
      context_file: z.boolean().default(false),
      authors: z.array(authorSchema).min(1, 'must list at least one author'),
      depends_on: z.array(z.string().regex(ID_RE, 'must be a kebab-case item id')).default([]),
      credit: z.string().min(1).max(240).optional(),
      license: z.enum(LICENSES).default('CC-BY-4.0'),
      created: dateString,
      updated: dateString,
      reviews: z.array(reviewSchema).default([]),
      grader_score: z
        .number()
        .int('must be a whole number')
        .min(0, 'must be between 0 and 100')
        .max(100, 'must be between 0 and 100')
        .optional(),
      approved_by: z.array(z.string().min(1, 'must be a GitHub handle')).default([]),
    })
    .superRefine((meta, ctx) => {
      if (meta.updated < meta.created) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['updated'],
          message: `updated (${meta.updated}) must not be earlier than created (${meta.created})`,
        });
      }
      if (meta.depends_on.includes(meta.id)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['depends_on'],
          message: 'must not list the item itself',
        });
      }
    });
}

export type Meta = z.infer<ReturnType<typeof createMetaSchema>>;
export type Review = z.infer<typeof reviewSchema>;
export type Author = z.infer<typeof authorSchema>;
