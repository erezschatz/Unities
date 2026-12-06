# The gate finds its files from the repository root

## Context

Brought in by the developer on 2026-11-30, from a repository in the strict staging
(deployment 0.7.0; the master at 0.7.1 and 0.7.2 has the same lines). Opened here on
2026-12-06.

A Claude Code session's working directory had been left in a subfolder (`server/`) by an
earlier command. At the end of the turn the `Stop` hook answered:

    .claude/hooks/unities.json is missing; it holds this repository's roles and staging (UNITIES.md, Appendix A).

The file was there. The same run from the repository root exits 0; from `server/` it exits 2.

The cause is `files/check-unit.mjs`, line 43: `const cwd = input.cwd ?? process.cwd();`. A
hook hands the gate the session's working directory (`input.cwd`), and a run by hand uses
the shell's. Every file the gate reads itself is then joined to that directory, not to
the repository root:

- line 487, `join(cwd, CONFIG)`: the configuration, so the gate stops with the message above;
- line 472, `join(cwd, file)`: the work-tree contents of the scene's files. Their names come
  from `git diff --name-only`, which are relative to the root, so from a subfolder they are
  read from the wrong place (`server/server/src/…`);
- line 164, `existsSync(join(cwd, RECORD_COMPILER))`, and line 166, the record compiler run
  with `cwd`: from a subfolder the compiled-record check is skipped as if the compiler were
  not planted, or run where `tasks/` and `docs/` are not.

Git finds the repository from a subfolder, so the gate's git calls do not fail there.
Some of them still answer for the subfolder alone: `git ls-files` and `git ls-tree` take
`tasks/` from the folder they are run in.

The two compilers have the same assumption. `compile-record.mjs` and
`compile-changelog.mjs` read `.claude/hooks/unities.json`, `tasks/`, `docs/` and
`CHANGELOG.md` relative to the process's working directory. `npm run record` starts from
the package root, so it works, but `node ../scripts/compile-record.mjs` from a subfolder
reads and writes in the wrong place.

What it costs:

- **Stop** (both stagings): a false "missing configuration" note instead of what the scene lacks.
- **PreToolUse on `git commit`** (strict): a `git commit` from a subfolder is refused with
  that misleading message, whatever the scene holds. In a repository with code in
  subfolders, which is most of them, an agent's shell is often in one.
- **pre-commit** (git binding): git runs hooks from the root, so this one is not affected.
- **`--pr`** (adapted, the gate at the merge): affected wherever whatever runs it starts in a subfolder.

**Promise** — The gate and the compilers give the same answer from any folder of the
repository as from its root.

**Acceptance**

- [x] a script: the gate run with `--staged`, `--branch` and `--pr` from a subfolder of a test repository gives the same exit code and message as from its root, for a complete scene, an incomplete one and a missing configuration
- [x] a script: the `Stop` and `PreToolUse` hooks, given a JSON `cwd` that is a subfolder, answer as they do for the root
- [x] a script: the gate, started in a subfolder, reads a scene file's work-tree contents from the root (an outcome box in a task file is caught)
- [x] a script: the compiled-record check runs, not skipped, when the gate starts in a subfolder
- [x] a script: `compile-record.mjs` and `compile-changelog.mjs` run from a subfolder read and write the root's `tasks/`, `docs/` and `CHANGELOG.md`
- [x] a script: outside any git repository, the gate fails with a message saying so, not "unities.json is missing"
- [x] a script: `node --test` at the root passes with the manifest at the new version

## Decisions

### 2026-12-06 · The record compiler finds the root by `.git` or the configuration, without git

