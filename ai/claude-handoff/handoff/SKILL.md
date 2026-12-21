---
name: handoff
description: Write a short handoff note so the work can continue in a fresh chat
argument-hint: "[topic, optional]"
disable-model-invocation: true
---
Write a handoff note for a fresh chat. Topic given by the user: "$ARGUMENTS"

1. Topic: if none was given, choose a short lowercase name from what this chat is about now (for example `video15-claude-limits`). Letters, digits and dashes only.
2. File: `~/.handoffs/<project>/<topic>.md`, where `<project>` is the name of the project's root folder. Create the folder if needed. If the file exists, read it and update it.
3. At most 40 lines, in English, with these headings:
   - **Goal**
   - **Decisions and approvals** (the user's own words; say what is NOT approved)
   - **Done**
   - **Left**
   - **Key files** (absolute paths)
   - **First step**
4. Only facts from this chat. Mark anything unchecked as "not verified". Never write passwords, tokens or private data.
5. Use what you already know; do not re-read the project for this.

Then reply in the user's language with only this: the note is saved, and to open a new chat in the same project and type `/pickup <topic>`.
