# I Gave 3 Coding Agents the Same Bug. One Changed Nothing.

**Tool:** [Orca](https://github.com/stablyai/orca) 1.4.310  
**Licence:** MIT  
**Kind:** own test  
**Tested on:** 2026-12-14  
**Published on:** 2026-12-14

## What the tool claims

Orca describes itself as a free, open-source tool for managing multiple coding agents, giving each agent its own Git worktree.

## What we tested

We gave Claude Code, Codex and OpenCode the identical bug-fix task on a small dependency-free seat-picker app, each in its own Git worktree of one workspace starting from the same commit. The task and acceptance list are in the prompts. Each fix was judged by clicking through the app in Chrome by hand with the sequence A1, A2, A1, A2, A3, A3, A1, A1 and checking seat count, total, Continue state and pressed states. The merge-conflict clip comes from a separate, controlled overlap test, not from the agents' work.

- Models: Claude Code with Haiku 4.5, Codex with GPT-6-Luna (low reasoning), OpenCode with Muse Ember 1.1 Free
- Runs: 1
- Environment: Orca 1.4.310 on Apple Silicon (macOS 27.2.1); Claude Code 2.1.312, Codex CLI 0.165.0, OpenCode 2.2.5

## Results

| Measure | Value | Note |
|---|---|---|
| Agents that passed the manual browser check, of 3 | 2 | Claude Code and OpenCode. |
| Agents whose diff was empty (0 bytes), of 3 | 1 | Codex reported success but changed no file. |
| Claude Code (Haiku 4.5) time to finish | 59.69 s | Passed. |
| OpenCode (Muse Ember 1.1 Free) time to finish | 51.69 s | Passed. |
| Codex (GPT-6-Luna, low) time to finish | 12.10 s | Empty diff; failed the browser check. |
| Unmodified baseline: total shown after a select/deselect sequence that should end at $0.00 | $96.00 | The bug accumulates charges on repeated toggling. |

## Verdict

Two fixed it; one didn't change a single line.

## Limits

- One task, one run per agent: not a ranking or a verdict on any product.
- The agents ran different models and CLI settings, so differences are not attributable to the CLI alone.
- Pass or fail was a manual browser click-through; no automated tests were written.
- Times are wall-clock from start to each agent's completion marker.
- Separate worktrees can still conflict: the merge-conflict clip is a separate controlled overlap test and Orca did not resolve it.
- Building features in parallel was not tested; the video's claim rests on Orca's documented workflow.
- Orca is free; agent subscriptions or API use may cost money. Actual charges were not measured.
- The Homebrew install command is documented but was not run; the DMG was used.

## Prompts and commands

### The exact bug-fix task sent to all three agents

prompt · [prompts/same-task-prompt.txt](prompts/same-task-prompt.txt)

```text
Fix the seat picker's selection summary. Use only index.html and app.js in your current disposable worktree. Do not access parent directories, use the network, invoke other agents, install anything, write tests, or commit. Make the smallest clear fix. Preserve the existing interface and $12 seat price. Acceptance: initially 0 seats/$0.00 with Continue disabled; select A1 then A2: 1/$12.00 then 2/$24.00; deselect A1 then A2: 1/$12.00 then 0/$0.00 with Continue disabled at zero only; toggling any seat repeatedly must not accumulate charges, and pressed states must follow selection. End with your implementation summary and any verification you actually performed.
```

### OpenCode permission rules used in the run

config · [prompts/opencode-jsonc.txt](prompts/opencode-jsonc.txt)

```text
{
  "$schema": "https://opencode.ai/config.json",
  "permissions": [
    {"action":"external_directory","resource":"*","effect":"deny"},
    {"action":"shell","resource":"*","effect":"deny"},
    {"action":"subagent","resource":"*","effect":"deny"},
    {"action":"edit","resource":"*","effect":"ask"}
  ]
}
```

### Prompt templates: independent candidates, decompose, worker, review, conflict (not part of the measured run)

prompt · [prompts/prompt-templates.txt](prompts/prompt-templates.txt)

```text
The bug-fix task used in the experiment is in same-task-prompt.txt. Send it verbatim.
The prompts below are templates. They were not part of the measured run.

## Same task, independent candidates

Fix the behavior described below. Work only in [FILES] and only inside this checkout. Do not use the network, invoke other agents, install anything, commit or push. Make the smallest clear change.
Acceptance: [ACTION -> OBSERVABLE RESULT, one per line]
End with the files you changed and only the verification you actually performed.

## Decompose a feature

Do not edit any file yet. Split [FEATURE] into independently reviewable tasks. For each task give: owned files (no file in two tasks), shared interface, acceptance checks, what it depends on, and merge order. Flag every place where two tasks would write the same file.

## One worker on one slice

You own [FILES] only. The shared interface is [INTERFACE]; do not change it. Implement [TASK]. If you need a change outside your files, stop and describe it instead of editing. End with the files changed and the checks you ran.

## Review a candidate

Compare this branch with [BASE_SHA] against the acceptance list. Report reproducible failures, unnecessary edits and whether it is ready to merge. Run `git status` and `git diff` yourself where permitted; if you cannot, say so. Do not edit files or push.

## Explain a merge conflict

Git reports a conflict in [FILE]. Explain what each side intended, propose one resolution that satisfies both acceptance lists, and name what I must re-check. Do not stage or commit.
```

### Install and version-check commands (Homebrew path unverified)

command · [prompts/check-commands.txt](prompts/check-commands.txt)

```text
# Install (macOS, Homebrew; NOT used in the experiment, which used the vendor DMG)
brew install --cask stablyai/orca/orca

# Check, inside an Orca terminal
uname -m
git --version
claude --version
codex --version
opencode --version
orca status --json
orca agent installed --json
```

## Watch

- [YouTube](https://www.youtube.com/shorts/4m62NS-s1Qg)

## Sources

- [Orca install guide](https://orca.dev/docs/install)
- [Orca 1.4.310 release](https://github.com/stablyai/orca/releases/tag/v1.4.310)
- [Claude Code setup](https://code.claude.com/docs/en/setup)
- [Codex CLI](https://developers.openai.com/codex/cli/)
- [OpenCode docs](https://opencode.ai/docs/)
- [Orca Parallel Coding Agent Toolkit (full guide, seat-picker app, passing patches)](https://github.com/hasankarli/creator-toolkit/tree/main/ai/orca-parallel-coding-agent-toolkit)
