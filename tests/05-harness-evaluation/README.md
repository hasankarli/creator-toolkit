# Similar Scores. Twice the Cost. (AI Agent Harness Evaluation)

**Tool:** Agent harness comparison with Gemini 4 Argon (speaker's evaluation)  
**Licence:** not stated  
**Kind:** commentary  
**Tested on:** not recorded  
**Published on:** 2026-12-12

## What the tool claims

Philipp Schmid (Google DeepMind), in an AI Engineer Code Summit talk, compared four agent harnesses with the model held fixed (Gemini 4 Argon) on roughly 350 tasks, and reported close scores but different costs per task.

## What we tested

We did not run a test. The video summarises one comparison from the speaker's evaluation, attributes the numbers to him, and adds our own suggested protocol for evaluating a harness: lock the model and task suite, repeat each run, and log success, tokens, cost, latency and consistency, keeping permissions and verification in place.

- Models: Gemini 4 Argon (speaker's evaluation)
- Environment: Speaker's setup; not reproduced by us.

## Results

| Measure | Value | Note |
|---|---|---|
| Tasks in the speaker's evaluation (approximate, speaker's figure) | about 350 | Speaker's figure; the slide says 350+ and the talk says roughly 350. |
| Runs per task per harness (speaker's setup) | 1 | The speaker noted small score gaps might be noise. |
| Spread of scores across the four harness configurations (speaker's figure) | within 6 points | From the speaker's slide, where the four scores span 5.5 points. |
| Score, setup with Bash plus a media-viewing tool (speaker's slide; score averaged across three benchmarks) | 72.7% | Figure from the speaker's slide; not reproduced by us. |
| Score, setup with eight file tools (speaker's slide; score averaged across three benchmarks) | 69.4% | Figure from the speaker's slide; not reproduced by us. |
| Cost per task, setup with Bash plus a media-viewing tool (speaker's figure) | $2.33 | Figure from the speaker's slide. About half the cost of the eight-file-tool setup. |
| Cost per task, setup with eight file tools (speaker's figure) | $4.68 | Figure from the speaker's slide. |

## Verdict

Measure what a pass takes.

## Limits

- Commentary: all figures are the speaker's, not reproduced by us.
- Each task ran once per harness, so run-to-run variation is unmeasured and small score gaps could be noise; no significance test was reported.
- The twofold cost comparison covers only the selected pair of configurations; it is not a universal saving or a proof that scores are equal.
- Cost differences are not shown to come from any single cause such as tokens or caching.
- Our repeated-run protocol is a suggestion and has not been run by us.
- The talk showed four configurations and the video shows two of them; the most expensive one (Bash only, $5.33 per task) is not in the video.

## Prompts and commands

None.

## Watch

- [YouTube](https://www.youtube.com/shorts/o2qEkfQT91Y)

## Sources

- [Philipp Schmid, Google DeepMind, AI Engineer Code Summit talk, 07:13](https://www.youtube.com/watch?v=AnUH-wLTizU&t=433s)
