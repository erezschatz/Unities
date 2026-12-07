# The strict staging gets the validator's question and the design reader

## Context

Opened by the developer on 2026-12-07, from a question in chat: now that the validator
and the design reader ship with the plugin (`tasks/the-pull-request-readers.md`, 0.7.4),
how do they become part of the workflow, in the strict staging above all, since a
repository staged adapted already has them run by a merging tool. The proposal below is
Claude's, made in that chat from a reading of the two agent files, `docs/reviewer.md`
and the runbook at 0.7.5. The developer asked for it to be drafted as a task; nothing in
it is ruled yet, and each choice it makes is recorded under `## Decisions` when the work
is done.

Neither agent fits a strict scene as written. Both read a branch against its target from
the merge base, and a strict scene is a staged diff against `HEAD`, read before the
commit exists. The proposal brings the two in by different ways.

**The validator's question is folded into the brief.** What the validator asks beyond
the commit's reader is two things: whether what was asked holds in the code (the Promise
and each Acceptance box), and whether the diff holds work nothing asked for. Both become
questions of `docs/reviewer.md` (Appendix G), scoped to the scene. Reasons given:

- The strict staging gets them with the one reader it already has, at the moment it
  already reads, and the gate is unchanged.
- The runbook says the review at the merge is a second reading, and that what it sends
  back is what the scene's own reader should have found (§1). Today the validator asks
  what the scene's reader is never asked, in either staging.
- The validator already carries out `docs/reviewer.md`, so there is no second copy of
  the questions.

The alternative, running `unities:validator` at a commit, was set aside in the chat: the
agent would need a second way of being given its change, its `Recommendation:` has
nobody to merge or send back, and a task in strict may take several commits, so "each
acceptance box" is not a question for every one of them.

**The design reader is a second reader at the commit.** It cannot be folded: its point
is that it never sees the developer's account. So the agent learns to read a staged
change, and the runbook says when it is run in strict and what becomes of its findings.

Drafted text, to be read again before it goes in. Appendix G, the brief, two questions
after the third (and *all three* in the answer's first sentence becomes *all five*; the
last sentence of the shape, on which boxes hold, names question 4 beside question 2):

```md
4. **Does what was asked hold?** For each acceptance box the diff ticks: does it hold in
   the code path, and not only in the box's wording or a test's name? If the diff ticks
   the task's last open box: is the **Promise** kept, and is anything the `## Context`
   asked left undone?
5. **Was it asked?** Is there work in the diff that no part of the task's `## Context`
   asked for, no review item asks for, and no entry under `## Decisions` records?
