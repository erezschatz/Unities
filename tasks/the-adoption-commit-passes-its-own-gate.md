# The adoption's commit passes its own gate

## Context

Arrived on 2027-01-01 from the session that reproduced the fault of
`tasks/the-first-release-may-create-the-changelog.md`, which met it and left it out of that
scene. Opened and drafted by Claude.

**The fault, confirmed.** Run on 2027-01-01 with the scripts of 71d4a2a (0.9.2), in
throwaway repositories on macOS, each an existing repository carrying out its adoption.
In the strict staging `check-unit.mjs --staged` refuses the adoption's own commit (exit 2,
"shared file edited directly") where the adoption does either thing the runbook tells it to:

- inserts the marker line in an existing `CHANGELOG.md` (§5.2);
- retires a `TODO.md` in place (§5.1).

`--branch`, which the `Stop` hook runs, says the same. The same adoption with neither edit
passes, and so does one that deletes `TODO.md` instead of retiring it. In adapted,
`--staged` only warns, wrongly, that the pull request will be refused; `--pr` passes it.

**What stops the commit.** Where the git hook of §4.3 is installed, `git commit` was refused
(exit 1), in a run. Where only Claude Code's hook is, by its documentation: it reloads
`hooks` when a settings file changes, and loads a project `.claude/settings.json` created
during the session. The documentation does not say that the next command already meets the
hook, and no run here shows it: a nested session was not permitted to write that file.

**The runbook gives no other way.** §7 has the agent commit the adoption as one unit. The
table in §1 calls the release's `--no-verify` "the one bypass", and that flag skips git's
hook, not Claude Code's. §4.7 says a pull request that carries an adoption, "retired TODO
files and all", is not held to the check, and that the scene that installs the compiled
files is not held to them. Strict does not do for the commit what adapted does for the pull
request.

**What Claude proposes**, for the developer to rule on:

1. *In the gate (proposed).* Where the scene's base holds no `check-unit.mjs`, a shared or
   retired file is not refused. One line of code with the `adopted()` the script already has,
   outside the block both scripts share, with a test, and a sentence in §4.7. Every other
   check still holds the adoption. A trial, not in this repository, passed the adoption with
   both edits, with and without the git hook, removed adapted's wrong warning, and still
   refused a hand edit of the changelog in the next commit. It also lets a new project's
   first commit hold a `CHANGELOG.md`, and does not check what an adoption writes in these files.
2. *In the runbook alone.* The developer commits a strict adoption from a shell with
   `--no-verify`. No script changes, but there is then a second bypass, and the adoption's
   commit skips every check, its `Reviewed by:` line included.
3. *Left unchecked.* Each strict adoption with a changelog or a TODO file meets the refusal
   and finds its own way round.

The case would enter the gate as one that breaks what the runbook promises (§4.7, §5.1,
§5.2, §7). No adopted repository is known to have met it. The version would be the next patch
after the other scene's: what an adoption is does not change.

Not asked: a configuration key; a change to the block both scripts share; a check of what
the adoption writes in the changelog or the retired files.

**Promise** — When I adopt the Unities in the strict staging, the commit that adopts them
goes through, without my having to step round the gate it installs.

**Acceptance**

- [x] the assignee: the fault was run against the scripts at 71d4a2a, and what happened is written above
- [x] the assignee: a decision in this file gives the developer's ruling
- [x] a script: where the ruling changes a script, a test that fails on the scripts at 71d4a2a and passes on the change
- [x] a script: `node --test` at the root passes

## Decisions

### 2027-01-01 · The commit that plants the gate may mark the changelog and retire the old task files

**Decision** — Ruled by the developer on 2027-01-01, in chat ("Let it through"), on Claude's
proposal. Where `HEAD` holds no `check-unit.mjs` and the scene plants it, `--staged` and
`--branch` do not refuse a change to a shared or retired file. Every other check holds that
commit. At 0.9.4.
**Rejected** — A strict adoption committed by the developer from a shell with `--no-verify`:
a second bypass, and a commit that skips every check. Leaving the case unchecked. Checking
what the adoption writes in those files: more code, for a case nobody has met.
**Why** — The runbook tells the adoption to make both edits (§5.1, §5.2) and to commit them
(§7), and its own gate refused the commit.

### 2027-01-01 · A pull request is not passed over for having forked before the adoption

**Decision** — The new line does not run in `--pr`, which already passes a pull request whose
target has not adopted.
**Rejected** — Asking whether the scene's base holds the gate, in every mode, as the proposal
in `## Context` words it: a pull request forked before the adoption, into a target that has
since adopted, could then edit the changelog or a retired file by hand.
**Why** — The gate refuses that pull request today, and the ruling is about the adoption.

