#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export interface DiscussionCategoryPlan {
  name: string;
  emoji: string;
  description: string;
  welcomeTitle: string;
  welcomeBody: string;
}

export const DISCUSSION_CATEGORIES: DiscussionCategoryPlan[] = [
  {
    name: 'Show your workflow',
    emoji: ':hammer_and_wrench:',
    description: 'Share a workflow you ran, the agent you used, and what you would change.',
    welcomeTitle: 'Welcome: show us what you are running',
    welcomeBody:
      'Post a workflow, a screenshot of the output, or a small win. Say which agent you used (Claude, Codex, Hermes, ChatGPT, Gemini), what inputs you gave it, and what you would change next time. No customer data or secrets.',
  },
  {
    name: 'Skill requests',
    emoji: ':bulb:',
    description: 'Request a skill, workflow, or stack recipe you wish existed.',
    welcomeTitle: 'Welcome: request a skill or workflow',
    welcomeBody:
      'Describe the job to be done, what you do today, where it breaks, and the output you want. Use the skill-request issue form if you want it tracked as an issue. Accepted requests become pull requests.',
  },
  {
    name: 'Tool setups',
    emoji: ':toolbox:',
    description: 'Share how you wired tools together: RSS, agents, notes, delivery channels.',
    welcomeTitle: 'Welcome: share your tool setup',
    welcomeBody:
      'Show the stack: which tools, what runs on a schedule, where the output lands, and what it costs. Remove API keys and account details before posting. Stack recipes can be contributed as folders under stacks/.',
  },
  {
    name: 'Office hours',
    emoji: ':calendar:',
    description: 'Monthly workflow teardown schedule, questions, and recordings.',
    welcomeTitle: 'Welcome: office hours and monthly teardowns',
    welcomeBody:
      'Once a month, one contributor walks through one workflow: inputs, agent, human checkpoints, output, and what failed. Post questions and topic requests here. Dates and recordings will be pinned in this category.',
  },
];

export interface SetupOptions {
  repo: string;
  dryRun: boolean;
}

function ghApi(args: string[]): string {
  return execFileSync('gh', ['api', ...args], { encoding: 'utf8' }).trim();
}

function graphql(query: string, variables: Record<string, string>): Record<string, unknown> {
  const args = ['graphql', '-f', `query=${query}`];
  for (const [key, value] of Object.entries(variables)) {
    args.push('-f', `${key}=${value}`);
  }
  return JSON.parse(ghApi(args)) as Record<string, unknown>;
}

interface RepoInfo {
  id: string;
  hasDiscussionsEnabled: boolean;
  discussionCategories: { nodes: { id: string; name: string }[] };
}

export interface PlannedAction {
  action: 'enable-discussions' | 'create-category' | 'create-discussion' | 'skip';
  target: string;
  detail: string;
}

/**
 * Pure planner: given current repo state, decide what the setup script would do.
 * Exported so tests can verify the plan without touching GitHub.
 */
export function planSetup(
  state: {
    hasDiscussionsEnabled: boolean;
    categories: { id: string; name: string }[];
    discussions: { title: string; categoryName: string }[];
  }
): PlannedAction[] {
  const actions: PlannedAction[] = [];
  if (!state.hasDiscussionsEnabled) {
    actions.push({
      action: 'enable-discussions',
      target: 'repository',
      detail: 'Enable GitHub Discussions on the repository',
    });
  }

  const categoryIdByName = new Map(state.categories.map((c) => [c.name, c.id]));
  for (const category of DISCUSSION_CATEGORIES) {
    let categoryId = categoryIdByName.get(category.name);
    if (!categoryId) {
      actions.push({
        action: 'create-category',
        target: category.name,
        detail: `Create category "${category.name}" ${category.emoji}`,
      });
    }
    const hasWelcome = state.discussions.some(
      (d) => d.categoryName === category.name && d.title === category.welcomeTitle
    );
    if (!hasWelcome) {
      actions.push({
        action: 'create-discussion',
        target: `${category.name} / ${category.welcomeTitle}`,
        detail: `Create one welcome discussion in "${category.name}"`,
      });
    } else {
      actions.push({
        action: 'skip',
        target: `${category.name} / ${category.welcomeTitle}`,
        detail: 'Welcome discussion already exists',
      });
    }
  }
  return actions;
}

