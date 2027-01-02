# The pull-request readers: notes for whoever builds on them

The two readers are `agents/validator.md` and `agents/design-reader.md`; the README says
what they do and how to ask for one, and `tasks/the-pull-request-readers.md` is the
record of how they came here. This file keeps what that proposal carried and the plugin
did not take, so that it is not lost: what a tool that runs the readers relies on in
their answers, and two pieces of text that were drafted and left with such a tool.

Nothing here is part of the runbook, and the gate reads none of it.

## What a tool that parses the answers relies on

This is from a search of one merging tool's code on 2026-12-02, not a full reading of
it, and not from a run of the plugin's copies. Treat it as a list of what to check
before changing either agent's answer, not as a specification.

- **How it runs them.** In a temporary worktree at the pull request's tip, without a
  session: `claude -p --agent <name> --permission-mode dontAsk --no-session-persistence
  --output-format json`, with the user's settings only. Whether a plugin's agents are
  loaded under `--setting-sources user` is not known here.
- **The header.** Everything before the first `### ` is read as `Key: value` lines, so a
  key must keep its exact text: `Recommendation`, `Commit`, `Size`, `Tests`, `Acceptance`,
  `Design findings`, `Design rules`. The value of `Recommendation` is read (`merge` or
  `send back`), and so are the tally (`<k>/<n>`) and the box numbers on the `Acceptance`
  line. No reader of the `Brief:` value was found.
- **`Round:` boxes.** `- [x] <text>` and `- [ ] <text>` in the header are matched by
  their text against the open boxes in the task file's `## Review`, and the ones that
  hold are ticked. The text must be copied exactly.
- **Findings.** Split at `### `. In each, the `Scope:` line is read and taken out, a
  `file:line` is read from the **Found** line, and the boxes under **Done when** are
  read. An item without **Found**, **Done when** or **Not asked** is treated as
  malformed.
- **The first place under Found.** The first `file:line` there is taken for the
  finding's place and compared with the diff, which is why the design reader cites the
  new copy first.
- **Not the whole contract.** A tool may ask for more in the prompt it writes itself
  (one asks for `Box <n>: <text>` lines in the header). The agent files are then only
  part of what its parser expects.
- **`Ruled left:` and `Left:`.** Since 0.8.5 the validator adds these two kinds of line
  to the header, after `Acceptance:`, when a decision records a ruling by whoever merges
  on a finding that is not fixed. Since 0.9.5 that is one addressed in one of three ways
  or one dismissed (runbook, Appendix G, *A finding that is not fixed*); the keys are as
  they were. An item addressed so stays in the task file: while its
  reworded boxes are open they are copied under `Round:` like any other, and once they
  are ticked the item is counted and named on these two lines instead. They were put in the header, and not under a third `Scope:` value,
  because a tool is known to take keys it does not read there. No tool has been run on
  them: check how a parser takes a key it does not know, and a key that repeats, before
  relying on either.
- **Commands it may refuse.** `cd`, `;`, `&&`, pipes and redirects, and `git grep`; the
  agent files are written so that a reader run that way still has a way to do each thing.

So the header keys, the `### ` item heading, the three bold part names and the `Scope:`
line are fixed for as long as a tool reads these copies.

## Left with the merging tool: the `Scope:` line in the review-item shape

Not adopted (`tasks/the-pull-request-readers.md`, the decision on C, E and F). The text
drafted for Appendix D, after the review item's template:

```md
  An item written by a reader at the pull request may carry, on a line of its own under
  the heading, `Scope: this PR` or `Scope: already there`. Already there means the same
  finding, with the same cases, could be written at the merge base. Such an item is
  shown to whoever merges and is not written into the task file; if it is worth doing,
  it is a task of its own.
```

Whether the commit's reader would use the line too is a separate choice: at a commit
there is a staged diff, not a merge base, and "already there" means "in HEAD". Before
adopting it, confirm that the gate does not read a `Scope:` line between the `###`
heading and **Found** as a malformed item, and add a test for it.

## Left with the merging tool: running both and writing the findings

Not adopted, and not written; an outline of what a skill would do, taken from what such
a tool does around the two agents:

1. Resolve the branch, the target (`origin/HEAD` when none is given) and the merge base.
   Refuse a branch that is not ahead of its target.
2. Find the branch's task files: those named for the task id, and any task file to which
   the diff adds a `## What was done`.
3. Run the repository's own gate first (`check-unit.mjs --pr`). A branch the gate refuses
   is not read: the refusal is the answer.
4. Cut each task file's `## Context` out and give it to the design reader in its prompt,
   so that it never opens the file.
5. Run both agents at the branch's tip. A worktree is the clean way; by hand, on a
   checkout that is at the tip.
6. Show both answers. On *send back*, write the validator's this-PR findings, and the
   design findings the person keeps, into the task file as one `## Review · <date>`
   section, with each `Scope:` line taken out, and tick the `Round:` boxes the validator
   found to hold.
7. Change nothing else. The commit of that section is the person's, or the developer's
   agent's, by the repository's staging.

Choices it would have to make, each a decision: whether it writes the section or only
prints it; whether design findings are written at all or only shown; what it does when
the checkout is not at the branch's tip.
