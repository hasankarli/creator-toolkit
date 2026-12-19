# Bash vs. AI File Tools on a 14-File Rename

**Tool:** Claude Code (headless mode), Bash-only toolset vs Read/Edit/Grep/Glob toolset 2.1.312  
**Licence:** not stated  
**Kind:** own test  
**Tested on:** 2026-12-09  
**Published on:** 2026-12-09

## What the tool claims

Google DeepMind researcher Philipp Schmid compared agent setups across hundreds of tasks in a talk; the video says the talk inspired our small test of whether one Bash tool can replace a set of file tools.

## What we tested

We gave the same model the same task in a 14-file project: replace oldApi with newApi in all files under src/, without running tests. One toolset was four file tools (Read, Edit, Grep, Glob); the other was Bash only. Each toolset ran three times in a fresh copy of the project, with MCP tools disabled. We counted agent turns and the cost reported by the CLI, and checked afterwards that no oldApi remained.

- Models: claude-sonnet-5-5 (the sonnet alias)
- Runs: 3
- Environment: Claude Code 2.1.312 headless mode, three runs per toolset, permission prompts bypassed, MCP servers disabled, fresh copy of a 14-file JavaScript demo project per run.

## Results

| Measure | Value | Note |
|---|---|---|
| Runs that renamed oldApi correctly, Bash only, of 3 | 3 | Our check output was not saved; this rests on the statement in our script. The run logs show no errors. |
| Runs that renamed oldApi correctly, file tools, of 3 | 3 | Our check output was not saved; this rests on the statement in our script. The run logs show no errors. |
| Agent turns per run, Bash only (3 runs) | 4, 4, 4 | The agent made 3 Bash calls. |
| Agent turns per run, file tools (3 runs) | 30, 30, 31 | Every run made 14 Reads and 14 Edits; Greps: 1 in runs 1 and 2, 2 in run 3 (30, 30 and 31 turns). |
| Average cost per run, Bash only | $0.025 | Runs: $0.027, $0.024, $0.024. |
| Average cost per run, file tools | $0.081 | Runs: $0.081, $0.080, $0.082. |
| Average cost reduction with Bash on this task | 69% | Calculated from the two averages. |

## Verdict

On this task, Bash lowered the average cost by 69%.

## Limits

- One task (a mechanical rename), one project of 14 files, one model, three runs per toolset.
- The file-tool setup had four tools, not the larger toolbox described in the talk that inspired the test.
- An earlier attempt that also exposed account MCP tools to both agents was discarded and not counted.
- Costs are the CLI's reported figures for that day's pricing; the result may change with the task, model or tool prompts.

## Prompts and commands

### Rename task

prompt · [prompts/rename-task.txt](prompts/rename-task.txt)

```text
Rename every use of oldApi to newApi in all files under src/. Do not run tests.
```

### Headless run command (change --tools for each toolset)

command · [prompts/run-command.txt](prompts/run-command.txt)

```text
# Same command for both toolsets; only the --tools value changed.
# File-tool run:  --tools "Read,Edit,Grep,Glob"
# Bash-only run:  --tools "Bash"
# WARNING: with --permission-mode bypassPermissions and the Bash tool the agent can run ANY shell command without asking you.
# Run this only in a throwaway copy of the project inside a container or virtual machine, never on a folder or computer you care about.
claude -p "Rename every use of oldApi to newApi in all files under src/. Do not run tests." \
  --tools "Bash" --permission-mode bypassPermissions --no-session-persistence \
  --strict-mcp-config --output-format stream-json --verbose --model sonnet
```

## Watch

- [YouTube](https://www.youtube.com/shorts/YDWEkdoTN8E)

## Sources

None.
