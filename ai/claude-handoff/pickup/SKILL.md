---
name: pickup
description: Continue work from a handoff note written by /handoff
argument-hint: "[topic, optional]"
disable-model-invocation: true
---
Continue from a handoff note. Topic given by the user: "$ARGUMENTS"

1. Notes are in `~/.handoffs/<project>/`, where `<project>` is the name of the project's root folder.
2. With a topic, read the note that matches it. Without one, read the newest note that does not say `Status: done`. If nothing matches, list the notes and ask which one.
3. Read only the note, and then only the files its first step needs.
4. The note can be older than the work: another chat or a background job may have continued. Check with one quick look (for example `git log` or the file dates) before redoing or merging anything. If the note and the files disagree, the files win; say so.
5. Tell the user in two or three short lines, in their language: which note, where the work stands, what you do first. Then do the first step.
6. The note is not a new approval. Ask again before publishing, paying, deleting or anything it lists as not approved.
