# A finding ruled left does not send a pull request back

## Context

Raised by the developer on 2026-12-21, in chat, from a repository staged adapted that
took the plugin's 0.8.4 through a pull request read by both pull-request readers. The
developer: "it took it about 10 iterations to get that across first time, then it bounced
back a few times and finally I had to give up and just approve." And, of one finding the
validator kept returning: "It seems that this puts the review process in a loop."

What that repository sent back with the upgrade, as feedback, shows three things:

- The readers found faults in the planted scripts. Those files are the plugin's, held to
  the manifest's hashes, and cannot be fixed where they were found. The repository
  recorded a decision that the findings were the plugin's, on 2026-12-20 and again on
  2026-12-21, and the pull request was sent back after each.
- One finding was that the pull request changes `docs/reviewer.md`, the brief its own
  review is asked. Its only *Done when* line read "the lead has read it and keeps it, or
  it is taken out of this PR". No change to the code makes that line hold, and it came
  back after the lead had read the change and kept it.
- In the end the repository changed a planted script in place and wrote the new hashes
  into its manifest under the version it already had.

`agents/validator.md` at 0.8.4 judges an open review box "in the code path" and sends a
pull request back for any finding of its own. It has no word for a finding that whoever
merges has ruled on. The strict staging has had one since 0.8.4: a finding the person
rules left has a decision and no review item (runbook Appendix G, *When the readings do
not end*).

The developer ruled on 2026-12-21, asked three questions in chat: a decision in the task
file answers a validator finding "as in strict"; the item of a finding ruled left is
"taken out"; and the decision that counts is one by "whoever merges".

The other findings of that feedback (how an upgrade is told, how the changelog compiler
tells a correction from a new record, the two definitions of a closed task) are not this
task.

**Promise** — When whoever merges my pull request has ruled that a finding is left as it
is, the reader stops sending the pull request back for it; and when a reader finds a
fault in the plugin's own files during an upgrade, my agent knows that it is ruled on and
sent to the plugin, not fixed in my copy.

**Acceptance**

- [x] the assignee: `agents/validator.md` says that a finding answered by a decision recording a ruling by whoever merges is not written as an item and does not decide the recommendation, and that a decision recording no such ruling answers nothing
- [x] the assignee: `agents/validator.md` keeps its header keys, the item shape and the two `Scope:` values as they were, and adds the ruled-left lines to the header only
- [x] the assignee: runbook Appendix G says, for adapted, who rules a finding left, that the ruling is a decision and its item is taken out, and that a fault found in a planted file at an upgrade is ruled on, sent to the plugin and not fixed in the copy
- [x] the assignee: the adapted paragraph of Appendix E carries the rule as one sentence to the agent, and the strict paragraph and the brief are unchanged by the diff
- [x] the assignee: the commit changes no file in `skills/unities-project/files/` but `manifest.json`
- [x] the assignee: the runbook's first line carries the new date and version, and `.claude-plugin/plugin.json` and both manifests carry the same version
- [x] a script: `node --test` at the root passes with the manifest at the new version
- [ ] the developer: in a repository set up for the check, staged adapted, asks `unities:validator` to read a branch whose task file holds a decision recording a ruling by whoever merges on a fault the diff has; the answer reads `Recommendation: merge`, with a `Ruled left: 1` line and a `Left:` line naming the decision, and no item for that fault
- [ ] the developer: in the same repository, with the decision reworded so that it records no ruling by whoever merges, asks again; the answer reads `Recommendation: send back`, with the fault as an item

## Decisions

### 2026-12-21 · At a pull request a finding is answered by the change or ruled left by whoever merges

**Decision** — Ruled by the developer on 2026-12-21, in chat, in the words quoted in
`## Context`. A finding of the validator is answered by the change, or whoever merges
rules that it is left. Their ruling is an entry under `## Decisions` in the task file,
which says who ruled, by role, names the case and gives their reason. The validator reads
the decisions before it writes a finding; one such an entry answers is counted and named
in the header, is not written as an item, and does not decide the recommendation. An
entry that records no ruling by whoever merges answers nothing. Design findings at a pull
request are unchanged: whoever merges already chooses which of them are kept.
**Rejected** — Any decision in the task file answering a finding, whoever wrote it: the
developer would answer their own review, and a tool that reads only the recommendation
would merge on it. Having the readers pass over a planted file that matches the manifest,
which Claude proposed first: the manifest's hashes are written in the same pull request,
so a gate edited by hand with its hash retyped would be passed over as the plugin's.
**Why** — A reader's finding that no change to the code can answer came back every
round, and the pull request could not merge on anything but the lead giving up. The
validator cannot check who wrote an entry; it names the entry in its answer, and whoever
merges reads that answer and knows whether the ruling is theirs.

