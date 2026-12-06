# The pull-request readers: a validator and a design reader

## Context

Brought in by the developer on 2026-12-02, from a multi-developer repository in the
adapted staging, where a merging tool of the developer's runs two read-only Claude Code
agents on every pull request. The two agents lived in the developer's own
`~/.claude/agents/` and nowhere else, and had been in daily use on live pull requests
since 2026-11-16. Read against the runbook (0.7.0), almost nothing in them belongs to
that tool: they read task files in the shape of Appendix D and answer in its review-item
shape. The proposal was to ship them with this plugin, so that a repository under the
Unities can have its pull requests read the same way without the tool. Opened here on
2026-12-06.

The proposal came as six pieces, each to be taken or left on its own, with the tool's
argument that each belongs in the plugin. The developer's rule for weighing them
(2026-12-06, in chat): what the tool already handles stays with the tool; a piece comes
here only if it belongs in the plugin.

- **A.** Ship the two agent files with the plugin and say so in the README. The runbook's
  text does not change.
- **B.** A and Appendix G describes them: a section, *At the pull request*.
- **C.** B and the `Scope:` line the agents put under each finding's heading becomes an
  optional part of the review-item shape (Appendix D). The gate reads review items.
- **D.** `## Design rules` in `CLAUDE.md` is named in the runbook (Appendix E) as an
  optional section. The design reader quotes it; without it the reader still runs.
- **E.** A skill that does what the tool does around the two agents: finds the branch's
  task files, gives the design reader the `## Context` only, runs both, and writes the
  validator's findings into the task file.
- **F.** The tool calls the plugin's copies instead of its own, so that there is one set.

What the runbook already has: one reader (Appendix G, `docs/reviewer.md`), run before
every commit, that sees the diff and the task file; Appendix G already says it may be run
"by the merging tool before it merges".

What the two agents add: the validator checks the Promise and each Acceptance box
against the code path, and reports work nothing asked for; both say of every finding
whether it is this pull request's or was already there at the merge base; and the design
reader is a second reader that is forbidden the developer's account.

Both agents read a branch against a target, so they are for repositories staged adapted.
A repository staged strict has no pull request, and the commit's reader is its only one.

**Promise** — A repository under the Unities can have a pull request read cold before it
merges, by a reader that asks whether what was asked, what was done and what was
reported agree, and by a second reader that asks design questions without having seen
the developer's account; and it gets both from the plugin.

**Acceptance**

- [x] The assignee greps `agents/` for the name of the tool the agents came from, for its tracker's name, and for a default target branch named in backticks, and finds none
- [x] a script: `node --test` at the root passes with the manifest at the new version
- [ ] The assignee installs the plugin at this version, opens a scratch repository under the Unities staged adapted, and `/agents` lists `unities:validator` and `unities:design-reader`
- [ ] The assignee runs the validator there on a branch that leaves untouched a test already failing at the merge base, and any finding about it reads `Scope: already there` and the recommendation is not changed by it
- [ ] The assignee runs the design reader on a branch that adds a method that is not exported, differing from one beside it only by a value, and it reports one finding under *Added beside* that names both and reads `Scope: this PR`

## Decisions

### 2026-12-06 · A is taken: the two readers ship with the plugin as agents

**Decision** — `agents/validator.md` and `agents/design-reader.md` at the plugin's root,
found by Claude Code without an entry in `plugin.json` and addressed as
`unities:validator` and `unities:design-reader`. The README says what they are and how to
ask for one. The runbook's text is unchanged.
**Rejected** — Leaving them in the developer's home folder: a repository under the
Unities that does not have the merging tool has no way to get them. Shipping them inside
the skill folder, to be planted in each repository's `.claude/agents/` by the runbook:
that is a change to the procedure and a copy per repository to keep current, for files
no repository needs to differ in.
**Why** — They read the task-file shape this plugin defines and answer in its review-item
shape, so they are the plugin's. That a plugin's `agents/` folder is scanned without a
manifest entry, and that its agents are named `<plugin>:<name>`, is from Claude Code's
plugin documentation as read on 2026-12-06, not from a run; the first open acceptance box
is that run.

### 2026-12-06 · B and D belong in the plugin and are not this task

**Decision** — Appendix G describing the two readers (B) and `## Design rules` named in
the runbook (D) are changes to the procedure, which is the plugin's. Neither is made
here. Each is its own task, opened once the agents have been run from the plugin.
**Rejected** — Taking B and D with A: runbook text describing agents nobody has yet run
from the plugin would be written from the proposal and not from use.
**Why** — A costs two files and can be undone by deleting them. B and D are text every
adopting repository then carries, so they are worth writing once.

### 2026-12-06 · C, E and F go back to the merging tool