**Decision** — `compile-record.mjs` takes for the root the nearest folder, from the one
it is started in upward, that holds `.git` (a folder, or the file a worktree or submodule
has) or the gate's configuration, `.claude/hooks/unities.json`, and works from there.
Where no folder holds either, it works in the folder it was started in, as before. The gate and `compile-changelog.mjs`, which start git already, ask
`git rev-parse --show-toplevel`.
**Rejected** — `git rev-parse` in the record compiler too: the runbook says it starts no
program (Appendix H, Appendix K), and its Deno permissions there carry no `--allow-run`,
so every Deno repository's invocation would have to change with the script. Taking the
root from the script's own location (`scripts/..`): the master is not planted at
`scripts/`, and a copy run from anywhere else would write beside itself.
**Why** — One rule for all three would be simpler to state, but it would make a script
that is a pure function of the work tree start a program to learn where the work tree
is. The configuration counts as a mark of the root because a work tree whose git
directory is named by `GIT_DIR` alone holds no `.git`, and a folder above it may: with
`.git` as the only mark the compiler, started at such a root by the gate, climbed past it
and compiled the outer folder (the reader's first finding, below). Such a work tree that
also has no configuration is not found from a subfolder, and a start at its root climbs
to a `.git` above if there is one; the compiler runs without a configuration, but the
gate does not, so no repository the gate runs in is in that case.

### 2026-12-06 · The compilers move to the root; the gate joins it to each path

**Decision** — Each compiler changes its working directory to the root once, before it
reads anything, and only when it was started somewhere else. The gate keeps one `cwd`,
now the root, which it already joined to every path and handed to every program.
**Rejected** — Joining the root to each path in the compilers: `compile-record.mjs`
prints its paths into the files it compiles (the `Source:` links, the plan's steps) and
into its messages, so every one would need a root-relative twin. Refusing a start in a
subfolder with a message naming the root: a `git commit` from an agent's shell in a
subfolder would still be refused, which is the cost this task was opened for.
**Why** — A start at the root runs exactly the code it ran before, with no change of
folder, so the Deno permissions in Appendix H hold there as measured.

### 2026-12-06 · Left unchecked: a compiler under Deno, started in a subfolder

**Decision** — Under Deno with Appendix H's permissions, a compiler started in a
subfolder finds the root and, when it has something to write, is refused the write there
(`NotCapable`, measured by both readers under Deno 2.9.8). With nothing to write (the
record up to date, `--check`, the changelog's `--dry-run`) it exits 0 with the root's
answer. The scripts are left as they are, and Appendix H says to start a compiler at the
root under Deno.
**Rejected** — Writing through absolute paths instead of changing folder: Deno resolves
`--allow-write=docs` and `--allow-write=CHANGELOG.md` against the folder it was started
in, so the root's files are outside what it allows whichever way the script names them.
Wider permissions in Appendix H (a whole `--allow-write`): the appendix keeps the list
narrow on purpose. Not moving to the root under Deno: the compiler would again write
`docs/` beside itself in the subfolder, which is the fault this task removes.
**Why** — No change to the scripts can make the case hold; only the invocation can, and
the task runner already starts at the root. The case was constructed by the reader, not
met in a repository. Before this task the record compiler, so started, wrote `docs/`
into the subfolder and exited 0, and the changelog compiler found no records, wrote
nothing and exited 0; each, when it has something to write, now stops and names the
path, which is the better failure.
The gate's own check is not affected: it starts the record compiler at the root and
writes nothing. This is not a finding about the gate, so the rule in `CLAUDE.md` for
those (*A check enters the gate because something happened*) does not bind it; the title
is borrowed from it so that `docs/DECISIONS.md` lists the case among what is known and
not handled.

## What was done

The master gate (`skills/unities-project/files/check-unit.mjs`) no longer takes the
folder it was started in for the repository. `repositoryRoot` asks
`git rev-parse --show-toplevel` in that folder (a hook's `cwd`, or the shell's), and the
answer is the `cwd` the gate joins to every path it reads and hands to every program it
starts: the configuration, a scene file's work-tree contents, the record compiler and
its check, and git itself, so `git ls-files` and `git ls-tree` list the root's `tasks/`
and not the subfolder's. The root is found after the `PreToolUse` filter, so a shell
command that is not a commit is still let through without it. Where git names no work
tree, the gate stops with `<folder> is not inside a git repository's work tree; the gate
reads a scene from git.`, by the same path as a missing configuration: exit 2, and at a
`Stop` whose `stop_hook_active` is set, a `systemMessage` and exit 0. That path was a
function inside `readConfig`; it is now `unusable`, beside it, and `readConfig` calls it
under its old name.

`compile-record.mjs` walks up from its starting folder to the nearest one that holds
`.git` or the gate's configuration and changes to it; `compile-changelog.mjs` asks git
for the root and changes to it. Neither changes folder when started at the root (the
first two decisions above), but for the record compiler at a root that holds neither
mark, below a folder that holds `.git`: it climbs to that folder.

Six tests in `check-unit.test.mjs`, one per acceptance box but the last: the gate in the
three modes from the root and from `src/`, comparing exit code, stdout and stderr, for an
incomplete scene, a complete one and a deleted configuration; the two hooks with a JSON
`cwd` of `src/`; an outcome box in a task file caught from `src/`; a stale compiled
record refused from `src/`; both compilers run as `node ../scripts/<name>` in `src/`,
writing the root's files and none beside themselves; and a folder outside any repository.
Run against the three scripts as the last commit holds them, all six fail.

The runbook says it in Appendix A, in the paragraph on what the gate and the compilers
read; `docs/SPEC.md` in the scripts' line of *Scope*. Because planted files changed, the
plugin is 0.7.3: the runbook's first line (2026-12-06), `.claude-plugin/plugin.json`, the
manifest (`make-manifest.mjs`, both copies) and SPEC's "as of 0.7.3". The form is
unchanged at 1.0. The four planted copies were copied over `.claude/hooks/` and
`scripts/`. `node --test` at the root, on Node 26.14.0: 119 tests, 119 pass.

Not run: on Windows outside WSL, where git's root is written with `/` and Node's working
directory with `\`, so the changelog compiler started at the root changes folder to the
folder it is already in. Either compiler under Deno from a subfolder was not run by the
writer; the reader ran it (the review below).

Reviewed by: a read-only Claude Code subagent (Explore) that had not seen the work, given
`docs/reviewer.md` and the staged diff. It copied the repository to a throwaway folder
and ran the suite there (119 of 119), ran the six new tests against the scripts at HEAD
(all six fail) and against three single-line reverts of the gate (the matching test
failed each time), and found every acceptance box to hold. It built scratch repositories
for a `GIT_DIR` work tree and for Deno, and wrote the two findings below.

## Review · 2026-12-06

### The record compiler goes past a root that has no `.git`

**Found** — `skills/unities-project/files/compile-record.mjs`, the climb to `.git`. It
does not stop at a repository root that has no `.git` of its own, which is the case when
the git directory is named by `GIT_DIR`. If a folder above holds `.git`, the compiler
moves there, and the gate starts the compiler at that root. Measured: `outer/` with
`.git`, `outer/proj` a work tree with `GIT_DIR` elsewhere; `node
scripts/compile-record.mjs`, started in `proj` with one task file, printed `0 decision(s),
0 new, from 0 task file(s)` and wrote `outer/docs/`. Before this change a start at the
root worked in the root.

**Done when**

- [x] the record compiler started at a work-tree root with no `.git` that holds the configuration, below a folder that holds `.git` → reads that root's `tasks/` and writes that root's `docs/`
- [x] the record compiler started at such a root that holds no configuration either → climbs to the folder above that holds `.git` and compiles there, as the first decision says
- [x] the gate's compiled-record check in such a repository → checks that root's `docs/` against that root's `tasks/`
- [x] the record compiler started in a subfolder of an ordinary repository (`.git` at the root) → reads and writes the root's `tasks/` and `docs/`, as now
- [x] the record compiler started at the root of an ordinary repository → reads and writes there without changing folder, as now
- [x] the record compiler started in a folder with no `.git` in it or above it → works in that folder, as now

**Not asked** — the record compiler starting git or any other program; any change to its
Deno permissions in Appendix H.

### Under Deno, a compiler started in a subfolder now stops with NotCapable

**Found** — the two `process.chdir` lines (`compile-record.mjs`, `compile-changelog.mjs`),
run with Appendix H's permissions. Deno reads the relative `--allow-write` paths from the
folder it was started in, so after the move to the root the write is refused. From
`src/`, `deno run --allow-read --allow-write=docs ../scripts/compile-record.mjs` printed
`error: Uncaught (in promise) NotCapable: Requires write access to "docs", run again with
the --allow-write flag`, exited 1 and wrote nothing; the changelog compiler, likewise for
`CHANGELOG.md`. From the root both exited 0. Before this change the same run from `src/`
wrote into `src/docs`, the wrong place, and did not stop.

**Done when**

- [x] either compiler under Deno with Appendix H's permissions, started in a subfolder, with something to write → Deno refuses the write with `NotCapable`, naming the path, and nothing is written
- [x] the same, with nothing to write (the record up to date, `--check`, the changelog's `--dry-run`) → exits 0 with the root's answer
- [x] either compiler under Deno started at the root → the same output and exit code as before this task
- [x] either compiler under Node, from the root or a subfolder → reads and writes the root's files

**Not asked** — wider Deno permissions than Appendix H names (no whole `--allow-write`).

## What was done

The answer to the review above.

The first finding is a fault this change introduced, and is fixed.
`compile-record.mjs` now takes for the root the nearest folder, from the one it was
started in upward, that holds `.git` or `.claude/hooks/unities.json` (`isRoot`), so a work tree with no `.git`
of its own is its own root when it holds the configuration, as every repository the gate
runs in does. `CONFIG` is declared above the search for that. The first decision above
says so, with the case still not covered. Two tests: a work tree with the configuration
and no `.git`, inside another repository, compiled from its root and from `src/`, with
the outer repository's record untouched, and then the gate run in it with `GIT_DIR` and
`GIT_WORK_TREE`, refusing a stale record there; and a folder with nothing above it that
marks a root, compiled where it stands.

The second finding is answered in the runbook and not in the scripts (the decision
titled *Left unchecked*). The reader's first two *Done when* lines were, word for word:
"the record compiler under Deno with Appendix H's permissions, started in a subfolder →
writes the root's `docs/DECISIONS.md` and `docs/PLAN.md` and exits 0, as from the root",
and "the changelog compiler under Deno with Appendix H's permissions, started in a
subfolder → writes the root's `CHANGELOG.md` and exits 0, as from the root". No change to
the scripts can make them hold under those permissions, so the writer replaced them with
one line that states what happens (made two by the second reading, below), and the
developer rules on whether that stands.
Appendix H now says to start a compiler at the root under Deno, and why. Appendix A
names the configuration as a mark of the root.

`make-manifest.mjs` run again and the planted copies copied again. `node --test` at the
root, on Node 26.14.0: 121 tests, 121 pass.

Reviewed by: a second read-only Claude Code subagent (Explore) that had not seen the
work, given `docs/reviewer.md` and the staged diff. It ran the suite on a copy (121 of
121), and ran the staged and HEAD compilers in scratch repositories under Node 26.14.0
and Deno 2.9.8 with Appendix H's permissions, and the staged gate in a `GIT_DIR` work
tree. It found the code to do what this section says, and four faults in the wording of
the record, the boxes and Appendix A, which are the second reading below.

## Review · 2026-12-06 · second reading

### The first record still gives the record compiler's old rule

**Found** — the first `## What was done` said `compile-record.mjs` "walks up from its
starting folder to the nearest one that holds `.git`" and that neither compiler changes
folder at the root. The staged `isRoot` also stops at the configuration, and a root with
neither mark still climbs to a `.git` above it. The first decision's title had the same
gap.

**Done when**

- [x] the first record, read against `compile-record.mjs` → names both marks of a root, `.git` and the configuration
- [x] its sentence on not changing folder at the root → names the root without either mark as the exception
- [x] the second record and the remaining text of the first → unchanged but for the corrections this reading asks for

**Not asked** — any change to the scripts.

### Review item 1, box 1 was ticked, but holds only when that root holds the configuration

**Found** — `compile-record.mjs`, `isRoot` and the climb. With the configuration, run
from `proj/src`, the compiler wrote `proj/docs` and left `outer/docs` alone. Without it,
run at `proj`, it printed "0 decision(s), 0 new, from 0 task file(s)", exited 0 and wrote
`outer/docs/DECISIONS.md`. The first decision admits the case; the ticked box stated it
without the condition.

**Done when**

- [x] such a root holding `.claude/hooks/unities.json`, started at the root or in a subfolder → reads and writes that root's `tasks/` and `docs/`
- [x] such a root without the configuration → the first reading's item has a box that names this case and the outcome the first decision gives it
- [x] an ordinary repository, or a folder with no mark in it or above it → works as before this reading

**Not asked** — the record compiler starting git; any change to Appendix H's permissions.

### The rewritten Deno box, and the decision, overstated what happens

**Found** — the first reading's second item, box 1, and the decision titled *Left
unchecked*. A start in a subfolder under Deno is refused only when the compiler has
something to write; with the record up to date it printed "the compiled record is up to
date" and exited 0. The decision said that before this task the same start "wrote into
the subfolder and exited 0", which is true of the record compiler and not of the
changelog compiler: HEAD from `src/` printed "(no task records since v0)" and wrote
nothing. The rule in `CLAUDE.md` that the record cited covers findings about the gate,
and this one is about the compilers; and the reader's original lines survived only as a
paraphrase.

**Done when**

- [x] either compiler under Deno with Appendix H's permissions, started in a subfolder, with something to write → refused with `NotCapable` naming the path, nothing written, and the box and the decision say so
- [x] the same, with nothing to write → exits 0 with the root's answer, and the box and the decision say so
- [x] the decision's account of behaviour before this task → separate for the two compilers
- [x] either compiler under Deno started at the root → the same output and exit code as before this task

**Not asked** — wider Deno permissions; a Deno-specific branch in the scripts.

### Appendix A's "from its own upward" read as the script's location

**Found** — `skills/unities-project/UNITIES.md`, Appendix A, and the second record said
the record compiler "takes the nearest folder, from its own upward". The code climbs from
the folder it was started in; the script's own location is what the first decision
rejects.

**Done when**

- [x] Appendix A and the second record → say the climb starts from the folder the compiler was started in
- [x] the rest of Appendix A and Appendix H → unchanged by this reading

**Not asked** — any change to the code.

## What was done

The answer to the second reading: corrections of wording, and no change to a script or
a test.

The first record names both marks of a root and the one root at which the record
compiler still changes folder. The first decision's title says "by `.git` or the
configuration". The first reading's first item has a box for the root with neither mark,
and its second item says the refusal under Deno needs something to write, with a box for
the start that has nothing to write. The decision titled *Left unchecked* says the same,
gives what each compiler did before this task, and says the rule in `CLAUDE.md` about
the gate does not bind this finding, whose title is borrowed from it. The second record
quotes the first reader's two original *Done when* lines. Appendix A and the second
record say the climb starts from the folder the compiler was started in.

Every edit this round made to text an earlier round wrote: in the first reading, the
first box of the first item gained "that holds the configuration" and a box was added
under it, and the first box of the second item gained "with something to write" and a
box was added under it; the first record's paragraph on the compilers; the first
decision's title; the *Left unchecked* decision's first and last paragraphs; and in the
second record, the climb's wording, the two quoted lines, and "one line … (made two by
the second reading, below)" where it had said two.

Reviewed by: a third read-only Claude Code subagent (Explore) that had not seen the work,
given `docs/reviewer.md` and asked to read this section and the second reading only; it
ran nothing. It found every box of the second reading to hold but one it could not show,
nothing in the file that contradicts the staged scripts, and two faults: this section
did not list its edits to the first reading's boxes and to the second record, and the
*Left unchecked* decision's last paragraph said "each now stops" without the condition.
Both were corrected after its reading (the paragraph above, and "when it has something to
write" in the decision), and those two corrections have had no reader.