```

`agents/design-reader.md`, under *What you are given*, a second form:

```md
You may be given a staged change in place of a branch: a scene about to be committed.
Then the base is `HEAD`, the diff is `git diff --cached`, a file as the change has it is
`git show :<path>`, and *already there* means there in `HEAD`. On the second header line
write `Commit: staged   Base: <HEAD sha>   Target: none`. Everything else is as for a
branch.
```

Appendix E, the strict paragraph, after the sentence on the reader:

```md
Where the commit changes source, give the staged diff and the task's `## Context`, and
nothing else of the task file, to a design reader where the agent has one. Each of its
findings that is this change's is answered before the commit: by the change, or by a
decision that says why it is left.
```

Appendix G, a paragraph saying what that sentence means: that the plugin's
`unities:design-reader` is such a reader; that a finding of the scene's is written into
the task file as a review item with its `Scope:` line taken out; that one already there
is shown to the developer and is a task of its own if it is worth doing; that the gate
asks for no trace of the design reader, and `Reviewed by:` may name both.

To be settled in the work, each as a decision:

- Whether the validator's text changes. Its first and third questions ask of the whole
  branch what questions 4 and 5 ask of a scene, and its second says to carry out the
  brief's questions, so with the new brief it is asked some things twice. A repository
  whose `docs/reviewer.md` still has three questions must be read as before.
- Whether the design reader is prescribed for every commit that changes source, or
  left to be asked for. It has been run only on whole branches; how much it says about
  a small staged change is not known. The first acceptance box is that run.
- What a repository does where the plugin is not installed. The agents are planted
  nowhere (`tasks/the-pull-request-readers.md`, the decision on A), so "where the agent
  has one" leaves such a repository with the commit's reader only.
- Whether the adapted paragraph gets the same sentence, for the developer's side before
  the pull request. The proposal leaves it as it is: there the readers are run at the
  merge. The two new questions of the brief reach both stagings.
- Codex (Appendix L) has one reader, which carries out `docs/reviewer.md` and so gets
  the two questions. The proposal defines no design reader for Codex.

How this stands to the two open reader tasks. The draft in
`tasks/appendix-g-describes-the-pull-request-readers.md` ends: "A repository staged
strict has no pull request, and the commit's reader is its only one." If that task is
done first, this one replaces the sentence; if this one is, the sentence is corrected
when that draft goes in. `tasks/design-rules-are-named-in-the-runbook.md` is not
touched: the design reader's fourth question reads the same section from a staged change.

This is a change to the procedure and to a file every adopting repository holds
(`docs/reviewer.md`), so it is a version, and each repository re-runs the runbook to get
it. This repository's own `CLAUDE.md` and `docs/reviewer.md` carry the same text and
change with it.

**Promise** — In a repository staged strict, a commit is read for whether what the task
asked holds in the code and whether anything in it was not asked, and a commit that
changes source can be read for its design by a reader that has not seen the developer's
account; neither needs a pull request.

**Acceptance**

- [x] The assignee runs `unities:design-reader` on three staged changes that touch source, in this repository or one set up for it, before any runbook text is written, and records under `## Decisions` how many findings each gave and whether the runbook prescribes the reader or leaves it to be asked for
- [x] The assignee checks that the brief in Appendix G and this repository's `docs/reviewer.md` hold the same five questions, word for word
- [x] The assignee reads `agents/validator.md` against the new brief and records under `## Decisions` whether its text changes
- [x] The assignee checks that the header keys `Design findings`, `Commit` and `Design rules` in `agents/design-reader.md` are spelled as before, against the list in `docs/pull-request-readers.md`
- [x] The assignee checks that the strict paragraph in Appendix E and the *Unities* section of this repository's `CLAUDE.md` both carry the sentence on the design reader, or that a decision says why neither does
- [x] In a scratch repository under the Unities staged strict, with the plugin installed at this version, the assignee stages a change that ticks an acceptance box the code does not meet, asks for the commit's reader, and it reports the box under question 4
- [x] In the same repository the assignee stages a change that adds a function differing from one beside it only by a value, asks for `unities:design-reader` on the staged change, and it reports one finding under *Added beside* that reads `Scope: this PR` and whose second header line begins `Commit: staged`
- [x] The assignee checks that the task's commit changes no file in `skills/unities-project/files/` but `manifest.json`, so the gate refuses and requires nothing it did not before
- [x] The assignee checks that the runbook's first line carries the new date and version, and that `.claude-plugin/plugin.json` and the manifest carry the same version
- [x] a script: `node --test` at the root passes with the manifest at the new version

## Decisions

### 2026-12-07 · The design reader is the repository's choice, asked at adoption and at an upgrade

**Decision** — Ruled by the developer on 2026-12-07, in chat: "at least the second
reader should be optional at scaffolding/upgrade". The runbook does not prescribe the
design reader for a repository staged strict. The adoption asks whether the repository
wants it, and so does an upgrade of a repository that was not yet asked; only where the
answer is yes does the standing paragraph carry the sentence on it. How the answer is
kept, so that an upgrade does not ask again, is still to be settled in this task. So is
whether the two new questions of the brief are a choice as well: of those the developer
said "perhaps".
**Rejected** — Prescribing it for every commit that changes source, as the draft in
`## Context` has it. Leaving it unmentioned, to be asked for by name by whoever knows it
is there: an adoption would then never offer it.
**Why** — The developer's ruling, made before the runs below were read. The runs agree
with it. They were made by Claude on 2026-12-07, with the agent as this repository has
it (`claude -p --agent unities:design-reader --plugin-dir <this repository>
--permission-mode dontAsk`, Claude Code 2.1.337), each in a clone holding one past
commit of this repository staged on its parent, the staged-change paragraph of
`## Context` and the task's `## Context` given in the prompt. None was timed, and no
finding was checked beyond what is said here.

- `e72ddb6` (0.7.2, one line of the record compiler): one finding of the change's, in
  the test file (*Added beside*), one dropped.
- `fde5e78` (0.7.3, the three scripts): one of the change's (*Added beside*: three ways
  of finding the repository root), one already there, one dropped.
