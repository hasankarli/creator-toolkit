# Copyable prompts

The bug-fix task used in the experiment is in [same-task-prompt.txt](same-task-prompt.txt). Send it verbatim.
The prompts below are templates. They were not part of the measured run.

## Same task, independent candidates

```text
Fix the behavior described below. Work only in [FILES] and only inside this checkout. Do not use the network, invoke other agents, install anything, commit or push. Make the smallest clear change.
Acceptance: [ACTION -> OBSERVABLE RESULT, one per line]
End with the files you changed and only the verification you actually performed.
```

## Decompose a feature

```text
Do not edit any file yet. Split [FEATURE] into independently reviewable tasks. For each task give: owned files (no file in two tasks), shared interface, acceptance checks, what it depends on, and merge order. Flag every place where two tasks would write the same file.
```

## One worker on one slice

```text
You own [FILES] only. The shared interface is [INTERFACE]; do not change it. Implement [TASK]. If you need a change outside your files, stop and describe it instead of editing. End with the files changed and the checks you ran.
```

## Review a candidate

```text
Compare this branch with [BASE_SHA] against the acceptance list. Report reproducible failures, unnecessary edits and whether it is ready to merge. Run `git status` and `git diff` yourself where permitted; if you cannot, say so. Do not edit files or push.
```

## Explain a merge conflict

```text
Git reports a conflict in [FILE]. Explain what each side intended, propose one resolution that satisfies both acceptance lists, and name what I must re-check. Do not stage or commit.
```
