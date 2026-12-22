# A closed task is defined twice, in the gate and in the record compiler

## Context

Brought by the developer on 2026-12-21, in chat, as feedback from a repository staged
adapted that took the plugin's 0.8.4 through a pull request. Opened on the developer's
word the same day ("Open the tasks"); drafted by Claude. The finding is the design
reader's there, at the pull request's second round, under its question on code added
beside what it copies. It names planted files, which are the plugin's.

The finding. `closed(text)` in `check-unit.mjs` (line 363 at 0.8.4) opens and closes a
fence at a line of three backticks, counts `- [ ]` and `* [ ]` outside a fence, and asks
for a `## What was done`. `compile-record.mjs` does the same in `openBoxes` (line 61)
and its `recorded` test (line 79). The gate uses its answer to judge a closed task only
on the boxes a scene adds; the compiler uses its own to write `done` in the plan. The two
agree today, line for line. A next form of box, or of fence, added to one alone would
make the gate's exemption and the compiled plan disagree about the same file.

The reviewer's cases, as written there:

- a task file with an open box only inside a `~~~` fence, or any next rule for what
  counts as open → the gate's exemption and the compiled plan give the same answer,
  from one definition
- a task file with a `## What was done` section and every box ticked → closed in both,
  as now
- a task file with an open box inside a three-backtick fence → closed in both, as now

Not asked, there: no wider refactor of the other helpers the scripts each have (`lf`,
the `cat-file --batch` readers).

What is known here. The scripts stand alone: each is planted by copy and none imports
another, so "from one definition" is the same question as in
`tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md`, and is better
answered once for both. Neither script reads a `~~~` fence today, so on the reviewer's
first case they agree, and both count the box as open.

What Claude would rule, which the developer has not ruled on: the gate's answer does not
change. If the other task brings a file both scripts import, this definition goes there
with it. If it does not, a test holds the two to one answer on the same task files, so
that a change to one alone fails.

**Promise** — The plan never calls a task done that the gate still treats as open, or
the other way round.

**Acceptance**

- [ ] the assignee: a decision in this file says where the definition lives, and names the decision of the other task it follows
- [ ] a script: a test gives the same task files to the gate and to the record compiler (every box ticked; an open box in a three-backtick fence; an open box in a `~~~` fence; an open box outside any fence) and fails where the two disagree on which are closed
- [ ] a script: `node --test` at the root passes, with the gate's answer on each of those files as it is at 0.8.5
