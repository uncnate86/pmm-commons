# Competitive Intel on Autopilot

A weekly competitive intel brief built from public RSS feeds and an agent. Runs on a schedule and routes findings to one delivery channel.

## When to use this

Use this stack when you want a weekly summary of public competitor changes without checking sites by hand. It covers public feeds only; do not use it to collect private or gated information.

## Read this first

Read `company-context.md` if it exists in the working directory. Use its competitor list, ICP, and positioning to decide what counts as a relevant change. If a competitor list is empty, ask once before setup.

## Tools

| Tool | Role in the stack | Cost | Account needed |
|---|---|---|---|
| RSS reader or feed service | Collects public feeds (release notes, blogs, news, job boards) | Free tier available | Yes |
| Agent with scheduled tasks (Claude, Codex, or Hermes) | Reads new items, filters for relevance, writes the brief | Existing subscription or API | Yes |
| Delivery channel (email, Slack, or Notion) | Receives the weekly brief | Free tier available | Yes |

## Setup

1. **Build the source list.** For each competitor in company context, subscribe to its blog RSS, release notes feed, and public job board feed where one exists. Done when every source in the list has a URL, an owner, and a check date.
2. **Filter for relevance.** For every new item, the agent labels it Fact or Inference and tags it to a category: pricing, product, audience, go-to-market, or people. Done when each item has a label, a category, and its source date.
3. **Write the brief.** Summarize changes that match the company context, note items with no impact in one line, and list open questions. Done when the brief has at most five top findings, each cited to a dated source.
4. **Schedule the run.** Set the agent to run every Monday at 8am and deliver to the chosen channel. Done when one manual run produces the brief and the schedule is enabled.
5. **Add a review loop.** Once a month, the owner marks which brief items led to a real action, and removes feeds with no relevant items in 60 days. Done when the review is on the calendar with an owner.

## What runs on a schedule

- **When:** Every Monday at 8am local time.
- **What:** The agent reads new RSS items since the last run, applies the company context filter, and writes the brief in the weekly output format.
- **Where the output goes:** The delivery channel selected in setup, with the full item log stored in the workspace.

## Output format

```markdown
# Competitive intel brief — <date>
## Top findings
- <finding> (Competitor, category, source date)
## No-impact items
- <item> (Competitor, source date)
## Open questions
- <question>
```

## Rules

- Never paste secrets or feed credentials into prompts or repo files. Use environment variables or the tool's secret store.
- Do not invent metrics, customers, quotes, or sources. Mark unknowns as `[to verify]`.
- Use public feeds only. Do not bypass logins or paywalls.
- Keep the weekly brief under 500 words.