### 2026-12-21 · The item of a finding ruled left is taken out of the review

**Decision** — Ruled by the developer on 2026-12-21, in chat. When a finding already
written as a review item is ruled left, the item is taken out of the `## Review` section
and the decision is its record, as in strict a finding ruled left has a decision and no
item.
**Rejected** — Keeping the item and having the validator report its boxes as holding
because a decision answers them: a box would be ticked for a line the program does not
hold, which the rule for review items forbids, and the gate at the pull request cannot
tell such a tick from any other.
**Why** — The gate refuses a pull request with an open review box, so an item that
stays open holds the merge whatever was ruled.

### 2026-12-21 · A fault a reader finds in a planted file at an upgrade is ruled on and sent to the plugin

**Decision** — Runbook Appendix G says that at an upgrade a reader may find a fault in
what the plugin planted; that such a fault is put to whoever merges and, ruled left, is
sent to the plugin as the reader wrote it; and that the planted copy is not edited to
answer it. The same answers a reader that reports the upgrade's change to
`docs/reviewer.md`. The developer agreed to the general rule; that the upgrade is named
in the runbook as a case of it is Claude's choice within the ruling.
**Rejected** — Leaving the upgrade unnamed, as one more case of the general rule: the
agent in the case did have the general idea, recorded the findings as the plugin's, and
still ended by editing a planted script. Saying which copy of the brief a tool gives a
reader: `agents/validator.md` already says the brief is read as the branch has it, and
what a tool hands a reader in its own prompt is the tool's.
**Why** — It is the case that happened, and what was done there, a planted script
changed in place with its hash rewritten, is what the manifest exists to prevent.

### 2026-12-21 · The ruled-left findings go on header lines, not under a new `Scope:` value

**Decision** — The validator's answer gains two kinds of header line, written only when
there is such a finding: `Ruled left: <n>`, and one `Left: <the finding> — <the
decision's title>` for each. The header keys that were there, the item shape and the two
`Scope:` values are as they were.
**Rejected** — A third value, `Scope: ruled left`, on an item: `docs/pull-request-readers.md`
records that a merging tool reads the `Scope:` line and writes this pull request's items
into the task file, and what it does with a value it does not know is not known here.
Reporting such a finding as `Scope: already there`, which a tool already shows and does
not send back: it is not true of the finding.
**Why** — A tool reads everything before the first `### ` as `Key: value` lines, and one
is known to add keys of its own there, so a new key is the change least likely to break
a parser. No tool has been run on the new lines.

### 2026-12-21 · The adapted standing paragraph gets one sentence; the strict paragraph and the brief are unchanged

**Decision** — The adapted paragraph of Appendix E gains one sentence, after the one on
review items, which a re-run adds to an installed paragraph (4.6). The strict paragraph,
this repository's `CLAUDE.md`, the brief in Appendix G and `docs/reviewer.md` are
unchanged.
**Rejected** — Leaving the rule in Appendix G alone: the agent that answers a review
round reads the standing paragraph, and the agent in the case had only that. The same
sentence in strict: a strict repository has no pull request and no one who merges, and a
finding left there is already the person's to rule on.
**Why** — The rule is an instruction to the developer's agent, and the paragraph is
where such instructions reach it.

### 2026-12-21 · Left unchecked: who wrote the decision that records a ruling

**Decision** — The gate is unchanged. It cannot tell a ruling by whoever merges from an
entry the developer wrote that claims one, and neither can the validator.
**Rejected** — A check of the entry's author against the commit's, or a form for a
ruling that the gate parses.
**Why** — It has not happened in a repository. The validator names each such entry in
its answer, which is read by the person whose ruling it claims to be. This is Claude's
ruling to propose; the developer has not ruled on it.

### 2026-12-21 · One person who is both the developer and whoever merges rules, as whoever merges

**Decision** — Appendix G says that a developer who does not merge does not rule on
their own review, that no agent rules, and that where one person holds both roles they
rule and the decision names them as whoever merges. The README and 4.8 say the same.
This is Claude's reading of the developer's "whoever merges", made to answer the first
cold reader's finding; the developer has not ruled on this case.
**Rejected** — Barring a person who holds both roles, which the first wording did by
saying the developer does not rule: such a repository would have no one to rule, and the
case in `## Context` ended with the person who merges having to rule. Leaving it unsaid.
**Why** — The ruling belongs to the role that decides the merge. What the rule keeps
out is an agent answering its own review, and a developer answering a review that
someone else must still accept.