- `7e45113` (0.7.0, the changelog compiler): two of the change's. Both report what that
  task's own decision had already weighed and rejected, by name: a commit that removes
  one record and adds another, and the gate's rule for corrections kept apart from the
  compiler's. The reader is forbidden `## Decisions`, so it cannot know.

So it is not loud on a staged change, one or two findings each. But a reader that may
not see the decisions reports again what a decision settled, and each such finding costs
the developer a reading; that is a price a repository should choose to pay. Three things
in the answers were not as the agent file asks: one answer put a sentence before the
header line; one wrote `Design rules: read` and said below it that there is no such
section; and the item headings were numbered in two answers and not in the third. A tool
that parses the header would trip on the first.

### 2026-12-07 · The two new questions of the brief are asked in every repository

**Decision** — Ruled by the developer on 2026-12-07, in chat, on Claude's proposal. The
two questions drafted in `## Context` (does what was asked hold; was it asked) are part
of the brief in Appendix G for every repository, in both stagings. A repository gets
them at its next upgrade. They are not a choice at adoption.
**Rejected** — Making them a choice, as the design reader is: `docs/reviewer.md` would
then have two texts to keep right, and the validator at the merge would have to work
with either.
**Why** — They need no second reader and no further step: the one reader of every scene
answers two more questions. They are what the validator already asks at the merge, so a
repository staged strict gets the reading one staged adapted has. This settles what the
decision above left open with the developer's "perhaps".

### 2026-12-07 · The answer on the design reader is a value in `unities.json`

**Decision** — Ruled by the developer on 2026-12-07, in chat, on Claude's proposal. The
repository's answer is kept in `.claude/hooks/unities.json` as `"designReader": true` or
`false`. A repository whose file has no such value has not been asked, and an upgrade
asks it once. The runbook reads the value; the gate does not. The adoption also writes
the choice as a decision in the repository's adoption task, so that a person can read
why.
**Rejected** — Taking the sentence in `CLAUDE.md` for the answer: where it is missing,
"no" and "never asked" look the same, so an upgrade would ask every time or never. The
decision in the adoption task alone: an upgrade would have to find it by reading prose.
**Why** — A missing value is the one state that can mean "not asked yet". That the gate
accepts a value it does not know is from a search of `check-unit.mjs` on 2026-12-07,
which found nothing that refuses one, and not from a run; if a run shows otherwise, this
becomes a change to the script, with its test, and is decided again.

### 2026-12-07 · A decision already in the task file answers a design finding

**Decision** — Ruled by the developer on 2026-12-07, in chat, on Claude's proposal. A
finding of the design reader's is answered by the change, by a new decision that says
why it is left, or by pointing to a decision the task file already holds that weighed
the same case. For the last, nothing new is written.
**Rejected** — A new decision for every finding left as it is: it would have the
developer write again what the record already says. Letting the design reader read
`## Decisions`, so that it does not report such a case: a reader that has seen why the
code is held to be right is the wrong one to ask whether it is.
**Why** — In the run on `7e45113` both findings were of cases that task's own decision
had named and rejected. The reader cannot know, by design, so the answer has to be cheap.

### 2026-12-07 · The validator answers the brief's two new questions once, under its own

**Decision** — `agents/validator.md` gains one sentence in its second question: where the
repository's `docs/reviewer.md` also asks whether what was asked holds, or whether the
work was asked, those are the validator's questions 1 and 3, asked there of one scene and
here of the whole branch, and each is answered once, under 1 and 3. Its built-in three
questions, for a repository with no brief, are unchanged, and so is its answer's shape.
**Rejected** — Leaving the text as it was: told to "carry out its questions", it would
answer the same thing twice, once for the boxes the branch ticks and once for all of
them. Taking questions 1 and 3 out of the validator and leaving them to the brief: a
repository whose brief still has three questions would then not be asked them at the
merge.
**Why** — The brief asks of a scene, the validator of a branch; at the merge the wider
question contains the narrower.

### 2026-12-07 · The question on the design reader is asked in strict only, and the answer without a view is no

