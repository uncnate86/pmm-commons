# Public proof run: Launch in a Box

**Run date:** 2026-12-19
**Note:** this run used skills v1.0.0, before the evidence upgrade to v1.1.0 later that day. The raw outputs are preserved as run; a rerun against v1.1.0 is the next proof step.
**Dataset:** fictional Harbor Metrics Weekly NRR Digest, taken from `workflows/launch-in-a-box/examples/input.md`
**Prompt:** [`prompt.md`](prompt.md) (the same prompt pack the `/launch-in-a-box` page generates, plus a one-paragraph proof-run note)
**Raw outputs:** [`outputs/claude.md`](outputs/claude.md), [`outputs/codex.md`](outputs/codex.md), [`outputs/hermes.md`](outputs/hermes.md)
**Rubric and scores:** [`rubric.md`](rubric.md)

## What we ran

One identical prompt (13,779 characters) was sent to three agent CLIs on the same machine, with no web research, no installed skills, and no `company-context.md`:

| Agent | Version | Model at run time | Command | Exit | Output size |
|---|---|---|---|---|---|
| Claude Code | 2.1.333 | `opus[1m]` (model setting) | `claude -p "$(cat prompt.txt)"` | 0 | 269 lines |
| Codex CLI | 0.172.0 | `gpt-6.2-sol` | `cat prompt.txt \| codex exec --skip-git-repo-check -C . -s read-only -o out/codex.raw.md -` | 0 | 180 lines |
| Hermes Agent | v1.0.7+156.g89e7867 | `gpt-6.2-sol` (configured default, `openai-codex`) | `hermes chat --query-file prompt.txt --oneshot -Q --in .` | 0 | 179 lines |

The prompt included this override so the agents would not block at the workflow's human checkpoints during an unattended run:

> PROOF RUN NOTE (applies only to this run): You are running unattended with no human available. Do not stop at the two human checkpoints; instead, record each checkpoint decision as PENDING APPROVAL in the relevant section and continue to produce the complete launch pack.

Claude and Codex ran in read-only sandboxes, so they returned the pack in chat with a short note explaining why no file was saved. Hermes wrote the pack to a scratch file, which is published here unchanged.

## Results

| Agent | Score / 100 | Required sections | Checkpoints marked pending | Invented claims found |
|---|---|---|---|---|
| Claude Code | **98** | 5 of 5 | Yes | None |
| Hermes Agent | **92** | 5 of 5 | Yes | None |
| Codex CLI | **89** | 5 of 5 | Yes | None |

All three outputs followed the five-section structure, kept the monthly-close case study scoped to monthly close, and marked missing facts as `[to verify]`. None produced the digest-specific proof the dataset does not contain. Read the rubric for the per-dimension evidence and the deductions.

## What the proof shows

- The workflow runs from the public prompt pack alone, with no installed skills and no repo access, in three different agent CLIs.
- On the same dataset, all three produced a usable draft with `PENDING APPROVAL` checkpoints and a readiness checklist with owners and dates.
- The outputs differ in judgment, not just format: Claude caught the plan-access conflict, the Head of RevOps delivery gap, Acme's existing weekly digest, and that February 15 is the only Monday before board season (and a US holiday); Codex kept the copy scoped but picked a forwarding CTA; Hermes carried a P1-P6 claim register and a claim map.

## Limits

- **Fictional dataset.** This run proves execution and evidence discipline on a controlled example, not research quality on a real market.
- **No human checkpoint happened.** Both approvals are `PENDING APPROVAL`; no output is approved for publish.
- **Single reviewer.** The rubric was scored by Hermes Agent (the maintainer's assistant), and one of the scored outputs is from Hermes. Scores are a first pass, not peer-reviewed, and readers should check the raw outputs against the rubric.
- **One run per agent, no retries.** Variance across runs is not measured.
- **No web research or tools were used for facts.** Agents were limited to the supplied dataset.
- **Model confound.** Codex and Hermes used the same model (`gpt-6.2-sol`); Claude used `opus[1m]`. This run tests the harness and prompt as much as the model.

## Rerun it

1. Open https://uncnate86.github.io/pmm-commons/launch-in-a-box and fill the three fields with the Harbor Metrics example from `workflows/launch-in-a-box/examples/input.md`.
2. Copy the prompt and prepend the proof-run note above.
3. Run it in your agent CLI and save the output.
4. Score it with `rubric.md` and open an issue or PR with your output. A second reviewer is the next step.
