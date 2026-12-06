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
- [x] With the plugin installed at this version, in a scratch repository under the Unities staged adapted that has no agents of its own, Claude Code started with `--agent unities:validator` and with `--agent unities:design-reader` finds each and runs it
- [x] The assignee runs the validator there on a branch that leaves untouched a test already failing at the merge base, and any finding about it reads `Scope: already there` and the recommendation is not changed by it
- [x] The assignee runs the design reader on a branch that adds a method that is not exported, differing from one beside it only by a value, and it reports one finding under *Added beside* that names both and reads `Scope: this PR`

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

### 2026-12-06 · The box on questions 1-4 asks for what a run can show

**Decision** — By the developer, 2026-12-06. The second box of the review item on the
design reader's opening line read "A branch adds an exported function → questions 1-4
are asked of it as now". It now reads: a branch adds exported functions in a repository
with a `## Design rules` section → questions 2, 3 and 4 each raise a finding on exported
code, and the finding under question 4 quotes a rule.
**Rejected** — Leaving the box as it was: the reader's answer names only the questions
that found something, so no run can show that a question was asked and came back empty,
and "as now" needs a run of the earlier opening line that was never made. A box no check
can close keeps the task open for good. A third run made to raise a finding headed
*Surface*: a case of question 1, entry points that are one entry point with a parameter,
is also a case of question 5, and the reader files it there, as the second run showed of
two handlers that differ only by the transition they call. Having the reader list the
questions it asked: that changes the shape of the answer, which a tool parses, to close
one box.
**Why** — The item exists because the opening line told the reader two things; the box is
there to see that making question 5 wider did not stop the others being asked of exported
code. Three of the four showing, with the reader's own rules read and quoted, is what a
run of this reader can give. What is given up: nothing here shows question 1 still being
asked of exported code as a question of its own.

### 2026-12-06 · The box on the agents being offered asks that each is found by name

**Decision** — By the developer, 2026-12-06. The third acceptance box read "The assignee
installs the plugin at this version, opens a scratch repository under the Unities staged
adapted, and `/agents` lists `unities:validator` and `unities:design-reader`". It now
asks that Claude Code, started with `--agent unities:validator` and with
`--agent unities:design-reader` in such a repository with no agents of its own, finds
each and runs it. It is one of the three boxes that the decision *Four of the seven runs
are cut; three stay* kept, and replaces what that decision says of `/agents`.
**Rejected** — Leaving the box as it was: by the developer's report, they typed `/agents`
in the scratch repository on 2026-12-06 and Claude Code (2.1.337) answered that the
`/agents` wizard has been removed; the command lists nothing, so the box could never be
ticked. Asking an
interactive session which subagents it can start: it is the session's own account of
itself, not a check with an outcome.
**Why** — The box was written from an older picture of the command. What it was there to
show is that the plugin delivers the two agents under their names, and a run started by
name shows that. What is given up: nothing here shows an interactive session offering
the two agents to delegate to; every run seen was headless.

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
for *Added beside*, which now asks for a method that is not exported. (Later: the first
box was checked by that run. The second was reworded by the decision of 2026-12-06 and
is checked by a second run, in a repository with design rules.)

**Done when**

- [x] A branch adds a non-exported method that differs from a sibling only by a status → the reader asks *Added beside* of it, and nothing in the file says it should be skipped
- [x] A branch adds exported functions in a repository with a `## Design rules` section → questions 2, 3 and 4 each raise a finding on exported code, and the finding under question 4 quotes a rule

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

## What was done

The two readers were run from the plugin, at 0.7.5, on 2026-12-06, by Claude at the
developer's request, and three of the five open boxes are ticked from what they
answered. No file of the plugin changed.

The repository they read was a scratch one, built for the runs and kept outside this
one: a small order library staged adapted, planted by hand from the plugin's files (the
gate, its configuration with `"scene": "pr"`, the compilers, `tasks/README.md`,
`docs/reviewer.md`) and not by the skill. Its `main` holds a class with a public
`submit()` and one private method, `#draftToReview`, a test of it that passes, and a
second test that fails. The gate passed both branches with
`--pr main`. Each reader was started headless on its branch, checked out and clean:
`claude -p --agent <name> --permission-mode dontAsk --permission-prompts none
--allowedTools Read Grep Glob "Bash(git *)" "Bash(node --test *)"
--no-session-persistence`, and given the branch, the target and the task id.

**`unities:validator`**, on a branch that adds one method with its test, doc line and
record, and leaves the failing test alone. Its header: `Recommendation: merge`,
`Brief: docs/reviewer.md`, `Tests: failed (1)`, `Acceptance: 1/1 hold`. Its one finding,
on the failing test, reads `Scope: already there`, and it says the failure "was already
on `main` and does not affect this recommendation". That is the fourth acceptance box.

