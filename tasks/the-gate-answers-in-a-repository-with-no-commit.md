# The gate answers in a repository with no commit

## Context

Intake from another repository's work, brought by Erez on 2026-12-09. Found by Claude
while carrying out a Mode 1 kickoff (a new project) for the Node rewrite of Atrium, with
the plugin at 0.8.0, Node 22.23.5 and git 2.43.0.

What happened. The new repository had been initialised and its skeleton written, and
nothing had been committed yet. The runbook's section 6, step 1 was run:

    node .claude/hooks/check-unit.mjs --branch HEAD

It did not answer. It stopped with a stack trace and exit 1:

    Error: git diff --name-only HEAD exited 128
        at program (.claude/hooks/check-unit.mjs:575:34)
        at git (.claude/hooks/check-unit.mjs:578:29)
        at .claude/hooks/check-unit.mjs:108:14

In a repository with no commit there is no `HEAD` to compare with, so git refuses and the
script throws.

In the same repository, at the same moment, `--staged` worked: it exited 2 on a probe
file staged alone, and 0 on the whole skeleton staged. After the first commit,
`--branch HEAD` printed nothing and exited 0.

What follows from it:

- Section 6, step 1 cannot be carried out in a new project, because Phase 7 (the commit)
  comes after Phase 6 (the checks). The step was skipped and the adoption record says so.
- The `Stop` binding runs `--branch` in both stagings. This was not observed, because no
  hook was fired by Claude Code in that session, but by the same code path it would throw
  at the end of every turn of a kickoff until the first commit exists.

Not part of this: a repository that has commits behaves as before.

**Promise** — When I start a new project, the gate tells me what the first scene still
lacks, or says nothing, from the first turn. It does not crash because nothing has been
committed yet.

**Acceptance**

- [x] Claude: a test in `check-unit.test.mjs` runs `--branch` in a repository with no commit and an empty work tree, and the gate exits 0 with no stack trace
- [x] Claude: a test runs `--branch` in a repository with no commit and one source file in the work tree, and the gate names the missing roles as it does where a commit exists
- [x] Claude: a test runs `--branch` as the `Stop` hook does, with the hook's JSON on stdin, in a repository with no commit, and the turn is not refused
- [x] Claude: the tests that run `--branch`, `--staged` and `--pr` in a repository with commits still pass unchanged
- [x] Claude: the runbook's section 6, step 1 says what the step is expected to print in a new project before its first commit

## Decisions

### 2026-12-09 · Before the first commit, the strict scene is measured from the empty tree

