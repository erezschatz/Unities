# The first release may create the changelog

## Context

Arrived on 2026-12-31 from the session that built 0.9.2
(`tasks/the-changelog-compiler-refuses-what-it-does-not-understand.md`), which met it while
reproducing another fault and left it out of that scene. Opened and drafted by Claude.

**The fault, confirmed.** Run on 2026-12-31 with the scripts of 71d4a2a (0.9.2), in
throwaway repositories on macOS. In the adapted staging, in a repository with no
`CHANGELOG.md`, `compile-changelog.mjs 1.0.0` creates the file, committed as it came, and
`check-unit.mjs --pr main` refuses it (exit 1): "CHANGELOG.md does not equal the compiler's
output", and "shared file edited directly". The compiler writes `# Changelog` above the
version, and the gate wants the version's heading to be the first line added. The same
release passes where the file is there with its title, with its title and the marker line, or
empty. Merged in spite of the refusal and tagged, it is followed by a second release that
passes.

**Who meets it.** Every new project in the adapted staging: `SKILL.md`, Step B, says that
"`CHANGELOG.md` is created by the compiler at the first release, not by hand". And every
repository adopted with no changelog: the runbook's §5.2 inserts the marker in the file and
does not say what to do where there is none. Strict is not touched: its release is committed
from a shell and no `--pr` need read it.

**What planting the file would do**, run the same day:

- adapted, planted in the adoption's own pull request: passes, since the target has not
  adopted yet;
- adapted, already adopted, planted by a later pull request, alone or in a scene with its
  record: refused, as an edit of a shared file. Such a repository has no way to add the file;
- strict, planted in a new project's first commit: `--staged` refuses it (exit 2).

**What Claude proposes**, for the developer to rule on:

1. *In the gate (proposed).* Where the pull request's base has no `CHANGELOG.md`, the release
   check passes over one first added line that is exactly `# Changelog`, the title the
   compiler writes. Everything after it must equal the compiler's output, as now. One line of
   code, outside the block both scripts share, with a test, and in the runbook a sentence in
   §4.7 and one in §5.2: with no file, create none, the first release does. A trial of it, not
   in this repository, passed the first release; it still refused a changed entry, a line
   between the title and the version, another title, a pull request that adds the file with no
   release in it, and a new title on a file that was there.
2. *In the runbook alone.* The adoption creates the file with its title and the marker. No
   script changes, but `SKILL.md` must say the opposite of what it says, the strict staging
   must be excepted, and the repositories already adopted stay refused.
3. *Left unchecked.* The first release is then merged against the gate's refusal, or its
   title is deleted by hand. Deleted, the first release passes, and the second is written
   under the first one's heading.

The case would enter the gate as one that breaks what the skill and the runbook promise: the
compiler creates the file, and a release equal to its output passes (§4.7). No adopted
repository is known to have met it. The version would be 0.9.3: what an adoption is does not
change.

Not asked: a configuration key; a change to the block both scripts share; a marker line in
the file the compiler creates; a changelog under another name or title.

**Promise** — My project's first release goes through the same check as every later one, and
I do not have to prepare a file for it.

**Acceptance**

- [x] the assignee: the fault was run against the scripts at 71d4a2a, and what happened is written above
- [x] the assignee: a decision in this file gives the developer's ruling
- [x] a script: where the ruling changes a script, a test that fails on the scripts at 71d4a2a and passes on the change
- [x] a script: `node --test` at the root passes

## Decisions

### 2027-01-01 · The gate takes a first release that creates the changelog

**Decision** — Ruled by the developer on 2027-01-01, in chat ("Change the gate"), on Claude's
proposal. Where the base of a release pull request has no `CHANGELOG.md`, the release check
passes over one first added line that is exactly `# Changelog`; the rest must equal the
compiler's output. Where the file was there, even empty, nothing changes. At 0.9.3.
**Rejected** — Having the adoption create the file: a repository already adopted cannot add
it, since the gate refuses that too, and strict refuses it in a new project's first commit.
Leaving the case unchecked.
**Why** — The skill says that the compiler creates the file at the first release, and the
runbook that a release equal to the compiler's output passes. The gate refused it.

## What was done

2027-01-01, version 0.9.3. Claude did the work, on the developer's ruling.

`check-unit.mjs`, in the release check: where the base holds no `CHANGELOG.md` and the first
line the pull request adds is `# Changelog`, that line is left out before the comparison. The
block both scripts hold, and the compilers, are unchanged.

`check-unit.test.mjs` has one new test: a first release that creates the file passes; an
entry edited, a line under the title, another title, the title twice, and a title with no
release are refused; and so is a title added to a changelog that was there, empty. It fails
on the scripts at 71d4a2a, at the release that should pass.

The runbook: its first line carries 0.9.3; §4.7 says that the title is passed over where the
target has no changelog; §5.2 says to create none where there is none. `SKILL.md` already
said so and is unchanged. `docs/SPEC.md` describes the change and dates its list of what is
not done 0.9.3. `.claude-plugin/plugin.json` and the manifest carry 0.9.3.

Tests: the master file's 149, 148 at 0.9.2 and the new one, each once, in six processes: 149
pass, 0 fail.

The developer's word for copying the scripts over the planted copies came the same day ("Copy
and commit"): `.claude/hooks/check-unit.mjs`, `.claude/hooks/check-unit.test.mjs` and
`.claude/hooks/unities.manifest.json` are the masters. After it, the tests of the master file
and of the planted copy, each file's in seven processes, each test once: 149 pass in the
first; 148 pass and one is skipped in the second, the manifest's own test, which runs in the
plugin alone; 0 fail.

Reviewed by: two cold readers in turn (read-only subagents that had not seen the work), each given the staged diff and this file, the second after the scripts were copied; and a design reader, given the staged diff and the `## Context`; every reading was clean
