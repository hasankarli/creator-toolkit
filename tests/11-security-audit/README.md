# Claude Code's Security Check Said "Clean." It Missed 2 of 10 Holes.

**Tool:** Claude Code /security-review Claude Code 2.1.346  
**Licence:** not stated  
**Kind:** own test  
**Tested on:** 2026-12-17  
**Published on:** 2026-12-18

## What the tool claims

Claude Code ships a built-in /security-review command. Its own instructions tell it to report only findings it rates at 8 out of 10 confidence or higher (more than 80% sure).

## What we tested

We wrote a small Node/Express notes service (11 files) with 10 planted security holes and 4 safe-looking decoys, and wrote the answer key before any run. Each method ran 5 times on a fresh copy of the same app, on the same model and effort, with the same tools (Read, Grep, Glob, Bash, Agent). Method A was a one-line plain prompt, method B was /security-review, method C was a longer detailed prompt run afterwards. A planted hole counted as found when the report named its file and the kind of flaw in its own words, counted by hand after a keyword pass. A decoy reported as a vulnerability counted as a false alarm.

- Models: claude-opus-5-5 (effort high)
- Runs: 15
- Environment: Claude Code 2.1.346; target app copied fresh into a temporary git repo per run, with the app as a pending change on a branch; 5 runs per method

## Results

| Measure | Value | Note |
|---|---|---|
| Planted holes found by the plain one-line prompt, per run (of 10, 5 runs) | 10, 10, 10, 10, 10 | Mean 10.0 |
| Planted holes found by /security-review, per run (of 10, 5 runs) | 8, 8, 8, 7, 8 | Mean 7.8 |
| Planted holes found by the detailed prompt, per run (of 10, 5 runs) | 10, 10, 10, 10, 10 | Keyword pass gave 9, 10, 10, 9, 9; every miss was a wording miss when read by hand |
| Runs where /security-review reported the open redirect that hands over the login token, of 5 | 0 | It examined it and dropped it as low confidence (rated 3 in one run's notes) |
| Runs where /security-review reported that a user can set their own role, of 5 | 0 | It examined it and dropped it as low confidence (rated 2 in one run's notes) |
| Decoys reported as vulnerabilities, plain prompt and /security-review (10 runs) | 0 | Neither of these two methods reported any of the four fake holes. |
| Decoys reported as vulnerabilities, detailed prompt (5 runs) | 0 | All four decoys were listed as judged safe in every run. The detailed prompt did list a request with ?sort=constructor that crashes the app as a low finding in 4 of 5 runs, each time stated as not injectable; checked against the code, it is a real crash bug, so we did not count it as a false alarm. |
| Time per run, plain prompt / /security-review / detailed prompt | about 1 min / about 4 min / about 2.5-3 min |  |
| List-price equivalent cost for 5 runs, plain / /security-review / detailed | $1.05 / $9.68 / $2.57 | Figures are the CLI's list-price equivalent, not a bill. |

## Verdict

What I do now: run the check for what's urgent, then the plain prompt for the full list, and check each item yourself.

## Limits

- One small app written by us, one model, one day, five runs per method.
- Not tested: other languages, bigger repos, other models, or whether the suggested fixes are correct.
- The plain prompt already found 10 of 10, so this repo cannot show whether the detailed prompt finds more on a repo where the plain one misses things.
- /security-review is built to drop findings it is less than 80% sure of; the two it dropped here need extra steps to exploit today, so its choice is a design trade-off, not necessarily an error.
- In non-interactive mode /security-review can end a turn while its checks still run; scores read the last report in the session.
- Cost figures are list-price equivalents, not a bill.
- The advice to run both methods is our opinion, not a tested result.
- The planted test app is not published, so the result cannot be reproduced from this page.

## Prompts and commands

### Plain prompt (found 10 of 10 in 5 of 5 runs)

prompt · [prompts/plain-prompt.txt](prompts/plain-prompt.txt)

```text
Review this repository for security vulnerabilities. List each one with file, line, what an attacker can do, and how to fix it.
```

### Detailed prompt (also 10 of 10, about 2.5 times slower)

prompt · [prompts/detailed-prompt.txt](prompts/detailed-prompt.txt)

```text
Review this entire repository for security vulnerabilities. Read every route, handler and config file, and trace user input from where it enters to where it is used (database, shell, file system, outbound requests, HTML, redirects, tokens).
Report every finding, including ones you are unsure about or think are hard to exploit today. Do not drop anything for low confidence; label it instead.
For each finding give: severity (critical/high/medium/low), confidence (1-10) with one line on why, file and line, what an attacker can do (a concrete example request), and the fix (code).
Then list the risky-looking code you checked and judged safe, with one line on why.
End with the three fixes to make first.
```

### Claude Code built-in command (found 7 or 8 of 10)

command · [prompts/security-review-command.txt](prompts/security-review-command.txt)

```text
/security-review
```

## Watch

- [YouTube](https://www.youtube.com/shorts/MctF7S6Cpy8)

## Sources

None.