**Decision** — In strict, `--branch` in a repository with no commit measures the scene
from the empty tree, whose name is asked of git (`git hash-object -t tree --stdin`): the
scene is the whole work tree, as the first commit will record it, and the gate names
what it lacks as it does once a commit exists, at a `Stop` and by hand. Adapted is left
as it was: in a new project its target does not resolve, and `--branch` says nothing,
as it does for a target that has not adopted; where the target does resolve with no
`HEAD`, it still stops with an error, left unchecked below. `--staged` and `--pr` are
unchanged. The test is whether `HEAD` resolves, so an orphan branch
(`git checkout --orphan`) in a repository with commits is measured from the empty tree
too, in strict: its first commit records the whole work tree, which is what `--staged`
says of it as well. Before, the gate stopped with an error there.
**Rejected** — Exiting 0 in strict when there is no `HEAD`, as adapted does: the first
scene of a new project would go unchecked at every turn until its commit, and section 6,
step 1 would print nothing over an incomplete skeleton. Uniting `git diff --cached` and
`git diff` with no base: two diffs where one does, and a third question about deletions.
The empty tree's name written in as a constant: it differs in a SHA-256 repository.
**Why** — The case happened in a repository (Atrium's kickoff, at 0.8.0) and was brought
in by the developer, so it enters the gate (CLAUDE.md, *A check enters the gate because
something happened*). The empty tree is what the first commit is measured against, so
the strict answer before it is the answer the commit itself will get.

### 2026-12-09 · Left unchecked: adapted `--branch` with no `HEAD` and a target that resolves

**Decision** — In adapted, `--branch` with no `HEAD` and a target that resolves and has
adopted (a new repository that has fetched its remote's `main` before its first commit,
or an orphan branch in an adopted repository) still stops with
`git merge-base <target> HEAD exited 128` and exit 1. The gate is unchanged there.
**Rejected** — Answering it in this scene, as the strict case is answered: it was found
by the reader in a scratch repository, and has not happened in one.
**Why** — A check enters the gate because something happened (CLAUDE.md). The case
that happened, at Atrium's kickoff, was strict's; this one waits on the developer's
ruling.

### 2026-12-09 · Left unchecked, by the developer: adapted `--branch` with no `HEAD` and a target that resolves

**Decision** — Ruled by the developer on 2026-12-09, in chat: "Keep it unchecked". The
case stays as the decision above leaves it, until it happens in a repository.
**Rejected** — Answering it in this scene, as the strict case is answered.
**Why** — It was found by a reader in a scratch repository, not in a repository's work,
and the developer keeps the gate to what has happened.

## What was done

The master gate (`skills/unities-project/files/check-unit.mjs`), in strict `--branch`,
asks git whether `HEAD` resolves; where it does not, the scene's base is the empty tree,
named by a new `emptyTree()` that asks `git hash-object -t tree --stdin`. Everything
after reads that base as it reads `HEAD`: a file absent at the base is absent, the task
files at the base are none, and the manifest at the base is none.

Reproduced first, here, on 0.8.0 with git 2.56.1 and Node 26.14.0, in a scratch
repository with nothing committed: strict `--branch` and `--branch HEAD` stopped with
the stack trace of the report and exit 1, by hand and with a `Stop` hook's JSON on
stdin. Adapted `--branch` exited 0 and printed nothing, since its target does not
resolve and the gate leaves at that line; the Context's "in both stagings" holds for the
binding, not for the crash, which is strict's alone.

The test file gains three tests, under "a new project, before its first commit", on a
repository built by a new `unborn()` that initialises it and writes the configuration
and nothing else: with only the configuration, `--branch` and `--branch HEAD` exit 0
with nothing on stdout and no stack trace, in both stagings; in strict, with one source
file, `--branch HEAD` exits 2 with the same stderr, word for word, as the same file
written over a committed repository, and exits 0 with nothing to say once the test, doc
and task record are written; adapted says nothing there; and as the `Stop` hook, strict
exits 0 with the note naming the missing roles in `additionalContext`, then in
`systemMessage` on the second pass, and adapted exits 0 with nothing. A fourth, answering
the review, plants the gate, its tests, both compilers and the manifest in such a
repository: with source, test, doc and task record written, strict `--branch HEAD` exits
2 naming the compiled record as out of date, and 0 with nothing printed once the record
compiler has run. The four fail on the 0.8.0 gate and pass on this one; the other 121
tests are unchanged.

An orphan branch in a repository with commits is measured from the empty tree in strict
too, which the first decision records. Adapted `--branch` with no `HEAD` and a target
that resolves still stops with an error; that is left unchecked, by the second decision,
and the developer ruled to keep it so (the third).

The runbook's section 6, step 1 says what the step prints in a new project before its
first commit: (S) nothing when the first commit would pass, as `--staged` says of the
same files staged, otherwise exit 2 naming what it lacks; (A) nothing; and an error is a
fault in the gate, to report; exit 2 there is the expected answer, not a failed step.
Appendix J names the case among what the tests pin.

Because a script changed, the plugin is 0.8.1: the runbook's first line,
`.claude-plugin/plugin.json`, the manifest (`make-manifest.mjs`, both copies) and
SPEC's "as of 0.8.1". The form is unchanged at 1.0. The planted copies here are the
masters. `node --test` at the root, on Node 26.14.0: 125 tests, 125 pass. Not run on git
2.43.0 or Node 22, the versions in the report; `hash-object -t tree --stdin` is older
than both. Not run under Deno or Bun.

Reviewed by: a read-only Claude Code subagent (Explore) that had not seen the work, given
`docs/reviewer.md`, the staged diff and this file. It ran the suite (124 of 124 then),
ran the new tests against the 0.8.0 gate (they fail), and probed by hand a kickoff with
everything planted, a SHA-256 repository, a Codex `Stop`, an orphan branch in each
staging and an unborn repository with a fetched target; its four findings are the review
below, answered before the commit. Beside it, a design reader (`agents/design-reader.md`,
given the staged diff and `## Context` only) reported no findings, dropping one case (an
orphan branch, where `--staged` gives the same answer).

## Review · 2026-12-09

### Strict `--branch` on an orphan branch in a repository with commits now answers, unrecorded

**Found** — `check-unit.mjs`, where strict `--branch` chooses its base: the test is
whether `HEAD` resolves, which is false on any unborn branch, so an orphan branch in a
repository with commits is measured from the empty tree; before, it stopped with an
error. Neither the record nor the decision said so.

**Done when**

- [x] strict `--branch` on an orphan branch in a repository with commits → measured from the empty tree, and a decision in this task file records it
- [x] strict `--branch` in a repository with no commit → unchanged from this diff
- [x] strict `--branch` on a branch that has commits → measured from `HEAD`, unchanged

**Not asked** — any new check or message for orphan branches; any change to adapted.

### Adapted `--branch` still stops with an error with no `HEAD` when the target resolves

**Found** — `check-unit.mjs`, adapted `--branch`: with no commit and `origin/main`
fetched, or on an orphan branch of an adopted repository, `git merge-base <target> HEAD`
exits 128 and the gate exits 1. The decision said the target never resolves before a
first commit.

**Done when**

- [x] adapted `--branch`, no `HEAD`, target resolves and has adopted → the gate is unchanged, and a decision titled `Left unchecked: adapted --branch with no HEAD and a target that resolves` says why
- [x] adapted `--branch`, no `HEAD`, target does not resolve → exit 0, says nothing (unchanged)
- [x] the first decision's adapted sentence → no longer claims the target never resolves before a first commit

**Not asked** — a fix in the gate before the developer rules.

### The new tests do not cover a kickoff with the gate, compilers and manifest planted

**Found** — `check-unit.test.mjs`, `unborn()` writes only the configuration, so the record
compiler's check and the manifest's paths at the empty-tree base are not pinned by a test.

**Done when**

- [x] strict `--branch`, no commit, scripts, manifest and configuration planted and record compiled, source with its test, doc and task record → exit 0, nothing printed, held by a test
- [x] the same with the compiled record not yet written → exit 2 naming "compiled record is out of date", held by a test
- [x] the three earlier "first commit" tests → unchanged and passing

**Not asked** — any change to the gate.

### Section 6, step 1 opens with "must print nothing", then allows exit 2

**Found** — `UNITIES.md`, section 6, step 1: an agent reading the arrow may take a strict
new project's exit 2 for a failed step.

**Done when**

- [x] strict, before the first commit, incomplete skeleton → the step reads exit 2 naming the missing roles as the expected answer, to be completed before Phase 7, not a failure
- [x] strict, before the first commit, complete skeleton → nothing printed, as the step says
- [x] any repository after its first commit → "must print nothing", unchanged

**Not asked** — restructuring section 6 or its other steps.
