# Orca — Parallel Coding Agent Toolkit

By [Hasan Karlı](https://hasankarli.dev) (@hasankarlix), Software Engineer. Run coding agents in separate Git worktrees, check what each one really changed, and merge one verified result. Includes a small, dependency-free seat-picker bug you can reproduce yourself.

**Tested setup:** Orca 1.4.310 on Apple Silicon (macOS 27.2.1), Claude Code 2.1.312, Codex CLI 0.165.0, OpenCode 2.2.5. Orca is MIT licensed. Anything marked *unverified* was not run as written.

## What is in this folder

| Path | Purpose |
| --- | --- |
| `seat-picker/` | The buggy baseline app (two files) |
| `same-task-prompt.txt` | The exact task sent to all three agents |
| `prompts.md` | Templates for decomposition, review and conflicts |
| `opencode.jsonc` | The OpenCode permission rules used in the run |
| `reference/` | The two passing patches from the run |

## Installation

The documented macOS method is Homebrew. **The experiment did not use it**: it used the vendor's Apple Silicon DMG from the 1.4.310 release, so the Homebrew command is *unverified* here. [Install guide](https://orca.dev/docs/install) · [Tested release](https://github.com/stablyai/orca/releases/tag/v1.4.310)

```sh
brew install --cask stablyai/orca/orca
```

Use the full cask name; Orca's docs warn that a bare `orca` cask is an unrelated product. Homebrew installs whatever version is current, which may differ from 1.4.310. Without Homebrew, download the Apple Silicon (`arm64`) or Intel (`x64`) DMG. macOS 13.4 or later is required.

Install and sign in to each agent through its publisher: [Claude Code](https://code.claude.com/docs/en/setup) · [Codex](https://developers.openai.com/codex/cli/) · [OpenCode](https://opencode.ai/docs/). Then check, inside an Orca terminal:

```sh
uname -m
git --version
claude --version
codex --version
opencode --version
orca status --json
orca agent installed --json
```

The two `orca` commands follow the [CLI reference](https://orca.dev/docs/cli/reference) (*unverified* here). If `orca` is not found outside Orca, register the CLI under **Settings → General → Orca CLI** (*unverified on macOS*).

## Agent configuration

In **Orca → Settings → Agents → Permissions**, choose **Ask for approval**, and turn off automatic folder trust. Each CLI also has its own controls. These are the launch commands used in the run; model names depend on your account and change over time.

**Claude Code** (Haiku 4.5, no MCP servers, file tools only):

```sh
unset ANTHROPIC_API_KEY ANTHROPIC_AUTH_TOKEN
claude --model claude-haiku-4-5 --effort low --permission-mode default \
  --setting-sources '' --strict-mcp-config --mcp-config '{"mcpServers":{}}' \
  --tools 'Read,Edit,Write,Glob,Grep' --no-chrome
```

**Codex** (GPT-6-Luna, low effort, workspace sandbox, no network):

```sh
unset OPENAI_API_KEY
codex --no-alt-screen -m gpt-6-luna -c 'model_provider="openai"' \
  -c 'model_reasoning_effort="low"' -c 'sandbox_workspace_write.network_access=false' \
  -s workspace-write -a on-request
```

**OpenCode** (Muse Ember 1.1 Free): copy `opencode.jsonc` into that worktree only, keep it out of your commit, then:

```sh
opencode mini --model opencode/muse-ember-1.1-free
```

`unset` removes API keys from that shell so the CLI uses your sign-in instead of metered API billing. Skip it if API billing is what you want.

## Security and permissions

- Use a disposable repository with no secrets, private files or production remotes.
- **Worktrees isolate Git checkouts, not processes.** An agent with shell access can still read and write elsewhere. Enforce limits with the agent's permission settings, its sandbox or the OS.
- Worktrees share one repository: history, branches, config and hooks are common to all of them.
- Inspect a folder before trusting it. Skip workspace setup hooks for code you have not read.
- Review which MCP servers, plugins and credentials each agent can reach.
- Approve sensitive actions one at a time, after reading the path and the diff.

[Claude Code permissions](https://code.claude.com/docs/en/permissions) · [Codex controls](https://learn.chatgpt.com/docs/agent-approvals-security) · [OpenCode permissions](https://opencode.ai/docs/permissions/)

## Parallel workflows

| Pattern | Use when | Merge |
| --- | --- | --- |
| Compare solutions: same task, same base | The fix is uncertain or worth a second opinion | Pick one candidate |
| Split a feature: different files per agent | Parts are independent | Merge all, interface first |
| Fix and review: one writes, one reads | You want a second check | Merge after your own check |

## Task decomposition

1. Record the base commit: `git rev-parse HEAD`.
2. Write the goal as actions with observable results.
3. Give every file exactly one owner. A shared file means the tasks are not independent.
4. Define the shared interface and merge it before dependent work starts.
5. List excluded actions (network, installs, commits, push) and approval points.
6. Name the reviewer. For each worktree, track branch, model, changed files, checks and result.

See [prompts.md](prompts.md) for the wording.

## Reproduce the seat-picker experiment

From this toolkit folder, create a disposable repository:

```sh
kit="$PWD"
lab="$(mktemp -d "${TMPDIR:-/tmp}/orca-lab.XXXXXX")"
mkdir "$lab/seat-picker"
cp "$kit/seat-picker/index.html" "$kit/seat-picker/app.js" "$lab/seat-picker/"
cd "$lab/seat-picker"
git init -b main
git config user.name "Toolkit Example"
git config user.email "toolkit@example.invalid"
git add app.js index.html
git commit -m "Add disposable seat picker baseline"
base="$(git rev-parse HEAD)"
open index.html
```

Keep this terminal open; later steps use `$kit`, `$lab` and `$base`. Your commit ID will differ from the one in the video.

**The bug:** the total grows by $12 on every click, including when you deselect a seat. Run this sequence on the baseline, on every candidate and again after merging:

| Click | Correct | Baseline shows |
| --- | --- | --- |
| Load | 0 seats, $0.00, Continue disabled | same |
| A1 | 1 seat, $12.00 | $12.00 |
| A2 | 2 seats, $24.00 | $24.00 |
| A1 | 1 seat, $12.00 | $36.00 |
| A2 | 0 seats, $0.00, disabled | $48.00, enabled |
| A3, A3 | $12.00 then $0.00, disabled | $60.00 then $72.00 |
| A1, A1 | $12.00 then $0.00, disabled | $84.00 then $96.00 |

A highlighted seat must always match the selection.

## Git worktree management

With Orca open, from the disposable repository:

```sh
orca repo add --path "$PWD" --kind git
orca worktree create --repo "path:$PWD" --name claude --branch demo/claude --base-branch main --setup skip
orca worktree create --repo "path:$PWD" --name codex --branch demo/codex --base-branch main --setup skip
orca worktree create --repo "path:$PWD" --name opencode --branch demo/opencode --base-branch main --setup skip
git worktree list --porcelain
```

*Partly unverified:* the run created these worktrees and branches with the Orca CLI, but its command log was not kept. The flags match the CLI reference; the reference shows `--repo id:<repoId>`, so use that form if `path:` is rejected.

Plain Git equivalent, without Orca (use one method, not both):

```sh
git worktree add -b demo/claude "$lab/claude" main
git worktree add -b demo/codex "$lab/codex" main
git worktree add -b demo/opencode "$lab/opencode" main
```

Before prompting, confirm each worktree is at `$base` and `git status --short` prints nothing. Open an Orca terminal per worktree, start one agent in each, and paste the text of `same-task-prompt.txt`.

## What happened in our run

| Agent and model | Wall-clock | Git diff | Browser checks |
| --- | --- | --- | --- |
| Claude Code, Haiku 4.5 | 59.69 s | `app.js` +3 −2 | Passed |
| Codex, GPT-6-Luna (low) | 12.10 s | **empty**, although it reported success | **Failed** |
| OpenCode, Muse Ember 1.1 Free | 51.69 s | `app.js` +2 −3 | Passed, reviewed and merged |

This is **one experiment on one small task, not a ranking.** The models and settings differ, and wall-clock time includes waiting for manual approvals. A different attempt can give a different result.

## Change review

Run these for every worktree before believing a summary:

```sh
git -C <worktree> status --short
git -C <worktree> diff --check
git -C <worktree> diff
```

An empty diff means nothing changed, whatever the agent said. Then run the click sequence. Check scope (only expected files) and readability.

Commit only reviewed files in the candidate's branch, then merge one candidate into a clean `main`:

```sh
git -C <opencode-worktree> add app.js
git -C <opencode-worktree> commit -m "Record reviewed seat-picker patch"

git diff main demo/opencode -- app.js index.html
git merge --no-ff --no-commit demo/opencode
# run the click sequence, then:
git commit -m "Merge reviewed seat-picker fix"
```

No agent handy? Practice the review and merge with a saved patch: `git -C <worktree> apply "$kit/reference/opencode-merged.patch"`.

## Merge conflict prevention

Separate worktrees **do not prevent** merge conflicts. They only postpone them to merge time.

- One owner per file; agree the shared interface first.
- Keep tasks small and merge often.
- Start all branches from the same recorded commit, and update waiting branches after each merge.
- Do not let agents reformat files they were not asked to change.

## Merge conflict resolution

This is a **separate, controlled demonstration**, not something the three agents produced. It needs the fix merged into `main` first. Two branches write the same guard differently:

```sh
cd "$lab/seat-picker"
git worktree add -b control/a "$lab/control-a" main
git worktree add -b control/b "$lab/control-b" main
git worktree add -b control/review "$lab/control-review" main

sed -i '' 's/disabled = count === 0;/disabled = count < 1;/' "$lab/control-a/app.js"
sed -i '' 's/disabled = count === 0;/disabled = selected.size === 0;/' "$lab/control-b/app.js"
git -C "$lab/control-a" commit -am "Guard with count < 1"
git -C "$lab/control-b" commit -am "Guard with selected.size"

cd "$lab/control-review"
git merge --no-ff --no-edit control/a
git merge --no-ff --no-commit control/b   # CONFLICT (content): app.js
git diff --name-only --diff-filter=U
```

(`sed -i ''` is the macOS form.) Read both sides. Here the two are equivalent; keep the current side, verify, and commit:

```sh
git checkout --ours -- app.js
git add app.js
git commit -m "Resolve controlled conflict using accepted guard"
```

`git checkout --ours` discards the whole file from the other side, including its non-conflicting hunks. For real conflicts, usually edit the markers by hand. To back out an unresolved merge instead: `git merge --abort`. [Git merge](https://git-scm.com/docs/git-merge)

## Cleanup

Check for uncommitted work first; `git worktree remove` refuses a dirty worktree, which protects you.

```sh
cd "$lab/seat-picker"
git worktree list
git worktree remove "<worktree-path>"
```

For Orca-managed worktrees, remove them in the Orca app. [Git worktree](https://git-scm.com/docs/git-worktree)

## Cost considerations

- Orca is free. Agents are not necessarily: subscriptions, plan limits, API billing and remote compute are billed by their providers.
- Running three agents on one task can use roughly three times the work of one, and their token counts are not directly comparable.
- Check which account, model and billing route is active before sending a prompt. Turn off automatic paid fallback unless you want it.
- Duplicate a task only when comparing answers is worth it.
- Our run used existing sign-ins and a free OpenCode model route. No per-run charge was measured, so none is claimed. Free model availability can change.

[Claude plans](https://claude.com/pricing) · [Codex with ChatGPT](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan) · [OpenCode providers](https://opencode.ai/docs/providers/)

## Troubleshooting

| Symptom | What to do |
| --- | --- |
| Homebrew says the tap is required or untrusted | Review the `stablyai/orca` tap, then `brew tap stablyai/orca` and retry (*unverified*) |
| `orca` or an agent CLI is not found | Run `command -v` inside an Orca terminal; restart Orca after changing PATH |
| Wrong model or account | Check in the agent before sending the task |
| Agent seems stuck | It may be waiting for folder trust or an edit approval |
| "Done", but nothing changed | Trust `git status` and `git diff`, then re-run the checks |
| Edits outside the task | Do not merge them; keep the diff for review |
| `git commit` blocked for an agent | A linked worktree's Git data lives outside its folder; commit yourself after review |
| Branch already checked out | Git allows one worktree per branch; list with `git worktree list` |
| Merge conflict | `git diff --name-only --diff-filter=U`, resolve and verify, or `git merge --abort` |

## Licenses and attribution

Guide and prompts: CC BY 4.0. Fixture and patches: MIT. Orca, Claude Code, Codex and OpenCode are separate products under their own terms and are named to identify what was tested. No sponsorship or affiliation. [Orca license](https://github.com/stablyai/orca/blob/main/LICENSE)
