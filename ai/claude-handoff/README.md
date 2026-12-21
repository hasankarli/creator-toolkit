# /handoff and /pickup for Claude Code

By [Hasan Karlı](https://hasankarli.dev) (@hasankarlix), Software Engineer. Two small commands for starting a new chat without losing the story.

- `/handoff` writes a short note about the current work: goal, decisions, what is done, what is left, key files, first step.
- `/pickup` reads that note in a new chat and does the first step.

They are two text files. No signup, no extra tool.

## Why

Every request sends the whole chat again. In one of my long chats, I came back after a break of 4 hours and 11 minutes with a new idea. Before its first step, Claude loaded 313,228 tokens. That step wrote 871.

So: **new job, new chat.** If you are still fixing the same thing, stay. If the new chat needs the story, use these commands.

## Install

Mac or Linux, in a terminal. This replaces any skills you already have with the names `handoff` and `pickup`.

```sh
mkdir -p ~/.claude/skills/handoff ~/.claude/skills/pickup
curl -fsSL https://raw.githubusercontent.com/hasankarli/creator-toolkit/main/ai/claude-handoff/handoff/SKILL.md -o ~/.claude/skills/handoff/SKILL.md
curl -fsSL https://raw.githubusercontent.com/hasankarli/creator-toolkit/main/ai/claude-handoff/pickup/SKILL.md -o ~/.claude/skills/pickup/SKILL.md
```

Or by hand: copy [`handoff/SKILL.md`](handoff/SKILL.md) and [`pickup/SKILL.md`](pickup/SKILL.md) into the same two folders. Read them first; they are short.

Type `/` in Claude Code to see them. If they are missing, run `/reload-skills` or restart.

## Use

1. In the old chat, type `/handoff`. You can add a topic: `/handoff login-bug`.
2. Open a new chat in the same project.
3. Type `/pickup login-bug`. Without a topic, it reads the newest note that is not marked done.

Notes are saved on your computer in `~/.handoffs/<project>/<topic>.md`. You can open and edit them.

## Good to know

- **Read the note before you trust it.** One of my notes carried a wrong number: 61%, when the correct one was 47%.
- A note is not a permission. `/pickup` tells Claude to ask again before publishing, paying or deleting.
- `/handoff` tells Claude not to write passwords or private data. That is an instruction, not a guarantee, so check the note.
- Two projects with the same folder name share one notes folder.
- Personal skills in `~/.claude/skills` do not load in Cowork or cloud sessions ([docs](https://code.claude.com/docs/en/skills)).
- Don't wait too long. My own handoffs came at 207K to 359K tokens, and the new chats grew heavy again. The commands don't split a chat for you.
- `/handoff` itself runs in the old chat, so it costs one more pass over that chat.

## Does it save anything?

It depends on how heavy your new chats start. I simulated a new chat every 50 steps on 40 days of my own logs, priced at API list prices:

| A new chat starts at | Estimated saving |
| --- | --- |
| About 98K tokens (my setup) | 6 to 8% |
| 40K tokens | About a quarter |

This is an estimate, not a live test. It does not count files that Claude reads again after a split. I could not find how plan limits count cached tokens, so it does not mean your limit lasts that much longer.

Start light first: type `/context` in a new chat, turn off the tools you don't use, and shorten your instructions.

## Tested

Used in the Claude desktop app on macOS, in December 2026: six notes, picked up in eight new chats, one of them in the terminal. The right note opened each time. After the latest edit I checked `/pickup` in one more new chat. That is normal use, not a reliability test. Not tested on Windows or Linux.

The two `SKILL.md` files are under the MIT License ([LICENSE-CODE](../../LICENSE-CODE)). This page is CC BY 4.0 ([LICENSE](../../LICENSE)). Not affiliated with Anthropic.