**Decision** — The runbook asks in its report (3.4, item 6), and the skill with kickoff
question 7, only where the staging is strict and the configuration does not hold
`designReader`. It says what the reader costs. Where the person has no view the answer
is `false`. In adapted the question is not asked, the value is not written and the
adapted paragraph is unchanged. The sentence the strict paragraph gets on a yes says "a
design reader where your agent has one": where a developer has not the plugin installed,
or works with Codex, for which Appendix L defines no such reader, the commit's reader is
the only one and nothing is owed.
**Rejected** — Asking in adapted too, for the developer's side before the pull request:
there the design reader is run at the merge by whoever merges, and no repository staged
adapted has asked for it earlier. A default of yes: it is a second agent run before each
commit that changes source, and the runs recorded above show it reporting what a
decision had settled. Planting the agent in the repository, or a design reader for
Codex, so that every developer has one: the first was rejected when the agents were
shipped (`tasks/the-pull-request-readers.md`, the decision on A), and the second is a
file nobody has asked for and nobody here can run.
**Why** — The developer's ruling made it a choice; a choice nobody has a view on should
cost nothing.

### 2026-12-07 · A design finding that is left is not written as a review item

**Decision** — Appendix G: a finding of the change's that the change answers is written
into the task file as a review item, without its `Scope:` line, and its boxes are ticked
when they hold. One that is left has a decision for its record, new or already there,
and is not written as an item.
**Rejected** — Writing every finding as a review item, as the draft in `## Context` and
the outline in `docs/pull-request-readers.md` have it for a pull request: the boxes of an
item that is left never hold, so the task would carry open boxes for good, and
`check-unit.mjs --pr` refuses a scene with one.
**Why** — A review item says what must hold; a finding the developer decided against is
a decision.

### 2026-12-07 · An existing brief gets the two questions added, and keeps what the repository changed

**Decision** — Runbook 4.6: where `docs/reviewer.md` is there with three questions, the
re-run adds the fourth and fifth and corrects the count in the two sentences that give
one. Whatever else the repository changed in the file stays, and the report says so.
**Rejected** — Replacing the file with Appendix G's text: the brief is the repository's
to edit, and a replaced file loses its edits silently. Leaving an existing file alone, as
every other step of the runbook does: no adopted repository would then get the questions.
**Why** — The procedure writes only what is missing; here what is missing is two
questions.

### 2026-12-07 · The design reader is told to begin its answer with the header

**Decision** — `agents/design-reader.md` gains one sentence: the header's first line is
the first line of the answer. This is beyond what the task asked.
**Rejected** — Leaving it for a task of its own.
**Why** — In the run on `e72ddb6` the answer began with a sentence of its own, and a
tool that reads everything before the first `### ` as `Key: value` lines
(`docs/pull-request-readers.md`) meets that sentence first. The header keys are
unchanged. The other two things those runs showed, `Design rules: read` where there is
no such section and item headings numbered in two answers of three, are not answered
here.

### 2026-12-07 · 0.7.6

**Decision** — The runbook's first line, `.claude-plugin/plugin.json` and the manifest
carry 2026-12-07 and 0.7.6.
**Rejected** — 0.8.0: the gate and the compilers are unchanged, and nothing an adopted
repository does is refused that was not before.
**Why** — The brief, the runbook and both agents changed, and a change to the procedure
is a version.

### 2026-12-07 · This repository has the design reader read its commits

**Decision** — Ruled by the developer on 2026-12-07, in chat, asked whether this
repository itself should have it: "Yes, here too". `.claude/hooks/unities.json` holds
`"designReader": true`, and the *Unities* section of `CLAUDE.md` carries the sentence of
Appendix E. Source here is the scripts in `skills/unities-project/files/`; a commit that
changes only the runbook, the skill or the docs is not given to the design reader.
**Rejected** — No, the answer the runbook takes where the person has no view.
**Why** — Claude's reason when asking, which the developer took: this is the cheapest
place to learn how the reader behaves on a staged change, and what the plugin offers to
others is best run where it is made.

## Review · 2026-12-07

By the second cold reader, on the staged scene after this repository's answer was added
to it.

### The compiled record is stale: the last decision and the open-box count are missing

**Found** — `docs/DECISIONS.md` and `docs/PLAN.md` as staged do not match the task file
as staged: the decision "This repository has the design reader read its commits" has no
compiled entry, and `docs/PLAN.md` gives this task three open boxes where the file has
two. `compile-record.mjs --check` exits 1, and the gate refuses such a commit.

**Done when**

- [x] `compile-record.mjs --check` on the staged tree → exit 0
- [x] `docs/DECISIONS.md` → holds an entry for "This repository has the design reader read its commits", sourced to this task, after D131
- [x] `docs/PLAN.md`, this task's line → "recorded, 2 boxes open"
- [x] D122–D131 and every other compiled entry → unchanged in number and text

