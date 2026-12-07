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
- [ ] The assignee checks that the brief in Appendix G and this repository's `docs/reviewer.md` hold the same five questions, word for word
- [ ] The assignee reads `agents/validator.md` against the new brief and records under `## Decisions` whether its text changes
- [ ] The assignee checks that the header keys `Design findings`, `Commit` and `Design rules` in `agents/design-reader.md` are spelled as before, against the list in `docs/pull-request-readers.md`
- [ ] The assignee checks that the strict paragraph in Appendix E and the *Unities* section of this repository's `CLAUDE.md` both carry the sentence on the design reader, or that a decision says why neither does
- [ ] In a scratch repository under the Unities staged strict, with the plugin installed at this version, the assignee stages a change that ticks an acceptance box the code does not meet, asks for the commit's reader, and it reports the box under question 4
- [ ] In the same repository the assignee stages a change that adds a function differing from one beside it only by a value, asks for `unities:design-reader` on the staged change, and it reports one finding under *Added beside* that reads `Scope: this PR` and whose second header line begins `Commit: staged`
- [ ] The assignee checks that the task's commit changes no file in `skills/unities-project/files/` but `manifest.json`, so the gate refuses and requires nothing it did not before
- [ ] The assignee checks that the runbook's first line carries the new date and version, and that `.claude-plugin/plugin.json` and the manifest carry the same version
- [ ] a script: `node --test` at the root passes with the manifest at the new version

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