**Decision** — The `Scope:` line stays out of the review-item shape (C): whoever writes a
finding into a task file takes the line out, as the tool does now. Running both agents
and writing their findings into the task file (E) stays what the tool does; by hand, the
agents are asked for by name. Whether the tool calls the plugin's copies (F) is the
tool's to decide and to carry out.
**Rejected** — C here: it changes what the gate reads in a review item, for a line the
tool already handles, and no repository has been refused or wrongly passed over it. E
here: it is the part of the tool that is code, and a second implementation of it in the
plugin is a second thing to keep right. F here: it is a change in another repository.
**Why** — The developer's rule: what the tool handles stays with the tool. Until F is
settled there are two sets of these agents, and they will drift; the header lines and
the `### `, **Found**, **Done when**, **Not asked** and `Scope:` parts of the answer are
what a tool parses, so the plugin's copies keep them as they are.

### 2026-12-06 · A copy the diff adds is this pull request's, however many were there before

**Decision** — The design reader asks a fifth question, *Added beside*: for each function,
method, route or handler the diff adds, what the branch already has that does nearly
this. One that differs from an old one only by a value is a copy. Its scope sentence says
such a copy is `this PR` however many were there before, and that its *Done when* asks
for the new case to be a value passed to one entry point the next case could also use;
folding the old copies into it is already there.
**Rejected** — Sharpening the first question (*Surface*) instead: it is asked only of
what the diff exposes, and a method per pair of statuses inside one class is not exposed.
Requiring the old copies to be folded in the same pull request: it makes a small change
answerable for old debt, which the scope rule exists to prevent. Leaving the scope rule
as it was: by "would I report this at the base commit?", the eleventh copy of ten is
already there, so no pull request is ever the one that added them.
**Why** — Asked for by the developer on 2026-12-06: developers and their tools add code
beside what is there rather than extend it (eleven endpoints in one place, a method per
pair of statuses in another), and each addition looks innocent alone. The question was
written into the copy in use and into this one on the same day and has been run in
neither; how well a reader finds a sibling by name in a large repository is not known.

### 2026-12-06 · The plugin's version moves for the agents, and the runbook's first line with it

**Decision** — 0.7.4 in `.claude-plugin/plugin.json`, on the runbook's first line and in
the manifest, though no line of the procedure and no script changed.
**Rejected** — No new version: an installed plugin is updated by its version, so the
agents would not arrive until some later change (not verified here). `plugin.json` alone:
the manifest carries the plugin's version and is planted, so the number cannot move in
one place only, and the runbook's first line is defined as the same number.
**Why** — The proposal counted on A leaving the runbook's version alone, so that no
adopting repository would have to re-run it. That does not hold in this plugin, where the
three numbers are one. The re-run of 0.7.4 on a repository at 0.7.3 replaces the runbook
copy's first line and the manifest's version and installs nothing else.

### 2026-12-06 · Four of the seven runs are cut; three stay

**Decision** — By the developer, 2026-12-06. Four acceptance boxes are removed from this
task: the validator on a branch whose task and diff agree (`Recommendation: merge`); the
validator on a branch whose record claims a change the diff does not make
(`Recommendation: send back`); the design reader on a route that reads a body field with
no run-time check (*Optimism*); and the design reader in a repository with no
`## Design rules` (`Design rules: none in CLAUDE.md`). Three stay: `/agents` lists both
agents; the validator on a test already failing at the merge base (`Scope: already
there`); and the design reader on a method that is not exported and copies its neighbour
(*Added beside*, `Scope: this PR`).
**Rejected** — Running all seven: four of them exercise questions that ran daily on live
pull requests before the agents were shipped here, with only the wording around them
changed. Ticking those four from that daily use: it was of other copies, and a box is
ticked by a check that was made, not one that was likely to pass. Leaving them open: a
box nobody means to run keeps the task open for good.
**Why** — The three that stay cover what is new: that the plugin delivers the agents at
all, that the fifth question works, and that the scope rule the fifth question leans on
holds. What is given up: if rewording the plugin's copies broke one of the four older
behaviours, no check here finds it, and the first sign is a real pull request read wrongly.

## What was done

`agents/validator.md` and `agents/design-reader.md` are added at the plugin's root. They
are the two files of the proposal, which are the agents in use with what belonged to the
merging tool taken out: its name and the names of its agents, its tracker, its two
default target branches (the target is now the branch `origin/HEAD` points to, and the
reader says which it used), "the lead" (now "whoever merges"), and examples from one
repository's language and layout. One thing was added to both: a task id is no longer
required. The copies in use were given "a task id and a branch"; these are given "a
branch, and usually a target branch and a task id", and the validator, asked without an
id, takes the task files the diff touches, because the runbook allows a task file with
no work item id. Asked with an id, both behave as in use. The validator's questions, the
scope rule and the shape of both answers are as they were in use; the one header value
that changed is `Brief: docs/reviewer.md | built in`. The design reader carries the fifth
question and its scope sentence (the fourth decision above), and its opening line, which
asks the questions of every surface the diff adds or changes, now says that question 5
alone is asked of everything the diff adds, exposed or not; its description says "adds
or exposes". Neither file has been run from the plugin.

`README.md` gains a row in *What is here* and a section, *Reading a pull request*: what
each reader does, how to ask for one, the `Scope:` line and that it is taken out when a
finding is written into a task file, and that neither has yet been run from the plugin.
`docs/SPEC.md` names the two readers in *Scope* and says under what the plugin does not
do that they have not been run from it. `.claude-plugin/plugin.json` says so in its
description.