### 2027-01-01 · Left unchecked: the end of a turn is silent on a file resolved by hand while the adoption is merged

**Decision** — While a strict branch that forked before the adoption merges it, `--branch`
says nothing of a `CHANGELOG.md` or a retired file resolved to neither side's text. The
commit, by `--staged`, refuses it.
**Rejected** — Filtering a merge in `--branch` as `--staged` does.
**Why** — `--branch` only advises, the commit still refuses, and nobody has met the case: two
readers found it in the code.

## Review · 2027-01-01

### The change asked whether `HEAD` lacks the gate, not whether the scene plants it

**Found** — by the design reader, in the first version of the new line in `check-unit.mjs`.
Two strict scenes that plant nothing, refused at 0.9.3, passed: a merge of the adoption into
a branch that forked before it, with `TODO.md` or `CHANGELOG.md` resolved by hand; and a hand
edit committed while the gate is in the work tree and not yet committed.

**Done when**

- [x] strict, `--staged`, merging the adoption into an older branch, a retired or shared file resolved to text that is neither side's → refused, "shared file edited directly"
- [x] strict, `--staged`, `HEAD` without the gate, the gate not staged, a hand edit of `CHANGELOG.md` staged → refused
- [x] strict, the scene that plants the gate, marks the changelog and retires `TODO.md` → passes `--staged` and `--branch`
- [x] a new project's first commit, with the gate and a `CHANGELOG.md` → passes
- [x] strict, `--staged`, a clean merge of the adoption into an older branch → passes

**Not asked** — a configuration key, a check of what the adoption writes in those files, a
change to the block both scripts share, or a change to `--pr`.

### While the adoption is being merged into an older branch, `--branch` does not name a file resolved by hand

**Found** — by the second cold reader and the second design reader, reading
`check-unit.mjs`. `--staged` leaves out of a merge the files that equal the other side's;
`--branch` does not, so there the gate that the merge brings counts as planted by the scene,
and a `TODO.md` or `CHANGELOG.md` resolved to neither side's text is not named at the end of
the turn. At 0.9.3 it was, and so was one taken over unchanged. The commit refuses it.

**Done when**

- [x] strict, `--branch`, that merge in progress, `TODO.md` resolved to neither side's text → the gate is unchanged: nothing is said of the file

**Not asked** — telling a merge apart in `--branch`.

## What was done

2027-01-01, version 0.9.4. Claude did the work, on the developer's ruling.

`check-unit.mjs`: where the mode is not `--pr`, `HEAD` holds no `check-unit.mjs` and the
scene plants it, the list of shared and retired files a scene is refused for is emptied. It
is one line, with the `adopted()` the script had. The block both scripts hold, and the
compilers, are unchanged. With it, a new project's first commit may hold a `CHANGELOG.md`,
and an adoption that deletes the changelog is not refused.

`check-unit.test.mjs` has two new tests. In the first, the scene that plants the gate, marks
the changelog and retires `TODO.md` passes `--staged` and `--branch` in strict, and
`--staged` in adapted without a warning; the same scene with source changed alone is still
refused for its missing roles; an edit of either file in the next commit is refused; and so
is one in a pull request that forked before the adoption; and a new project's first commit,
with a changelog, passes. In the second, where `HEAD` has no gate, a hand edit of the
changelog is refused while the gate is not staged, a merge of the adoption into an older
branch passes, and one whose `TODO.md` is resolved to neither side's text is refused. The
first fails on the script as it was at 0.9.3, whose line for shared files is that of
71d4a2a; the second failed on this scene's first version of the line, which did not ask
whether the scene plants the gate (`## Review`).

The runbook: its first line carries 0.9.4, and §4.7, *Shared files*, says what the commit
that plants the gate is not held to. `docs/SPEC.md` describes the change and dates its list
of what is not done 0.9.4. `.claude-plugin/plugin.json` and the manifest carry 0.9.4.

The developer's word for copying the scripts over the planted copies came the same day ("Copy
them"): `.claude/hooks/check-unit.mjs`, `.claude/hooks/check-unit.test.mjs` and
`.claude/hooks/unities.manifest.json` are the masters.

Tests, after it: those of the master file and of the planted copy, which are all that
`node --test` finds at the root, each file's in five processes, each test once. The master
file's are 151, 149 at 0.9.3 and the two new ones: 151 pass. Of the planted copy's, 150 pass
and one is skipped, the manifest's own test, which runs in the plugin alone; 0 fail. The
adoption of `## Context`, with both edits and the git hook, run again with these scripts
before the copy: committed.

Reviewed by: three cold readers in turn (read-only subagents that had not seen the work), each given the staged diff and this file, the third after the scripts were copied and clean; and two design readers in turn, given the staged diff and the `## Context`; what they found is under `## Review`
