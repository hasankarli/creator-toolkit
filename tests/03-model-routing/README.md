# Why the Cheaper AI Model Can Cost More

**Tool:** [Baseten Router](https://www.baseten.co/blog/introducing-baseten-router/)  
**Licence:** not stated  
**Kind:** commentary  
**Tested on:** not recorded  
**Published on:** 2026-12-10

## What the tool claims

Baseten says its router weighs each model's predicted chance of success and expected cost before a job starts, and reported 72% lower cost with a 0.8-percentage-point pass-rate gap versus using Claude Opus 5.5 on every task, on three held-out benchmarks. Philip Kiely presented the idea in an AI Engineer Code Summit talk.

## What we tested

We did not benchmark Baseten's router. The video applies the idea to an illustrated Studio export bug (a soundtrack that cuts out): start with GPT-6.2 Sol when the component and tests are clear, check for music at 25 seconds and a clean fade, give Sol one focused retry, then send the patch and the failed checks to GPT-6.2 Astra. A fixed sample token bundle priced at OpenAI's published Standard API rates shows how costs add up across attempts.

- Models: GPT-6.2 Sol, GPT-6.2 Astra
- Environment: Illustrative scenario only; no measured runs are shown in the published video.

## Results

| Measure | Value | Note |
|---|---|---|
| Cost reduction reported by Baseten versus Claude Opus 5.5 on every task (vendor figure, three held-out benchmarks) | 72% lower | Baseten's number; not reproduced by us. |
| Pass-rate gap reported by Baseten versus the Opus 5.5 baseline (vendor figure) | 0.8 percentage points | Baseten's number; not reproduced by us. |
| Illustrative cost of one sample token bundle on Sol, at published Standard API rates | $0.03 | Worked example, not a measurement. |
| Illustrative cost of the same bundle on Astra | $0.12 | Worked example, not a measurement. |
| Illustrative cost of two Sol attempts | $0.06 | Worked example, not a measurement. |
| Illustrative cost of Sol then Astra | $0.15 | Worked example, not a measurement. |

## Verdict

Every attempt counts toward the bill.

## Limits

- Commentary: the 72% and 0.8-point figures are Baseten's own, from its benchmarks and a talk, and were not reproduced.
- The cost comparison is arithmetic on a fixed sample token bundle, not a measured run; real token use varies per task and per attempt.
- The Studio bug is an illustration of a routing rule, not a test of whether the rule works.
- Model prices were the published Standard API rates at the time of the video and may have changed.

## Prompts and commands

None.

## Watch

- [YouTube](https://www.youtube.com/shorts/B_0eNrbWXes)

## Sources

- [Philip Kiely, AI Engineer Code Summit talk (Baseten)](https://www.youtube.com/watch?v=u-Gy1PQ4dYw&t=521s)
- [Baseten Router announcement and benchmark](https://www.baseten.co/blog/introducing-baseten-router/)
- [OpenAI API pricing](https://developers.openai.com/api/docs/pricing?context-length=short)
