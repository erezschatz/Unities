# The changelog compiler prints the same, whole changelog everywhere

## Context

Arrived on 2026-12-31 from the session that built 0.9.0
(`tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md`): faults its readers
found in `compile-changelog.mjs` that were already there at 0.8.5 and were left out of that
scene on purpose, two of them by D194, and one idea. Opened and drafted by Claude. Each was
run on 2026-12-31 against the scripts as committed in d3f6660, in throwaway repositories
on macOS under Node 26. All five faults were confirmed, and the idea's case too.

1. **A long `--dry-run` is cut at a pipe.** `process.exit()` follows
   `process.stdout.write()`, and what the pipe has not taken is lost, with exit 0. An
   output of 60 KiB arrived whole; those of 70, 200 and 1000 KiB arrived as their first
   64 KiB. The gate refused a release pull request holding each of the three, though its
   changelog was the compiler's own. It happens in this repository: `--dry-run` here
   writes 159,116 bytes to a file and 65,536 to a pipe.
2. **A bad `--since`, or two root commits, ends in a stack trace.** So do `--since` with
   nothing after it, `--since` followed by another flag, and a name git does not know. With
   no tag and two root commits, `git rev-list --max-parents=0` gives two names and both are
   passed as one: the compiler ends in a stack trace, and the gate, which computes the same
   fallback, refuses the release pull request with "(compiler failed)" whatever it holds.
3. **The short hash depends on the machine.** With `core.abbrev` at 12 the entry's hash
   has 12 characters, and 7 by default; a changelog compiled under the one was refused by
   the gate under the other. With no configuration at all, a clone that also held a branch
   of 40,000 files printed 8 characters and a single-branch clone of it printed 7.
4. **With no tag, a record in the first commit is in no changelog.** The first commit
   counts as the release, so what it holds counts as released.
5. **A wrapped `Reviewed by:` line is left out only as far as its first line.** The rest is
   printed in the entry. In this repository 52 of the 98 such lines wrap, and the rest of
   all 52 is in the `--dry-run` output. Found while running it: the same lines are counted
   by `likeness()`, in the block both scripts hold. A record with none of the words of the
   released one it replaced, both short beside the same wrapped line, was taken for its
   correction: the compiler did not print it, and the gate refused its pull request as
   having no record. With the same words on one line the gate passed it. D197 and an
   acceptance box of the 0.9.0 task say that the line does not count.
6. **An idea, not a fault: name what was taken for a correction.** Where one scene removes
   a released record and a later one writes a new record at least half like it, the compiler
   leaves the new one out (D190). It was run: the output is "(no task records since v0)",
   and nothing says a record was passed over.

