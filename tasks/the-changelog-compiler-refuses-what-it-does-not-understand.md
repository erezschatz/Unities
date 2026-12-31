# The changelog compiler says so when it does not understand

## Context

Arrived on 2026-12-31 from the session that built 0.9.1
(`tasks/the-changelog-compiler-prints-the-same-whole-changelog-everywhere.md`): four faults
its readers found that were already there at d3f6660 and were left out of that scene.
Opened and drafted by Claude. Each was run on 2026-12-31 against the scripts as committed in
22bef04, in throwaway repositories on macOS under Node 26. All four were confirmed.

1. **An argument the compiler does not know is ignored.** With tags `v0` and `v1`,
   `1.0.0 --since=v0 --dry-run` compared with `v1`, exit 0, and said nothing.
   `1.0.0 --dryrun` wrote `CHANGELOG.md`. `--sinse HEAD --dry-run` printed the heading
   `## HEAD`. Found while running it: a second version (`1.0.0 2.0.0`) and a second
   `--since` are ignored the same way.
2. **With no commit, the compiler ends in a stack trace**, with `--dry-run` and with a
   version: `git ls-tree -r HEAD` fails. The runbook leads there: §6 runs its checks in a
   new project before the first commit (step 1 says so), and step 3 is this `--dry-run`.
   Outside a git repository it ends in a stack trace too.
3. **The gate knows no release boundary but a tag.** The adoption's report (runbook §3.4)
   offers "last tag / version / none yet". In a repository in the adapted staging with no
   tag, whose first release had merged, the second was compiled in two ways. With
   `--since <the first release's commit>` the changelog was right, and the gate refused it
   (exit 1). With no `--since` the first release's record was printed again under the second
   version, and the gate passed it (exit 0). With a tag on the first release's commit the
   right one passed, and the compiler needed no `--since`. The runbook nowhere says to tag
   a release.
4. **Text directly under a `Reviewed by:` line is left out without a word.** A record with
   words above the attribution lost the line under it; one with nothing else printed an
   entry with no words. Standard error was empty for both. Where the attribution ends is
   ruled (D205) and not reopened. The compiler cannot tell such text from an attribution
   that wraps, and more than half of those here do, up to 13 lines. A record that prints no
   words it can tell. No record in this repository is one.