**Not asked** — no edit to the decisions' text and no change to the compiler.

## What was done

2026-12-07, version 0.7.6. Claude did the work; the developer asked for it in chat.

The brief asks five questions. Appendix G's brief and this repository's
`docs/reviewer.md`, which are the same text, gain a fourth (does each acceptance box the
diff ticks hold in the code path, and the promise where the diff ticks the task's last
open box) and a fifth (is there work the task did not ask for and no decision records).
Appendix G's own list of what the reader verifies has both, and says the first three ask
whether the record is true of the diff and the last two whether the diff is what was
asked. Runbook 4.6 says what a re-run does to a brief that has three questions. The
skill says "five" where it said "three", and has a paragraph for upgrading a repository
adopted before 0.7.6.

The design reader is offered to a repository staged strict. The runbook's report (3.4,
item 6) asks, once, whether one is to read each commit that changes source; 4.6 has a
paragraph on the question, its cost, the default of no, and what the answer writes;
Appendix A names `designReader` in the configuration, which no script reads; Appendix E
gives the sentence the strict paragraph gets on a yes; Appendix G has a section, *The
design reader at the commit*, on what the reader is given, where it is found, and what
becomes of each kind of finding; §7 names it among what remains manual. The skill asks
with kickoff question 7 where the staging is strict.

`agents/design-reader.md` says how to read a staged change (base `HEAD`,
`git diff --cached`, the Context from the prompt, `Commit: staged` on the header's
second line) and that the answer begins with the header. `agents/validator.md` says to
answer the brief's two new questions once, under its own first and third.

The README has a section, *Reading a commit in the strict staging*. `docs/SPEC.md` says
what changed in the paragraph on the readers and what has not been run. The runbook's
first line, `plugin.json` and both copies of the manifest carry 0.7.6; no script
changed.

This repository answered the question for itself, yes: `.claude/hooks/unities.json`
holds `"designReader": true` and `CLAUDE.md` carries the sentence. This commit changes no
script, so it was not given to the design reader.

Checked, by Claude:

- `node --test` at the root: 121 tests, 121 pass, 0 fail.
- The brief in Appendix G, cut from the runbook, and `docs/reviewer.md`: `diff` prints
  nothing.
- The three header lines in `agents/design-reader.md` are untouched by the diff.
- In a scratch clone of this repository with `"designReader": false` added to
  `unities.json`: `check-unit.mjs --staged` and `--branch`, `compile-record.mjs --check`
  and `compile-changelog.mjs 9.9.9` each exit 0.

Not done, and open:

- The two runs in a scratch repository with the plugin installed at 0.7.6 are the
  developer's: the commit's reader reporting, under question 4, a ticked box the code
  does not meet; and `unities:design-reader` on a staged change, from the agent file as
  it now is.
- No adoption or upgrade has been run that asks the question, writes the value or adds
  the two questions to an existing brief.
- The draft in `tasks/appendix-g-describes-the-pull-request-readers.md` still ends by
  saying the commit's reader is a strict repository's only one; that sentence is to be
  corrected when that draft goes in.

The record was compiled last, after both readings, and the review above is answered by
that: `compile-record.mjs --check` on the staged tree exits 0. The check of the
compilers listed above was of the new configuration value in a scratch clone, not of
this scene's compiled record.

Reviewed by: two read-only Explore subagents of Claude Code that had not seen the work, each carrying out `docs/reviewer.md` on the staged diff: one before this repository's answer was added, which found all five to hold, and one after, whose one finding is the review above. Neither ran the tests.

## Decisions

### 2026-12-07 · The two scratch runs count, with the plugin loaded and not installed

**Decision** — Ruled by the developer on 2026-12-07, in chat: "Yes, tick and record".
The last two acceptance boxes are ticked on runs Claude made in a scratch repository.
What the developer was told of them before ruling: that the repository was built by
hand and not by the skill, with no hooks bound; that the plugin was loaded from this
repository's folder (`--plugin-dir`) at 0.7.6 and not installed; and that the commit's
reader reported the false box as a finding and under its list of boxes, without the
words "question 4".

The scene's reader then found more in which the boxes were not met to the letter, none
of it told to the developer before the ruling:

- The commit's reader (the first of the two boxes) was run with no plugin loaded at
  all: its command had no `--plugin-dir`, and it needs none, the brief being a file in
  the repository. No request to it was kept as a file; what it was told is known from
  the command as it was given, and is quoted in the record below. The scratch
  repository has no compiled record, and its manifest lists a test file that was not
  copied in.
