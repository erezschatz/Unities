# The changelog compiler and the gate tell a correction from a new record by one rule

## Context

Brought by the developer on 2026-12-21, in chat, as feedback from a repository staged
adapted that took the plugin's 0.8.4 through a pull request. Opened on the developer's
word the same day ("Open the tasks"); drafted by Claude. The finding is the design
reader's there, of 2026-12-20, with cases added by that repository's cold readers over
the rounds that followed. It names planted files, which are the plugin's.

The finding. Since D74 and D75 a changed `## What was done` may be a correction, which
is not a record. Two scripts decide which, each its own way:

- The gate, `check-unit.mjs` (`corrections()` and `likeness()`, lines 388 to 430 at
  0.8.4): a changed record corrects one the scene no longer holds, in any task file,
  when at least half its words are that record's, counted against the longer of the two.
  Words are split at spaces, with their case and punctuation, and the `Reviewed by:`
  line counts. It compares the whole scene with its base.
- The changelog compiler, `compile-changelog.mjs` (lines 68 to 126): for each commit and
  each task file, the number of new records is the number the file gained, and a file
  that gained none is passed over. Which records are the new ones is decided by the
  share of lowercased words two records have in common, without punctuation or the
  `Reviewed by:` line, with no least share. It compares each commit with its parent.

So what the gate requires a reader for and what the changelog publishes are not the
same records. The cases sent, in three kinds:

- **One commit, one rule each.** A commit removes record A from a file and writes an
  unlike record B there: the gate holds B to a reader, and the compiler, seeing the
  count unchanged, never publishes it. That repository ran it: 0.6.8 printed B, 0.8.4
  printed "(no task records since …)". A commit removes A from one file and writes a
  correction of it into another: the gate asks no reader, and the compiler publishes it
  as new. A commit corrects A heavily into A′ and adds B, with B more like A than A′ is:
  the compiler takes B for the correction and publishes A′. Read against the code here,
  the two scripts part on this in two places only. Where A′ and B are both less than
  half like A, the gate holds both to a reader and the compiler prints A′ alone. Where
  the two measures rank A′ and B differently against A, each pairs a different one. Where
  B is at least half like A and the measures agree, the gate pairs B with A as well, and
  the two give the same answer.
- **Several commits of one pull request.** The gate judges the pull request against its
  base; the compiler judges each commit. A record added in one commit and corrected in
  later ones is published as first committed, without what the reviews changed: "the
  ordinary life of any PR that is bounced and corrected", and of a record corrected
  before a release in a strict repository too. A record added and later removed is
  published though no merged tree holds it. A merged record removed and added back is
  published a second time. A record corrected in steps, each at least half like the one
  before and the last less than half like the first, is new to the gate and nothing to
  the compiler.
- **A record moved word for word, by hand, into another task file.** The gate takes it
  for the base's own; the compiler, seeing that file gain a record, publishes it again.
  The reviewer's *Not asked* leaves out how moved records are paired. D74 leaves out
  records copied by hand between task files, and does not speak of a move. This is not
  the correction written into another file, above, which is rewritten and is asked for.

Not asked, there: no third score or threshold; one definition, with one threshold and
one treatment of words, that both scripts apply, written once; no new configuration key
or flag; no change to what the gate refuses.

What is known here. D77 is the developer's ruling on one case: a new record that shares
at least half the words of the record it deletes passes as that record's correction, and
the gate is not made to catch it. One that shares less is new and is held to a reader
(D75), which is the first case above. Nothing in this task changes the gate's answer.
The scripts stand alone today: each is planted by copy, none imports another, and small
helpers are written in each.

What Claude proposed on 2026-12-21, which the developer has not ruled on:

1. The compiler applies the gate's rule to each commit: the same words, the same half,
   paired across every task file the commit touched, with no count of records per file.
2. A published entry follows its record through later commits: a correction replaces its
   text, a removal takes the entry out, and the commit named is still the first.
3. The correction made in steps is left unchecked.
4. Where the one definition lives is open: a file both scripts import, which is written
   once and is one more planted file, perhaps a change in what an adoption is; or the
   same function in both with a test that holds them to one answer.

The developer ruled on 2026-12-22, in chat, on the five points Claude put that day (see
`## Decisions`): "agree on all five", and of the version, "make it a 0.9.0".

**Promise** — Every record that stands in a task file at the release, and was not in the
last release, reaches the changelog once, with every correction made to it by then; and
a correction never reaches the changelog as a record of its own.

**Acceptance**

- [x] the assignee: decisions in this file record where the one definition lives and what the compiler does over several commits, each as the developer ruled or as Claude chose and says so; the decision on several commits holds to the promise, and to the box below on a record corrected in a later commit
- [x] the assignee: a decision in this file says, of a record corrected in steps until it is less than half like the merged original, and of a record moved word for word into another task file, each on its own: either the compiler and the gate agree on it and a test shows that, or the case is left unchecked and the decision says the promise does not reach it
- [x] a script: a test in which one commit removes record A from a task file and writes an unlike record B there → B is in the compiler's `--dry-run` output, once, and the gate asks B for its `Reviewed by:` line
- [x] a script: a test in which one commit removes A from one task file and writes a correction of it, at least half alike, into another → the gate and the compiler give the same answer, and no entry is printed that the gate took for a correction
- [x] a script: a test in which one commit rewrites A into A′ and adds B to the same file, A′ and B both less than half like A → the compiler prints both, and the gate asks both for a reader
- [x] a script: a test in which one commit corrects A into A′, at least half like A, and adds B, less than half like A → the compiler prints B and not A′, and the gate asks B alone for a reader
- [x] a script: a test that reads the block of the gate's rule, between its two comment lines, from `check-unit.mjs` and from `compile-changelog.mjs` → its text is the same in both, and it holds `lf()`, `isRecord()`, `sectionsOf()`, `likeness()` and the function that returns the new records
- [x] a script: a test in which a new record has a line ending in two spaces → the compiler prints the line with them
- [x] a script: a test in which a record's trailing spaces change in a later commit → the compiler prints it once, and its `Recorded in` line names the commit that first held it with its trailing spaces taken off
- [x] a script: a test in which a record new in two task files has one copy paired with a gone record → the compiler prints the other copy once, under its own file
- [x] a script: tests in which `rules.task` is not a valid pattern, and in which a file outside `tasks/` that `rules.task` matches holds a record → the compiler stops with a message naming `rules.task` and exit 1 in the first, and does not read the file in the second
- [x] a script: a test in which the last release holds record A in two task files and `HEAD` holds A once and a record at least half like A → the compiler does not print that record
- [x] a script: a test in which `HEAD` holds a new record word for word in two task files → the compiler prints it once under each
- [x] a script: tests in which a record is committed without its `Reviewed by:` line and the line is added in a later commit, and in which a record's `Reviewed by:` line changes in a later commit → the compiler prints each once, and its `Recorded in` line names the commit that first held the rest of it as it stands
- [x] a script: tests of the compiler over cases that include A′ and B both at least half like A, records with the same words in a different case or punctuation, and a `Reviewed by:` line that differs → it prints, of each case, the records the gate's pairing leaves unpaired, and no other
- [x] a script: the gate's tests of corrections at 0.8.5 → pass unchanged with the pairing moved into its own function
- [x] a script: a test of the gate at `--staged` during a merge whose other branch corrected a record A into A′, where the merge itself writes a record at least half like A → the gate's answer is the one 0.8.5 gives
- [x] a script: a test of the gate in which a scene touches a file outside `tasks/` that `rules.task` matches, holding a new record with no `Reviewed by:` line → the gate refuses it, as at 0.8.5
- [x] a script: a test in which a record is written in a file under `tasks/` that `rules.task` does not match → the compiler does not print it and pairs nothing with it; with no `.claude/hooks/unities.json`, it reads every file under `tasks/` but `tasks/_*`, as now
- [x] a script: tests in which a record is appended, a record is corrected in place and is at least half like what it was, a record is moved within its own task file, and a task file is renamed with its records → the first is printed once and the other three are not printed, as now, and the gate takes none of the other three for a new record, as now
- [x] a script: a test in which a record is added in one commit and corrected in a later one, since the last release → the compiler prints it once, with the corrected text, and its `Recorded in` line names the commit that wrote that text
- [x] a script: tests in which a record is added in one commit and removed in a later one, and in which a record of the last release is removed in one commit and added back in a later one → the compiler prints neither
- [x] a script: a test in which a record of the last release is moved word for word into another task file → the compiler does not print it, and the gate takes it for the base's own
- [x] a script: a test in which a record reaches `HEAD` only through a merge commit → the compiler prints it once, and its `Recorded in` line names that merge
- [x] a script: a test in which two branches since the release each hold a record's printed text and both are merged → its `Recorded in` line names the one `git rev-list --reverse --topo-order` lists first
- [x] a script: a test in which a record added since the last release is removed in one commit and added back word for word in a later one → the compiler prints it once, and its `Recorded in` line names the commit that first held it
- [x] a script: a test in which a record of an earlier release, absent at the last release, is back at `HEAD` → the compiler prints it
- [x] the assignee: Appendix F of the runbook and `docs/SPEC.md` say what the compiler takes for a new record, and that it compares the last release with `HEAD`
- [x] the assignee: the runbook's first line carries a new date and 0.9.0, and `.claude-plugin/plugin.json` and both manifests carry 0.9.0
- [x] a script: `node --test` at the root passes with the manifest at 0.9.0
- [x] a script: tests in which a new record is held twice, the copies differing only in their `Reviewed by:` line → the compiler prints it once under each file that holds it, and once where one file holds both
- [x] a script: a test in which a released record is corrected, at least half like what it was, and an unlike one is added, both short beside the `Reviewed by:` line they share → the compiler prints the new one and not the correction
- [x] a script: a test in which a scene that changes source replaces a merged record by one that shares only its `Reviewed by:` line, and by a correction of it → the gate takes the first for the scene's record and refuses the second as no record
- [x] a script: tests in which `unities.json` has no `rules`, and has a `rules` without `task` → the compiler reads every file under `tasks/` but `tasks/_*`
- [x] a script: a test in which `rules.task` is not a string → the compiler stops with a message naming `rules.task` and exit 1