async function runLive(options: SetupOptions): Promise<void> {
  const [owner, name] = options.repo.split('/');
  if (!owner || !name) throw new Error(`--repo must be owner/name (got "${options.repo}")`);

  // 1. Enable discussions (idempotent).
  ghApi(['-X', 'PATCH', `repos/${options.repo}`, '-f', 'has_discussions=true']);

  const query = `
    query($owner: String!, $name: String!) {
      repository(owner: $owner, name: $name) {
        id
        hasDiscussionsEnabled
        discussionCategories(first: 25) { nodes { id name } }
        discussions(first: 50) { nodes { title category { name } } }
      }
    }
  `;
  type GraphqlRepo = {
    data: {
      repository: {
        id: string;
        hasDiscussionsEnabled: boolean;
        discussionCategories: { nodes: { id: string; name: string }[] };
        discussions: { nodes: { title: string; category: { name: string } }[] };
      };
    };
  };
  const first = graphql(query, { owner, name }) as unknown as GraphqlRepo;
  const repo = first.data.repository;

  const actions = planSetup({
    hasDiscussionsEnabled: repo.hasDiscussionsEnabled,
    categories: repo.discussionCategories.nodes,
    discussions: repo.discussions.nodes.map((d) => ({
      title: d.title,
      categoryName: d.category.name,
    })),
  });

  const categoryIds = new Map(repo.discussionCategories.nodes.map((c) => [c.name, c.id]));

  for (const category of DISCUSSION_CATEGORIES) {
    let categoryId = categoryIds.get(category.name);
    if (!categoryId) {
      const created = graphql(
        `mutation($repositoryId: ID!, $name: String!, $emoji: String!, $description: String!) {
          createDiscussionCategory(input: {repositoryId: $repositoryId, name: $name, emoji: $emoji, description: $description}) {
            discussionCategory { id name }
          }
        }`,
        {
          repositoryId: repo.id,
          name: category.name,
          emoji: category.emoji,
          description: category.description,
        }
      ) as unknown as {
        data: { createDiscussionCategory: { discussionCategory: { id: string } } };
      };
      categoryId = created.data.createDiscussionCategory.discussionCategory.id;
      categoryIds.set(category.name, categoryId);
      console.log(`Created category: ${category.name}`);
    }

    const needsWelcome = actions.some(
      (a) => a.action === 'create-discussion' && a.target.startsWith(`${category.name} / `)
    );
    if (needsWelcome) {
      graphql(
        `mutation($repositoryId: ID!, $categoryId: ID!, $title: String!, $body: String!) {
          createDiscussion(input: {repositoryId: $repositoryId, categoryId: $categoryId, title: $title, body: $body}) {
            discussion { url }
          }
        }`,
        {
          repositoryId: repo.id,
          categoryId,
          title: category.welcomeTitle,
          body: category.welcomeBody,
        }
      );
      console.log(`Created discussion: ${category.name} / ${category.welcomeTitle}`);
    } else {
      console.log(`Skipped existing discussion: ${category.name} / ${category.welcomeTitle}`);
    }
  }
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  let repo = process.env.GITHUB_REPOSITORY ?? 'uncnate86/pmm-commons';
  let dryRun = false;

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--repo') repo = args[++i] ?? repo;
    else if (arg === '--dry-run') dryRun = true;
    else if (arg === '--help' || arg === '-h') {
      console.log('Usage: tsx tools/setup-github.ts [--repo owner/name] [--dry-run]');
      return;
    } else {
      console.error(`Unknown argument: ${arg}`);
      process.exit(2);
    }
  }

  if (dryRun) {
    const actions = planSetup({
      hasDiscussionsEnabled: false,
      categories: [],
      discussions: [],
    });
    console.log(`Dry run for ${repo}:`);
    for (const action of actions) {
      console.log(`- [${action.action}] ${action.target}: ${action.detail}`);
    }
    return;
  }

  if (!process.env.GH_TOKEN && !process.env.GITHUB_TOKEN) {
    console.error('error: set GH_TOKEN or GITHUB_TOKEN (needs repo and discussions write permission), or run with --dry-run');
    process.exit(1);
  }
  await runLive({ repo, dryRun });
}

const isEntryPoint =
  process.argv[1] !== undefined && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isEntryPoint) {
  main().catch((error) => {
    console.error(`error: ${(error as Error).message}`);
    process.exit(1);
  });
}

export { REPO_ROOT };