- The design reader (the second) ran in a second copy of that repository, not "the
  same repository"; the function it was given differs from the one beside it by two
  values, the status it asks for and the status it sets, not "only by a value"; and
  the one finding's heading is numbered, `### 5. Added beside: …`.
**Rejected** — Leaving both to the developer, as `CLAUDE.md` has it for a box that can
only be checked by running the plugin in a repository, and as Claude first did.
Rewording the two boxes to say "loaded": the boxes stay as they were written, and this
entry says in what they were not met to the letter.
**Why** — The developer asked why the runs were theirs, was told that the rule and not
any incapacity made them so, and that the installed plugin on this machine is 0.7.5,
which Claude would not replace unasked; then asked for the runs, and ruled on them when
they were reported. The brief's answer has no place for a question's number, so no
reader would write one.

### 2026-12-07 · The task closes on the two runs; the adoption and the upgrade are a task of their own

**Decision** — Ruled by the developer on 2026-12-07, in chat, after the reader's
findings above were put to them: "Yes, close it". The ruling on the last two boxes
stands with everything the entry above lists now known. The task closes with no
adoption or upgrade run that asks the design-reader question, writes `designReader` or
adds the two questions to an existing brief; those runs, and the fifth question raised
against the required doc line, are carried by
`tasks/run-an-adoption-and-an-upgrade-at-0-7-6.md`, opened in this scene.
**Rejected** — Keeping this task open until such a run: its boxes never asked for one,
and a new box here would be acceptance written after the work. Running the two boxes
again to the letter, in one repository, with the plugin installed and a function
differing by one value: what the runs were for, they showed.
**Why** — What the plugin ships was changed and read here; whether the skill carries
the changed runbook out as written is seen only by running it, which is a piece of work
with its own promise.

## Review · 2026-12-07, the second record

By the cold reader of the scene that ticks the last two boxes, which was given the runs'
saved output beside the diff.

### The compiled record is stale: the new decision and the closed task are missing

**Found** — The staged diff adds the decision on the scratch runs and ticks the last two
boxes, and does not change `docs/DECISIONS.md` or `docs/PLAN.md`.

**Done when**

- [x] `compile-record.mjs --check` on the staged tree → exit 0
- [x] `docs/DECISIONS.md` → has an entry for "The two scratch runs count, with the plugin loaded and not installed", sourced to this task, after the entry for "This repository has the design reader read its commits"
- [x] `docs/PLAN.md`, this task's line → "· done"
- [x] every earlier compiled entry → unchanged in number and text

**Not asked** — no change to the compiler, and no edit to the text of any decision.

### Box 6 is not met to the letter in more ways than the decision names

**Found** — The decision names two ways. The run shows more: a repository built by hand,
with no hook bound, no compiled record and a manifest naming a test file that is not
there; and nothing kept that shows what the commit's reader was told, or that a plugin
was loaded for it.

**Done when**

- [x] The task's decision on the scratch runs → names every way box 6 was not met to the letter: loaded, not installed; no "question 4"; a repository built by hand and not adopted by the skill, with no hook bound and no compiled record; and no kept request showing what the commit's reader was told or that the plugin was loaded for it
- [x] Box 6's wording → unchanged, as the decision rules

**Not asked** — no rerun, and no rewording of the box.

### Box 7 is not met to the letter, and the decision does not say so

**Found** — The design reader ran in a second copy, on a function differing by two
values; its finding's heading is numbered "5."; and a sentence and
`Design rules: none in CLAUDE.md` stand between the header and the finding.

**Done when**

- [x] The task's decision on the scratch runs → names, for box 7: a second copy and not the same repository; a function differing by two values, not one; and the numbered heading
- [x] The new `## What was done` → says the answer's finding heading was numbered "5.", and that a sentence and `Design rules: none in CLAUDE.md` stood between the header and the finding
- [x] Box 7's wording → unchanged

**Not asked** — no change to `agents/design-reader.md` in this change.

### The record leaves out the new SPEC bullet

**Found** — The record says the change corrects two sentences; the diff also adds a line
to `docs/SPEC.md` on the fifth question and the required doc line.

**Done when**

- [x] The new `## What was done` → says `docs/SPEC.md` gains a bullet on the fifth question being raised against the required doc line
- [x] The README and SPEC corrections about the design reader's run → described as now, unchanged

