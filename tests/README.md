# Tests

Every video that tests a tool has a record here: what the tool claims, what we did, the numbers, the verdict, the limits, and the prompts to repeat it.

Kind: **own test** means we ran the test ourselves; **commentary** means the numbers come from someone else (named on the page); **toolkit** is a tour of tools without a verdict.

| # | Title | Tool | Kind | Verdict |
|---|---|---|---|---|
| 12 | [Ponytail Claims Half the Code. I Ran 80 Tests.](12-ponytail/) | Ponytail | own test | My verdict: it really cuts code, just less than promised. Great for bug fixes, risky for rules and limits. Run it on Opus, and write the edge tests yourself. |
| 11 | [Claude Code's Security Check Said "Clean." It Missed 2 of 10 Holes.](11-security-audit/) | Claude Code /security-review | own test | What I do now: run the check for what's urgent, then the plain prompt for the full list, and check each item yourself. |
| 10 | [This Guard Blocked the Wrong Command. Then 5 Files Were Gone.](10-gstack-careful-guard/) | gstack careful guard | own test | The guard reads the command, not the script behind it. Its author calls it "best-effort string matching, not a security boundary". |
| 09 | [AI Built 20 3D Models Without Blender. Then I Checked the Gears.](09-sculta-3d-models/) | Sculta | own test | The model looks right. But that doesn't mean it's built correctly. One machine passed the build check (sculta eval), yet its gear teeth pass through each other. The separate check (sculta lint) reports it. One project, one run, Sculta v0.4.7. This is not a benchmark. |
| 08 | [I Gave 3 Coding Agents the Same Bug. One Changed Nothing.](08-orca-three-agents/) | Orca | own test | Two fixed it; one didn't change a single line. |
| 07 | [I Ran Wan 2.2 on My Mac. Here's the 480p Result.](07-local-wan-video/) | Wan 2.2 TI2V-5B via MLX-Gen (mixed q8/BF16 package) | own test | Four local Wan 2.2 runs on an M5 Max using MLX + Metal. They took 100–298 seconds each and incurred $0 in additional API charges. |
| 06 | [5 GitHub Repos That Turn Your Coding Agent Into a Video Studio](06-ai-video-toolkit/) | HyperFrames, Remotion, Video Shotcraft, Video Use, Earshot | toolkit | - |
| 05 | [Similar Scores. Twice the Cost. (AI Agent Harness Evaluation)](05-harness-evaluation/) | Agent harness comparison with Gemini 4 Argon (speaker's evaluation) | commentary | Measure what a pass takes. |
| 04 | [Pause Your Coding Agent Before Final Checks](04-agent-checkpoint/) | Agent checkpoint practice (executive summary before verification) | commentary | Understand. Give feedback. Then verify. |
| 03 | [Why the Cheaper AI Model Can Cost More](03-model-routing/) | Baseten Router | commentary | Every attempt counts toward the bill. |
| 02 | [Bash vs. AI File Tools on a 14-File Rename](02-bash-only-agents/) | Claude Code (headless mode), Bash-only toolset vs Read/Edit/Grep/Glob toolset | own test | On this task, Bash lowered the average cost by 69%. |
| 01 | [3,000 PRs in 30 Days Without AI Slop](01-ai-no-slop/) | Grokbot team workflow (lint rules, folder boundaries, verification before auto-merge) | commentary | Your codebase is your best prompt. Fix the guardrails, and agents ship gold. |
