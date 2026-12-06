# Appendix G describes the pull-request readers

## Context

Opened by the developer on 2026-12-06. It is piece B of the proposal recorded in
`tasks/the-pull-request-readers.md`, which shipped the two readers with the plugin as
agents (0.7.4) and decided that describing them in the runbook is the plugin's, and a
task of its own.

Today the runbook says there is one reader, the commit's (Appendix G, `docs/reviewer.md`),
and the plugin ships three. Nothing in the runbook says the other two exist, when each is
used, or how they stand to the first. Appendix G already says its reader may be run "by
the merging tool before it merges".

The text is drafted, in the runbook's voice, and is to be read again against the two
agent files before it goes in: it was written from the proposal, before either agent had
been run from the plugin. It is best taken up after the open boxes of
`tasks/the-pull-request-readers.md` have been run, since what those runs show may change
it.

Appendix G, a new section after **How the reviewer is run**:

```md
**At the pull request.** In a repository that merges through pull requests, the branch
is read once more before it merges, as a whole and against its target. Two readers do
it, and the plugin ships both as read-only agents (`agents/validator.md`,
`agents/design-reader.md`).

The **validator** is the reader above with one question put first. The commit's reader
asks whether the record describes the diff. The validator asks whether three accounts
agree: what was asked (the task's Promise and each Acceptance box), what was done (the
diff) and what was reported (each `## What was done` and `## Decisions` the branch
adds). It carries out `docs/reviewer.md` for the third against the second, so on that
ground the two are one review at two moments, as above. What it adds is the first
against the second: a box that does not hold in the code path, something asked and not
done, and work in the diff that nothing asked for and no decision records. It answers
merge or send back, and its findings are review items (Appendix D).

The **design reader** is a different reader, not the same one again. It is given the
task's `## Context` and the diff, and is forbidden the developer's account: no
`## What was done`, no `## Decisions`, no `## Review`. A reader that has just agreed
with why the code is right is the wrong one to ask whether it is. It asks five
questions of what the diff adds or changes (how many entry points; how many places
change for one more case; where a value crossing a boundary is checked at run time;
the repository's own design rules; what the branch already has that a new function
copies), and reports only what it can write as a *Done when* of `case → outcome`. It
does not recommend.

Both say of every finding whether it is this pull request's or was already there at
the merge base, on a `Scope:` line under its heading. A problem the diff did not add
and made no worse is shown to whoever merges and is not the developer's to answer; it
never sends a pull request back. The line is not part of a review item (Appendix D):
whoever writes a finding into a task file leaves it out.

Their verdicts are advisory, like the reader's. The gate does not ask for a trace of
either: `Reviewed by:` remains the only line it checks. A repository staged strict has
no pull request, and the commit's reader is its only one.
```

Section 4.6, where `docs/reviewer.md` is written, one sentence at its end:

```md
The same file is the validator's brief for its second question (Appendix G, *At the
pull request*), so a repository that edits its questions edits them for both.
```

The proposal also suggested a sentence in the essay, `docs/the-unities.md`, where it
speaks of the reader. That is not part of this task: the essay is its author's and is
changed only when its author asks.

**Promise** — Someone who reads the runbook learns that a pull request can be read by
two further readers, what each asks, and how they stand to the reader of every commit.

**Acceptance**

- [ ] The assignee reads the drafted text above against `agents/validator.md` and `agents/design-reader.md` as they are then, sentence by sentence, and corrects whatever no longer matches
- [ ] The assignee checks that Appendix G has the section *At the pull request* after **How the reviewer is run**, and that 4.6 ends with the sentence pointing to it
- [ ] The assignee checks that the task's commit changes no file in `skills/unities-project/files/` but `manifest.json`, so the gate refuses and requires nothing it did not before
- [ ] The assignee checks that the runbook's first line carries the new date and version, and that `.claude-plugin/plugin.json` and the manifest carry the same version
- [ ] a script: `node --test` at the root passes with the manifest at the new version