The plugin is 0.7.4 (the last decision above): `plugin.json`, the runbook's first line,
the manifest (`make-manifest.mjs`) and its planted copy. No line of the runbook below the
first changed and no script changed. `node --test` at the root, on Node 26.14.0: 121
tests, 121 pass. The grep of the first acceptance box found nothing in `agents/`.

Not done here: the seven open acceptance boxes, each of which needs the plugin installed
at this version in a scratch repository, and is the developer's to run.

Reviewed by: a read-only Claude Code subagent (Explore) that had not seen the work, given
`docs/reviewer.md` and the staged diff. It found the two staged agent files equal, byte
for byte, to the proposal's; the version the same in all four places; no script and no
runbook line below the first changed; nothing in `agents/` or the added text that names
the tool, its tracker or a person; and the suite at 121 of 121 on a copy. It wrote the
two findings below. Both were answered in this record and in the design reader's file
after its reading (the sentences above on the task id and on the opening line), and
those corrections have had no reader.

## Review · 2026-12-06

### The validator's new no-task-id rule was not in the record

**Found** — `agents/validator.md` and `agents/design-reader.md` read "A branch, and
usually a target branch and a task id", and the validator, given no id, takes the task
files the diff touches. The copies in use required a task id. The record listed only
what was taken out and said the validator was otherwise as in use.

**Done when**

- [x] The validator is asked without a task id → the record says that it then reads the task files the diff touches, and that the copy in use required an id
- [x] The validator is asked with a task id → behaviour is as in use, and the record still says so

**Not asked** — Any change to the agent files themselves.

### The design reader's opening line limited all five questions to what the diff exposes

**Found** — `agents/design-reader.md` said the questions are asked "of every **surface**
the diff adds or changes: an exported function or method, a route…", and its description
said "what a pull request exposes to other code", while question 5 says "exported or
not". The file told the reader two things. Fixed in the file: the opening line now says
question 5 alone is asked of everything the diff adds. The two boxes are states of a
reader's answer and are left open: they are checked by the same run as the acceptance box
for *Added beside*, which now asks for a method that is not exported.

**Done when**

- [ ] A branch adds a non-exported method that differs from a sibling only by a status → the reader asks *Added beside* of it, and nothing in the file says it should be skipped
- [ ] A branch adds an exported function → questions 1-4 are asked of it as now

**Not asked** — Changes to questions 1-4, to the scope rule, or to the header lines a tool
parses.

## What was done

`agents/design-reader.md` is changed in four places, for two things asked on 2026-12-06
by the merging tool the agents came from, through the developer, after it read the fifth
question against how it runs the reader. The first is wording, in three places; the
second adds a rule on the order of what **Found** cites.

The reader was told to find callers, and in question 5 the copies, with `git grep`. That
tool refuses `git grep` when it runs the reader, so the search for copies would have been
refused, and the reader left to find another way or skip it. The file now says Grep, with
`git grep <pattern> <branch>` for a run by hand, in both places: under *What you are
given* ("found with Grep when a merging tool runs you, and with `git grep <pattern>
<branch>` by hand") and in question 5 ("(Grep, or `git grep` by hand)"). That the tool
refuses `git grep` is the tool's own report; nothing here can confirm it. The sentence
that opens that list said "Work from git objects, not the working tree", which Grep
reads; it now adds that the working tree may be on another branch by hand, and that when
a merging tool runs the reader the working tree is the branch and may be read. Grep reads the working tree, which is the
branch when a merging tool runs the reader in a worktree at the pull request's tip, as
the file already says; by hand the working tree may be another branch, which is why
`git grep` with the branch stays for that case.

Question 5 now ends: "Under **Found**, cite the new one first, then the copies." A tool
that takes the first `file:line` under **Found** for the finding's place, and compares it
with the diff, was otherwise given the old copy's place whenever the reader named that
first, and would say the diff does not touch the file.

The plugin is 0.7.5, by the decision above that its version moves for the agents:
`.claude-plugin/plugin.json`, the runbook's first line, the manifest (`make-manifest.mjs`)
and its planted copy, and `docs/SPEC.md`'s "as of 0.7.5". No line of the runbook below
the first changed and no script changed. 0.7.4 was pushed while this change was being
written, so an installed plugin may hold the earlier wording, and gets this one by the
new number. The same edits were made in the copy in use. Not run: the reader, with any
of them.

Reviewed by: a read-only Claude Code subagent (Explore) that had not seen the work, given
`docs/reviewer.md` and the staged diff. It found the quotes to match the file and the
added text to name no tool, repository or person, and three faults, all answered in this
section and in the file after its reading, with no reader since: the record said the
version did not move because 0.7.4 had not been pushed, and it had been (now 0.7.5); the
list the Grep edit sits in was introduced by "not the working tree" (now reconciled, the
sentence quoted above); and the record counted two edits where the diff made three, and
called the **Found** sentence wording when it adds a rule.