What Claude proposed, which the developer ruled in whole the same day, in chat ("Build as
proposed"; `## Decisions`):

1. Build. An argument that is not a version, `--since <ref>` or `--dry-run`, or one of them
   given twice, stops the compiler before it reads or writes anything: one line that names
   it, the usage line, exit 1. `--since=v0` is refused, not taken: one spelling is enough.
2. Build. With no commit there are no records, so the answer is the one the compiler already
   has for that, `(no task records since the beginning)`, exit 0, and nothing is written.
   Outside a git repository, one line and exit 1.
3. Build in the runbook, not in the gate. The report offers "last tag / none yet"; where
   releases were made without tags, the last one's commit is tagged at the adoption; and
   the runbook says that each release's commit is tagged once it is on the target, and why.
   Rejected: a configuration key for the boundary, a second place to keep it, which someone
   must move at each release.
4. Build half. One line on stderr for a record that prints no words, naming its task file.
   Text under an attribution that has words above it is left, by a decision: a line for each
   would name every attribution that wraps. Standard output stays as it is.

The version would be 0.9.2: none of this changes what an adoption is. The developer was told
that point 3 asks a tag of each release, and ruled for the proposal.

Not asked: a dependency or an argument-parsing library; a new configuration key; a change to
the rule of corrections, whose block stays the same text in both scripts; a change to where
the attribution ends.

**Promise** — When I mistype a release command, or run it where there is nothing to release,
it tells me and leaves my changelog alone; and a second release holds only what the first did
not.

**Acceptance**

- [x] the assignee: each of the four was run against the scripts at 22bef04, and what happened is written above
- [x] the assignee: a decision in this file gives the developer's ruling on each of the four, and what is ruled out is recorded as left
- [x] a script: a test for each one ruled into a script, which fails on the scripts at 22bef04 and passes on the change
- [x] a script: the test that the block of the gate's rule is the same text in both scripts passes
- [x] a script: `node --test` at the root passes

## Decisions

### 2026-12-31 · The four older faults are ruled as proposed, at 0.9.2

**Decision** — Ruled by the developer on 2026-12-31, in chat, on the four points Claude
proposed in `## Context` ("Build as proposed"). The first two are built in the compiler, the
third in the runbook, half of the fourth in the compiler. The other half is left, by the
decision "Left unchecked, by the developer: text directly under an attribution, beside words
that are printed".
**Rejected** — A minor version for the tag that the third asks of each release, which the
developer was offered.
**Why** — Each was seen in a run. The tag is what the gate already needed; the runbook did
not say so.

### 2026-12-31 · An argument the changelog compiler does not know stops it

**Decision** — The developer's ruling on point 1. An unknown argument, a second version, or
an option given twice stops the compiler before it reads or writes anything, with one line
that names it, the usage line, and exit 1.
**Rejected** — Taking `--since=<ref>` as a second spelling. A library that parses arguments.
**Why** — A mistyped `--dry-run` wrote the changelog, and a mistyped `--since` compared from
the wrong release without a word.

### 2026-12-31 · Before the first commit there are no records, and that is no error

**Decision** — The developer's ruling on point 2. Where `HEAD` names no commit yet, it is
taken for the empty tree, and the answer is the one for any run that finds nothing, with
exit 0. Where git reads no repository the compiler stops in one line, exit 1.
**Rejected** — Stopping with an error where there is no commit: the runbook's §6 runs the
compiler there, in a new project, and nothing is wrong.
**Why** — Both ended in a stack trace.

### 2026-12-31 · The release boundary is a tag, and every release is tagged

**Decision** — The developer's ruling on point 3. The runbook's report offers the last tag
or none yet; a last release without a tag is tagged at the adoption; each release is tagged
on the commit that brought its changelog to the target. The gate is unchanged.
**Rejected** — A key in the gate's configuration for the boundary: a second place to keep
it, which someone must move at each release. A version as the boundary, which the runbook
offered and the gate never knew.
**Why** — With no tag the gate refused the right second release and passed one that printed
the first release's records again.

### 2026-12-31 · Left unchecked, by the developer: text directly under an attribution, beside words that are printed

**Decision** — The developer's ruling on the half of point 4 that is not built. Such text is
left out of the changelog and nothing says so. A record that prints no words at all is named
on stderr. Standard output, which the gate compares, is the same as before for both.
**Rejected** — A line on stderr for each: it would name every attribution that wraps, more
than half of those here. Printing the text: where the attribution ends is ruled (D205).
**Why** — The compiler cannot tell such text from an attribution that wraps.

### 2026-12-31 · A release pull request whose target has moved is made again

**Decision** — Claude's, on the design reader's finding. In adapted a release merges only
while its target stands where the release was compiled; otherwise it is made again from the
new tip. The runbook says so and nothing checks it.
**Rejected** — Tagging the commit the release was compiled from: that commit does not hold
the release's changelog or its version, and people build from tags. Tagging the release
branch's own commit: a target that squashes does not hold it, and the gate looks for the tag
from the target. A check in the gate: what the reader ran stood in for the case, and no
repository has met it.
**Why** — What the tagged commit holds counts as released, so it must hold only what the
changelog printed.

### 2026-12-31 · Left unchecked, by the developer: a word that is no version, typed as the version

**Decision** — Ruled by the developer on 2026-12-31, in chat, on the third cold reader's
finding, as Claude proposed. The first word that does not begin with `-` is the version,
whatever it is: `dry-run` typed without its hyphens, as the only argument, writes the
changelog under that heading, as before this change.
**Rejected** — Refusing a version that holds no digit: it would refuse names such as `next`.
**Why** — The compiler would need a rule for what a version looks like, and nobody has met
the case. Before a commit, `git checkout CHANGELOG.md` undoes it.

## Review · 2026-12-31

By a cold reader (read-only subagent) and a design reader, of the staged scene before its
planted copies were made. The cold reader found the four ticked acceptance boxes to hold,
the first of them partly by reading, and reported the first two items. The design reader
reported all four, the first as there before this change.

### Phase 6 step 3 does not accept the compiler's answer before the first commit

**Found** — `UNITIES.md` §6 step 3: `--dry-run` "must list the adoption task's record". It
runs before the adoption's commit, and the compiler reads commits, so the right answer
reads as a failed step.

**Done when**

- [x] step 3 in a new project before its first commit → the runbook gives `(no task records since …)`, exit 0, as the expected answer
- [x] step 3 in a repository with commits, the adoption not committed → the same
- [x] step 3 where the adoption's record is committed after the boundary, or the boundary is `HEAD` → the record and nothing else, or nothing, as now
- [x] `compile-record.mjs --check` in the same step → must exit 0, as now

**Not asked** — a compiler that reads the work tree; a commit made for the check; a new step.

### The person who makes the releases is not told to tag them

**Found** — `UNITIES.md`: "Every release is tagged" stands only in §4.7. The final report of
§7 and the two standing paragraphs planted in `CLAUDE.md` describe a release without it.

**Done when**

- [x] an adoption finishes, strict or adapted → the final report says that each release's commit is tagged and the tag pushed, and points to 4.7
- [x] an agent that has read only the planted standing paragraph, in either staging → is told that a release is tagged
- [x] an adoption whose last release has no tag → that commit is tagged, as §4.5 says
- [x] a release made without a tag → the gate and the compiler answer as they do now

**Not asked** — a check that a release was tagged; a script that tags; a configuration key;
the reasons repeated outside 4.7.

### The documented release command is refused under pnpm and Deno

**Found** — `compile-changelog.mjs`: a bare `--` is an unexpected argument. npm removes it
from `run changelog -- <version>`; pnpm 12.31.0 and `deno task` 2.9.10 hand it on, and the
script at 22bef04 ignored it.

**Done when**

- [x] `-- 1.0.0 --dry-run` → the output without the `--`, exit 0
- [x] `-- 1.0.0` → writes the changelog, as at 22bef04
- [x] `--since=v0`, `--dryrun`, `-n`, a second version, a second `--since` → refused by name, nothing written, as now

**Not asked** — an argument-parsing library; a second spelling of `--since`; finding out
which package manager runs.

### Any failure of `git rev-parse` is reported as no repository

**Found** — `compile-changelog.mjs`, `repositoryRoot()`: in a repository git refuses because
another user owns it, the line says there is none.

**Done when**

- [x] a repository git refuses for its ownership → one line that gives git's reason, exit 1
- [x] outside any repository, or in a bare one → one line, exit 1
- [x] git not installed → fails as at 22bef04

**Not asked** — handling `safe.directory`; a change to the gate.

## Review · 2026-12-31 · the fixes

By a second cold reader (read-only subagent, new to the work), which found every line of the
review above and the four ticked acceptance boxes to hold and reported nothing, and a second
design reader, which reported this.

### The tag can cover a record that merged while the release pull request was open

**Found** — `UNITIES.md` §4.7 and the adapted standing paragraph: the release is tagged on
the commit that brought its changelog to the target. If another pull request merged after
the release was compiled, that commit holds its record too, and the record is in no
changelog. The design reader ran the compiler with a tag on a commit that held such a
record: neither release printed it. The gate measures from the fork and passes both.

**Done when**

- [x] adapted, another pull request merges after the release was compiled and before it merges → the runbook has the release made again from the target's new tip, and the record is in it
- [x] the same where the target squashes pull requests → the same, and the tag is on a commit the target holds
- [x] nothing merged in between → the release merges and is tagged, as now
- [x] strict, the release committed on the tip it was compiled from → unchanged
- [x] the gate and the compiler → unchanged

**Not asked** — a configuration key; a second kind of boundary; a new check in the gate.

## Review · 2026-12-31 · the second fixes

By a third cold reader (read-only subagent, new to the work). It found every line of the two
reviews above and the four ticked acceptance boxes to hold.

### The first decision points to the wrong entry

**Found** — `## Decisions`, the first: the half of point 4 that is left was "the last decision
here", and a later one has been added since.

**Done when**

- [x] a reader follows the first decision to where that half is left → arrives at "Left unchecked, by the developer: text directly under an attribution…", whatever stands after it
- [x] `docs/DECISIONS.md` → equals the record compiler's output
- [x] the other decisions → unchanged

**Not asked** — a reordering of the decisions; a change to what was ruled.

### A `--dry-run` typed without its hyphens is taken for the version

**Found** — `compile-changelog.mjs`, the argument loop: any first word that does not begin
with `-` is the version. `dry-run` alone writes the changelog under the heading `dry-run`,
as at 22bef04. The reader constructed it.

**Done when**

- [x] `dry-run` as the only argument → the compiler is unchanged, and a decision leaves the case and says why
- [x] `1.0.0`, `v1.0.0`, `2026.12`, `1.0.0-rc.1` → taken as the version, as now
- [x] `1.0.0 dry-run` → refused by name, as now
- [x] `--dry-run` with no version → prints under `<version>`, as now

**Not asked** — a configuration key for the version's form; a semver parser; a change to the
gate.

## What was done

2026-12-31, version 0.9.2. Claude did the work, on the developer's word in chat ("Build as
proposed").

`compile-changelog.mjs`: the arguments are read one by one, before anything else, and the
first that is unknown or given twice stops the script with a line that names it and the
usage. An empty version is refused the same way, and a bare `--` is passed over. The check that `--since` has a value moved
there, and says what it said. Where `HEAD` names no commit the empty tree stands for it, so
every run there finds no records; `--since` must still name a commit. Where git
reads no repository the script stops in one line that gives git's reason; where git itself
does not start it fails as before. A record
that prints no words is named on stderr, and its blank entry is printed as before.
`check-unit.mjs` and the block both scripts hold are unchanged.

`check-unit.test.mjs` has three new tests: eight argument lists that are refused, none at
all, and four that are taken; a branch and a repository without a commit, a folder outside
any repository, and a repository git refuses; a record that prints no words beside one that lost a line. All
three fail on the scripts at 22bef04. No test was written for point 3, which changes no
script.

The runbook: its first line carries 0.9.2; §3.2 and §3.4 say that the boundary is a tag, and
the report no longer offers a version; §4.5 tags a last release that has no tag; §4.7 has
every release tagged and says what happens without; §6 step 3 gives the answer before the
adoption's commit; the final report of §7 and both standing paragraphs name the tag;
Appendix F describes the three changes
to the compiler. `docs/SPEC.md` describes them, says that a release here is tagged, lists
what is not checked, and dates that list 0.9.2. `.claude-plugin/plugin.json` and the
manifest carry 0.9.2.

On this repository `--dry-run` prints the same with the master as with the script of 0.9.1,
run before this file was committed.

Tests: the 148 tests of the master file, 145 at 0.9.1 and the three new ones: 148 pass, 0
fail.

On the readers' findings (`## Review`), all four are answered by a change: §6 step 3, the
tag in §7 and in both standing paragraphs, the bare `--`, and git's own reason where it
reads no repository. After them, the 148 tests of the master file: 148 pass, 0 fail. Through pnpm and
`deno task`, `changelog -- 1.0.0 --dry-run` prints the changelog.

On the second design reader's finding: §4.7 has a release made again where its target has
moved since it was compiled, §7 and the adapted standing paragraph say so, and
`docs/SPEC.md` lists it among what is not checked. No script changed after the run above.

On the third reader's findings: the first decision names the one it points to, and the
version typed as a bare word is left by the developer's decision.

The developer's word for copying the scripts over the planted copies came the same day
("Approve all three"): `.claude/hooks/check-unit.test.mjs`, `scripts/compile-changelog.mjs`
and `.claude/hooks/unities.manifest.json` are the masters. After it, the tests of the master
file and of the planted copy, each file's in twelve processes at once, each test once:
148 pass in the first; 147 pass and one is skipped in the second, the manifest's own test,
which runs in the plugin alone; 0 fail.

Reviewed by: four cold readers in turn (read-only subagents that had not seen the work), each given the staged diff and this file; the fourth reading was clean. Two design readers, each given the staged diff and the `## Context`