What Claude proposed, which the developer ruled in whole the same day, in chat ("Build all
six"; `## Decisions`):

1. Build. Let the script end by itself after it writes, instead of calling
   `process.exit()`.
2. Build. A `--since` with no value, or one that names no commit, stops the compiler with
   one line that names it, and exit 1. The two root commits are answered by 4.
3. Build. Cut the full hash to 12 characters in the script, so git's configuration and the
   size of the clone have no part in it. Rejected: 7, which a large repository outgrows; the
   full 40, which are hard to read; having the gate compare hashes by their beginnings,
   which leaves two machines writing two changelogs. Entries in a changelog already
   released are not touched.
4. Build. With no tag, compare with the empty tree instead of the first commit, in the
   compiler and in the gate, which passes it as `--since`. The compiler already accepts it:
   given the empty tree in a repository with two roots, it printed the records of both. This
   changes what the gate expects of a first release, and supersedes D81.
5. Build both halves: the attribution runs from `Reviewed by:` to the next blank line or
   heading, in what is printed and in `likeness()`. The second half changes the shared
   block and so what the gate takes for new. It breaks what an acceptance box already
   says, which is one of the two grounds on which a case is let into the gate. No text
   follows an attribution within its section in any task file here.
6. Build. One line on stderr for each record taken for a correction, naming its task file
   and its first words. Standard output, which the gate compares, stays as it is.

The version would be 0.9.1: none of this changes what an adoption is.

Not asked: a new configuration key; a dependency; any other change to the rule of
corrections, whose block stays the same text in both scripts.

**Promise** — The changelog holds every record the release brings, whole, without the
reader's attribution, and the release I compile on my machine passes the gate on another.

**Acceptance**

- [x] the assignee: each of the six was run against the scripts at d3f6660, and what happened is written above
- [x] the assignee: a decision in this file gives the developer's ruling on each of the six, and what is ruled out is recorded as left
- [x] a script: a test for each one ruled in, which fails on the scripts at d3f6660 and passes on the change
- [x] a script: the test that the block of the gate's rule is the same text in both scripts passes
- [x] a script: `node --test` at the root passes

## Decisions

### 2026-12-31 · The six are built as proposed, at 0.9.1

**Decision** — Ruled by the developer on 2026-12-31, in chat, on the six points Claude
proposed in `## Context` ("Build all six"). None is left. Three have decisions of their own
below, which add the reasons.
**Rejected** — Building the five faults without the sixth, the idea, which was offered.
**Why** — Each was seen in a run, and the cut output happens in this repository.

### 2026-12-31 · With no release tag, every record is new, the first commit's too

**Decision** — The developer's ruling on point 4. Where there is no tag, the changelog
compiler and the gate's release check compare `HEAD` with the empty tree, whose name the
gate passes as `--since`. So a first release holds the records of the first commit, and a
repository with two first commits has one starting point. A `--since` that names a first
commit still counts what that commit holds as released.
**Rejected** — The first commit as the release, D81's answer: what it holds was never
released, and there may be two. Having the gate pass no `--since` (Claude's to reject): the
compiler would look for a tag from `HEAD`, where the gate looks from the base.
**Why** — The promise is that a release brings every record that was not in the last one.
Supersedes: D81

### 2026-12-31 · An entry names twelve characters of the commit's hash

**Decision** — The developer's ruling on point 3. The compiler cuts the full hash itself.
**Rejected** — Git's short hash, whose length follows `core.abbrev` and the size of the
clone. Seven characters, which a large repository outgrows. The whole hash, which is hard to
read. Having the gate compare hashes by their beginnings: two machines would still write two
changelogs.
**Why** — The gate compares the changelog as text, often on another machine. Changelogs
already released are not rewritten, so one file can hold both lengths.

### 2026-12-31 · The `Reviewed by:` attribution runs to the next blank line or heading

**Decision** — The developer's ruling on point 5. One function in the block both scripts
hold, `withoutReader()`, leaves it out of a record, for what is printed and for
`likeness()`. In the gate this changes which records are new only where text follows the
attribution's first line with no blank line between; such text is taken for part of it.
**Rejected** — Leaving out its first line alone, as D197 was built. Taking everything from
`Reviewed by:` to the end of the section: text after a blank line is the record's.
**Why** — More than half the attributions here wrap. D197 says that the line does not count,
and it counted from its second line on.

### 2026-12-31 · A `--since` that names a tree or a blob is refused with the unknown names

**Decision** — Claude's. `--since` must name a commit, or a tag of one. The one tree it
takes is the empty one, which the gate passes.
**Rejected** — Taking any tree, as the compiler did.
**Why** — A release is a commit.

### 2026-12-31 · A reader that closes the pipe early is not an error

**Decision** — Claude's. The compiler ignores `EPIPE` on its standard output.
**Rejected** — Leaving it. `process.exit()` ended the script before such an error came up;
without that call a long `--dry-run | head` could end in a stack trace.
**Why** — The fix of the cut output would have brought it in.

### 2026-12-31 · Left unchecked: an empty heading directly under an attribution

**Decision** — Claude's, on the cold reader's finding; the developer has not ruled on it. A
line of `#` marks and a space with no words, directly under the attribution with no blank
line between, ends it in the text that is printed and not in the text that is compared,
from which trailing blanks are taken. So what follows would be printed, and neither
`likeness()` nor the choice of commit would see it. The scripts are unchanged.
**Rejected** — Taking a line of `#` marks alone for a heading, in the block of both scripts.
**Why** — The reader constructed it. No attribution in this repository has text after it in
its section. A check enters the gate because something happened.

## Review · 2026-12-31

By a cold reader (read-only subagent), of the staged scene. It found the first four
acceptance boxes to hold, and did not judge the fifth. The design reader, given the scripts,
the runbook, the spec and the `## Context`, reported nothing of this change's, and two faults
that were there at d3f6660: a flag the compiler does not know, `--since=v0` among them, is
ignored without a word; and the gate cannot be told a release boundary that is not a tag,
though the runbook's adoption offers one. Both are left out of this scene.

### The runbook's paragraph on the reader still says the compiler drops the line

**Found** — `UNITIES.md` §4.7, *The reader*: "The compiler drops the line from the
changelog." It drops the whole attribution.

**Done when**

- [x] §4.7, *The reader* → says the compiler leaves out the attribution, and points to Appendix F
- [x] what the gate asks for, a line beginning `Reviewed by:` → unchanged

**Not asked** — a change to the gate or the compiler.

### A comment in the compiler still calls `{hash}` the short hash

**Found** — `compile-changelog.mjs`, above `changelog.recorded`.

**Done when**

- [x] the comment, in the master and the planted copy → says the first 12 characters of the commit's hash
- [x] both manifests → match the files
- [x] the compiler's output → unchanged

**Not asked** — a change to the code.

### A test's comment claims a case the test does not run

**Found** — `check-unit.test.mjs`, "a record taken for a correction is named on stderr…": the
last comment speaks of a release that is written, and the test ran `--dry-run` alone.

**Done when**

- [x] a release written without `--dry-run`, with a record taken for a correction beside a new one → the test sees the line on stderr
- [x] the two `--dry-run` cases → unchanged

**Not asked** — a change to the compiler.

### An empty heading after the attribution ends it in the printed text and not in the compared text

**Found** — `withoutReader()` ends the attribution at `/^#+ /`, and `sectionsOf()` strips
trailing blanks, so `### ` with no words is a heading in the raw text alone.

**Done when**

- [x] an empty heading directly under an attribution → the gate is unchanged, and a decision leaves the case and says why
- [x] a heading with words, a blank line, and a line of spaces after the attribution → end it in both texts, as now

**Not asked** — any other change to the rule of corrections.

## Review · 2026-12-31 · the fixes

By a second cold reader (read-only subagent, new to the work), of the staged scene with the
fixes. It found every line of the review above to hold, and the first four acceptance boxes.
A second design reader reported nothing of this change's, the flags the compiler ignores
again, and the same fault as below, which was there at d3f6660.

### A `--since` that begins with `^` still ends in a stack trace

**Found** — `compile-changelog.mjs`, `commitOf()`: `git rev-parse --verify` accepts
`^main^{commit}` and prints `^` and the hash, on which `git ls-tree` then fails. The spec
and Appendix F say that a `--since` that names no commit stops the compiler in one line.

**Done when**

- [x] `--since ^main`, or `^` before any commit or tag → one line on stderr naming it, exit 1
- [x] no value, an empty value, a following flag, an unknown name, a range, a tree → one line and exit 1, as now
- [x] a tag, a full hash, and the empty tree's full name → accepted, as now

**Not asked** — a change to the gate or the rule of corrections; checking other git syntax by
hand.

## Review · 2026-12-31 · the second fixes

By a third cold reader (read-only subagent, new to the work). It found every line of the two
reviews above to hold, and the first four acceptance boxes. A third design reader reported
the ignored flags again, and that text directly under an attribution, with no blank line
between, is left out of the changelog without a word, and where that is all a record has, its
entry is blank. The decision on the attribution, as the developer ruled it, takes such text
for part of it.

### A `--since` written as `:/text` names a commit and is refused as unknown

**Found** — `compile-changelog.mjs`, `commitOf()`: it adds `^{commit}` to the name, and in
git's `:/text`, the newest commit whose message matches, that becomes part of the text. The
compiler at d3f6660 took such a name.

**Done when**

- [x] `--since ':/text'` where a commit's message matches → taken as that commit
- [x] `--since ':/text'` where none matches → one line on stderr naming it, exit 1, as now
- [x] `^` before a name, a range, a tree, a blob, an unknown name, no value → one line and exit 1, as now
- [x] a tag, a branch, a full or short hash, `HEAD~3`, the empty tree's full name → accepted, as now

**Not asked** — a change to the gate or the rule of corrections; a list of git's revision
syntax in the script.

## What was done

2026-12-31, version 0.9.1. Claude did the work, on the developer's word in chat ("Build all
six"). Copying the scripts over the planted copies waited for the developer's word, which
came the same day ("Copy them").

`compile-changelog.mjs`: after a `--dry-run`, or where there is nothing to release, the
script ends by itself, so a pipe gets the whole output; writing the changelog moved into a
function for that. `--since` is checked before any task file is read. With no tag the
release is the empty tree, and the messages say "since the beginning". The hash is cut from
the full one, and the git process that gave short ones is gone. Each changed record the rule
takes for a correction is named on stderr, with its task file and its first 60 characters;
that includes a released record of which only the attribution changed.

The block of the gate's rule, in both scripts, has `withoutReader()`, which `likeness()` and
the compiler's `printed()` use. `check-unit.mjs` changes there and in the release check's
fallback, which is the empty tree.

`check-unit.test.mjs` has five new tests: a `--dry-run` of about 270 KiB through a pipe, in
the gate, and cut short by `head`; seven bad `--since` and three good; the hash under three settings of
`core.abbrev`; five shapes of attribution; a record named on stderr. The test of a release
with no tag now has a record in the first commit and a second first commit merged in, and
is renamed for it. The gate's test of a short record beside its attribution runs with one
that wraps as well. The test of the block's text asks for `withoutReader()`. Those eight
all fail on the scripts at d3f6660. Tests that compared the hash with git's short one ask
git for 12 characters.

The runbook: its first line carries 0.9.1; Appendix F describes each of the six but the cut
output; §4.7 says what the release check does without tags and leaves the attribution, not
the line, out of the likeness; Appendix A says what `{hash}` stands for; and the adoption's
question on the release boundary offers "none yet" where it offered the first commit.
`docs/SPEC.md` describes all six and dates its list of what the plugin does not do 0.9.1.
`.claude-plugin/plugin.json` and both manifests carry 0.9.1, and the planted copies here are
the masters.

On this repository, `--dry-run` through a pipe gave 65,536 bytes at d3f6660 and gives 144,465
with the change, both run before this file was committed.

Tests: the 145 tests of the master file, 140 at 0.9.0 and the five new ones, run in twelve
processes at once, each test once: 145 pass, 0 fail.

On the cold reader's findings (`## Review`): §4.7 of the runbook and a comment in the
compiler say what is left out and what `{hash}` is; the test of a record named on stderr also
writes a release; the empty heading is left by a decision.
`node --test` at the root, plain, on the scene as that reader read it: 145 tests, 145 pass,
0 fail. After the fixes, the 145 in twelve processes: 145 pass, 0 fail.

On the second reader's finding: a `--since` that begins with `^` is refused as one git does
not know, and the test of a bad `--since` tries it. After it, the 145 in twelve processes:
145 pass, 0 fail.

On the third reader's finding: `commitOf()` resolves the name first and then asks whether it
is a commit, so `:/text` is taken as before, and the test tries it. After it, the 145 in
twelve processes: 145 pass, 0 fail.

Reviewed by: four cold readers in turn (read-only subagents that had not seen the work), each given the staged diff and this file