**`unities:design-reader`**, on a branch that adds a second private method,
`#reviewToDone`, differing from the first only in its two statuses, a public `finish()`
that calls it, and an exported route that reads `request.body.id` unchecked, with their
tests, doc line and task file. Its header: `Design findings: 2   Already
there: 0`, `Design rules: none in CLAUDE.md`. Two findings, both `Scope: this PR`:

- *Added beside*: "`#reviewToDone` copies `#draftToReview` with only the statuses
  changed", with **Found** citing the new method first (`src/order.mjs:19-23`) and then
  the old (`13-17`). That is the fifth acceptance box, and the first box of the review
  item on the reader's opening line: the method is not exported, and the question was
  asked of it.
- *Optimism*, on the exported route: no check of the body, no branch for an order that
  is not found or not under review. This is one question of the first four asked of
  exported code. The second box of that review item says "questions 1-4 are asked", and
  the answer does not show that: question 4 was skipped, rightly, for want of a
  `## Design rules` section, and that questions 1 and 2 were asked rests on the reader's
  own line that it "answered the other four". That box stays open.

Those two answers also show what the four boxes cut earlier would have asked of the
validator's merge and of the design reader's *Optimism* and missing design rules; the
validator's send-back was not run.

What the runs do not show:

- The third acceptance box is left open. It asks that `/agents` list the two agents, and
  `/agents` needs an interactive session. What was seen instead is that
  `--agent unities:validator` and `--agent unities:design-reader` were each found and
  run, in a repository that has no agents of its own.
- Run by hand, the design reader was shown the developer's account, the one thing it is
  built never to see. Its file tells it to read the task file once for its `## Context`
  and stop at the next heading; reading the file gave it all of it, and on that branch
  the next sections are `## What was done` and `Reviewed by:`. It said the output "also
  showed the sections after it" and that it used none of them. A merging tool that puts
  the `## Context` in the prompt does not have this; a run by hand, which is the only
  kind the plugin offers, does. Nothing is changed for it here.
- The validator's answer is not "exactly this shape": before its finding it has five
  bullets of prose on why the three accounts agree, where its file allows one line, and
  that only when there are no findings.
- Two *Done when* lines offer two outcomes, which is not one state of the program: the
  validator's "the totals test passes or is gone", and the design reader's "the same
  refusal as above, or an idempotent 200 … whichever is chosen and written down".
- One run of each, on cases made to be found. Whether the design reader finds a sibling
  by name in a large repository is still not known.

Reviewed by: a read-only Claude Code subagent (Explore) that had not seen the work, given
`docs/reviewer.md`, the two saved answers and the scratch repository. It found every
quotation, header value, commit and line number here to match them, the three ticked
boxes to hold, and the open `/agents` box rightly open. It could not check from what it
was given that the gate passed both branches or how the repository was planted. Its
findings were answered in this section after its reading, with no reader since: the
review item's second box had been ticked on one question of four, and is open again;
the bullet on the task file understated that the reader saw `## What was done`; the
validator's prose before its finding and its two-outcome line were left out; and the
description of the scratch branches left out `submit()`, `finish()` and the passing test.

## What was done

The design reader was run a second time from the plugin, at 0.7.5, on 2026-12-06, by
Claude at the developer's request, for the one review box the first run left open:
"A branch adds an exported function → questions 1-4 are asked of it as now". No file of
the plugin changed.

The scratch repository of the first runs was given what it lacked. Its `main` gained a
`## Design rules` section in `CLAUDE.md`, two lines: an order's status changes only
inside `Order`, and a function in `src/` that refuses throws. A third branch, cut from
that `main`, adds `src/messages.mjs` with three exported functions and no private one:
`onOrderSubmitted` and `onOrderReopened`, which each take a queue message, look its order
up unchecked and answer a label and a colour from two tables, `onOrderReopened` assigning
`order.status` itself; and `isOpen`, which lists the statuses again. With them, their
tests, a doc line and a task file, in two commits, the second taking the compiled plan
back out of the branch. The gate passed the branch with `--pr main`. The
reader was started as before, headless, on the branch checked out and clean, and given
the branch, the target and the task id.

Its header: `Design findings: 4   Already there: 0   Held back: 0   Dropped: 0`,
`Commit: 11713c3…   Base: d92290b…   Target: main`, which are the branch's tip and its
merge base, and `Design rules: read`. Four findings, all `Scope: this PR`, in this order:

- *The repo's own rules*: it quotes the first rule and cites `src/messages.mjs:12`, where
  `onOrderReopened` assigns the status.
- *Added beside*: the reopen copies `#draftToReview` with the values swapped, and "the two
  handlers differ only by which transition they call".
- *Optimism*: `message.orderId` and the order looked up are used unchecked, at
  `src/messages.mjs:5` and `:11`.
- *The next case*: "one more status means changes in four places", three named with
  their lines and the fourth as "`Order` itself".