## Decisions

### 2026-12-22 · The changelog compiler compares the last release with `HEAD`, by the gate's rule

**Decision** — Ruled by the developer on 2026-12-22, in chat. The compiler reads every
`## What was done` in the task files (which files is a decision below) at the last
release (the last tag, or `--since`, or the root commit, as now) and at `HEAD`, and
applies to the two the gate's own rule: a record `HEAD` holds word for word that the
release held is old; one paired, at least half alike by the gate's measure, one to one
and across all task files, with a release record `HEAD` no longer holds is a correction;
every other `HEAD` record is new and is printed once. The commits between the two are
not compared. This replaces Claude's first and second proposals in `## Context`.
**Rejected** — Applying the gate's rule to each commit, and following each published
entry through later commits (Claude's first and second proposals): it keeps the walk of
commits, which is what makes a record corrected or removed in a later commit, or written
in a merge commit, come out other than it stands. Keeping the count of records per file
with a least share added to the compiler's pairing: two measures would remain.
**Why** — The promise is about two states, the last release and the one being released,
and the gate already answers the same question of a scene against its base. One
comparison of the two states gives the answer the promise asks to these cases of several
commits in `## Context`: a record added and corrected later, a record added and removed
later, a record removed and added back, whatever way the history was made (squash,
rebase, merge). It does not answer the record corrected in steps, and it does not make
the compiler agree with the gate where a scene's base is not the last release; those
cases are left unchecked below.

### 2026-12-22 · The `Recorded in` line names the commit that wrote the printed text

**Decision** — Ruled by the developer on 2026-12-22. An entry's `{hash}` is the earliest
commit since the last release whose tree holds the record as it is printed. The commits
are walked only to find that commit, never to decide what is printed. Earliest is first
in the order `git rev-list --reverse --topo-order` gives the commits since the release,
merge commits included, so a record whose text first reached `HEAD`'s history in a merge
is named by that merge, and where two branches each hold the text, the one git lists
first is named; that order is Claude's choice within the ruling. The text compared is
the record as the gate's rule reads it (below), trailing spaces taken off each line, and
without its `Reviewed by:` line, which is not printed: so a record committed before its
`Reviewed by:` line was written, or whose line or trailing spaces changed later, is named
by the commit that first held the rest of it as it stands; that too is Claude's.
**Rejected** — The first commit that held any version of the record: finding it means
following the record back through its corrections, the chain a record corrected in
steps breaks. The commit being released: it names no work.
**Why** — The line points a reader at where the words they read were written.

### 2026-12-22 · A new record held word for word in two task files is printed once

**Decision** — A record `HEAD` holds word for word in more than one task file, and the
pairing leaves new in each, is printed once, under the first of those files in path
order, as the promise says once. Where one copy is paired with a gone record, the block
gives the correction to the copies in path order, and a copy left new is printed under
its own file. Claude's, answering the second and third cold readers.
**Rejected** — Printing it under each file: the same words twice in one release.
**Why** — The changelog says what was done, and one piece of work is one entry.

### 2026-12-22 · The promise reaches the last release, not every earlier one

**Decision** — Ruled by the developer on 2026-12-22. The promise reads "was not in the
last release" where it read "was in no earlier release". A record that was in an earlier
release, was gone at the last one and is back is printed again.
**Rejected** — Comparing `HEAD` with every release tag: one more comparison per release,
for a record taken out of a release and put back after it.
**Why** — The compiler compares two states, and the last release is the one it is given.

### 2026-12-22 · The rule is written in both scripts, and a test holds them to one answer

**Decision** — Ruled by the developer on 2026-12-22. `compile-changelog.mjs` carries its
own copy of the gate's rule, and its own `words()` and `likeness()` go. A
test in `node --test` holds the two copies to the same text, and tests of the compiler
show what that text answers (the decision below says which functions and how). That
`tasks/a-closed-task-is-defined-twice.md` follows this decision is Claude's reading.
**Rejected** — A module both scripts import: one more planted file, which the manifest,
an upgrade and the gate's check of planted copies would each have to know, a change in
what an adoption is. Importing the rule from `check-unit.mjs`: it runs when it is loaded.
**Why** — The set of files an adoption plants stays as it is, and the test, not the
reader, keeps the two copies one rule.

### 2026-12-22 · The gate's rule is one block of functions, the same text in both scripts

**Decision** — In `check-unit.mjs`, everything the gate does from a task file's text to
which of the scene's records are new is moved into one block of functions that read no
git and no file: `lf()`, `isRecord()`, `sectionsOf()`, `likeness()`, and a function
that is given the base's and the scene's sections and the scene's changed records, each
with its file, in path order, and returns which changed records are new. It finds the
gone records (a base record counted gone as many times as the base held it more often
than the scene), pairs them with the changed ones, and gives each correction to the
changed records in path order, as the gate's main loop does now. The caller says which
records are changed, so neither script's set is the other's: the gate passes the
records of its `taskFiles` that the base does not hold, as `scenesSections()` gives them
now, so a merge's files taken unchanged from the other branch and a file outside
`tasks/` that `rules.task` matches are treated as at 0.8.5; the compiler passes
`HEAD`'s records that the release does not hold word for word. The gate gathers its
sections as now and calls it, and what the gate refuses does not change. The block is
written in `compile-changelog.mjs` with the same text, between the same two comment
lines, and the compiler calls it with the release's sections and `HEAD`'s. The
compiler's own `lf` is replaced by the block's. Its `records()` stays, to keep each
record's raw text for printing; a record the block returns as new is printed from the
raw text of the record in the same file whose block form it is. The test of the two copies (Acceptance) requires the
block's text to be the same in both files, tests of the compiler show what it answers,
and the gate's existing tests still pass. What the compiler prints of a new record is
its text as `HEAD` holds it, trailing spaces kept, as now: the block's form is what is
compared, not what is printed. Claude's, to make the ruling above testable: the first
reader found that the gate's answer for a record cannot be read from outside it, and the
second and third that the rule is more than the pairing.
**Rejected** — A flag that makes the gate print its pairing: a new mode of the gate for a
test. Reading the gate's answer through its refusals: it shows only records with no
`Reviewed by:` line, so a case that differs in that line cannot be seen.
**Why** — Two copies with the same text are one rule, and the gate's own tests show the
text it runs is the one it ran.

### 2026-12-22 · The compiler reads the task files the gate reads

**Decision** — The compiler reads as task files those under `tasks/` that the gate's
`rules.task` in `.claude/hooks/unities.json` matches, the files the gate gathers its base
and scene sections from; a file outside `tasks/` is not read, whatever `rules.task`
matches. Where there is no such file or key, it keeps what it reads now, every file
under `tasks/` but `tasks/_*`. A `rules.task` that is not a valid pattern stops the
compiler with a message naming it and exit 1, as `changelog.recorded` that is not a
string does now. Claude's, answering the first and third readers.
**Rejected** — Keeping `tasks/` but `tasks/_*` everywhere: pairing across all task files
gives other answers on another set of files.
**Why** — One rule over two sets of files is two rules.

### 2026-12-22 · Left unchecked: where a scene's base is not the last release

**Decision** — What the gate refuses, and the base it judges a scene against, are
unchanged; that its rule moves into functions of its own is the decision above. The
gate judges each scene against that scene's base, the compiler judges `HEAD` against the last release, and where scenes since the
release touched the same release record the two can part. Three such cases are known:
- a record corrected over several scenes, each at least half like the one before and the
  last less than half like the release's: the compiler prints it as new, and the gate at
  each scene took it for a correction and asked no reader;
- a release record A removed in one scene and, in a later one, a record B at least half
  like A written: the gate took B for new and asked a reader, and the compiler pairs B
  with A and does not print it;
- A corrected into A′ in one scene, and in a later one a record B added that is more like
  A than A′ is: the gate asked a reader for B, and the compiler pairs B with A and prints
  A′ as a record of its own.
The promise does not reach these three cases: the compiler answers them by its own
comparison against the last release, which is not what the gate judged at each scene.
The first prints a record no reader was asked for as new, the second can leave a
reviewed record out of the changelog, and the third prints a correction the gate read as
one. No test shows them. All three are Claude's: the first was in a table Claude showed
the developer with the five points they ruled on, which do not name it, and the second
and third were found by the first cold reader. The developer has not ruled on any of
them.
**Rejected** — Having the gate compare each scene with the last release as well: a
second base for every scene, for cases that have not happened in a repository. Walking
the commits to carry each record's pairing forward: it brings back the walk the ruling
above replaced, and with it the cases of `## Context` it got wrong.
**Why** — Each needs a later scene to reach back to a release record an earlier scene
changed. The second and third have not happened in a repository; the first is among the
cases the adopting repository's readers sent, and nothing in `## Context` says it was met
in a release.

### 2026-12-22 · A record moved word for word into another task file is the release's own

**Decision** — The compiler pairs records across all task files, so a record of the last
release that `HEAD` holds word for word in another file is old and is not printed, and
the gate takes it for the base's own. The two agree, and a test shows it (Acceptance).
This is Claude's reading of the rule the developer ruled on.
**Rejected** — Leaving the case unchecked: the rule answers it, and it agrees with the
gate.
**Why** — A move is not new work, and both scripts read it as none.

### 2026-12-22 · Acceptance recast for one rule

**Decision** — The box on the two measures ranking A′ and B differently is replaced by
tests holding the two copies of the rule to one text and the compiler's copy to the
gate's answers, since the compiler keeps no measure of its own. The box on several
commits names its outcomes. Boxes are added for a record moved word for word into
another file, a record that reaches `HEAD` only through a merge commit, the commit the
`Recorded in` line names, a record removed and added back since the release, a record of
an earlier release back, the files the compiler reads, a release record held twice, a
new record held in two files, a `Reviewed by:` line written or changed later, trailing
spaces, an invalid `rules.task`, the version, and the tests. Claude's, following the
rulings above and the first three cold readers.
**Rejected** — Keeping the old box: its case cannot arise with one measure.
**Why** — A box asks for what the running program does, and these are what the rulings
make it do.

### 2026-12-22 · 0.9.0

**Decision** — Ruled by the developer on 2026-12-22: "make it a 0.9.0". The runbook's
first line, `.claude-plugin/plugin.json` and both manifests will carry 0.9.0.
**Rejected** — 0.8.6.
**Why** — On the same history, an adopting repository's next changelog can come out
other than 0.8.5 would print it, though what the gate refuses and the set of files an
adoption plants do not change.

### 2026-12-22 · The task is built in two scenes, the gate's first

**Decision** — Asked by the developer on 2026-12-22, in chat, to be written down so that
the next session picks it up; the split is Claude's. The task is built in two scenes,
each its own commit with its own reading:

1. **The gate's rule moves into the block.** Two planted files change: `check-unit.mjs`,
   with the block of D169, its two comment lines, `corrections()` calling it, and the code
   that uses what it returns (the call before the loop over `taskFiles`, and the loop's
   use of `corrected`), with nothing the gate refuses changed; and `check-unit.test.mjs`,
   which carries its tests. Its acceptance boxes are four: three tests of the gate (its
   tests of corrections at 0.8.5 passing unchanged, the `--staged` merge, and a scene
   touching a file outside `tasks/` that `rules.task` matches), and box 1, which it ticks
   if its reader finds it to hold and otherwise leaves open for the second scene. It
   carries its own `## What was done`, read by its own reader, and the planted copies
   here and the manifest are refreshed as `CLAUDE.md` has it. Its commit leaves review
   boxes open: the lines on the compiler's `lf` and the raw text it prints, in the item
   on what the block is given, and the three items left for the build. The developer's
   order to commit with review items open, given on 2026-12-22, was for the commit that
   recorded the rulings and does not carry over: the session that builds the first scene
   says which boxes are open and commits only on the developer's order then. Of the open review item on what
   the block is given, it answers the lines on the `--staged` merge, the file outside
   `tasks/` and every other scene. Its doc line is in `docs/SPEC.md`: that the gate's
   rule of corrections is one block of functions that read no git and no file. It changes
   a planted script and nothing an adoption does, so it carries a patch version, 0.8.6, on
   the runbook's first line, `.claude-plugin/plugin.json` and both manifests; that number
   is Claude's to give. It is the version of that commit only: D174's 0.9.0 is the task's,
   the version it is released at, and D174's rejection of 0.8.6 for the task is not
   reopened.
2. **The compiler compares the last release with `HEAD`.** `compile-changelog.mjs`, the
   block copied in with the same text, and every other box, box 2 among them, since the
   test D172 names for a record moved into another file is the compiler's: the test of
   the two copies' text, the compiler's tests (the compiler's box on an invalid
   `rules.task` and a file outside `tasks/` included, whole), Appendix F and `docs/SPEC.md`'s
   account of what the compiler takes for a new record, and 0.9.0 as D174 has it. Of the
   review item on what the block is given, it answers the lines on the compiler's `lf`
   and the raw text it prints; and the three review items left open for the build
   (D171's order of scenes, D166's `Reviewed by:` line, D170's missing key and non-string
   `rules.task`). Its commit leaves no review box open.
**Rejected** — One scene for the whole task: about thirty boxes in one reading, with the
change to the gate, where a fault refuses or passes other repositories' commits, read
beside a rewrite of the compiler. The compiler first: its copy of the block would have
no gate text to be held to.
**Why** — The first scene changes the gate's code and must leave its answers as they are,
which its own tests show apart from anything else; the second then copies a block that
already stands.

### 2026-12-30 · The gate's `corrections()` becomes `newRecordsOfScene()`

**Decision** — Claude's, in the first scene's build. The decision on the two scenes has
`corrections()` call the block. The function that does so is named
`newRecordsOfScene()`: it gathers the scene's changed records, each with its file, calls
the block's `newRecords()` with the base's and the scene's sections, and returns the
records that are new. The loop over `taskFiles` reads the new records of each file from
it, where it used to count down the corrections of each text.
**Rejected** — Keeping the name `corrections()` for a function that now returns the
records that are not corrections. Keeping a map of corrections in the gate and the
counting down in its loop: giving each correction to the changed records in path order
is part of the rule and belongs in the block, as the decision on the block has it.
**Why** — A name that says the opposite of what is returned has to be explained to
whoever reads the gate next.

### 2026-12-30 · Left unchecked: a merged record in a touched task file outside `tasks/`

**Decision** — Claude's, on a finding of the first scene's design reader, which reported
it as already there at 0.8.5; the developer has not ruled on it. The gate lists the
base's and the scene's sections under `tasks/` alone, so where `rules.task` also matches
a file outside `tasks/` and a scene touches that file, every record in it is taken for
the scene's own: a merged record there answers "no record" for a scene that adds none,
a merged record with no `Reviewed by:` line is asked for one again, and a correction of
one is not paired. The gate is unchanged.
**Rejected** — Listing the sections of every file `rules.task` matches, in this scene:
it changes what the gate refuses, which this task's `## Context` does not ask and the
decision on the two scenes rules out for the first.
**Why** — No repository is known to keep a task file outside `tasks/`, and no promise,
acceptance box or test says what the gate does with one beyond the new record the first
scene's test pins. A check enters the gate because something happened.

### 2026-12-31 · Left unchecked: scenes since the release that change one released record, in either order

**Decision** — Claude's, answering the review item on D171's order of scenes; the
developer has not ruled on it. It restates D171 with the cases that item found. None of
them changes the gate, or the base it judges a scene against. The gate judges each
scene against that scene's base and the compiler judges `HEAD` against the last release,
so where more than one scene since the release bears on the same released record A, the two
can part. Five such cases are known. Below, B is a record at least half like A.
- A is corrected over several scenes, each at least half like the one before and the last
  less than half like A: the gate took each for a correction and asked no reader; the
  compiler prints the last as new.
- A is removed in one scene and B written in a later one: the gate asked a reader for B;
  the compiler pairs B with A and does not print it.
- B is written in one scene and A removed in a later one: the same.
- A is corrected into A′ in one scene and B, more like A than A′ is, written in a later
  one: the gate asked a reader for B and none for A′; the compiler pairs B with A, so it
  prints A′ and leaves B out.
- B is written in one scene and A corrected into A′, less like A than B is, in a later
  one: the same.
The promise does not reach these five: a record no reader was asked for can be printed as
new, a reviewed record can be left out of the changelog, and a correction can be printed
as a record. No test shows them. Within one scene, and where that scene's base is the last
release, the two agree, and tests show it.
**Rejected** — Having the gate compare each scene with the last release as well: a second
base for every scene. Walking the commits to carry each record's pairing forward: the walk
D164 replaced, with the cases of `## Context` it got wrong.
**Why** — In every one of the five, two or more scenes bear on one released record, and
only the state each scene left could tell the compiler what the gate saw. None is known to
have happened in a release. A check enters the gate because something happened.
Supersedes: D171

### 2026-12-31 · Each task has its own entry for a new record, though another holds the same words

**Decision** — Ruled by the developer on 2026-12-31, on a question Claude put after the
design reader's finding: "One entry per task". A new record that two task files hold is
printed under each. Within one task file the same printed text is printed once, two records
there that differ only in their `Reviewed by:` line among them; that, and what follows, are
Claude's. The printed text is a record without its heading, its `Reviewed by:` line, the
trailing spaces of its lines and the blank lines at its ends. Where two tasks print the same
text, each entry names the first commit that wrote it in that task's file, under the name
the file had then. D166's account of a copy
paired with a gone record stands: the other copy is printed under its own file. The
acceptance box on a record held in two files is changed to match.
**Rejected** — One entry, under the first of the files in path order (D166, Claude's).
**Why** — The compiler cannot tell a copy from two tasks that closed with the same words, and
every finished task of a migration may close with "Done before adoption; no record.": all
but one would be missing from the changelog. A record copied by hand appears twice instead.
Supersedes: D166

### 2026-12-31 · The closing line names the first commit that wrote the text, not the first that held it

**Decision** — Claude's, on a finding of this scene's cold reader; it narrows the letter of
D165 to its reason and the developer has not ruled on it. An entry names the first commit
since the release, in D165's order, whose task files hold the printed text more times than
each of its parents' do, so a merge is named only for what it wrote itself. Where no
commit since the release wrote it, because the merge of an older branch brought back a
record the release had lost, it names that merge. Where two tasks print the same text, the
same is asked of each task's own file (the decision on that, above), which is followed
through git's renames. In every case the acceptance boxes
name, this is the commit D165's letter gives.
**Rejected** — The first commit whose tree holds the text: where the release held the same
words, that is the first commit after the release, whatever it did. Reading each commit's
`tasks/` tree for it: two processes a commit, 32 seconds over 2,000 commits by the cold
reader's measure, where 0.8.5 took 0.6.
**Why** — D165: "The line points a reader at where the words they read were written."

### 2026-12-31 · Left as it is, by the developer: five cases in which an entry names another task's commit

**Decision** — Ruled by the developer on 2026-12-31, on the fourth cold reader's finding
("Leave and commit"). What is printed is right in all five; the commit named is not that of
the entry's own record:
- a task file is renamed, and a new task at its old name records the same words;
- two task files with the same words swap names in one commit;
- a file is renamed in a commit that changes it too much for git to call it a rename, and
  another task prints the same words;
- a task's words are rewritten, and another task records the first words later;
- a released record is corrected in one task, and another records the corrected words later.
The decisions on each task's own entry and on the closing line do not reach these.
**Rejected** — Following a record from file to file through every commit.
**Why** — The cases were constructed by a reader and none is known to have happened. Only the
hash in the closing line is wrong. The fourth is the likeliest, in a migration spread over
several commits.

### 2026-12-31 · The compiler no longer reads each commit against its parent to find what is new

**Decision** — D164 replaced the way of reading that D107 describes, and did not say so.
D107 is superseded: the compiler counts no records gained by a commit, and it takes the
gate's half-the-words rule, which D107 rejected. What D107 says beside that stands: the
compiler reads no diff text, it prints file names unquoted, and the gate's release check
reads its diff with D97's flags.
**Rejected** — Leaving D107 listed as in force beside D164.
**Why** — A listed decision is reopened by an entry that supersedes it.
Supersedes: D107

### 2026-12-31 · Two faults the design reader found already there are left to their own task

**Decision** — Claude's. With no release tag the first commit counts as the release, so a
record in it is in no changelog; and where a `Reviewed by:` line wraps, only its first line
is left out of the entry and the rest is printed. Both are as they were at 0.8.5 and
neither is changed here.
**Rejected** — Mending them in this scene.
**Why** — `## Context` asks for neither, and each changes what a changelog prints.

### 2026-12-31 · A `rules.task` that is not a string stops the compiler; one that is absent does not

**Decision** — Claude's, answering the review item on D170. Where `unities.json` has no
`rules.task`, whether it has no `rules` or a `rules` without that key, the compiler reads
every file under `tasks/` but `tasks/_*`, as with no `unities.json`. A `rules.task` that is
there and is not a string stops it with exit 1 and a message naming `rules.task`, as one
that will not compile does.
**Rejected** — Stopping where the key is absent, as the gate does: D170 keeps the files
read today. Handing whatever is there to `RegExp`, which takes a number.
**Why** — The gate refuses the same value by the same name.

### 2026-12-31 · A record that repeats a released one word for word is not printed

**Decision** — This follows from D164, which has a record the release held word for word
as old; it is said here because a test of 0.8.5 held the other answer. That test appended
a second "old work" after a released "old work" and expected it printed. Its case is a file
that ended in blank lines, and it now appends "new work"; a test of its own holds that the
repeated record is not printed.
**Rejected** — Counting copies, so that a second copy is new: the gate takes it for the
base's own and asks no reader for it.
**Why** — One rule for both scripts.

### 2026-12-31 · The `Reviewed by:` line is no part of the likeness, in the gate and the compiler

**Decision** — Ruled by the developer on 2026-12-31, on a question Claude put after both
readers' finding: "Stop counting it". `likeness()`, in the block both scripts hold, leaves
out the lines that begin `Reviewed by:`, as it leaves out the heading. The gate changes with
it, which `## Context` and D169 had ruled out, and which D174's reason for 0.9.0 says does
not happen (the version stands). Of a changed record and one the scene no longer holds,
both short beside the line they share, the gate may now answer "new" where it answered
"correction", and with a line only one of them has, or that was rewritten, the
other way. Two records with no words but that line are alike, so that one whose line is
rewritten is still a correction, as before. The rest of D169 stands: one block, what is in
it, who calls it and with what. So does D164; its measure is the gate's as it now is.
**Rejected** — Leaving the measure and naming the case as a limit: with this repository's
line, of about 21 words, a new record of 12 words was left out of the changelog and the
correction of a released one printed, which is the promise failing within one scene.
Leaving the line out in the compiler alone: two measures.
**Why** — The line says who read the record, not what was done. A check enters the gate when
something breaks what a task file's promise says (`CLAUDE.md`), and this did. None of the
gate's tests of corrections changed.
Supersedes: D169

### 2026-12-31 · A task's entries stand in the order of its file

**Decision** — Claude's. Under a task's heading the entries stand as the records do in the
file at `HEAD`, where 0.8.5 had them in the order of their commits. The tasks are in path
order, as before.
**Rejected** — The order of the commits the closing lines name: a record corrected late
would move below the ones written after it.
**Why** — The compiler reads two states, and the file's order is the one they hold. A
record is appended, so the two orders are the same for most files.

### 2026-12-31 · The raw text is cut where the block cuts, in `parse()`

**Decision** — Claude's. D169 has the compiler's `records()` stay, to keep each record's raw
text. A function in its place, `parse()`, gives a file's sections by the block's
`sectionsOf()` and the raw text of each, cut at the same headings.
**Rejected** — `records()` as it was: it cut also after a lone CR or a U+2028 inside a line,
where the block does not, so a record the block returned could have had no raw text.
**Why** — Every record the block returns must be found again to be printed.

### 2026-12-31 · With no commit since the release, nothing is new

**Decision** — Claude's. Where `HEAD` is the release given, or older than it, the compiler
prints that there are no task records, as it did.
**Rejected** — Comparing the two states all the same: with an older `HEAD`, a record
removed on the way to the release would be printed, and no commit could be named for it.
**Why** — There is nothing to release.

## Review · 2026-12-22

By the first cold reader, on the staged scene that recorded the developer's rulings. It
found D164's account of the gate's rule, D168's reason, and box 2 to hold, and box 1 to
hold but for its first finding.

### Moving the base to the last release parts the gate and the compiler in cases no decision named

**Found** — The gate judges each scene against its own base, the compiler `HEAD` against
the release; the decision on a record corrected in steps named one way the two part. A
release record removed in one scene and a record at least half like it written in a
later one is reviewed as new and not printed; a release record corrected in one scene
and a closer record added in a later one prints the correction. D164's Why claimed every
case of several commits.

**Done when**

- [x] a release record removed, and a record at least half like it written in a later scene → a decision leaves it unchecked and says what the promise does not reach, or a test shows it printed
- [x] a release record corrected, and a record more like it added in a later scene → the same
- [x] a record corrected in steps → stays left unchecked
- [x] the same cases within one scene → unchanged
- [x] D164's Why → claims no more than what is tested and what is left unchecked

**Not asked** — a second base for the gate; any change to what the gate refuses.

### The gate's copy of the rule could not be read by the test box 7 asked for

**Found** — The gate names no record it pairs; it reports only a record with no
`Reviewed by:` line, by its file, so a test running it as a process cannot see its
answer for a case that differs in that line, or which of two candidates it paired.

**Done when**

- [x] how a test reaches the gate's copy of the rule → a decision says it, and whether `check-unit.mjs` changes for it, and the decisions that say the gate is unchanged agree with it
- [x] the boxes on the two copies → each can be checked by a test as the decision has it

**Not asked** — a shared module; any change to what the gate refuses.

### Which files the compiler pairs across was not said

**Found** — The gate reads the task files `rules.task` matches; the compiler reads every
file under `tasks/` but `tasks/_*`. Pairing across all task files gives other answers on
another set.

**Done when**

- [x] a file under `tasks/` that `rules.task` does not match → a decision says whether the compiler reads it, and a box tests it
- [x] a repository with its own `rules.task` → the decision says the compiler follows it
- [x] files both read today → unchanged

**Not asked** — a new configuration key.

### The commit the `Recorded in` line names, and three cases, had no rule or no box

**Found** — "Earliest" commit was not defined where two branches hold the text; the box
on a merge did not say what its line names; a record added since the release, removed
and added back had no box, nor did D167's own case of an earlier release's record back.
D168 and D174 said what an adoption plants does not change, where the planted files'
contents do.

**Done when**

- [x] two branches holding the printed text → a decision names the order, and a box tests it
- [x] a record reaching `HEAD` only through a merge → its box says the line names that merge
- [x] a record added since the release, removed and added back → a box: printed once, its line naming the commit that first held it
- [x] a record of an earlier release back at `HEAD` → a box: printed
- [x] a record of the last release removed and added back → not printed, as the box had it
- [x] D168 and D174 → speak of the set of files an adoption plants

**Not asked** — comparing with every release tag.

### The rule outside the pairing was still written twice

By the second cold reader, on the scene with the four items above answered. It found
every line above to hold but the first of the second item, and boxes 1 and 2 to hold.

**Found** — Only `likeness()` and the pairing were to be one text; how sections are read
(`sectionsOf()` against the compiler's `records()`, which trim differently) and how the
gone records are counted (the gate by how many times the base held a record more than
the scene) were each script's own. A release holding A in two files and `HEAD` holding A
once and A′ prints A′; and a new record held in two files had no rule.

**Done when**

- [x] a release record held twice, `HEAD` holding it once and a record at least half like it → the decisions count gone as the gate counts it, and a box tests that the compiler does not print the correction
- [x] a new record `HEAD` holds word for word in two task files → a decision says whether it is printed once, and a box tests it
- [x] how the compiler reads a section and gathers the gone and changed records → a decision says it is the gate's text, and a box holds it to the same text
- [x] the cases the boxes already named → unchanged

**Not asked** — a shared module; any change to what the gate refuses.

### "Word for word as it is printed" left the `Reviewed by:` line open

**Found** — The printed text drops the `Reviewed by:` line, and D165 did not say whether
the commit named is compared with or without it, which decides the commit for a record
whose line was written in a later commit, the ordinary course of a pull request.

**Done when**

- [x] a record committed without its `Reviewed by:` line, the line added later → D165 says which commit is named, and a box tests it
- [x] a record whose `Reviewed by:` line changes later → the same
- [x] the boxes on the commit named → unchanged

**Not asked** — following a record back through its corrections.

### The decisions disagreed on whether `check-unit.mjs` changes, and on what the test does

**Found** — D171 opened "The gate is unchanged", while D169 moves the gate's pairing into
a function of its own; D168 said the test gives both copies the same records, while D169
and the boxes compare the texts and run the compiler's copy.

**Done when**

- [x] D171's first sentence → says what of the gate is unchanged, and agrees with D169
- [x] D168's account of the test → is what D169 and the boxes have it do
- [x] D169 and the boxes on the copies → unchanged but for the second item above

**Not asked** — a flag that makes the gate print its pairing; any change to what the gate refuses.

### The promise and the decision leaving three cases unchecked disagreed

By the third cold reader, on the scene with the items above answered. It found every
line above to hold but the fifth of the first item and the third of the fifth, and box 1
to hold.

**Found** — The decision leaving three cases unchecked said the promise holds in them by
the compiler's rule, while two of them print a correction or leave a reviewed record
out, and box 2 asks a decision on the record corrected in steps to say the promise does
not reach it. D164's Why and that decision's Why both said the cases of `## Context` are
answered, the record corrected in steps among them.

**Done when**

- [x] the three cases left unchecked → the decision says the promise does not reach them
- [x] the record corrected in steps → the decision says what box 2 asks
- [x] D164's Why → names the cases of several commits it answers, and that the record corrected in steps is not one
- [x] the unchecked decision's Why → does not say every case of `## Context` is answered
- [x] the promise and the cases within one scene → unchanged

**Not asked** — a second base for the gate; any change to what the gate refuses.

### D165's Rejected and Why stood under D166

**Found** — An edit put the decision on a record held in two files between D165's
Decision and its Rejected and Why, so D165 had none and D166 had two of each.

**Done when**

- [x] D165 → carries its Rejected and Why on the commit the line names
- [x] D166 → carries one Rejected and one Why, on printing a record once
- [x] `docs/DECISIONS.md` → compiled from the corrected file

**Not asked** — any change to what D165 or D166 decide.

### What text is printed was no longer decided

**Found** — The decisions took the compiler's own reading of records away and gave it the
gate's `sectionsOf()`, which drops trailing spaces, while D164 said a record is printed
as `HEAD` has it; a line's two trailing spaces, a Markdown line break, reach the
changelog now.

**Done when**

- [x] a record with a line ending in two spaces → a decision says the changelog keeps them, and a box tests it
- [x] a record whose trailing spaces change in a later commit → D165 says which commit is named, and a box tests it
- [x] a record with no trailing spaces → printed as now

**Not asked** — a second way of reading sections.

### Only part of the gate's rule was one text

**Found** — Gathering the changed records, `isRecord()`, the `lf()` helper and how the
gate gives a correction to one of two identical changed records were outside the four
functions held to one text.

**Done when**

- [x] the changed records, `isRecord()`, `lf()` and the giving of corrections to sections → inside the block the decision holds to one text, and a box names them
- [x] a record new in two files, one copy paired with a gone record → a decision says where the other is printed, and a box tests it
- [x] what the gate refuses → unchanged

**Not asked** — a shared module; a flag on the gate.

### Which files are task files was said two ways

**Found** — D164 read records "in `tasks/`" and D170 the files `rules.task` matches; the
gate gathers base and scene sections only from files under `tasks/` that `rules.task`
matches; and nothing said what the compiler does with a `rules.task` that is not a valid
pattern.

**Done when**

- [x] a file outside `tasks/` that `rules.task` matches → D164 and D170 say the same of it, and a box tests it
- [x] a `rules.task` that is not a valid pattern → a decision says what the compiler does, and a box tests it
- [x] a file under `tasks/` that `rules.task` does not match, and no `unities.json` → as the box on it has it

**Not asked** — a new configuration key.

### Two decisions claimed the developer's word beyond the five points

**Found** — The decision leaving three cases unchecked said the developer agreed to the
record corrected in steps, which none of the five points names; D168, ruled by the
developer, said `tasks/a-closed-task-is-defined-twice.md` follows it, which point 4 does
not say.

**Done when**

- [x] the record corrected in steps → the decision says it is Claude's and claims no ruling the five points do not hold
- [x] D168's sentence on `a-closed-task-is-defined-twice.md` → says it is Claude's
- [x] the parts the five points hold → unchanged

**Not asked** — a new ruling from the developer.

### What the block is given is not what the gate pairs now, and the compiler's `lf` and `records()` were left open

By the fourth cold reader, on the scene with the items above answered. It found every
line above to hold, and boxes 1 and 2 to hold. This item and the next three are its
findings; this one was answered after it read, on the developer's order, and no reader
has read the answer.

**Found** — D169 had the block find the changed records from the base's and the scene's
sections, while the gate pairs the records of its `taskFiles`: during a `--staged`
merge, files taken unchanged from the other branch are in the scene's sections and not
in `taskFiles`, and a file outside `tasks/` that `rules.task` matches is in `taskFiles`
and not in the sections, so the gate's answer would change in both. The block also
brings an `lf()` the compiler already declares, and nothing said whether the compiler's
`records()` stays or how a record the block returns finds its raw text.

**Done when**

- [x] a `--staged` merge whose other branch brings task records, with a record the merge itself writes → the gate's answer is the 0.8.5 one, D169 says what the block is given as the scene's changed records, and a box tests it
- [x] a touched file outside `tasks/` that `rules.task` matches, holding a new record with no `Reviewed by:` line → the gate refuses it as at 0.8.5, and a box tests it
- [x] the compiler's `lf` → D169 says it is replaced by the block's
- [x] the raw text the compiler prints for a record the block returns → D169 says how it is found
- [x] every other scene → the gate's answer unchanged

**Not asked** — any change to what the gate refuses; a new configuration key; a flag on the gate.

### D171 names its cases in one order only

**Found** — The cases D171 leaves unchecked part the gate and the compiler the same way
with the scenes the other way round: B at least half like release record A written in
one scene and A removed in a later one; B written, and A corrected into A′ less like A
than B, later. D171's summary of its third case also leaves out that it drops the
reviewed B. Open, to be answered by the scene that builds this task.

**Done when**

- [x] B written in one scene, A removed in a later one → D171 leaves it unchecked and says the promise does not reach it, or a box tests it
- [x] B written in one scene, A corrected into A′ less like A than B in a later one → the same
- [x] the three cases D171 names → stay left unchecked
- [x] D171's Why → describes every case it leaves unchecked
- [x] the same cases within one scene → unchanged

**Not asked** — a second base for the gate; any change to what the gate refuses.

### D166's "word for word" leaves the `Reviewed by:` line open

**Found** — Two copies of a new record that differ only in their `Reviewed by:` line are
not word for word in the block's form, and would be printed twice with the same text.
Open, to be answered by the scene that builds this task.

**Done when**

- [x] a new record in two task files, differing only in its `Reviewed by:` line → a decision says whether it is printed once, and a box tests it
- [x] copies the same with their `Reviewed by:` lines → printed as the box on it has it (once under each file, by the ruling of 2026-12-31)

**Not asked** — a change to the gate's measure.

### D170's missing key and a `rules.task` that is not a string have no box

**Found** — D170 keeps today's files where `unities.json` has no `rules.task`, and no box
tests it; and `new RegExp(5)` compiles, where the gate refuses a `rules.task` that is not
a string. Open, to be answered by the scene that builds this task.

**Done when**

- [x] a `unities.json` without `rules.task` → the compiler reads every file under `tasks/` but `tasks/_*`, and a box tests it
- [x] a `rules.task` that is not a string → a decision says what the compiler does, and a box tests it
- [x] no `unities.json`, and an invalid pattern → as their boxes have it

**Not asked** — a new configuration key.

## Review · 2026-12-22 · the split

By the cold reader of the decision on building in two scenes, before it was committed.
It found every box and open review line given to exactly one scene, and 0.8.6 to agree
with `CLAUDE.md` and `docs/SPEC.md` on versions.

### The split gave box 2 to the wrong scene and left four things unsaid

**Found** — Box 2 was to be ticked in the first scene, but the test D172 names for it is
the compiler's, built in the second. The first scene's doc line was not named. 0.8.6 came
back beside D174's rejection of it without a word. "The file outside `tasks/` that
`rules.task` matches" fits a gate box and a compiler box, and which lines of the review
item on what the block is given are each scene's was not said. And the decision put the
call to `corrections()` in the main loop, where it is made before the loop.

**Done when**

- [x] box 2 → given to the second scene, with its reason; box 1 → still the first scene's
- [x] the first scene → its doc line is named, and the compiler's account in Appendix F and `docs/SPEC.md` stays in the second
- [x] 0.8.6 → said to be the first commit's version only, with D174 not reopened and unchanged
- [x] the first scene's boxes and its lines of the review item → named so that each reads as one scene's, and the compiler's box on `rules.task` reads as the second's
- [x] the code the first scene changes → the call before the loop and the loop's use of its result
- [x] every other box → in the scene the decision gave it

**Not asked** — any change to the boxes' wording, to D172, or to D174.

### Three things a session reading the split would still not know

By the second cold reader, on the decision with the item above answered; it found every
line above to hold.

**Found** — The decision called the compiler's box on `rules.task` "half" of a box, which
is the compiler's whole; gave box 1 to the first scene only if its reader holds it, with
no scene if not, and counted the first scene's boxes as three, then a fourth; and did not
say that the first scene's tests go in `check-unit.test.mjs`, a planted file too, that it
carries its own record and reader, or that the planted copies here are refreshed.

**Done when**

- [x] the compiler's box on `rules.task` and a file outside `tasks/` → named as the second scene's, whole; the gate's box on that file → still the first scene's
- [x] box 1 not held by the first scene's reader → the decision gives it to the second scene; held → ticked in the first
- [x] the first scene → named as changing `check-unit.mjs` and `check-unit.test.mjs`, carrying its own record and reader, with the planted copies and manifest refreshed
- [x] the second scene's contents, D169, D172 and D174 → unchanged

**Not asked** — any change to the 0.8.6 or 0.9.0 versions or to the boxes' wording.

### The first scene's commit leaves review boxes open, and the split did not say on whose word

By the third cold reader, on the decision with the two items above answered; it found
every line above to hold.

**Found** — The first scene ticks some lines of the item on what the block is given and
leaves the others, and the three items left for the build, open; `CLAUDE.md` says no
commit is made with a review box open unless the developer orders it, and the gate does
not refuse it in this repository. The decision did not say whether the developer's
earlier order covers that commit.

**Done when**

- [x] the first scene's commit → the decision names the review boxes open at it, and says it commits with them open only on the developer's order
- [x] the second scene's commit → leaves no review box open
- [x] the split of boxes and review lines between the scenes, 0.8.6, D174 and D169 → unchanged

**Not asked** — a change to `CLAUDE.md`, or to how the gate treats open review boxes.

### This commit carries open review boxes too

By the fourth cold reader, on the decision with the three items above answered; it found
every line above to hold and the record clean. This item and the next were written after
it read, and no reader has read them.

**Found** — The four review items left open at the commit that recorded the rulings are
still open at this one, and the developer's order for that commit does not carry over.

**Done when**

- [x] this commit → made only after the developer was told which review boxes are open at it and ordered the commit: they were told, and ordered it on 2026-12-22 ("Commit it")
- [x] the first and second scenes' commits → as D175 has them

**Not asked** — a change to D175, to `CLAUDE.md`, or to how the gate treats open review boxes.

### The second scene does not name the planted test file it changes

**Found** — The compiler's tests are in `check-unit.test.mjs`, so the second scene changes
that planted file too and refreshes the planted copies and manifest again; D175 says so
of the first scene only. Left as it is: `CLAUDE.md` requires both of any change to a
planted script, which the reader gave as an answer.

**Done when**

- [x] the second scene → left as it is, on the ground that `CLAUDE.md` says it
- [x] the first scene's contents and the split of boxes → unchanged

**Not asked** — any change to the boxes' wording, to 0.8.6 or 0.9.0, or to D169, D172 or D174.

## What was done

2026-12-30, version 0.8.6: the first of the two scenes the decision *The task is built in
two scenes, the gate's first* names. Claude did the work, on the developer's word in
chat ("Start it").

In `check-unit.mjs` the gate's rule of corrections is one block of functions between two
comment lines, `// ---- the rule of corrections: the same text in check-unit.mjs and
compile-changelog.mjs ----` and `// ---- end of the rule of corrections ----`. It holds
`lf()`, `isRecord()`, `sectionsOf()` and `likeness()`, moved there with their text
unchanged, and a new function, `newRecords(base, scene, changed)`. That function is the
body of the old `corrections()`, given what it used to read from the gate: the base's
sections, the scene's sections, and the scene's changed records, each as `{ file,
section }`. It finds the gone records, pairs them with the changed ones as before, and
returns the changed records that are new, giving each correction to the first records
that hold its text, in the order given; that last step was in the gate's loop. Nothing
in the block reads git, a file or a value of the gate's. The block is not yet in
`compile-changelog.mjs`, which the second scene changes; the first comment line names
both files already, so that the block's text need not change when it is copied.

`corrections()` is replaced by `newRecordsOfScene()` (decision of 2026-12-30), which
passes the records of `taskFiles` that the base does not hold, as `scenesSections()`
gives them, with `baseSections().all` and `sceneSections().all`. The loop over
`taskFiles` takes each file's new records from what it returns and no longer counts
corrections down. Nothing else in the gate changed, and no message it prints.

`check-unit.test.mjs` has two new tests, both written and run against the gate of 0.8.5
before the gate was changed, where both passed, and both pass after:

- at `--staged` during a merge whose other branch corrected record A into A′, a record
  the merge itself writes in another file, half like A and less like it than A′ is, with
  no `Reviewed by:` line, is not asked for a reader; one unlike A is;
- with a `rules.task` that also matches `notes/`, a pull request that adds a record with
  no `Reviewed by:` line in `notes/1-n.md` is refused, and the message names that file.

No existing test was changed: the diff of the test file removes no line.

`docs/SPEC.md` says, in its paragraph on the scripts, that since 0.8.6 the rule is one
block that reads no git and no file. The runbook's first line carries 2026-12-30 and
0.8.6, `.claude-plugin/plugin.json` and both manifests carry 0.8.6, and the planted
`check-unit.mjs`, `check-unit.test.mjs` and manifest here are copies of the masters.
The runbook's text below its first line is unchanged.

`node --test` at the root, with the manifest at 0.8.6: 127 tests, 127 pass, 0 fail (125
at 0.8.5, and the two new ones).

Three acceptance boxes are ticked on that run: the gate's tests of corrections passing
unchanged, the `--staged` merge, and the file outside `tasks/`. Box 1 is left to this
scene's reader, as the decision on the two scenes has it. Left open for the second
scene, as that decision says: every other acceptance box; in the review item on what the
block is given, the lines on the compiler's `lf` and the raw text it prints; and the
three review items on D171's order of scenes, D166's `Reviewed by:` line, and D170's
missing key.

The heading of the spec's list of what the plugin does not do names 0.8.6, as it has
named the plugin's version at each version before; the list's items are unchanged.

On the first reader's finding, three lines of the review item on what the block is given
are ticked: the `--staged` merge, the touched file outside `tasks/`, and every other
scene. That reader found box 1 not to hold, for the case the open item on D171's order
of scenes names, so it stays open for the second scene. The design reader found nothing
that is this change's, and one fault that was already there, which is left unchecked by
the decision of 2026-12-30 on it.

Reviewed by: a cold reader (a read-only subagent that had not seen the work), given the staged diff and this file

## Review · 2026-12-30

By the first scene's two readers, on the scene as first staged.

### The spec's "does not do" list was still dated 0.8.5

**Found** — By the cold reader. `docs/SPEC.md` read "What it explicitly does not do, as
of 0.8.5:" while the scene makes the plugin 0.8.6, and the record did not say the line
was left.

**Done when**

- [x] the heading of the list in `docs/SPEC.md` → names 0.8.6, and the record says so
- [x] "Since 0.8.5" below it, in `README.md` and in `docs/pull-request-readers.md` → unchanged, since they date when something began

**Not asked** — any change to the list's items; a check that holds the line to the version.

### A touched task file outside `tasks/` has every record taken for new

**Found** — By the design reader, as already there at 0.8.5 and not this change's.
`rules.task` may match a file outside `tasks/`, and the base's and the scene's sections
are listed under `tasks/` alone, so no section of such a file is ever the base's. With a
reviewed record merged in `notes/1-n.md`: a scene that changes source, test and doc and
ticks a box in that file, adding no record, is not answered "no record"; where the
merged record has no `Reviewed by:` line, any touch of the file asks it for one; and a
correction of it is not paired with what it corrects.

**Done when**

- [x] a merged, reviewed record in a touched file outside `tasks/`, the scene adding none → the gate is unchanged
- [x] a merged record there with no `Reviewed by:` line, the file touched → the gate is unchanged
- [x] a merged record there corrected, at least half alike → the gate is unchanged
- [x] a new record there with no `Reviewed by:` line → refused, as the first scene's test has it
- [x] every case under `tasks/` → unchanged

**Not asked** — a new configuration key; a change to the block; a change to what the compiler reads.

## Review · 2026-12-31

By the second scene's two readers, on the scene as first staged. The cold reader found
every open line of the four review items left for this scene to hold but three, each only
for its "a box tests it", and every acceptance box but the one on `node --test`. The first
eight items are the cold reader's; the design reader found the second too.

### The compiler took 32 seconds on a 2,000-commit history, where 0.8.5 took 0.6

**Found** — It started two git processes for each different `tasks/` tree to find each
entry's commit, which undid a ticked line of
`tasks/a-record-inserted-above-another-compiles-empty.md`.

**Done when**

- [x] a 2,000-commit history with a record in each commit → compiled in a time of the same order as 0.8.5's
- [x] the same history → the output is what it was
- [x] the commit each `Recorded in` line names, in every case the boxes test → unchanged

**Not asked** — caching between runs; a new dependency; a change to the block.

### The `Reviewed by:` line, which is not printed, can decide what is printed

**Found** — The rule counts the line's words, so between records short beside their lines
the lines decide. With this repository's own line, of about 21 words: the release holds a
record of 15 words, one commit corrects it by adding 29 and adds an unlike record of 12 in
another file; the compiler prints the correction and not the new record, where 0.8.5 printed
the new record. Both halves of the promise fail, in one scene whose base is the release. And
a released "done" whose line alone is rewritten at length is printed again. The decision on
records of a few words understates it, and `docs/SPEC.md` does not name it.

**Done when**

- [x] a released record corrected, at least half like what it was, and an unlike record added, both short beside their lines → the new one is printed and the correction is not
- [x] a released record that grew until less than half of it is what it was → new, by the rule, and printed
- [x] a released record whose `Reviewed by:` line alone is rewritten → not printed
- [x] records long beside their lines → paired as now
- [x] the block's text → the same in both scripts

**Not asked** — a second measure in the compiler alone.

### D107 stood in force and described the compiler this change removes

**Found** — D164 replaced it with no `Supersedes:` line.

**Done when**

- [x] D107's account of the compiler → superseded by an entry that says so
- [x] D97's diff flags for the gate's release check → still read as in force

**Not asked** — an edit to a merged decision.

### Four statements in the docs were not true of the new compiler

**Found** — Why a renamed task file is harmless, in `tasks/README.md` and Appendix D; that a
file deleted after its release changes nothing in the changelog, in §4.11; that a correction
is counted against its own words, in Appendix F; that the compiler reads the record from
history, in the spec's *Stack*.

**Done when**

- [x] `tasks/README.md` and Appendix D → give a reason true of the compiler as it is
- [x] §4.11 → does not say that a deletion after the release changes nothing
- [x] Appendix F → says the share is of the longer record
- [x] the git row in `docs/SPEC.md` → says what the compiler reads

**Not asked** — a change to the essay.

### Three review lines asked for a box, and no box was added

**Found** — The first line of the item on D166 and the first two of the item on D170.

**Done when**

- [x] copies that differ only in their `Reviewed by:` line; no `rules.task`; one that is not a string → each has an acceptance box

**Not asked** — a change to the compiler.

### The closing line could name a commit that did not write the words

**Found** — Where the release held the same words under another `Reviewed by:` line, the
entry named the first commit after the release.

**Done when**

- [x] a new record whose words the release held → names the commit that wrote the new record, and a test shows it
- [x] a released record whose line alone is rewritten → is no longer new, by the ruling on the line, and has no entry
- [x] every case the boxes on the `Recorded in` line test → unchanged

**Not asked** — following a record back through its corrections.

### The box on `node --test` at the root was ticked on another run

**Found** — The record reported the tests run in ten processes.

**Done when**

- [x] `node --test` at the root, on the scene as it is committed → passes, the record gives its counts, and the box is ticked on that run

**Not asked** — a change to the tests.

### The sizes the record gave for the cut output did not repeat

**Found** — They vary from run to run, for both versions.

**Done when**

- [x] the record → says so, and that the fault was there before

**Not asked** — a fix to the output in this scene.

### Two tasks whose new records have the same words become one entry

**Found** — By the design reader. The compiler cannot tell a copy from two tasks that each
closed with the same words, as every finished task of a migration does ("Done before
adoption; no record.", runbook 5.1): only the first task is in the changelog. 0.8.5 printed
each.

**Done when**

- [x] two task files each gaining a new record with the same words → each has its entry, and names the commit that wrote it there
- [x] the same new record twice in one file → one entry
- [x] a copy of a record the last release held → not printed

**Not asked** — telling which of two is the copy; a new key.

## Review · 2026-12-31 · the fixes

By the second cold reader and the second design reader, on the scene with the items above
answered. The cold reader found every open line above to hold but the first of the item on
the closing line, and left out the two on `node --test`. The boxes it found to hold are
ticked, but for those on the commit an entry names and on the time, whose code changed after
it read. The last item is the design reader's.

### A merge from a branch older than the release was named as the commit that wrote the words

**Found** — A merge was taken to have written what it holds more often than any one parent
does, and against a parent that forked before the release it holds every released record
more often. So a new record with the words of a released one named the merge.

**Done when**

- [x] the release holds the words, a branch older than the release is merged, and a later commit writes a new record with those words in another task → its entry names that later commit
- [x] the same with the released branch merged into the older one → the same
- [x] the same where two tasks each gain the words, or the task that held them released gains a second such record → each entry names the commit that wrote it there
- [x] a record written in the merge itself, held by none of its parents → names the merge
- [x] a record on two branches since the release → names the one git lists first
- [x] a 2,000-commit history → compiled in a time of the same order as 0.8.5's
- [x] D192, Appendix F and `docs/SPEC.md` → say what the compiler does

**Not asked** — following a record back through its corrections; a change to the block or to which records are printed.

### The docs said the compiler reads one per-repo value, and that it never reads the work tree

**Found** — Runbook §4.5 and Appendix F called `changelog.recorded` its one value, and it
reads `rules.task`; a task's title is read from the work tree.

**Done when**

- [x] §4.5 and Appendix F → do not call `changelog.recorded` the only value
- [x] Appendix F and `docs/SPEC.md` → claim no more of the work tree than is true of the titles
- [x] what `changelog.recorded` does, and Appendix A on it → unchanged

**Not asked** — a new configuration key; a change to where the title is read.

### The record miscounted the changes to the 0.8.5 test

**Found** — Four cases were changed and it said three, with a reason that did not fit the
fourth, "the last record corrected, gaining words".

**Done when**

- [x] the fourth case → is as it was at 0.8.5
- [x] the record → gives three cases and a reason true of each

**Not asked** — any change to the compiler.

### Of two tasks with the same words, one renamed afterwards named the other's commit

**Found** — Each entry looked its commit up by its file's present name.

**Done when**

- [x] two tasks record the same words in two commits, and either one's file is then renamed → each entry names the commit that wrote its own record
- [x] one task's record, its file renamed, no other with the same words → names the commit that wrote it
- [x] two tasks with the same words and no rename → each names its own commit
- [x] which records are printed, and under which task → unchanged

**Not asked** — a new key; following a record moved by hand between files that both still exist.

## Review · 2026-12-31 · the second fixes

By the third cold reader and the third design reader, on the scene with the items above
answered. The cold reader found every open line above to hold but the last of the item on
a merge, and left out the two on `node --test`. Those on the commit an entry names and on
the time are open again, since that code changed after it read. The last item is the design
reader's; two more of its findings are answered by D196 (a second task that closes with a
released record's exact words, `Reviewed by:` line and all, is not printed) and by D190 (a
record like one an earlier scene removed).

### Several renames in one commit, or a rename in the commit that writes the same words, named the wrong commit

**Found** — A renamed file was found by which file of the commit had lost the words, so two
renamed at once were not told apart, and a rename beside a new record with the same words
was taken for the writing.

**Done when**

- [x] two tasks record the same words in two commits, and one later commit renames both files → each entry names the commit that wrote its own record, whichever was written first
- [x] a commit renames one task's file and writes the same words in another task → the renamed task names the commit that wrote its record, the other names this commit
- [x] two branches each write the words in a task of their own, and the merge itself renames one of the files → each entry names the commit that wrote its own record
- [x] one file renamed in a commit of its own, or on a branch then merged → names its own commit
- [x] which records are printed, and under which task → unchanged
- [x] a 2,000-commit history → compiled in a time of the same order as 0.8.5's

**Not asked** — following a record moved by hand between files that both still exist; a change to the block.

### D190 said that what the gate refuses is unchanged, and this scene changes it

**Found** — D197, in the same diff, changes it, and named neither D190 nor D174's reason.

**Done when**

- [x] D190 → does not say that this scene leaves what the gate refuses unchanged
- [x] D197 → names D174's reason among what no longer holds
- [x] D190's five cases, and 0.9.0 → unchanged

**Not asked** — an edit to D174.

### Appendix F, the spec and D192 gave one commit for a text that two tasks hold

**Found** — Only D191 said that each entry names the commit that wrote the words in its own
task's file.

**Done when**

- [x] two tasks that print the same words → Appendix F, `docs/SPEC.md` and D192 say each entry names the commit that wrote them in its own file
- [x] a text only one task prints, a corrected record, and a merge → described as they were

**Not asked** — a change to the compiler.

### A record with no words but its `Reviewed by:` line could not be corrected

**Found** — With the line not counted such a record had no words, and was not like even
itself: its line rewritten, the changelog printed an empty entry and the gate took it for
the scene's record. This scene brought it in; at 0.8.6 the line's own words paired it.

**Done when**

- [x] a released record of a heading and that line alone, the line rewritten → the compiler prints nothing
- [x] the same beside a source change → the gate refuses the scene as no record
- [x] a wordless record beside one with words → not alike
- [x] the block → the same text in both scripts

**Not asked** — refusing wordless records; a change to the half.

## Review · 2026-12-31 · the fourth reading

By the fourth cold reader and the fourth design reader, on the scene with every item above
answered. The cold reader found every open line above to hold, and every ticked acceptance
box; the two on `node --test` are ticked on the run the record gives. This was the third
reading of fixes, so the fixing stopped here and the two items below went to the developer.
The design reader's one finding of this change is the second case of D190.

### An entry can still name another task's commit when the same words stood elsewhere

**Found** — Cases the reader constructed and calls unlikely; only the commit named is wrong,
not what is printed. A file is renamed and a new task at its old name records the same
words; two files with the same words swap names in one commit; a file is renamed in a commit
that changes it too much for git to call it a rename, another task printing the same words;
a task's words are rewritten and another task records the first words later, or a correction
in one task has the words another records later: the only entry names the first task's commit.

**Done when**

- [ ] each of the five cases → the entry names the commit that wrote its own record, or a decision leaves the case and says so
- [ ] renames as the tests have them, a record corrected, and a merge → unchanged
- [ ] which records are printed, and under which task → unchanged

**Not asked** — a change to the block; a new key; more git processes for each commit.

### The record's list of runbook changes leaves out §4.7 and §4.5

**Found** — §4.7 now says that the heading and the `Reviewed by:` line are left out of the
half, and §4.5 no longer calls `changelog.recorded` the one per-repo value.

**Done when**

- [ ] the record's account of the runbook → names both
- [ ] the runbook's text → unchanged

**Not asked** — any change to the scripts or to the runbook.

## What was done

2026-12-31, version 0.9.0: the second of the two scenes. Claude did the work, on the
developer's word in chat ("start the next task").

`compile-changelog.mjs` compares two states, the last release and `HEAD`, where it walked
the commits between them. It reads the task files of each from git, keeps the records of
`HEAD` that the release did not hold word for word, and gives them with both states'
sections to `newRecords()`, in the gate's block, copied in between the same two comment
lines with the same text. What the block returns is printed under its task file, once for
each printed text there, from the raw text at `HEAD`. Its own `lf`, `words()`, `likeness()`,
`records()` and pairing are gone, and so is the code that followed a renamed file's
records: a record that changed files is the same record.

The commit an entry names is the first, in `git rev-list --reverse --topo-order`, that wrote
the printed text, under whatever name the file had then (decision of today). One `git
diff-tree`, with git's rename detection, lists the task files every commit
changed against each parent, and one `git cat-file` reads their versions.

Which files are task files comes from `rules.task` in `unities.json`, under `tasks/`
alone; one that is not a string or will not compile stops the compiler, naming it. The
configuration is therefore read before the records, where it was read after them.

On the first readers' findings the developer ruled two points (decisions of today). In the
block, in both scripts, `likeness()` no longer counts the `Reviewed by:` line, and takes two
records with no other words for alike; that is the one change to `check-unit.mjs`, and it changes what the gate takes for a correction between
records short beside that line. And a new record two tasks hold is printed under each, where
it was printed once.

`check-unit.test.mjs` has twelve new tests of the compiler and one of the gate, over the cases of the acceptance
boxes and of the four review items left for this scene. Where the case is one commit, most
also ask the gate, whose request for a reader names the file of each record it takes for
new. The 0.8.5 test of where in a file a record is written has three of its cases
rewritten: one repeated a released record, which is old (decision of today), and two
corrected "old work" to "old work, corrected", which shares one word of three.

The runbook: its first line carries 2026-12-31 and 0.9.0; Appendix F says what the compiler
takes for a new record and that it compares the last release with `HEAD`; Appendix A adds
`rules.task` to what the compiler refuses; and §4.11's sentence that deleting a task file
cannot lose its changelog entries, true of the walk, says what is true now: a task file
deleted, or moved where `rules.task` does not match it, before its records were released
takes them out of the changelog. Appendix D and `tasks/README.md` give the reason a task
file may be renamed as it is now. §4.7 says that the heading and the `Reviewed by:` line are
left out of the half, and §4.5 no longer calls `changelog.recorded` the one per-repo value. `docs/SPEC.md` says the same of the compiler, names the
cases left unchecked in its list of what the plugin does not do, dates that list 0.9.0, and
says what 0.9.0 marks. `.claude-plugin/plugin.json` and both manifests carry 0.9.0, and the
planted copies here are the masters.

Run on this repository since `v0.5.5`, 70 commits, with `--dry-run`, the output differs from
0.8.5's compiler's in two entries of the whole changelog, each a record corrected in a later
commit: each now has the corrected text and names the commit that corrected it. On a
throwaway history of 2,000 commits, each adding a task file with a record, it takes 0.41
seconds where 0.8.5's takes 0.58, and the two changelogs are identical.

Tests: the 140 tests of the master file, 127 at 0.8.6 and the thirteen new ones, run in
twelve processes at once, each test once: 140 pass, 0 fail. And `node --test` at the root,
plain, on the scene as the fourth reader read it: 140 tests, 140 pass, 0 fail.

Seen and not touched: a `--since` git does not know, or two first commits and no tag, stops
the compiler with a stack trace, as at 0.8.5 (the second design reader's). And started with its output in a pipe, the compiler ends before a long
`--dry-run` is written out, and the output is cut (on macOS, a changelog of 150 KiB, at a
size that varies from run to run, 64 KiB at the least; 0.8.5's compiler the same). The gate reads it through a pipe, so it would refuse a
release pull request whose changelog is that long. It was so before this scene, and is not
this task's.

Every acceptance box is ticked, on those tests and, for the four that are the assignee's,
on reading the decisions, the runbook and the spec.

Four pairs of readers read the scene, each pair new to it. After the fourth, the developer
ordered the commit with no further reading. No reader has seen the ticks and the notes of
the fourth reading, the decision on the five cases an entry misnames, or the sentence on
§4.7 and §4.5 above; the five lines of the two items they answer are left open for that
reason.

Reviewed by: four cold readers in turn (read-only subagents that had not seen the work), each given the staged diff and this file