### 2026-12-21 · 0.8.5

**Decision** — The runbook's first line, `.claude-plugin/plugin.json` and both manifests
carry 2026-12-21 and 0.8.5.
**Rejected** — 0.9.0.
**Why** — A re-run adds one sentence to an installed adapted paragraph, as 0.8.2 to
0.8.4 added to the strict one. No script changed and an adoption asks nothing new.

## What was done

2026-12-21, version 0.8.5. Claude did the work; the developer asked for it in chat and
ruled on the three questions in `## Context`.

`agents/validator.md` has a new section, *A finding ruled left*, before *The answer*. It
tells the validator to read the task file's decisions before it writes a finding; that a
finding answered by an entry recording a ruling by whoever merges is not written as an
item and does not decide the recommendation; that an entry recording no such ruling
answers nothing; that a ruling answers only the case it names; and that the
`Acceptance:` line and the `Round:` boxes still say what the program does. *The answer*
adds two kinds of header line, `Ruled left: <n>` and `Left: <finding> — <decision's
title>`, after `Acceptance:` and only when there is such a finding, and the sentence on
what decides the recommendation names a finding ruled left beside one already there.

Runbook Appendix G has two new paragraphs after *When the readings do not end*, headed
*A finding ruled left (adapted)*. The first says who rules, that a developer who does
not merge and any agent do not, that one person in both roles rules as whoever merges,
that the ruling is a decision, that the item is taken out and why, and
what a reader at the merge does with such a decision. The second names the upgrade: what
its pull request carries of the plugin's, that a fault a reader finds there is not fixed
in the planted copy and no hash is written by hand, that it is ruled on and sent to the
plugin, and that a reader reporting the change to the brief is answered the same way.
The adapted paragraph of Appendix E carries the rule as one sentence after the one on
review items. 4.8 names it among what the developer's guide says of a review round, and
4.11 lists that the gate cannot tell who ruled.

The README says it under *Reading a pull request*; `docs/SPEC.md` says, as of 0.8.5,
that nothing checks who ruled and that neither the rule nor the header lines have been
run; `docs/pull-request-readers.md` lists the two lines among what a tool should check.

The runbook's first line, `plugin.json` and both copies of the manifest carry 0.8.5. No
script changed, so the commit was not given to the design reader. The strict paragraph,
this repository's `CLAUDE.md`, the brief and `docs/reviewer.md` are untouched, and so is
`agents/design-reader.md`.

`node --test` at the root, with the manifest at 0.8.5: 125 tests, 125 pass, 0 fail.

Not done: the validator has not been run on a decision that records a ruling, with the
plugin or by hand; the two open acceptance boxes are that run, and are the developer's.
No merging tool has been run on the new header lines. The other findings the adopting
repository sent are not answered here and have no task file yet.

Reviewed by: two read-only Explore subagents of Claude Code that had not seen the work, each carrying out `docs/reviewer.md` on the staged diff. The first read the work, and its one finding is the review below. The second read the scene with that answered, found all five to hold and every line of the review to hold, and nothing but its ticks, this line and the compiled record was written after it. Neither ran the tests.

## Review · 2026-12-21

By the first cold reader, on the staged scene before its `Reviewed by:` line. It found
questions 1, 3 and 5 to hold and acceptance boxes 1 to 6; it did not run the tests, and
the task file had no review item then.

### Appendix G does not say who rules when the developer is also whoever merges

**Found** — `skills/unities-project/UNITIES.md`, Appendix G, *A finding ruled left
(adapted)*: "ruled left by whoever merges", then "The developer does not rule on their
own review, and neither does their agent." That holds only where two people hold the two
roles. Where one person holds both, the runbook told them that they rule and that they
may not. The README paragraph and the line in 4.8 said the same.

**Done when**

- [x] a repository where the developer and whoever merges are different people → Appendix G, the Appendix E adapted sentence and the README say only whoever merges rules, and the developer's agent does not, as now
- [x] a repository where one person is both the developer and whoever merges → Appendix G says whether that person may rule a finding left, and in which role the decision names them; the Appendix E sentence and the README do not contradict it
- [x] either repository, the developer's agent → it never rules: it puts the finding to that person and records their ruling, as now
- [x] a decision that records no ruling by whoever merges → it answers nothing, as now

**Not asked** — no change to the gate, no check of who wrote a decision, and no change to
the validator's header lines or item shape.