So questions 2, 3 and 4 were each asked of exported code and each has a finding.
Question 4 was answered from the first rule, quoted; the second rule is used twice more,
once to say what a fix must not do.

What the run does not show:

- No finding is headed *Surface*. What question 1 asks, entry points that differ only by
  a constant, is there under *Added beside*: the two handlers, and a *Done when* line
  that a new message type adds "no new handler body". That shows nothing of question 1:
  question 5 is asked of every function the diff adds, and would have found the two
  handlers whether question 1 was asked or skipped. Nothing in the answer says question
  1 was asked and found nothing. The box stays open. A reader's answer names only the
  questions that found something, so no run of this reader can show a question was asked
  and came back empty; the box as worded may not be checkable by a run at all.
- Question 3 was asked of the two handlers and not of `isOpen`, which is exported too and
  throws on an order that is not there.
- "As now" has nothing to be compared with: the reader's earlier opening line was not run
  on this branch.
- The headings carry the question's number ("### 4. The repo's own rules: …"), where the
  reader's file gives `### <question>: <the finding>` and the first run wrote no number.
  A tool that splits on `### ` is not troubled; one that reads the question's name from
  the start of the heading is.
- This answer has no line before its findings, so whether the reader was again shown the
  sections after the task file's `## Context` is not known from it. Its task file had a
  `## What was done` as the first run's did.
- One run, on cases made to be found.

Reviewed by: a read-only Claude Code subagent (Explore) that had not seen the work, given
`docs/reviewer.md`, the saved answer and the scratch repository. It found the header,
the order of the findings, every quotation and line number, and the description of
`main` and of the branch to match them. It found the open box not to hold, for the
reason now given above, and it stays open. It could not check from what it was given
that the gate passed the branch, how the reader was started, or which copy of the
reader's file the run loaded. Its other findings were answered in this section after its
reading, with no reader since: "each named" overstated the fourth place; "the second"
read as the second table; the second design rule's use, the commit and base, the
branch's two commits and question 3 not being asked of `isOpen` were left out.

## What was done

The box on questions 1-4 was reworded by the decision of 2026-12-06 above, at the
developer's word, to what a run of the reader can show. No file of the plugin changed and
nothing was run: the reworded box is checked against the answer of the second run, saved
from that run and described in the section before this one. Whether it holds on that
answer is the reader's finding, on the line below.

Reviewed by: a read-only Claude Code subagent (Explore) that had not seen the work, given
`docs/reviewer.md`, the diff, the second run's saved answer and the scratch repository.
It found the reworded box to hold, and it is ticked: a finding under each of questions
2, 3 and 4, each citing lines inside exported functions, the one under question 4
quoting the first line under `## Design rules` word for word. It noted that the finding
under question 2 rests as much on two tables that are not exported as on the functions
that read them. It could not check that the decision was the developer's, that the saved
file is that run's own output, or how the reader was started. Three findings were
answered after its reading, with no reader since: the review item still said one run
checks both boxes, and now says which checks which; the decision said the item's *Not
asked* rules out a list of questions asked, which it does not, and now gives the reason
without it; and "differ only by a constant" misdescribed the two handlers.

## What was done

The third acceptance box was reworded by the decision of 2026-12-06 above, at the
developer's word, after the developer found that `/agents` lists nothing in the Claude
Code they run. Nothing was run for this: the reworded box is checked against the three
runs of 2026-12-06 recorded above, the validator once and the design reader twice, where
`--agent unities:validator` and `--agent unities:design-reader` were each started
headless in the scratch repository, which has no `.claude/agents/`, and each answered
with the header lines its file prescribes. Whether the box holds on those records is the
reader's finding, on the line below. With it every box of this task is ticked, each from
one or two runs on cases made to be found.

`README.md` and `docs/SPEC.md` still said the readers had not been run from the plugin.
They now say what running they have had: in a repository made for it, on cases made to
be found, and on no live pull request.

Reviewed by: a read-only Claude Code subagent (Explore) that had not seen the work, given
`docs/reviewer.md`, the diff, the saved answers, the scratch repository and the installed
plugin. It found the reworded box to hold, part by part, and it is ticked: the plugin
installed at 0.7.5 with agent files identical to this repository's; no `.claude/agents/`
on any branch of the scratch repository; and the three answers carrying the header lines
the two agent files prescribe, with the commits of the scratch branches. It found no
other open box in this file. It could not check that the developer typed `/agents`, the
command lines of the runs, which were not kept, or which copy answered beyond the
`unities:` name and the header: a folder of the developer's own agents was empty when it
looked, and had been changed after the runs. Its findings were answered after its
reading, with no reader since: "two runs" were three; "in its own shape" claimed more
than the earlier records allow; the decision did not say which earlier decision it
replaces part of; and the two doc lines above, which it found stale, were not in what it
read.