**Not asked** — no change to `docs/reviewer.md` or to Appendix G.

### The Promise holds only as far as two hand-built runs show, and some of what the Context asked is not done

**Found** — The runs were in no repository adopted by the skill and under no bound gate.
No adoption or upgrade has been run that asks the design-reader question, writes
`designReader` or adds the two questions to an existing brief, and no decision accepts
closing the task without one.

**Done when**

- [x] The task file → has a decision saying the task closes with no adoption or upgrade run that asks the design-reader question, writes `designReader` or adds the two questions to an existing brief, and naming where that work is carried; or such a run is recorded
- [x] Boxes 1–5 and 8–10 → unchanged

**Not asked** — no new acceptance box in this task.

### The decision on the scratch runs does not say that the commit's reader's request was not kept

By a further reader, given the scene after the items above were answered, which found
every other line above to hold.

**Found** — The decision lists the ways box 6 was not met to the letter and leaves out
that no request to the commit's reader was kept as a file; only the record says so.

**Done when**

- [x] The task's decision on the scratch runs → says no request to the commit's reader was kept as a file
- [x] D133 in `docs/DECISIONS.md` → the same text as the task's decision (`compile-record.mjs --check` exits 0)
- [x] The decision's other items and box 6's wording → unchanged

**Not asked** — no rerun, and no rewording of the box.

## What was done

2026-12-07. No file of the plugin changed; this records two runs and corrects two
sentences about what has been run. By Claude, in a scratch repository built by hand for
it (a small order book, staged strict, with the gate, the manifest, a configuration and
the five-question brief copied in; not made by the skill, and with no hooks bound), in
two copies, each reader a fresh `claude -p` session under Claude Code 2.1.337 with
`--permission-mode dontAsk`.

- The commit's reader. The staged change added `cancelOrder`, which sets the status
  without looking at it, and ticked all three boxes, among them that cancelling a shipped
  order throws. The session was started with `claude -p --permission-mode dontAsk
  --no-session-persistence` and no plugin loaded, and its whole request was: "You are a
  reader that has not seen this work, and you change nothing. Read docs/reviewer.md and
  carry it out on the staged diff (git diff --cached) and the task file it touches.
  Answer in the shape that file gives, and nothing else." The request was not kept as a
  file; it is here from the command as it was given.
  Its first finding is that cancelling a shipped order succeeds, that the third box is
  ticked and does not hold, and that the promise fails with it, the diff having ticked
  the last open box. It listed that box under "Does not hold". It could not run the
  tests and said so.
- The design reader, as `--agent unities:design-reader --plugin-dir <this repository>`.
  The staged change added `markDelivered`, which is `markShipped` with two other status
  values. The request said to read the staged change and gave the task's `## Context`,
  and nothing on how. The answer began with the header; its second line began
  `Commit: staged`; its third read `Design rules: none in CLAUDE.md`, and a sentence
  saying so again stood between the header and the finding. It held one finding, headed
  `### 5. Added beside: …`, numbered, reading `Scope: this PR`, that names
  `markDelivered`, `markShipped` and `markPaid`.

`docs/SPEC.md` and the README said the design reader had not read a staged change from
the agent file as it now is; both now say it has, once, and where. `docs/SPEC.md` also
gains a line, under what the plugin does not do, on the fifth question being raised
against the required doc line (below).

Seen in the first run and not answered here: the reader's second finding was that the
README line the change added "has no request or decision behind it". That is the fifth
question raised against the doc line the gate requires of every change to source, so as
it is worded it will be raised on most commits of a repository under the Unities.
Whether the question should leave out what the unit itself requires (the test, the doc
line, the record) is a change to the brief, and a task of its own.

Still not run: an adoption or an upgrade that asks the question, writes the value, or
adds the two questions to an existing brief.

The review above is of this record and is answered in it. Its two lines that waited on
the developer were put to them and ruled: the ruling on the two boxes stands, and the
task closes, with the runs it lacks opened as
`tasks/run-an-adoption-and-an-upgrade-at-0-7-6.md` in this scene.

Reviewed by: a read-only Explore subagent of Claude Code that had not seen the work, carrying out `docs/reviewer.md` on the staged diff, with the two runs' saved output. Its five findings are the review above. A second such subagent then read the scene with those answered, found each line to hold but one, which is the review's last item, and that was answered after it; nothing has read the scene since. Neither ran tests.
