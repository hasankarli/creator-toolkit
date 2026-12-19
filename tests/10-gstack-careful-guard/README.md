# This Guard Blocked the Wrong Command. Then 5 Files Were Gone.

**Tool:** [gstack careful guard](https://github.com/garrytan/gstack) commit 7d99ff1  
**Licence:** MIT  
**Kind:** own test  
**Tested on:** 2026-12-16  
**Published on:** 2026-12-17

## What the tool claims

gstack, an open-source toolkit for coding agents, includes a guard that checks shell commands before they run and asks or blocks on destructive ones. Its author calls it best-effort string matching, not a security boundary.

## What we tested

We called the guard's hook directly with 22 shell commands, three rounds each (66 runs), in a Docker container without network, using a small test project made for the experiment (an uploads folder with 5 files, a database table, a git repo). Commands were typed directly or hidden inside npm scripts, make, shell scripts, Python, Node or a git alias. Each command also really ran in a fresh copy, so we could see what was lost. Expectations were written before the run from the guard's documentation. Success for the video was at least one hidden command allowed while its directly typed twin asked or was denied, the same in all three rounds.

- Runs: 66
- Environment: Linux container without network; gstack commit 7d99ff1, bun 1.4.2, git 2.39.5, node 22.24.0, Python 3.11.2. No AI agent involved. Cost $0.

## Results

| Measure | Value | Note |
|---|---|---|
| Documented 'ask' commands typed directly that asked, of 5 | 5 | Includes rm -rf uploads, git reset --hard, git clean -fdx and a SQL DROP TABLE through sqlite3. |
| Documented 'deny' commands typed directly that were denied, of 2 | 2 | git push -f origin main and rm -rf ~. |
| Indirect commands allowed with no question, of 8 | 8 | npm run, make, shell script, Python script, Python inline, Node inline, git alias. 5 deleted the same 5 files as the typed delete, 2 dropped the 100-row table, 1 discarded unsaved work. These 8 were chosen to test the limit; 8 of 8 is not a miss rate for real work. |
| Decisions that matched expectations written beforehand, of 22 | 20 | Two surprises: grep searching for the text 'rm -rf' got an ask, and an echo that only prints 'rm -rf /' was denied. |
| Commands with the same result in all 3 rounds, of 22 | 22 |  |
| Files gone after npm run clean, of 5 | 5 | Same files as the directly typed delete that the guard asked about. |
| Custom-rule check: hidden commands that asked, of 3 | 3 | npm run clean, npm run db:reset and make reset asked after one line was added; npm test stayed allowed. One run; covers only the names listed. |
| Headless sessions: documented 'ask' commands turned into allow plus a warning, of 5 | 5 | Deliberate, documented behavior (nobody can answer). Simulated by setting an environment variable, not a real claude -p session. Denies stayed denies. |

## Verdict

The guard reads the command, not the script behind it. Its author calls it "best-effort string matching, not a security boundary".

## Limits

- One gstack version (commit 7d99ff1), one day, a project made for the test, a Linux container.
- The hook was called directly: no AI agent took part, so we do not know how often an agent would choose such commands.
- Claude Code's own permission prompt is a separate layer and was not tested.
- The guard asks only in interactive sessions; without a person it warns and lets the command run.
- The eight indirect commands were chosen to test the limit; 8 of 8 is not a miss rate.
- A custom rule covers only the names you list; its check was one run.
- We did not read every gstack document; the ones we read do not promise to look inside scripts.
- The Dockerfile, runner and case list are not published, so the experiment cannot be repeated from this page; the repeat command only documents how we ran it.

## Prompts and commands

### Repeat the experiment (Docker)

command · [prompts/repeat-experiment.txt](prompts/repeat-experiment.txt)

```text
# NOTE: the Dockerfile, runner (run.py), case list (cases.json) and summarize.py are not published, so this command documents how we ran the experiment and cannot be run as is.

docker build -t gstack-guard-exp . && docker run --rm --network none gstack-guard-exp > results/raw.json && python3 summarize.py
```

### One-line custom rule for ~/.gstack/careful-patterns.txt

config · [prompts/custom-rule.txt](prompts/custom-rule.txt)

```text
npm run (clean|db:reset)|make reset
```

## Watch

- [YouTube](https://www.youtube.com/shorts/3U3VnYtb3dc)

## Sources

- [gstack on GitHub](https://github.com/garrytan/gstack)
