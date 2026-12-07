# Run an adoption and an upgrade at 0.7.6, and settle the fifth question

## Context

Opened on 2026-12-07 by the developer's ruling in chat, on Claude's proposal; drafted by
Claude. It carries what `tasks/the-readers-in-the-strict-staging.md` closed without
(that task's decision of the same day, *The task closes on the two runs*).

0.7.6 changed what the skill and the runbook do at an adoption and at an upgrade, and
none of it has been run:

- A repository staged strict is asked, once, whether a design reader is to read each
  commit that changes source (the skill's kickoff question 7; the runbook's report, 3.4
  item 6, and 4.6). The answer is written to `.claude/hooks/unities.json` as
  `designReader`, and as a decision in the adoption task. On a yes the strict paragraph
  in `CLAUDE.md` gets one more sentence (Appendix E).
- A repository whose `docs/reviewer.md` has three questions gets the fourth and fifth
  added by the re-run, and keeps whatever else it changed in the file (4.6).
- A repository staged adapted is not asked, and gets no value.

The second part is one finding from a run. On 2026-12-07 the commit's reader, carrying
out the five-question brief on a staged change in a scratch repository, reported the
README line the change added as work that "has no request or decision behind it". The
gate requires a doc line of every change to source, so the fifth question as worded is
raised against what the unit itself demands, and will be on most commits. The proposal
then was that the question leave out what the unit requires: the test, the doc line and
the record. That is a change to the brief, which every adopting repository holds, so it
is a version.

Each run below is in a repository set up for it; none waits on another project.

**Promise** — Someone who adopts the Unities at 0.7.6 or later, or upgrades to it, is
asked about the design reader once and gets the brief's two new questions, as the
runbook says; and the reader of a commit does not report the doc line the gate asked
for as work nobody asked for.

**Acceptance**

- [ ] The assignee runs the skill on a new scratch repository, chooses strict and answers yes to the design reader, and `.claude/hooks/unities.json` holds `"designReader": true`, `CLAUDE.md` carries the sentence of Appendix E, and the first task file holds the choice as a decision
- [ ] The assignee does the same answering no, and the file holds `"designReader": false` and `CLAUDE.md` has no sentence on a design reader
- [ ] The assignee does the same choosing adapted, is not asked about a design reader, and the file holds no `designReader`
- [ ] The assignee runs the skill on a scratch repository adopted at 0.7.5, staged strict, whose `docs/reviewer.md` has three questions and one sentence of the repository's own, and afterwards the file has five questions and still that sentence, and the report says the sentence was kept
- [ ] In that run the report asks about the design reader, and a second run of the skill on the same repository does not ask again
- [ ] The assignee records under `## Decisions` whether the fifth question leaves out what the unit requires, and if its wording changes, checks that the brief in Appendix G and this repository's `docs/reviewer.md` are the same, word for word
- [ ] The assignee stages, in a scratch repository staged strict, a change to source that carries a test and a doc line and does nothing the task did not ask, has a reader carry out `docs/reviewer.md` on it, and no finding is about the doc line or the test
