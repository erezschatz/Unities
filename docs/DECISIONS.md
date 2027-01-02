# Decisions

Dated, append-only. A decision is reversed only by a new entry naming the one it supersedes.
Written in the task file of the work that made it (`## Decisions`); compiled here after each merge.

<!-- Compiled from tasks/ by scripts/compile-record.mjs. Do not edit below this line by hand. -->

## D1 · 2026-11-19 · Strict: the commit is the scene

**Decision** — This repository runs the strict staging: a `git commit` made through
Claude Code and the end of an agent turn refuse an incomplete scene. A commit from a
shell is not checked (D5); the one made there is a release (D8).
**Rejected** — Adapted (the pull request is the scene).
**Why** — One developer, every commit but a release made through the agent, no
pull-request policy and no CI. Strict is the ideal where commits are already complete units, and they are here.

Source: [tasks/adopt-unities.md](../tasks/adopt-unities.md)

## D2 · 2026-11-19 · No copy of the runbook in docs/

**Decision** — This repository plants no `docs/UNITIES.md`. The adoption carried out the
master, `skills/unities-project/UNITIES.md`, in place.
**Rejected** — Planting a byte-identical copy like any other deployment.
**Why** — A second copy of the master in the repository that holds the master is a second
account of the procedure, which would drift exactly the way deployments are forbidden to.

Source: [tasks/adopt-unities.md](../tasks/adopt-unities.md)

## D3 · 2026-11-19 · A source change requires a task record, and only that, until the scripts are files

**Decision** — Source is `skills/` and `.claude-plugin/`. `REQUIRED` is `["task"]`. The
test role is `tests/`, which does not exist yet; the doc role is the usual
`docs/`, `README.md`, `CLAUDE.md`. Nothing is retired (`RULES.retired` matches nothing).
**Rejected** — `["test", "doc", "task"]`, the runbook's default; `["doc", "task"]`.
**Why** — The runbook is at once the source, the tests (Appendix J) and much of the
documentation. A test change cannot be a separate file until the scripts are files, and
a doc requirement would force a README or spec edit with every runbook change (the 0.5.4
commit, correct as it was, touched no doc). The `CLAUDE.md` paragraph asks for the tests
and the doc line by rule instead. `tasks/the-scripts-as-files.md` brings `test` and `doc`
back by a decision that supersedes this one.

Source: [tasks/adopt-unities.md](../tasks/adopt-unities.md)

## D4 · 2026-11-19 · Four Appendix J tests are skipped here, not deleted

**Decision** — The three tests of retired files and "the compiled record does not count
as the doc change" carry a `skip` with the reason. The per-repo paths are
`skills/x/SKILL.md` for source and `tests/x.test.mjs` for test.
**Rejected** — Deleting them, as the runbook says a new project does with the retired
tests; leaving them failing.
**Why** — They test rules this repository's `RULES` and `REQUIRED` switch off (nothing
retired; doc not required). A skip keeps their text, so they return unchanged with the
roles.

Source: [tasks/adopt-unities.md](../tasks/adopt-unities.md)

## D5 · 2026-11-19 · Bindings left out: git hook, Codex, CI gate, developer's guide, package.json

**Decision** — Installed: the Claude Code `Stop` and `PreToolUse` bindings. Not installed:
the git pre-commit binding (4.3), the Codex binding (4.10), the CI gate (4.7), the
developer's guide (4.8), a `package.json` for the compilers.
**Rejected** — Installing each.
**Why** — Erez said every commit goes through Claude Code, except a release, which he
commits from his shell (D8), and that no one works here with Codex; add the git hook the day a commit comes from a shell or a second agent, and 4.10
with it. There is no CI to put a gate in. The developer's guide would repeat
`tasks/README.md` and `CLAUDE.md` for one developer. A `package.json` would make the
plugin look like an npm package only to name two scripts, which are called as
`node scripts/….mjs` instead. `tasks/verify-the-codex-binding.md` stays open; it is to be
run in another repository.

Source: [tasks/adopt-unities.md](../tasks/adopt-unities.md)

## D6 · 2026-11-19 · No phases and no final run

**Decision** — The plan has no phases and no final-run task.
**Rejected** — A phase 1 closed by a final run, as the skill prescribes for a new project.
**Why** — A plugin repository has no app that a user runs for a period; the plugin is
verified by being run in other repositories, which each open task names in its own
acceptance. A final run here would be ceremony.

Source: [tasks/adopt-unities.md](../tasks/adopt-unities.md)

## D7 · 2026-11-19 · The order of the open tasks

**Decision** — The task files keep their names. The open tasks are worked in this order:
`the-scripts-as-files`, `new-records-are-found-by-heading-text`,
`the-gate-does-not-require-a-record`, `a-marketplace-file`, `verify-the-codex-binding`,
`run-the-gate-under-cmd-exe`.
**Rejected** — Renaming them with numbers so the file-name order is the working order.
**Why** — Their `## Context` sections cite one another by path, and Context is not
edited. Scripts as files comes first because both gate fixes are then made once, in
files, with tests that run here.

Source: [tasks/adopt-unities.md](../tasks/adopt-unities.md)

## D8 · 2026-11-19 · The changelog starts at the adoption

**Decision** — The release boundary is a local tag `v0.5.5` on `db7a6d4`, the last commit
before the adoption. A release touches `CHANGELOG.md` and `.claude-plugin/plugin.json`.
Erez runs the compiler and commits the release from his shell, which nothing here
checks (D5). A release committed through Claude Code is refused by the `PreToolUse`
binding as a hand edit of `CHANGELOG.md`, and that stays so. `RELEASE_FILES` takes
effect only under `--pr`, which nothing here runs; it is set for the day a CI gate is.
**Rejected** — Compiling the records of 0.5.2–0.5.5 into the first changelog; no tag,
leaving the compiler to start from the first commit; `--no-verify`, the runbook's strict
release path, which bypasses no hook here because there is no git hook; exempting
releases from the `--staged` check, which is a change to the master.
**Why** — The skill says the compiled changelog starts at the migration. Without a tag
the compiler and the gate both fall back to the root commit. The tag is not pushed; Erez
pushes.

Source: [tasks/adopt-unities.md](../tasks/adopt-unities.md)

## D9 · 2026-11-19 · Versions move with the work (recorded 2026-11-19)

**Decision** — A change to the procedure bumps the runbook's first line and
`.claude-plugin/plugin.json` in the commit that makes it (0.5.4, 0.5.5 did).
**Rejected** — Bumping only at a separate release step.
**Why** — A deployed runbook is compared with the master by its first line; a change
that is installed without a new version is invisible to the re-run. Recorded at the
adoption; the practice predates it.

Source: [tasks/adopt-unities.md](../tasks/adopt-unities.md)

## D10 · 2026-11-19 · The scripts live as listings in the runbook, for now (recorded 2026-11-19)

**Decision** — The gate, its tests and the compilers are code blocks in the runbook's
appendices, copied into each repository by the agent carrying out the runbook.
**Rejected** — Shipping them as files (proposed, agreed in principle).
**Why** — How the plugin was first written. A newcomer will ask; the answer is
`tasks/the-scripts-as-files.md`, first in the order above.

Source: [tasks/adopt-unities.md](../tasks/adopt-unities.md)

## D11 · 2026-11-19 · What Part II said and the runbook did not goes into the runbook

**Decision** — Part II is cut whole. What it said that the runbook and the skill did not
is carried into the runbook as a new section, 4.11.
**Rejected** — Keeping a shortened Part II in the essay; dropping the remainder.
**Why** — Part I names no tools, and everything left over is about git and Claude Code.
The runbook is where the staging is described, so a second place for it in the essay
would be a second account. The essay now points to the runbook in one sentence.

Source: [tasks/essay-part-two-and-licences.md](../tasks/essay-part-two-and-licences.md)

## D12 · 2026-11-19 · The carried statements about Claude Code are not re-verified

**Decision** — Three statements are carried as they stood on 14 October 2026, and 4.11
says so: that `onFailure: "block"` has no effect on `Stop` hooks, that cloud sessions do
not read a machine's user settings, and that an agent-type `Stop` hook is experimental.
**Rejected** — Dropping them; presenting them as current.
**Why** — The request was that nothing be lost. They are cautions, not steps; nothing in
the procedure acts on them.

Source: [tasks/essay-part-two-and-licences.md](../tasks/essay-part-two-and-licences.md)

## D13 · 2026-11-19 · The plugin is MIT, the essay and the README are CC BY-SA

**Decision** — "The prose" is the essay and the README. The skill and the runbook stay
under MIT with the scripts.
**Rejected** — Putting the runbook and the skill under CC BY-SA as well.
**Why** — The runbook is what an agent carries out, and its templates (the standing
paragraph, `tasks/README.md`, the reader's brief) are copied into every adopting
repository and adapted there. Share-alike on those would attach to files in other
people's repositories. Erez may reverse this; it is two sentences in the README.

Source: [tasks/essay-part-two-and-licences.md](../tasks/essay-part-two-and-licences.md)

## D14 · 2026-11-19 · The licence text of CC BY-SA is linked, not included

**Decision** — The essay and the README link to the licence's page.
**Rejected** — A copy of the legal code in the repository.
**Why** — The licence's site could not be reached from where this was written, and a
retyped legal text is worse than a link.

Source: [tasks/essay-part-two-and-licences.md](../tasks/essay-part-two-and-licences.md)

## D15 · 2026-11-19 · The script finds the fork point, not the caller

**Decision** — `--pr <target>` computes `git merge-base <target> HEAD` itself and measures
the scene from there.
**Rejected** — Leaving it to the caller, as 4.7 did (`--pr $(git merge-base <target> HEAD)`).
**Why** — The caller got it wrong in practice and nothing said so: the check ran and
gave a wrong answer. `--branch` already finds the merge base itself. A caller that still
passes the fork point gets the same result, so nothing that follows the old 4.7 breaks.

Source: [tasks/pr-measures-from-the-fork-point.md](../tasks/pr-measures-from-the-fork-point.md)

## D16 · 2026-11-19 · Adoption is judged on the target's tip

**Decision** — Whether the record is required is decided by whether the target, as it is
now, carries `check-unit.mjs`.
**Rejected** — Deciding it at the fork point.
**Why** — What matters is the branch being merged into. The script judges adoption on
whatever name it is handed. A caller that passes the target, as 4.7 now says, has a
branch cut before the target adopted the Unities checked. A caller that still passes the
fork point is still judged there, and such a branch is still skipped.

Source: [tasks/pr-measures-from-the-fork-point.md](../tasks/pr-measures-from-the-fork-point.md)

## D17 · 2026-11-19 · A target git does not know is an error

**Decision** — `--pr <name>` exits 2 when `<name>` is not a commit in the checkout.
**Rejected** — Treating it as a target that has not adopted yet, which is what happened:
the check printed one line and exited 0.
**Why** — A typo in the caller, or a target branch that was never fetched, passed every
pull request unchecked. Only a target that exists and has no `check-unit.mjs` has not
adopted. A caller that passed for this reason now fails until its checkout fetches the
target.

Source: [tasks/pr-measures-from-the-fork-point.md](../tasks/pr-measures-from-the-fork-point.md)

## D18 · 2026-11-19 · No fork point is an error

**Decision** — When git finds no merge base between the target and `HEAD`, the script
exits 2 and says the checkout lacks the history.
**Rejected** — Falling back to the difference from the target's tip; letting the git
call throw.
**Why** — The fallback is the bug this task removes. A stack trace does not tell the
person reading a CI log that the clone is shallow.

Source: [tasks/pr-measures-from-the-fork-point.md](../tasks/pr-measures-from-the-fork-point.md)

## D19 · 2026-11-19 · The essay keeps its October wording

**Decision** — `docs/the-unities.md` is left as written on 14 October 2026, including
its `--pr <base>` row.
**Rejected** — Updating the essay's Part II with each change to the script.
**Why** — Part II describes the staging as it stood then, and the README says the
runbook is the current one. Keeping two descriptions of the script in step is a second
account of it.

Source: [tasks/pr-measures-from-the-fork-point.md](../tasks/pr-measures-from-the-fork-point.md)

## D20 · 2026-11-19 · The essay has no description of the script to keep

**Decision** — D19 is superseded. The essay holds no description of the script: its
Part II, which carried the `--pr <base>` row D19 kept, was cut whole (D11), and what it
said lives in the runbook's 4.11.
**Rejected** — Leaving D19 standing.
**Why** — The fresh-session test of this adoption read D19 against D11 as a
contradiction. D19's reason (one account of the script, the runbook's) still holds and
D11 carried it further; only its object is gone.
Supersedes: D19

Source: [tasks/adopt-unities.md](../tasks/adopt-unities.md)

## D21 · 2026-11-19 · The scripts are files in the skill folder, side by side

**Decision** — The four scripts and `manifest.json` live in `skills/unities-project/files/`,
flat, next to the runbook that plants them. They are planted at the paths they always
had (`.claude/hooks/`, `scripts/`). Appendices A, F, J and K now describe the files and
point to them; the bindings (B, C, I, L) stay listings.
**Rejected** — Mirroring the planted layout inside the plugin (`files/.claude/hooks/…`),
which puts dot-folders in the plugin and hides the tests from `node --test`; keeping the
listings in the runbook beside the files, which is two accounts of each script.
**Why** — The plugin ships the skill folder, so the files travel with the runbook at the
same version. Flat, the tests find the compilers beside them in the plugin and in
`../../scripts/` once planted.
Supersedes: D10

Source: [tasks/the-scripts-as-files.md](../tasks/the-scripts-as-files.md)

## D22 · 2026-11-19 · One configuration file, JSON, beside the gate

**Decision** — The per-repo values are `.claude/hooks/unities.json`: `scene`, `rules` (one
regular expression per role, as a string), `required`, `base`, `releaseFiles`, and the
optional `changelog.recorded` and `run`. The gate reads it from the repository it runs
in and stops, naming the file, when it is missing, is not JSON or lacks a key.
`compile-record.mjs` has no per-repo values; its paths are the ones the gate already
fixes.
**Rejected** — A JavaScript configuration module (per-repo code again); globs instead of
regular expressions (a second syntax, and the old `RULES` are regular expressions, so
converting a repository is a copy); a file at the repository's root; making the record
compiler's paths configurable.
**Why** — JSON needs nothing to read in Node, Deno or Bun, and holds values, not
behaviour, so a script that reads it can be the same file everywhere. Beside the gate,
because the gate is what `adopted()` looks for and what reads it.

Source: [tasks/the-scripts-as-files.md](../tasks/the-scripts-as-files.md)

## D23 · 2026-11-19 · A manifest of hashes, checked when a scene touches a planted file

**Decision** — `manifest.json` holds the sha256 of each shipped script, under its planted
path, and the plugin's version; it is planted as `.claude/hooks/unities.manifest.json`.
When a scene touches a planted script or the manifest, the gate refuses it if any planted
script differs from its hash or is missing. Line endings are left out of the hash.
**Rejected** — Checking on every run, which would refuse a clean tree in strict and leave
revert no way out; comparing with the plugin's own folder, which is not there in CI or on
another machine; comparing versions only, which misses an edit; refusing a scene that
edits a script and the manifest together, which is exactly what an upgrade is.
**Why** — The gate can check presence, not truth. A copy edited with its manifest passes,
but the edit is then deliberate and in the diff, and a fix carried quietly in one
repository (the case in this task's context) no longer happens by accident.

Source: [tasks/the-scripts-as-files.md](../tasks/the-scripts-as-files.md)

## D24 · 2026-11-19 · The tests carry their own configuration

**Decision** — `check-unit.test.mjs` writes a fixed configuration (`FIXTURE`) into each
throwaway repository, so the file has nothing per-repo and the four tests skipped here
run again. One test, that `manifest.json` holds every shipped file's hash, runs only in
the plugin and is skipped in a planted copy.
**Rejected** — Tests that read the host repository's configuration, as the listing's
per-repo paths did; keeping the skips.
**Why** — The tests pin what the script does. Which roles a repository has is its
configuration's business, and a test of it would differ in every repository.
Supersedes: D4

Source: [tasks/the-scripts-as-files.md](../tasks/the-scripts-as-files.md)

## D25 · 2026-11-19 · The changelog's closing line and the compilers' invocation are configuration

**Decision** — `compile-changelog.mjs` reads `changelog.recorded` (default
``Recorded in `{hash}`.``). The gate invokes the compilers with `run` (default `node`).
Any other change to an entry's shape is a change to the plugin.
**Rejected** — Leaving `formatEntry` per-repo, as the listing did; telling Deno and Bun
repositories to edit the gate's two `node` calls, as Appendix H did.
**Why** — Both were edits to a planted copy, which the manifest now refuses. They are the
only per-repo variations the runbook named for these scripts.

Source: [tasks/the-scripts-as-files.md](../tasks/the-scripts-as-files.md)

## D26 · 2026-11-19 · In this repository the scripts are source and the runbook is a doc

**Decision** — Source is the scripts in `skills/unities-project/files/` other than the
tests; test is the tests there; doc adds every `.md` under `skills/`. `required` is
`["test", "doc", "task"]`. `.claude-plugin/plugin.json` and `manifest.json` are in no
role.
**Rejected** — Keeping D3 (task only); the runbook as source with tests required, which
asks for a test with every change of wording; teaching the gate per-role requirements
("a doc change needs a task"), a change to the master nobody asked for.
**Why** — D3 said test and doc would come back once the scripts were files. They are. The
cost is that a change to the runbook alone is no longer held to a record by the gate,
only by `CLAUDE.md`, as a doc change is in any repository.
Supersedes: D3

Source: [tasks/the-scripts-as-files.md](../tasks/the-scripts-as-files.md)

## D27 · 2026-11-19 · 0.6.0, and a conversion for repositories cut from listings

**Decision** — The version is 0.6.0. Runbook 5.5 converts a repository adopted earlier:
its per-repo values go into the configuration; any other difference between its copies
and the listings it was cut from is listed and decided one by one, brought to the plugin
as a task or dropped; then the files are copied, and the old and new gates are run on the
same scenes.
**Rejected** — 0.5.6; carrying a local change into the new copy, which breaks the byte
identity; dropping local changes silently.
**Why** — Every adopted repository has to be re-run and changes files it had owned. One
team repository is known to carry such a local change
(`tasks/new-records-are-found-by-heading-text.md`).

Source: [tasks/the-scripts-as-files.md](../tasks/the-scripts-as-files.md)

## D28 · 2026-11-19 · In the plugin's repository the gate also compares masters with copies

**Decision** — An optional `plugin` key in the configuration names the folder of the
master files. Where it is set, a scene that touches a master, a planted copy or the
manifest is refused unless every planted copy and the manifest equal the masters. This
repository sets it; no planted repository does.
**Rejected** — Leaving it to `CLAUDE.md`; a test in the plugin's suite, which runs when
asked and not at the commit; making the plugin a special case in the code by path.
**Why** — The cold reader changed a master here without copying it, and the gate passed:
the drift this task exists to end, in the one repository that ships the gate.

Source: [tasks/the-scripts-as-files.md](../tasks/the-scripts-as-files.md)

## D29 · 2026-11-19 · A missing configuration is refused like an incomplete scene

**Decision** — The gate reads its configuration after the `PreToolUse` filter, so a
command that is not a commit passes. Missing or broken, it refuses a commit, the gate at
the pull request and a first `Stop`, naming the file, and lets a second `Stop` end with
a message.
**Rejected** — Refusing every hook call, including the second `Stop`, which traps the
agent; defaults for a missing configuration, which would run the gate on roles nobody
chose.
**Why** — It is an incomplete adoption, and the gate already knows how to treat an
incomplete thing without trapping anyone.

Source: [tasks/the-scripts-as-files.md](../tasks/the-scripts-as-files.md)

## D30 · 2026-11-19 · The runbook and the skill are source, held to a doc and a task change

**Decision** — In this repository a seventh role, `procedure`, holds
`skills/unities-project/UNITIES.md` and `SKILL.md`. `required` is
`{"source": ["test", "doc", "task"], "procedure": ["doc", "task"]}`. Doc is `docs/`,
`README.md` and `CLAUDE.md`.
**Rejected** — D26's arrangement, the runbook a doc and not held to a record; the runbook
as plain source, which asks for a test with every change of wording; source with
`["doc", "task"]` for everything, which lets a script change through without a test.
**Why** — The runbook is what every adoption runs; a change to it is a change of
behaviour in every repository that re-runs it, and the gate should hold it to a record
as it does code. A wording change has no test to carry.
Supersedes: D26

Source: [tasks/the-runbook-is-source.md](../tasks/the-runbook-is-source.md)

## D31 · 2026-11-19 · `required` may map roles to lists, in the plugin, for every repository

**Decision** — The gate accepts `required` either as a list (for source, as before) or as
a map from role to list, and `rules` may hold roles beyond the six, for `required` to
name. A configuration whose `required` names a role `rules` lacks stops the gate. The
version is 0.6.1.
**Rejected** — A special case for this repository; a fixed `procedure` role in the gate,
which names something only this repository has.
**Why** — The finding that made it necessary is this repository's, but the shape (some
files held to less than source) is general, and a list stays valid, so no repository's
configuration changes.

Source: [tasks/the-runbook-is-source.md](../tasks/the-runbook-is-source.md)

## D32 · 2026-11-19 · A map without `source` stops the gate

**Decision** — When `required` is a map it must hold `source`, and in either form
`source` must name at least one role; otherwise the gate stops, naming the
configuration.
**Rejected** — Allowing it, with source then held to nothing; defaulting `source` to the
six-role default.
**Why** — A configuration that holds a source change to nothing is a mistake, not a
staging; and a default would put roles into a repository that nobody chose.

Source: [tasks/the-runbook-is-source.md](../tasks/the-runbook-is-source.md)

## D33 · 2026-11-19 · Written fresh: a section is new when its heading's line was added

**Decision** — The gate takes, from the scene's diff with no context lines (`-U0`), the
numbers of the lines it adds in the scene's version of the file, and counts a
`## What was done` or `## Review` section as the scene's when the line its heading
stands on is one of them. An untracked file is new throughout. A `+++` line is a header
only before the first hunk; after it, it is an added line that begins with `++`.
**Rejected** — Bringing in the team repository's fix, which has not been seen here;
matching the section's whole text, which still confuses two identical sections;
counting a section as the scene's when any line in it was added, which would charge the
scene with an old record it only appended a line to.
**Why** — The heading's own line is what a scene writes when it writes a section, and
its number tells two sections with one heading apart. When the team repository is
re-run (runbook 5.5), its local fix is a local change to be listed; this one replaces
it, and that repository's decision says so.

Source: [tasks/new-records-are-found-by-heading-text.md](../tasks/new-records-are-found-by-heading-text.md)

## D34 · 2026-11-19 · Sections are compared with the base's, not found in the diff

**Decision** — A section is the scene's when the base has no section identical to it,
wherever it stands; of the sections left over, a base section is paired with the scene's
section under the same heading that shares the most lines with it, as an edit, and what
stays unpaired is new. The base is the file at the scene's base plus the task files that
left the scene, so a renamed file keeps its past. Line endings are normalised, and only
`\n` starts a line.
**Rejected** — The line numbers of D33: git chooses which of two identical lines it
reports as added, and charged a new record to an old one; asking git for rename
detection, which a work-tree rename and `diff.renames=false` do not give.
**Why** — The cold reader showed D33 judging the wrong record when a new one is inserted
above an older one, a regression on 0.6.1. Comparing the sections themselves needs no
diff at all, so git's configuration cannot change it.
Supersedes: D33

Source: [tasks/new-records-are-found-by-heading-text.md](../tasks/new-records-are-found-by-heading-text.md)

## D35 · 2026-11-19 · Two findings outside this scene become tasks

**Decision** — The reader's findings on the release check and compiler under unusual git
configuration, and on acceptance boxes judged across the whole file, are
`tasks/diffs-are-read-under-any-git-config.md` and
`tasks/acceptance-boxes-are-judged-where-the-scene-wrote.md`, worked after the six of D7.
**Rejected** — Fixing them in this scene.
**Why** — Both predate this change and lie outside its diff; each needs its own record,
and the second a decision on whether a widened rule should reach old boxes.

Source: [tasks/new-records-are-found-by-heading-text.md](../tasks/new-records-are-found-by-heading-text.md)

## D36 · 2026-11-19 · A section is the scene's unless the base held it, word for word

**Decision** — A `## What was done` or `## Review` section is judged when no task file at
the scene's base holds an identical section (line endings aside). A section that only
moved, by reordering, rename, split or copy, is the base's. One the scene edited is the
scene's and is judged whole, so editing an older record that names no reader is refused
until it does. This reverses the first round's box "an older record the scene only
appended a line to → not judged".
**Rejected** — D34's pairing of left-over sections by heading and shared lines, which a
deleted record, a long new one or a deleted task file made stand for a new section; any
other heuristic that lets one section stand for another.
**Why** — The second reading broke the pairing four ways, and each repair moves the
failure. Identity needs no guess. The cost falls on editing a merged record, which the
form already forbids: such a record then names its reader, or is left as it was.
Supersedes: D34

Source: [tasks/new-records-are-found-by-heading-text.md](../tasks/new-records-are-found-by-heading-text.md)

## D37 · 2026-11-19 · The conversion is worked first

**Decision** — This task is worked ahead of the open tasks ordered by D7 and D35.
**Rejected** — Taking it after them.
**Why** — Erez runs it next, from Sunday 2026-11-22, when the team repository is at hand. Until the repositories are converted, each fix
to the gate reaches them by retyping, which is what 0.6.0 was made to end, and the only
proof that the conversion works is the plugin's own repository.

Source: [tasks/convert-the-adopted-repositories.md](../tasks/convert-the-adopted-repositories.md)

## D38 · 2026-11-19 · The form is four statements quoted from the essay

**Decision** — The form is the principle and one statement for each unity, in the
essay's words: "the work, its record and its location are the same thing at the same
time"; "Everything the work consists of lives in the repository as files"; "The record
of the work and the work itself happen in the same moment", with its corollary that a
change without its record is a scene that did not happen; "there is one record, and
anything else is derived from it, never kept in parallel", and "the check belongs in the
same gesture as the writing". The rest of the essay explains them and shows them in
practice. A staging says how much of the form a repository holds to and is not part of
it. Everything else the plugin ships is tooling. Erez chose the essay's statement over
the runbook's, and then these four statements when the first reading showed that "the
essay" was not precise enough.
**Rejected** — The runbook's §0 as the form, which names tooling and so would move with
it; the essay and §0 together, two texts to keep in step; the essay as a whole, which
names git, commits, pull requests and the gate as its examples; the same four statements
without the check, leaving the cold reading to the tooling.
**Why** — What is held still has to be sentences that no change to a script can reach.
These name the repository and nothing else. That a check happens in the same gesture is
in the form; who reads, and the `Reviewed by:` line, are how the tooling does it.

Source: [tasks/the-form-has-its-own-version.md](../tasks/the-form-has-its-own-version.md)

## D39 · 2026-11-19 · The form is 1.0 as it stands today

**Decision** — The form is at version 1.0, dated 2026-11-19, first numbered in plugin
0.6.3. The plugin keeps its own number and its 0.6 line. Erez chose this.
**Rejected** — 1.0 dated to the essay (14 October 2026), which would claim the essay
stood still since, when it was edited in three commits on 2026-11-19; a number below 1.0
until the team has worked with it.
**Why** — The team is learning it now, and what they learn should be something that has
a number and stays.

Source: [tasks/the-form-has-its-own-version.md](../tasks/the-form-has-its-own-version.md)

## D40 · 2026-11-19 · What changes the form, and where it is written

**Decision** — A change to the form is a change to one of the four statements. It is
made only by a decision that names the new form version, in a task Erez opened for it.
The form is read, with its version, in the runbook's §0; the README states the version
and points there, and `docs/SPEC.md` holds the rule. §0 names the essay the statements
are quoted from by its public URL. Beside the form's version stands the plugin version
it arrived in. The essay is not touched in this scene.
**Rejected** — Writing the version into the essay here, which is Erez's and is changed
only when he asks; pointing §0 at the essay alone, or at it by a path in the plugin's
repository, neither of which a repository that adopted the Unities can open; a version file of its own, a third place to read; a date alone
beside the version, which cannot tell two plugin versions of one day apart; letting any
scene that finds the form wanting change it.
**Why** — §0 is what travels to every repository with the runbook, so the form can be
read where the work is done. The plugin version beside it answers "did the form change
in this version?" from the file alone. Whether the essay carries the number too is
Erez's to say.

Source: [tasks/the-form-has-its-own-version.md](../tasks/the-form-has-its-own-version.md)

## D41 · 2026-11-19 · A finding that would grow the gate waits for what happened

**Decision** — A reader's finding whose answer would make the gate refuse something it
lets through, or handle a case it does not handle, is admitted when the case happened
in a repository, or when it breaks something a task file's promise or acceptance, or a
test, already says. Otherwise it is not admitted and the gate is unchanged. Every other
finding (about the record, the docs, a fault in what the scene itself wrote) is answered
in the scene as before.
**Rejected** — Building every finding, which is how one question took three decisions
in a day (D33, D34, D36); admitting by how likely a case seems, which is the reader's
guess again; applying the rule to all findings, which would let a false record stand.
**Why** — A reader asked what is wrong always finds something, so only what happened
can end the list. A regression is admitted by the second clause: the test it breaks is
the promise.

Source: [tasks/a-check-is-admitted-from-what-happened.md](../tasks/a-check-is-admitted-from-what-happened.md)

## D42 · 2026-11-19 · Erez rules, and until he does a finding is not admitted

**Decision** — The agent writes the finding into the task file, tells Erez what it would
rule, and Erez rules. Until he admits it, it is not admitted. Erez chose to rule
himself.
**Rejected** — The agent ruling and Erez reversing by a superseding decision; holding
the scene uncommitted until he rules, which leaves a change unrecorded when he is away.
**Why** — The cost of a check is paid by everyone the gate runs for, and he is the one
who knows what happened in their repositories. A default keeps the scene whole in one
sitting.

Source: [tasks/a-check-is-admitted-from-what-happened.md](../tasks/a-check-is-admitted-from-what-happened.md)

## D43 · 2026-11-19 · A finding not admitted is a review item and a decision, not a new file

**Decision** — It stays in the task file where it was found: a review item whose *Done
when* reads `<case> → the gate is unchanged`, and a decision titled
`Not admitted: <the case>` with the reason. The compiled `docs/DECISIONS.md` is then the
list of what is known and not built. Runbook 4.11 says, once, that its list of limits
is not that list and where that list is. It gets no line per finding.
**Rejected** — A line in runbook 4.11 for each such finding, as this task's context
proposed: every line would be a change to the procedure and a new plugin version, the
churn this task is against; a `docs/LIMITS.md`, a shared file many scenes would write; a
task file per finding, as D35 did, which puts a step into the plan before anyone has
ruled that the case is to be built.
**Why** — The task file is the record and decisions are already compiled, so nothing
new is needed. 4.11 is for the person adopting.

Source: [tasks/a-check-is-admitted-from-what-happened.md](../tasks/a-check-is-admitted-from-what-happened.md)

## D44 · 2026-11-19 · The rule is this repository's, and the reader's brief does not change

**Decision** — The rule is written in this repository's `CLAUDE.md`, with a paragraph in
`docs/SPEC.md`. `docs/reviewer.md` and the runbook's Appendix G are unchanged.
**Rejected** — Putting the rule into the runbook for every repository; telling the
reader to hold back constructed cases.
**Why** — The gate is changed only here, so only here can a finding grow it; in any
other repository the reader's findings are about that repository's own work. A reader
that filters is a reader that decides, and the ruling is Erez's.

Source: [tasks/a-check-is-admitted-from-what-happened.md](../tasks/a-check-is-admitted-from-what-happened.md)

## D45 · 2026-11-20 · Not admitted: the release check and the compiler under unusual git configuration

**Decision** — Not built. The gate and `compile-changelog.mjs` keep reading git's output
as git prints it by default. Erez ruled: it is handled when it comes to be an issue.
This task stays open and is not worked until then.
**Rejected** — Building it now, on the reader's constructed configurations.
**Why** — None of the four configurations has met the gate in a repository (D41). The
one to watch is `core.autocrlf=true`, the default of Git for Windows, wherever the gate
runs outside WSL.

Source: [tasks/diffs-are-read-under-any-git-config.md](../tasks/diffs-are-read-under-any-git-config.md)

## D46 · 2026-11-20 · The marketplace is named erezschatz

**Decision** — The marketplace's `name` is `erezschatz`, so the plugin is installed as
`unities@erezschatz`. Erez chose it.
**Rejected** — `unities`, which gives `unities@unities` and says nothing;
`unities-plugins`, which promises a collection where there is one plugin.
**Why** — The name is what is typed after the `@`. A user holds one marketplace per
name, and the owner's handle is the one least likely to meet another. A second plugin
of his can be listed under it without a rename, which would cost everyone a reinstall.

Source: [tasks/a-marketplace-file.md](../tasks/a-marketplace-file.md)

## D47 · 2026-11-20 · The plugin stays at the repository's root, and the entry says only where

**Decision** — The marketplace file sits beside `plugin.json`, with one entry, `unities`,
whose `source` is `"./"`. The entry has no `version` and no `description`. The file's
own `description` is "Plugins by Erez Schatz." and its `owner` is his name and GitHub
address.
**Rejected** — Moving the plugin into a subdirectory, as the documentation's examples
do; a description or version on the entry, a second place for what `plugin.json` says;
a marketplace description that describes the plugin, the same second place; no
marketplace description, which `claude plugin validate` warns about.
**Why** — For a relative-path entry Claude Code reads `plugin.json` before the install,
so the entry needs nothing more. The repository is the plugin; a subdirectory would move
every path the runbook, the configuration and the decisions name.

Source: [tasks/a-marketplace-file.md](../tasks/a-marketplace-file.md)

## D48 · 2026-11-20 · No new version

**Decision** — The plugin stays 0.6.4.
**Rejected** — 0.6.5.
**Why** — A version is a change to the procedure (D9). Nothing an adoption runs
changed; how the plugin is fetched did.

Source: [tasks/a-marketplace-file.md](../tasks/a-marketplace-file.md)

## D49 · 2026-11-22 · One function in each script, and every file is read through it

**Decision** — Each of the three scripts has one function that drops a leading
byte-order mark and turns CRLF into LF, and reads every file through it: task files,
the compiled files, `CHANGELOG.md`, and what `git show` returns for the scene and for
its base. The changelog compiler does the same to each added line it takes from
`git log -p`. This is the team repository's fix of 2026-11-17, taken from the patch
against the 0.6.4 masters that its session wrote out on 2026-11-22 and Erez brought
here. Its tests were not in the patch; the tests here were written for this change.
**Rejected** — Normalising only where a pattern was seen to fail; a `.gitattributes`
rule in every repository instead, which fixes line endings and not the byte-order mark,
and which a planted script cannot check.
**Why** — It happened: on a Windows checkout a line such as `- [ ] box` ends in a
carriage return, and none of the gate's patterns that end in `(.+)$` match it, so
acceptance boxes and review items went unread.

Source: [tasks/the-compilers-read-crlf-and-a-bom.md](../tasks/the-compilers-read-crlf-and-a-bom.md)

## D50 · 2026-11-22 · The configuration and the manifest are read the same way

**Decision** — Beyond that patch, the gate's configuration is read through the same
function in all three scripts, and so is the manifest, since the gate reads it as it
reads any file of the scene.
**Rejected** — Leaving `JSON.parse` on the raw bytes, as the patch did.
**Why** — `JSON.parse` refuses a byte-order mark. The same editor that puts one on a
task file puts one on `unities.json`, and the gate would then stop on a configuration
that is fine. This case was not met in that repository; it is included because every
read going through one function is the fix's own shape, and leaving one read out is the
exception that would need explaining.

Source: [tasks/the-compilers-read-crlf-and-a-bom.md](../tasks/the-compilers-read-crlf-and-a-bom.md)

## D51 · 2026-11-22 · What follows from it, accepted

**Decision** — Three consequences stand. A planted script that differs from the master
only by a byte-order mark passes the manifest check, as one that differs only by CRLF
already did (D23). `compile-record.mjs --check` takes a compiled file checked out with
CRLF as up to date. `compile-changelog.mjs` writes `CHANGELOG.md` back with LF.
**Rejected** — Keeping the byte-order mark in the hash; writing files back in the line
endings they were read in.
**Why** — None of these is content. What git checks out or commits for line endings is
the repository's own setting, and the scripts no longer depend on it.

Source: [tasks/the-compilers-read-crlf-and-a-bom.md](../tasks/the-compilers-read-crlf-and-a-bom.md)

## D52 · 2026-11-22 · "plan": false in the configuration, read by the gate and the record compiler

**Decision** — A repository that keeps no compiled plan sets `"plan": false` in
`.claude/hooks/unities.json`. `compile-record.mjs` reads the configuration for it and
then writes and checks `docs/DECISIONS.md` alone; the gate leaves `docs/PLAN.md` out of
the compiled files. Absent or `true`, nothing changes. A value that is neither stops the
gate and the compiler, each naming the configuration; so does a configuration the
compiler cannot parse, and it exits 3, which until now meant only an invalid record. This reverses one sentence of D22, that
`compile-record.mjs` has no per-repo values; the rest of D22 stands.
**Rejected** — A `--no-plan` flag, which the gate and every caller would each have to
pass; taking a missing `docs/PLAN.md` to mean no plan, which lets a deleted plan stop
being asked for; a nested key such as `record.plan`, for one value; a new exit code for
the compiler, which the gate would have to learn.
**Why** — The team repository switched its plan off by editing its copy, which 0.6.0
ended. The configuration is where a repository's own values now live, and both scripts
must agree, so both read the one key. The two lines of that repository's change that let
the plan's path be empty are taken as they were shown in its patch.

Source: [tasks/the-plan-can-be-switched-off.md](../tasks/the-plan-can-be-switched-off.md)

## D53 · 2026-11-22 · With the plan off, docs/PLAN.md is an ordinary file and plan lines go nowhere

**Decision** — With `"plan": false` a `docs/PLAN.md`, if the repository has one, is a doc
like any other: written by hand, counted as a doc change, never compared with the
compiler. `Milestone:` and `Not in scope:` lines in decisions stay in the decisions and
are compiled into no plan. The runbook says so in one place, the `plan` row of Appendix
A, which also says that what the runbook, the standing paragraph and the gate's messages
say of `docs/PLAN.md` as a compiled file does not apply there. The gate's refusal of an
outcome box no longer points such a repository to a `PLAN.md` milestone, and the
Azure DevOps pipeline of Appendix I stages `docs/PLAN.md` only when it is compiled.
**Rejected** — Refusing a `docs/PLAN.md` where the plan is off; refusing or warning
about plan lines there; a second wording of every passage of the runbook that mentions
the plan.
**Why** — Neither has happened in a repository (D41). The repository that asked for this
wants no plan at all, and what it does with a file of that name is its own business.

Source: [tasks/the-plan-can-be-switched-off.md](../tasks/the-plan-can-be-switched-off.md)

## D54 · 2026-11-22 · 0.6.5, with the line-ending change

**Decision** — This and `tasks/the-compilers-read-crlf-and-a-bom.md` are one scene and
one version, 0.6.5.
**Rejected** — Two versions.
**Why** — One repository waits on both, they touch the same three scripts, and its
conversion is re-run once.

Source: [tasks/the-plan-can-be-switched-off.md](../tasks/the-plan-can-be-switched-off.md)

## D55 · 2026-11-22 · A box is ticked by whoever performed its check, the agent included

**Decision** — The agent ticks a box it checked by reading the code or by a command
whose output it reports, and a review box the reader found to hold. It does not ask a
person to tick those. A box that can only be checked by running the program stays open and is
handed to the person the division of labour names, those boxes alone, each with what to
do and what should be seen.
**Rejected** — Every tick is the person's, as the agent in that repository read its
rule: the person then confirms what they did not check, and the one check that is theirs
is lost among three that are not. The agent ticking every box, including those that need
the running program: it has not seen the program run.
**Why** — A tick says a check was performed. The scene's developer is one person with
the agents that act for them (Appendix D), so the one who performed the check is the one
who can say so. What stays a person's is what 3.2 already keeps for one: saying it works
where it runs.
Not in scope: changing that repository's `AGENTS.md`, D14 or `docs/working-on-a-task.md`; that is a scene in that repository.

Source: [tasks/whoever-checks-a-box-ticks-it.md](../tasks/whoever-checks-a-box-ticks-it.md)

## D56 · 2026-11-22 · The rule is prose in 4.7 and the standing paragraph; the gate and the brief do not change

**Decision** — 4.7 states the rule once, under *Acceptance boxes*. The standing
paragraphs of Appendix E carry it as an instruction to the agent, since that paragraph
is what an agent in a deployment reads. 4.8 tells the guide to say it. The gate, the
reader's brief and the form (1.0) are unchanged.
**Rejected** — A gate check on who ticked: a tick carries no author, and 4.7 already
says who ticks is not part of the form. Having the reader tick: its brief says "Change
nothing", and a reader that edits the file it reads is no longer reading cold.
**Why** — What went wrong was an instruction read wrongly, not a scene the gate let
through. The fix belongs where the instruction is.

Source: [tasks/whoever-checks-a-box-ticks-it.md](../tasks/whoever-checks-a-box-ticks-it.md)

## D57 · 2026-11-22 · 0.6.6

**Decision** — The plugin is 0.6.6: the runbook's first line,
`.claude-plugin/plugin.json` and both manifests.
**Rejected** — Holding the change for the next version that changes a script.
**Why** — A change to the procedure is a version (`CLAUDE.md`, *Code rules*).

Source: [tasks/whoever-checks-a-box-ticks-it.md](../tasks/whoever-checks-a-box-ticks-it.md)

## D58 · 2026-11-22 · Who writes the review section is left as the runbook has it

**Decision** — 4.7 *Review rounds*, Appendix D and `tasks/README.md` go on saying the
review section is written "by whoever reviews", while the brief says whoever asked the
reader writes its findings. Known, and not changed in this scene.
**Rejected** — Rewording the three places here.
**Why** — For a person who reviews, "whoever reviews" is right; only for a read-only
reader does someone else hold the pen, and the brief already says so to that reader.
The wording predates this task and nothing went wrong by it.

Source: [tasks/whoever-checks-a-box-ticks-it.md](../tasks/whoever-checks-a-box-ticks-it.md)

## D59 · 2026-11-22 · A recorded task is done only when no box in its file is open

**Decision** — `compile-record.mjs` counts the open boxes (`- [ ]`) in each task file.
A step with a `## What was done` section reads `done` when the count is zero and
`recorded, N boxes open` otherwise. A step with no record carries no status and no
count, as before. The gate is unchanged by this scene. It refuses nothing for an open
acceptance box; at the pull request it refuses a review item the scene adds while one of
its *Done when* boxes is open, as it did.
**Rejected** — Leaving `done` as it was and saying it only in the standing paragraph,
which 0.6.6 did and which does not show in the plan; having the gate also refuse a
record while an acceptance box is open, which would refuse every scene whose last check can only be made
after it is pushed, as the install from GitHub was; a count on steps with no record,
where every box is open and the number says nothing.
**Why** — It happened in two repositories. The plan is where Erez reads what is
finished, and it said so of tasks that still owed him a check.

Source: [tasks/the-plan-says-when-boxes-are-open.md](../tasks/the-plan-says-when-boxes-are-open.md)

## D60 · 2026-11-22 · Every box in the file counts, not only the acceptance boxes

**Decision** — The count is of every open box in the task file outside a fenced block:
the acceptance boxes and the *Done when* boxes of every review. A box is a line the gate
takes for one, written with `-` or with `*`.
**Rejected** — Counting acceptance boxes only; skipping the boxes of a review item that
became a task of its own.
**Why** — Erez's words were about boxes, not about a kind of box, and an unanswered
review item is owed as much as an unperformed check. An item that moved to its own task
file keeps its open boxes in the file where it was found, since a record is not edited;
that file then reads `recorded` until the other task closes and somebody ticks them.
In this repository that is `tasks/new-records-are-found-by-heading-text.md`, with seven.
A fenced block is skipped because a task file may quote a box, as a template does.

Source: [tasks/the-plan-says-when-boxes-are-open.md](../tasks/the-plan-says-when-boxes-are-open.md)

## D61 · 2026-11-22 · 0.6.7

**Decision** — The version is 0.6.7.
**Rejected** — No new version.
**Why** — A planted script changed, and with it what an adopted repository's compiled
plan says (D9).

Source: [tasks/the-plan-says-when-boxes-are-open.md](../tasks/the-plan-says-when-boxes-are-open.md)

## D62 · 2026-11-22 · Admitted: a change held to a task change must add a record

**Decision** — Erez admitted this on 2026-11-22, in chat: "yes, this has to be
enforced." The gate refuses a scene that changes a file in a role held to a task change
and adds no `## What was done` section to any task file.
**Rejected** — Leaving it as the known limit of runbook 4.11 until a pull request is
seen to pass without a record.
**Why** — It was not shown to have happened in a repository. Erez admitted it on what
the standing paragraph every adopted repository carries already says, that a change to
source also carries a `## What was done` section: the gate let through what the
instructions forbid. That is not one of the two grounds D41 lists; the ruling is his
(D42).

Source: [tasks/the-gate-does-not-require-a-record.md](../tasks/the-gate-does-not-require-a-record.md)

## D63 · 2026-11-22 · Owed by every role held to a task change, in every mode

**Decision** — The record is owed when the scene changes a file in any role whose
`required` list names `task`: source where its list names it, as the default and this
repository's do, and whatever else a repository holds to a task change, as this one
holds the runbook and the skill. A repository whose source list leaves `task` out owes
no record, as it owed no task change. A section counts as added by
the same test the reader's line uses: one the base did not hold word for word. The check
runs in every mode and is refused as every other finding is: at the commit and the end
of the turn in strict, at the pull request in adapted, where `--staged` and `--branch`
say it and let the commit stand. Where no task file changed at all, the older message
"no task change" stands alone.
**Rejected** — Source only, which would leave a procedure held to a task change open to
the same line-anywhere pass; a check in `--pr` alone in adapted with nothing said at the
commit, which is not how the gate treats any other finding there; asking that the record
be in the same task file that was touched.
**Why** — "Held to a task change" already means "must be recorded"; the check makes the
task change mean the record. This task's Context asked for strict at `--staged` and
`--branch` and adapted at `--pr`, and that a scene which only opens a task still passes;
both hold.

Source: [tasks/the-gate-does-not-require-a-record.md](../tasks/the-gate-does-not-require-a-record.md)

## D64 · 2026-11-22 · 0.6.8

**Decision** — The version is 0.6.8.
**Rejected** — Folding it into 0.6.7.
**Why** — 0.6.7 was committed as its own scene, and this changes what the gate refuses
(D9).

Source: [tasks/the-gate-does-not-require-a-record.md](../tasks/the-gate-does-not-require-a-record.md)

## D65 · 2026-11-22 · A scene that undoes a recorded scene owes a record of its own

**Decision** — A commit or pull request that takes a recorded change back out (source,
test and doc restored, the `## What was done` section removed) is refused as "no
record", since it changes a role held to a task change and adds no section. That is
left as it is. The undoing is recorded as any change is: the earlier section stays, and
a new one says what was taken out and why.
**Rejected** — An exemption for a scene that removes a section; saying nothing of it.
**Why** — Found by the reader; it has not happened in a repository. A record is not
edited once merged, so removing one was never the form, and taking a change out is a
change to source like any other. Erez may rule otherwise.

Source: [tasks/the-gate-does-not-require-a-record.md](../tasks/the-gate-does-not-require-a-record.md)

## D66 · 2026-11-23 · No setting keeps the old --tree Stop

**Decision** — The strict staging gets no configuration value that turns its `Stop` into a
report. The procedure itself says that a turn may stop to discuss, and the gate follows
it in every repository.
**Rejected** — The asked-for `"stop": "advise"`, which keeps a repository's old `--tree` mode
alive under a new name.
**Why** — Erez: asks of this kind are attempts to keep what was over what is, and the
plugin is there to replace what was with what is. A repository whose reading differs
needs the procedure clarified, not a switch.

Source: [tasks/a-turn-may-stop-to-discuss.md](../tasks/a-turn-may-stop-to-discuss.md)

## D67 · 2026-11-23 · No door for hand edits to the head; the upgrade replaces it

**Decision** — The head of a compiled file stays closed to ordinary scenes. A stale head
is replaced by the scene that installs a new version, as 4.7 already says.
**Rejected** — The ask for a scene that touches only the head and a task file whose
decision explains it, which keeps the old head and patches it by hand.
**Why** — Erez: the plugin replaces what was with what is; where that leaves an existing
file wrong, the file is replaced.

Source: [tasks/an-upgrade-may-rewrite-the-head.md](../tasks/an-upgrade-may-rewrite-the-head.md)

## D68 · 2026-11-23 · Not admitted: a broken configuration crashes the gate

**Decision** — Not built until Erez rules. The gate keeps its present checks of
`unities.json`.
**Rejected** — Building the refusals on the reader's word.
**Why** — No broken configuration has met the gate in a repository, and until Erez
admits a finding of this kind it is not admitted. The case for admitting it is in
*Context*.

Source: [tasks/a-broken-configuration-is-refused-not-crashed.md](../tasks/a-broken-configuration-is-refused-not-crashed.md)

## D69 · 2026-11-23 · Not admitted: an edited merged record passes as a new one

**Decision** — Not built. The gate keeps counting a section the scene edited as the
scene's, judged whole.
**Rejected** — Refusing an edited merged section, on the reader's constructed case.
**Why** — It has not happened in a repository, and until Erez admits a finding of this
kind it is not admitted.

Source: [tasks/an-edited-merged-record-passes.md](../tasks/an-edited-merged-record-passes.md)

## D70 · 2026-11-23 · The gate waits a second for a hook's JSON, then answers as a run by hand

**Decision** — In the hook modes, `--branch` and `--staged`, the gate reads stdin until
it closes, as before, but once stdin has been silent for a second, before the first byte
or between two, it stops reading and closes stdin. What it read is used if it is whole
JSON; otherwise it is dropped, the gate says so on stderr, and goes on with no hook
input, as a run by hand does. `--pr` and a TTY still
skip stdin.
**Rejected** — A `--hook` flag in the wiring (Appendix B, the Codex hooks), with stdin
read only under it: every adopted repository's `settings.json` would have to change with
the scripts, and a wiring left without the flag would lose `stop_hook_active`, so a
strict `Stop` would send every turn back without end. Telling a hook's pipe from an
agent's shell by `fstat`: both are pipes.
**Why** — A hook writes its JSON as it starts the gate, so a second of silence is far
more than a hook needs, and a run by hand pays at most that second. A hook so slow that
its input comes later loses it, and with it `stop_hook_active`. The stderr line says so
to whoever reads stderr: a terminal, and the agent when the gate then refuses with exit 2,
since Claude Code hands the agent a refusing hook's stderr. When the gate then exits 0,
Claude Code may show that line only in verbose mode or the transcript; that is not
verified here.

Source: [tasks/the-gate-does-not-wait-on-an-open-stdin.md](../tasks/the-gate-does-not-wait-on-an-open-stdin.md)

## D71 · 2026-11-23 · A broken configuration is refused by name

Supersedes: D68

**Decision** — Admitted by Erez, 2026-11-23, in chat ("Yes, admit and build"), because
runbook 4.11 already says a broken configuration is refused. `readConfig` refuses, by
name, a file that is not a JSON object, a `rules` that is not a map, a rule or
`releaseFiles` that is not a string or will not compile, and a `run` that is not a
non-empty string, through the same `fail` as a missing key, so a `Stop` lets go on its
second pass. Both compilers refuse a file that is not a JSON object, and
`compile-changelog.mjs` one that is not valid JSON and a `changelog.recorded` that is not
a string (`null` included, which used to fall back to the default line), by name.
**Rejected** — A schema file, or validating keys nothing reads; checking `base` and
`plugin` beyond their presence, which is the decision below.
**Why** — A crash is exit 1, which Claude Code takes from a `PreToolUse` hook as a
non-blocking error, so the commit the configuration was meant to hold could go through.

Source: [tasks/a-broken-configuration-is-refused-not-crashed.md](../tasks/a-broken-configuration-is-refused-not-crashed.md)

## D72 · 2026-11-23 · Not admitted: a record compiler that cannot be run passes

**Decision** — Not built. The gate takes 3 from the record compiler as a refusal and 1
as out of date, as before; any other exit, such as 127 when the runtime in `run` is not
installed, or a kill by a signal, passes as if the record had been checked.
**Rejected** — Refusing it, as the patch this task was built from did: Erez admitted the
cases in *Context*, which do not include it.
**Why** — It has not happened in a repository. What Claude would rule: admit it, since a
`run` naming a runtime that is not installed is what the Deno task
(`tasks/the-gate-runs-under-deno-without-a-shell.md`) can meet, and a gate that could not
check the record should not answer as if it had. The patch's check and test are kept in
the saved patch.

Source: [tasks/a-broken-configuration-is-refused-not-crashed.md](../tasks/a-broken-configuration-is-refused-not-crashed.md)

## D73 · 2026-11-23 · Not admitted: a wrong base or plugin passes silently

**Decision** — Not built. Under the adapted staging, `--branch` with a `base` that is
`null` or names no branch exits 0 without a word; `--pr` with a target that does not
exist stops with its own error, as before. In the plugin's repository a `plugin` that is
not a string skips the planted-copy check without a word.
**Rejected** — Refusing them by name with the other keys, which the cold reader of this
scene found and which nobody admitted.
**Why** — Neither has happened in a repository. A wrong `base` in a team repository would
silence the end-of-turn advice, not the pull request's gate, which names its target.

Source: [tasks/a-broken-configuration-is-refused-not-crashed.md](../tasks/a-broken-configuration-is-refused-not-crashed.md)

## D74 · 2026-11-23 · A correction to a record is allowed and is not a record

Supersedes: D69

**Decision** — Admitted by Erez, 2026-11-23, in chat. Fixing a record that is already
there, a mistake or something added by accident, is not part of the scene's action and
is never refused for it. It is not the scene's record either: "no record" is answered
only by a `## What was done` the scene adds, told from an edited one by the diff.
Records copied by hand from one task file into another are not designed for: the gate
does not try to tell a copy from new work.
**Rejected** — Keeping the gate as it is and changing runbook 4.7 and Appendix D to say a
correction counts as a record; refusing edits to merged records.
**Why** — Erez: "The idea was never to prevent updates and fixes", and "If someone starts
copy pasting stuff between tasks rather than using the available tools, then we shouldn't
validate this by trying to figure how to support it." The runbook already says a touched
task file is not a record; the gate is brought to it.

Source: [tasks/an-edited-merged-record-passes.md](../tasks/an-edited-merged-record-passes.md)

## D75 · 2026-11-24 · A changed record is a correction when half its words are a record the scene no longer holds

**Decision** — A `## What was done` the base did not hold word for word, in any task
file, is a correction when at least half the words below its heading, counted against the
longer of the two, are those of a record the base held more times than the scene still
does, across all task files. Each such base record corrects at most one section, and as
many changed records are paired with originals as can be; the closest records try first,
so where not all can be paired, the closest are. Task files are read in path order, so
every mode gives the same answer. Anything else is new: it is the scene's record and must name
its reader. Corrections are not asked for
a reader and do not answer "no record". Records that only moved, word for word, are still
the base's, as before.
**Rejected** — Counting `## What was done` sections per task file against its own
version at the base, the rule first proposed: it needs git's rename detection to find a
renamed file's base version, and it cannot say which of a file's changed sections is the
new one, so a correction in the same file as a new record would be asked for a reader.
Taking the changed sections least like the base as the new ones, up to the count: a
ranking, where a fixed share is one rule. Reading which lines git's diff marks as added:
the same heading line repeats in every record, and git may pair a new record's heading
with an old one's.
**Why** — It tells an edit from new work by the words, which is what the diff shows a
person, without pairing files or reading git's alignment. A long new record is judged on
its own words, not hidden by a short edited one. A new record written in place of a
deleted one is judged when it shares less than half that one's words; one that shares
more passes as its correction (the decision below).

Source: [tasks/an-edited-merged-record-passes.md](../tasks/an-edited-merged-record-passes.md)

## D76 · 2026-11-24 · Not admitted: a new record that reuses half the words of one it deletes passes as a correction

**Decision** — Not built. The cold reader of this scene deleted a read record of 15 words
and wrote new work sharing 9 of them, with no reader; it passed as a correction. Among
this repository's 42 records, two pairs from separate scenes score 0.50 and 0.51.
**Rejected** — Raising the share, or judging corrections by more than their words, on
the reader's constructed case.
**Why** — It has not happened in a repository, and it needs a record deleted, which is
not a correction. Erez has not ruled on this case. What Claude would rule: not admitted,
in the spirit of his ruling on records copied between task files.

Source: [tasks/an-edited-merged-record-passes.md](../tasks/an-edited-merged-record-passes.md)

## D77 · 2026-11-24 · Not admitted, by Erez: a new record that reuses half the words of one it deletes

Supersedes: D76

**Decision** — Not built, and not to be. Erez ruled on 2026-11-24, in chat, after the
case was put to him as it affects people using the plugin: an earlier record can be
overwritten in a task file without being flagged and without a reader named for the
rewrite, but a change to source still needs a new record.
**Rejected** — Raising the share, or judging an entry by its meaning, to catch it.
**Why** — Erez: "it feels like an edge case that is just dipping into heuristics that are
never going to fully pick up the 1% of cases that should be flagged, and even that 1% is
probably ok if you really think about it, we're working in a software project, not
proving a mathematical theorem here."

Source: [tasks/an-edited-merged-record-passes.md](../tasks/an-edited-merged-record-passes.md)

## D78 · 2026-11-24 · Programs by name, the environment whole

**Decision** — The gate and the changelog compiler start git, and the runtime named in
`run`, with `spawnSync` and a list of arguments, never a shell; `run` is split on spaces.
Under Deno, `--allow-run` names `git` (and `deno` for the gate); `--allow-env` is given
whole, to the gate and to the changelog compiler.
**Rejected** — Keeping `--allow-env=TF_BUILD,UNITIES_SCENE`, or adding `PATH` and `HOME`
to it: measured under Deno 2.9.8, spawning git without a shell still throws `NotCapable`
with either, because Deno gives a child the whole environment and asks leave to read all
of it. Handing each child a chosen environment instead: git needs what its caller set,
such as `GIT_INDEX_FILE` from a hook, and a chosen list would drop what nobody listed.
Allowing `/bin/sh`, which allows any program.
**Why** — Which programs the scripts may start is what a Deno permission protects;
reading the environment the scripts already run in gives nothing a shell would.

Source: [tasks/the-gate-runs-under-deno-without-a-shell.md](../tasks/the-gate-runs-under-deno-without-a-shell.md)

## D79 · 2026-11-24 · Not admitted: a release pull request with no tag at its base is refused

**Decision** — Not built. In the gate's release check, `git describe` throws where the
base has no tag, so the fallback to the root commit is never reached and a release pull
request is refused with "(compiler failed)". The old shell call did the same; this
scene's conversion kept it.
**Rejected** — Catching the throw so the fallback runs, as `compile-changelog.mjs` now
does, which the cold reader of this scene found and nobody admitted.
**Why** — It has not happened in a repository: every adopted one releases from a tag.
What Claude would rule: admit it, since the code's own fallback says what was meant.

Source: [tasks/the-gate-runs-under-deno-without-a-shell.md](../tasks/the-gate-runs-under-deno-without-a-shell.md)

## D80 · 2026-11-24 · A record compiler that cannot be run is refused

Supersedes: D72

**Decision** — Admitted by Erez, 2026-11-24, in chat ("Admit both"). The gate takes 0, 1
and 3 as the record compiler's answers; a compiler that does not start, is killed, or
exits with anything else is refused as an incomplete scene, "record compiler could not be
run", with the command, what happened, and `run` named as the thing to check.
**Rejected** — Ending the message with something other than the incomplete-scene advice
the gate gives every refusal: the `run` pointer inside the message says what to fix.
**Why** — Once the scripts ran under Deno without a shell (0.6.12), a repository on Deno
with `run` unset had its compilers started with `node`, which Deno does not allow, and
every uncompiled decision passed unchecked.

Source: [tasks/a-broken-configuration-is-refused-not-crashed.md](../tasks/a-broken-configuration-is-refused-not-crashed.md)

## D81 · 2026-11-24 · A release pull request with no tag at its base is compared from the first commit

Supersedes: D79

**Decision** — Admitted by Erez, 2026-11-24, in chat ("Admit both"). Where `git describe`
finds no tag at the base, the release check compares the changelog with the compiler's
output from the first commit, as `compile-changelog.mjs` does.
**Rejected** — Leaving it to refuse with "(compiler failed)".
**Why** — The fallback was always written there; it never ran.

Source: [tasks/the-gate-runs-under-deno-without-a-shell.md](../tasks/the-gate-runs-under-deno-without-a-shell.md)

## D82 · 2026-11-24 · Not admitted: a record compiler Deno will not let read answers as out of date

**Decision** — Not built. With `run` set to `deno run` or `deno` without `--allow-read`,
the record compiler starts, fails with `NotCapable` and exits 1, which is its "out of
date" answer: in the adapted staging the gate passes without a word, in strict it refuses
with "compiled record is out of date" and Deno's stack trace. The gate cannot tell that 1
from the real one without the compiler answering differently.
**Rejected** — Giving the compiler an exit code of its own for a failure, which the cold
reader of this scene found and nobody admitted.
**Why** — It has not happened in a repository; Appendix H's `run` carries `--allow-read`.

Source: [tasks/a-broken-configuration-is-refused-not-crashed.md](../tasks/a-broken-configuration-is-refused-not-crashed.md)

## D83 · 2026-11-24 · A scene ends at its commit; the strict Stop only advises

**Decision** — Ruled by Erez, 2026-11-24, in chat ("Yes, build it"). A scene ends when its
work is committed, or when the person decides to abandon it, and only an abandoned scene
is reverted. A turn that ends to ask or to discuss does not end the scene, and an agent
that is unsure stops and asks. In both stagings the `Stop` hook tells the agent once,
and the person, what the uncommitted change still lacks, and never refuses the turn or
says to revert; in strict the commit stays refused until the scene is complete. Under
Codex, whose one channel to the agent at `Stop` is to continue the turn, the note
continues it once, as the adapted staging already does, with a note that says stopping is
fine. The runbook says what ends a scene in §1, and the standing paragraphs carry the
stop-and-ask line.
**Rejected** — Keeping the one send-back with a note that does not say revert: being sent
back still reads to the agent as "you may not stop here", which argues against the
question it stopped to ask, and in strict the commit already refuses what the send-back
was there to catch.
**Why** — Erez: "If anything here is telling the llm 'don't stop no matter what' then we
are sailing down the wrong river." "The turn is not done just because a question is
raised. A turn is done once the commit is made." A stop-and-ask line only helps where the
agent sees something to ask about; it does not catch the agent that sees nothing to ask.

Source: [tasks/a-turn-may-stop-to-discuss.md](../tasks/a-turn-may-stop-to-discuss.md)

## D84 · 2026-11-24 · An upgrade is told by the manifest's version; the decisions before adoption stay closed

**Decision** — Ruled by Erez, 2026-11-24, in chat ("Use the manifest version, keep the
old decisions closed, build it"). A scene is an upgrade when the planted manifest
(`.claude/hooks/unities.manifest.json`) carries a different `version` at the scene than at
its base. An upgrade may change the head of either compiled file above the first decision
the head holds, the one recorded before adoption (5.4); from that decision to the marker
the head stays as it was, and one that is wrong is superseded by a new decision, as now.
In the adapted staging an upgrade may touch the compiled files for their head alone:
what is below the marker must be as the base had it, since it is compiled after the merge.
**Rejected** — Treating the whole head as the upgrade's, which would make the decisions
recorded before adoption editable once per version; telling an upgrade by the runbook's
first line in `docs/UNITIES.md`, which is a document any scene may edit, where the
manifest is checked by hash against the planted scripts.
**Why** — The head holds two things: words about the record, which a new version can make
wrong, and decisions, which are history and are reversed only by a new entry.

Source: [tasks/an-upgrade-may-rewrite-the-head.md](../tasks/an-upgrade-may-rewrite-the-head.md)

## D85 · 2026-11-24 · The closed part of a head starts at its first numbered entry or heading

**Decision** — In `docs/DECISIONS.md` the decisions recorded before adoption begin at the
head's first line that is a numbered entry (`D<n> ·`) or a heading below the title (`##`,
`###`), whichever comes first, and run to the marker; spaces and tabs before the entry
belong to it, blank lines before it to the introduction. A `docs/PLAN.md` head holds no
decisions (5.4 moves its milestones out), so an upgrade may rewrite all of it.
**Rejected** — Taking only `D<n> ·` entries, which left a decision written `## D1 — …` or
`### <date> · …` open to an upgrade, as the cold reader of this scene showed; applying the
same rule to `PLAN.md`, where a heading such as `## Phases` is the introduction 5.4 keeps.
**Why** — Runbook 5.4 keeps the old entries exactly as they were written, so their form
varies; a numbered line or a heading is what they usually start with, and an introduction
rarely has one. An entry written some other way, such as `**D1** — …` or a numbered list,
is not closed, and none is known to be written so.

Source: [tasks/an-upgrade-may-rewrite-the-head.md](../tasks/an-upgrade-may-rewrite-the-head.md)

## D86 · 2026-11-24 · Not admitted: a manifest whose version alone is changed passes as an upgrade

**Decision** — Not built. A scene that changes only the planted manifest's `version`,
installing nothing, counts as an upgrade and may rewrite the heads above their decisions.
**Rejected** — Requiring an upgrade to change a planted script as well, which the cold
reader of this scene suggested: an upgrade whose version changed only the runbook leaves
every hash the same and would be refused.
**Why** — It needs the manifest edited by hand, which nothing else in a repository does,
and what it can reach is the introduction of two files, never a decision. Erez chose the
manifest's version as the signal. What Claude would rule: not admitted.

Source: [tasks/an-upgrade-may-rewrite-the-head.md](../tasks/an-upgrade-may-rewrite-the-head.md)

## D87 · 2026-11-26 · A box runs what the project ships; it never waits on another thing's state

**Decision** — An acceptance box may exercise what the project ships wherever it runs:
another operating system, another agent, a clean machine, a week as someone's main app, a
client trying it on their side. A box may not wait on the state of anything that is not
the project: another repository taking a version, an old app removed, a client leaving a
tool, a third person installing it. Such a box is an outcome, moved to the promise or a
milestone as the runbook already says of users and production. Runbook 4.7 states it, and
Appendix D, the skill and `tasks/README.md` point to it. This reverses the clause of D6
that the plugin is verified in other repositories "which each open task names in its own
acceptance", and the last sentence of D5, that `tasks/verify-the-codex-binding.md` is run
in another repository: it is run in a repository set up for the check. The rest of D5 and
D6 stands: the bindings D5 left out stay out, and D6's plan still has no phases and no
final run.
**Rejected** — Refusing any box checked outside this repository, which would leave
Windows, Codex and a clean install, features of this project, untestable; keeping the
rule at users and production, which is what let the two boxes in.
**Why** — Erez's line, above. The work, its record and its place are one; a box closed
by another project's state closes this task somewhere else.
Supersedes: D5, D6

Source: [tasks/a-box-never-waits-on-another-project.md](../tasks/a-box-never-waits-on-another-project.md)

## D88 · 2026-11-26 · Not admitted: an acceptance box that waits on another repository

**Decision** — Not built. The gate's outcome pattern does not catch "the team
repository's conversion is re-run" or "runbook 5.5 is carried out in each", and is not
extended to.
**Rejected** — Adding repository words to `ACCEPTANCE_FORBIDDEN`, which would refuse boxes
this decision allows, such as "under Codex in one repository" in
`tasks/verify-the-codex-binding.md`.
**Why** — The case happened here, so it is admissible. It is judged by the rule's words
and at review instead, because any repository word added to the pattern also matches the
boxes this task allows. Erez has not ruled on it in words of his own. What Claude would
rule: not admitted.

Source: [tasks/a-box-never-waits-on-another-project.md](../tasks/a-box-never-waits-on-another-project.md)

## D89 · 2026-11-26 · A withdrawn box stays in Context as a plain line

**Decision** — A box this task withdraws loses its checkbox and keeps its words, as
`- Withdrawn (tasks/a-box-never-waits-on-another-project.md): <the box as it was>`. The
line is not a box, so the record compiler, unchanged, does not count it as open.
**Rejected** — Ticking it, when no one performed its check; deleting it, when Context is
the brief as it arrived; leaving it open, when no work here can close it.
**Why** — The record keeps what was asked and says why it no longer binds.

Source: [tasks/a-box-never-waits-on-another-project.md](../tasks/a-box-never-waits-on-another-project.md)

## D90 · 2026-11-26 · The conversion of the adopted repositories is withdrawn

**Decision** — All four boxes of `tasks/convert-the-adopted-repositories.md` are
withdrawn, and the task gains none. Its promise and its record stay; the compiled plan
will call it done, and this decision is why. A conversion is the work of the repository
converted, recorded in its own task file. What a conversion brings back to the plugin
arrives here as a task file of its own, as the four it brought already did.
**Rejected** — Replacing its boxes with checks here, when there is no work here to
check; deleting the file, which carries a record and its review.
**Why** — Every box waited on another repository's state.

Source: [tasks/a-box-never-waits-on-another-project.md](../tasks/a-box-never-waits-on-another-project.md)

## D91 · 2026-11-26 · The plan-off conversion is checked in a repository set up for it

**Decision** — The last box of `tasks/the-plan-can-be-switched-off.md`, which waited on
the team repository's conversion, is withdrawn and replaced by a box for the assignee:
runbook 5.5 carried out in a repository set up for the check, whose compiler had been
changed to compile no plan.
**Rejected** — Withdrawing it with nothing in its place: the three script boxes test the
compiler and the gate, not that 5.5 converts such a repository.
**Why** — What 5.5 does to a plan-off repository is a feature of this project, and a
repository set up for the check runs it without waiting on anyone's.

Source: [tasks/a-box-never-waits-on-another-project.md](../tasks/a-box-never-waits-on-another-project.md)

## D92 · 2026-11-26 · 0.6.17

**Decision** — The runbook and the skill change, so the plugin is 0.6.17. The form is
unchanged at 1.0.
**Rejected** — A form version: the form's four statements are unchanged; this says what
one of them already meant for an acceptance box.
**Why** — A change to the procedure is a version (`docs/SPEC.md`, *Versions*).

Source: [tasks/a-box-never-waits-on-another-project.md](../tasks/a-box-never-waits-on-another-project.md)

## D93 · 2026-11-26 · Not admitted, by Erez: an acceptance box that waits on another repository

Supersedes: D88

**Decision** — Not built. Erez ruled on 2026-11-26, in chat, after D88 was put to him: "Not
admitted, record it as the user's ruling".
**Rejected** — Adding repository words, or any other phrase, to `ACCEPTANCE_FORBIDDEN`.
**Why** — Erez: "we cannot, at this moment, gate for words as there is no single phrase
that can be qualified as 'correct' or incorrect. This isn't programming but prose and
design."

Source: [tasks/a-box-never-waits-on-another-project.md](../tasks/a-box-never-waits-on-another-project.md)

## D94 · 2026-11-26 · "Left unchecked" replaces "Not admitted"

**Decision** — A decision recording a case that the gate deliberately does not check is
titled `Left unchecked: <the case>`. Erez's ruling to keep it so is titled
`Left unchecked, by Erez: <the case>`. The rule in `CLAUDE.md` says that he "lets it
into the gate" where it said "admits it". Decisions already compiled keep their titles,
since a decision is not edited; runbook 4.11 names the old title beside the new one so
that both are found. The title of the task that made the rule
(`tasks/a-check-is-admitted-from-what-happened.md`) stays as it is too. A case let into
the gate gets no set title: its decision says what the gate now checks, and supersedes
the `Left unchecked` or `Not admitted` entry if there is one. D41, D42 and D43 are
superseded for their wording only: D41's two grounds for letting a check in, D42's
ruling by Erez, with the gate unchanged until he rules and the agent saying what it
would rule, and D43's review item and decision in the
task file, with 4.11 saying once where they are listed, all stand.
**Rejected** — "Not gated", which Erez found worse; "Known gap", which suggests a hole
waiting to be fixed; "Won't check", which sounds final; "Considered and left out", too
long for a title repeated across entries; retitling the old decisions; renaming
`Admitted:` to a set opposite of "Left unchecked", a second new term no one asked for.
**Why** — "Not admitted" only makes sense to someone who knows the rule behind it. "Left
unchecked" says in plain words that nothing checks the case and that someone chose that.
Supersedes: D41, D42, D43

Source: [tasks/left-unchecked-replaces-not-admitted.md](../tasks/left-unchecked-replaces-not-admitted.md)

## D95 · 2026-11-26 · 0.6.18

**Decision** — The runbook changes, so the plugin is 0.6.18. The form is unchanged at 1.0.
**Rejected** — Leaving the runbook's 4.11 on the old term until another version.
**Why** — A change to the procedure is a version (`docs/SPEC.md`, *Versions*).

Source: [tasks/left-unchecked-replaces-not-admitted.md](../tasks/left-unchecked-replaces-not-admitted.md)

## D96 · 2026-11-26 · The rules say "the developer"; the history keeps its names

**Decision** — In `CLAUDE.md` and `docs/SPEC.md`, every sentence that said the developer, by name, does,
decides or rules on something says the developer, with "they" for the pronoun. The
ruling title in `CLAUDE.md` becomes `Left unchecked, by the developer: <the case>`.
Records written from now on say "the developer" too, in a quote's attribution as
anywhere else; a quote's words stay as they were said, the name among them
if the speaker used it. The essay rule keeps the name, both as the essay's author and
as the one whose request allows a change to it, as the copyright lines and the plugin's
author and owner keep it; the developer's roles no longer include owning the essay. The
handle `erezschatz` in the marketplace's and the repository's names is an identifier,
not a role, and stays.
**Rejected** — Rewriting the task files and `docs/DECISIONS.md`, which would edit
decisions and Context that are not edited and break the rule that a decision is reversed
only by a new entry; "the maintainer", which says less than the word the runbook already
uses for the person in a scene; keeping the name in the rules as the developer's, which
is what made the project read as needing one person; replacing the name inside a quote,
since a quote is the speaker's words and the history keeps its names.
**Why** — The developer: the rules read as if the project needs one named person to
work. A role is
something anyone can take; the history is a record of who did what, and stays true as
written.

Source: [tasks/the-rules-name-a-role-not-a-person.md](../tasks/the-rules-name-a-role-not-a-person.md)

## D97 · 2026-11-26 · The release check and the compiler print git's diffs as git does by default

**Decision** — Ruled by the developer on 2026-11-26, in chat: "ignore git settings", then,
asked whether that meant building it in place of the ruling above, "Yes, build it". The
gate's release check and `compile-changelog.mjs` call `git diff` and `git log -p` with
`--no-color --no-ext-diff --no-textconv --src-prefix=a/ --dst-prefix=b/ --unified=3
--inter-hunk-context=0 --diff-algorithm=myers`, and the compiler with `--find-renames`
too. The compiler runs git with `-c core.quotePath=false`, so a task file whose name has
a non-ASCII character has its record compiled under that name; the gate does not, since
how it matches such a name against the roles is not a developer's setting (the review
below). A file's header ends at its first `@@`, so an added line
that begins `++` is content, and a line is tested for `+` before it is trimmed. In the
compiler, a `## ` heading that reaches a hunk as context ends the section above it, as an
added one does. These cover the settings named here and in the review below; a git
setting that changes the diff in some other way is not covered by name.
**Rejected** — Clearing the developer's configuration for every git call
(`GIT_CONFIG_GLOBAL`), which reaches settings the scripts never read and misses a
repository's own; overriding the diff settings by name with `-c`, which a more specific
key such as `color.diff` outranks (`core.quotePath` has no more specific key, so it is
set with `-c`); `core.quotePath=false` on every git call the gate makes, which changed what
the gate refuses for any non-ASCII file name; `--unified=0`, under which an unchanged blank line inside a new record
splits it into two hunks; keeping the ruling above until one of these configurations
meets the gate.
**Why** — A developer's own git settings are theirs to choose, and the record they keep
is the same whatever git prints; the flags are the plain form of each diff, and command
line flags outrank every level of configuration.
Supersedes: D45

Source: [tasks/diffs-are-read-under-any-git-config.md](../tasks/diffs-are-read-under-any-git-config.md)

## D98 · 2026-11-26 · Left unchecked: the gate does not match a file name git quotes against the roles

**Decision** — Not built. With `core.quotePath` on, as git ships it, the gate reads a file
whose name has a non-ASCII character as a quoted, escaped name that no role's pattern
matches: a scene whose only task file has such a name is refused as having no task
change, and a source file with such a name is held to nothing. An unread record in such
a task file, beside a read one in another, passes the gate; since this change the
compiler reads the name, so that unread record is also compiled into the changelog,
where on 0.6.18 it was dropped.
**Rejected** — Running every git call of the gate with `-c core.quotePath=false`, built and
taken back in this scene, which changes what the gate refuses in every mode.
**Why** — It is not a developer's setting, so the ruling above does not reach it, and it
has not happened in a repository. The developer has not ruled. What Claude would rule:
left unchecked.

Source: [tasks/diffs-are-read-under-any-git-config.md](../tasks/diffs-are-read-under-any-git-config.md)

## D99 · 2026-11-26 · A record inserted above another becomes a task

**Decision** — The second reading's case of a record inserted above an older one, which
compiles as an empty entry, is `tasks/a-record-inserted-above-another-compiles-empty.md`.
**Rejected** — Fixing it in this scene.
**Why** — It happens with no git setting, on 0.6.18 too, so it is outside this task's
promise, and it needs its own record.

Source: [tasks/diffs-are-read-under-any-git-config.md](../tasks/diffs-are-read-under-any-git-config.md)

## D100 · 2026-11-26 · A later rule does not reach a closed task; an open task is held to today's

**Decision** — Ruled by the developer on 2026-11-26, in chat: "if we change the rules, it
should not affect closed tasks. If a task is opened, then it should be subjected to
whatever rules there are, I don't want to maintain 10 versions for 10 tasks." A task
file closed at the scene's base and still closed in the scene keeps the acceptance boxes
it closed with: each box line the base held outside a review section, trimmed, passes
once, and a box the scene adds, edits or copies is judged. Closed is what the compiled
plan calls done: a `## What was done` record, and no `- [ ]` outside a fenced block. A
task file open at the base, or one the scene reopens with a new open box, is judged
whole by the rule as it is now. The first acceptance box, which asked
for every older box to be left alone, is withdrawn in the form of D89 and replaced by two
that say this.
**Rejected** — Leaving every box a scene did not write alone, which this task first
asked, so that an open task keeps the rule it was opened under; judging every box in
every file touched, as before, so that a closed task is refused for a box it closed with;
recording which rule a task was opened under, a version per task.
**Why** — The developer's words: a closed task is history and stays as it closed, and
an open one has one rule to meet, today's.

Source: [tasks/acceptance-boxes-are-judged-where-the-scene-wrote.md](../tasks/acceptance-boxes-are-judged-where-the-scene-wrote.md)

## D101 · 2026-11-26 · A closed task renamed is read as a new task file

**Decision** — The gate reads a task file at the base under the name the scene gives it,
so a closed task renamed in the scene has no base and is judged whole, as a new task
file is.
**Rejected** — Following the rename to the old name, which no other part of the
acceptance check does.
**Why** — A rename of a task file is rare, its acceptance can then be read as written
anew, and following it would add rename detection for this one check.

Source: [tasks/acceptance-boxes-are-judged-where-the-scene-wrote.md](../tasks/acceptance-boxes-are-judged-where-the-scene-wrote.md)

## D102 · 2026-11-26 · A review line is withdrawn in the same form as a box

**Decision** — A *Done when* line a ruling makes untrue is withdrawn in D89's form,
`- Withdrawn (<the task file whose decision withdraws it>): <the line as it was>`, and
the lines the ruling makes true stand below it, ticked when they hold. The first review
line of "Acceptance boxes were still judged across the whole file" in
`tasks/new-records-are-found-by-heading-text.md` is withdrawn so.
**Rejected** — Ticking it, when it holds only for a closed task; leaving it open, which
no work can close; rewriting it in place, which loses what was asked.
**Why** — D89 already says how a line that no longer binds stays in the record.

Source: [tasks/acceptance-boxes-are-judged-where-the-scene-wrote.md](../tasks/acceptance-boxes-are-judged-where-the-scene-wrote.md)

## D103 · 2026-11-26 · 0.6.20

**Decision** — The gate and the runbook change, so the plugin is 0.6.20. The form is
unchanged at 1.0.
**Rejected** — Carrying it in 0.6.19, which is committed.
**Why** — A change to the procedure is a version (`docs/SPEC.md`, *Versions*).

Source: [tasks/acceptance-boxes-are-judged-where-the-scene-wrote.md](../tasks/acceptance-boxes-are-judged-where-the-scene-wrote.md)

## D104 · 2026-11-26 · The runbook states the gate's place and contract; what runs it is the person's

**Decision** — Ruled by the developer, above. In adapted the runbook says the gate runs
before each merge into the branch in `base`, as `check-unit.mjs --pr <target>` in a
checkout of the source tip reaching the fork point, the merge going ahead only on exit 0;
and that after each merge the record compiler runs on that branch and its output is
committed there. What runs either is the person's choice; discovery notes how pull
requests are merged, the report asks what will run them, and the agent builds nothing for
them unless asked. Until something compiles after a merge, a person does it through a
pull request of only the compiled files.
**Rejected** — Keeping "Add a CI job" in 4.7, and the ranking of who compiles in 4.5,
which made an adoption build CI; keeping Appendix I as a reference in the runbook, read
by every adoption; deleting what Appendix I held.
**Why** — The developer: what does the gate "is none of our concern", and "we only give
the means".

Source: [tasks/the-adopter-chooses-what-runs-the-gate.md](../tasks/the-adopter-chooses-what-runs-the-gate.md)

## D105 · 2026-11-26 · What is known about running the gate is a file of its own, read on request

**Decision** — `skills/unities-project/RUNNING-THE-GATE.md` holds the two contracts in
brief, making the gate binding (a required check, or a merging tool that refuses on a
non-zero exit, and why the two collide), the merge man as a job, Appendix I's Azure
DevOps listings and their prose word for word, and how to approach another service. The
runbook does not send an adoption there; the skill reads it only when the person asks
for something to run the gate or the record compiler. Appendix I stays as a two-line
pointer, so the letters of J, K and L do not move. In this repository the file is in the
procedure role (`.claude/hooks/unities.json`), held to a doc and a task change.
**Rejected** — Putting it under `docs/`, which is this repository's and is not shipped
with the plugin; renumbering the appendices, which every reference to J, K and L would
have to follow; leaving the new file in no role, so a change to it is held to nothing.
**Why** — The developer: "I don't want to lose the stuff that's there", in "another file
that is not required reading in the skill".

Source: [tasks/the-adopter-chooses-what-runs-the-gate.md](../tasks/the-adopter-chooses-what-runs-the-gate.md)

## D106 · 2026-11-26 · 0.6.21

**Decision** — The runbook and the skill change, so the plugin is 0.6.21. The form is
unchanged at 1.0.
**Rejected** — Carrying it in 0.6.20, which is committed.
**Why** — A change to the procedure is a version (`docs/SPEC.md`, *Versions*).

Source: [tasks/the-adopter-chooses-what-runs-the-gate.md](../tasks/the-adopter-chooses-what-runs-the-gate.md)

## D107 · 2026-11-26 · The compiler reads a commit's records from the file's two versions

**Decision** — `compile-changelog.mjs` no longer parses `git log -p`. For each commit since
the release and each task file it adds, changes or renames, it reads the file as the
commit holds it and as its parent held it (under the old name for a rename), splits each
into its `## ` sections, and takes the `## What was done` sections. The commit added as
many records as the file gained. Records are compared without trailing spaces on a line
or trailing blank lines, as the gate reads sections, and compiled as they were written. The new ones are among those the
parent did not hold so; where the commit also corrected old records, so that more differ
than were added, each corrected old record is paired with the record most like it, by
the share of their own words (not the heading, the `Reviewed by:` line or the
punctuation) that both have, the closest pairs first, and the records left over are the
new ones. A commit that only corrects a record adds none, as before.
**Rejected** — Patching the diff reader for a heading that comes after its text, which
any diff can line up with the old heading; the gate's half-the-words rule for
corrections, which answers whether one changed section is a correction, where the
compiler must pick the new ones among several; keeping the diff flags of the git-settings
decision for the compiler, which now reads no diff.
**Why** — A diff says which lines changed, not which record a line belongs to; the two
versions of the file say which records there are. It also takes the compiler out of the
reach of every diff setting. A commit that removes one record and adds another in the
same file gains none, so it adds none here; a record is not removed once written, and
the case is not built for. This replaces D97 for the compiler: the gate's release check
still reads its diff with D97's flags, and the compiler still prints file names
unquoted.
Supersedes: D97

Source: [tasks/a-record-inserted-above-another-compiles-empty.md](../tasks/a-record-inserted-above-another-compiles-empty.md)

## D108 · 2026-11-26 · 0.7.0

**Decision** — Ruled by the developer on 2026-11-26, in chat: "make it 0.7.0". The
plugin is 0.7.0, not 0.6.22. It is the first version after 0.6.21, which changed what an
adoption in the adapted staging is: the runbook states where the gate and the compile run
and what they must do, and builds nothing to run them. Every 0.6 version, this one
included, is taken by copying the new files and re-running the procedure; no repository
needs converting. The form is unchanged at 1.0.
**Rejected** — 0.6.22, leaving the change of 0.6.21 under a patch number; 0.8.0, for
which nothing here calls; renumbering 0.6.21, which is pushed.
**Why** — The minor number has marked a change in what an adoption is (0.6.0 shipped the
scripts as files); 0.6.21 was one, and this is the first version after it.

Source: [tasks/a-record-inserted-above-another-compiles-empty.md](../tasks/a-record-inserted-above-another-compiles-empty.md)

## D109 · 2026-11-29 · The gate keeps compiling its configured patterns; only the test changes

**Decision** — `unreadIn` returns the expected message as a string and its two callers
check it with `includes`. The gate's three `new RegExp` calls stay, and the finding is
suppressed in the scanner.
**Rejected** — Replacing the regular expressions in `unities.json` with globs or a fixed
list, so the gate builds no RegExp: it changes the configuration every adopted repository
holds, for a finding that does not apply. Wrapping the patterns in a ReDoS checker: a
dependency, which the scripts do not take.
**Why** — The patterns come from the repository's own committed configuration, which is
trusted as far as the gate's code beside it: whoever can write a slow pattern there can
rewrite the gate. The gate runs on one developer's machine or one CI job, so there is no
shared service to deny. The test's pattern was built from a constant and needed no
RegExp at all.

Source: [tasks/the-test-builds-no-regexp-from-a-name.md](../tasks/the-test-builds-no-regexp-from-a-name.md)

## D110 · 2026-12-01 · The compiler reads any of a fixed set of delimiters and writes the dot

**Decision** — Between the date and the title, `compile-record.mjs` accepts one of `·`,
`•`, `-`, `–`, `—`, `:` or `|`, which may have whitespace before it and must have
whitespace after it. It also accepts whitespace alone when the title starts with an ASCII
letter or digit: not any Unicode letter, because some characters that look like a
separator are letters to Unicode (U+A78F looks like the dot, U+30FC like a dash). A
title starting with any other character, `Émile` included, is written after a delimiter.
The title must not be empty. The decision's key, and so its heading in
`docs/DECISIONS.md`, always uses ` · `. Every other `###` line under `## Decisions` is
refused with the line quoted. That covers a date not in the form `YYYY-MM-DD`, a
separator outside the set (a lookalike of the dot, `--`, `/`), a delimiter with no
whitespace after it, and a heading with no title. A title that starts with punctuation is
written after a delimiter: `· --check exits 3`.
**Rejected** — Keeping the dot strict, which refuses a record over a character that looks
the same and blocks the review that comes after. Accepting any punctuation as the
delimiter, which would take the first character of a title that starts with one (`--check
exits 3`). Making the delimiter optional before any title, which was the first version
here: a separator outside the set then compiled into the title, and a compiled title can
never be corrected. Rewriting the dot into the task file, as the other tool does: the
compiler is a pure function of the work tree, `--check` must not write, and the task file
is the record the reader reviewed, so the compiler would become a second writer of it.
**Why** — It happened: a pull request in another repository was refused on this alone.
The compiler builds the key from the parts it captures, so reading it more widely changes
no number. Two headings that differ only by delimiter now share a key and are refused as a
duplicate, which is correct because they are the same decision.

Source: [tasks/a-decision-heading-may-use-another-delimiter.md](../tasks/a-decision-heading-may-use-another-delimiter.md)

## D111 · 2026-12-06 · The record compiler finds the root by `.git` or the configuration, without git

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

Source: [tasks/the-gate-finds-its-files-from-the-repository-root.md](../tasks/the-gate-finds-its-files-from-the-repository-root.md)

## D112 · 2026-12-06 · The compilers move to the root; the gate joins it to each path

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

Source: [tasks/the-gate-finds-its-files-from-the-repository-root.md](../tasks/the-gate-finds-its-files-from-the-repository-root.md)

## D113 · 2026-12-06 · Left unchecked: a compiler under Deno, started in a subfolder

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

Source: [tasks/the-gate-finds-its-files-from-the-repository-root.md](../tasks/the-gate-finds-its-files-from-the-repository-root.md)

## D114 · 2026-12-06 · A is taken: the two readers ship with the plugin as agents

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

Source: [tasks/the-pull-request-readers.md](../tasks/the-pull-request-readers.md)

## D115 · 2026-12-06 · B and D belong in the plugin and are not this task

**Decision** — Appendix G describing the two readers (B) and `## Design rules` named in
the runbook (D) are changes to the procedure, which is the plugin's. Neither is made
here. Each is its own task, opened once the agents have been run from the plugin.
**Rejected** — Taking B and D with A: runbook text describing agents nobody has yet run
from the plugin would be written from the proposal and not from use.
**Why** — A costs two files and can be undone by deleting them. B and D are text every
adopting repository then carries, so they are worth writing once.

Source: [tasks/the-pull-request-readers.md](../tasks/the-pull-request-readers.md)

## D116 · 2026-12-06 · C, E and F go back to the merging tool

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

Source: [tasks/the-pull-request-readers.md](../tasks/the-pull-request-readers.md)

## D117 · 2026-12-06 · A copy the diff adds is this pull request's, however many were there before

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

Source: [tasks/the-pull-request-readers.md](../tasks/the-pull-request-readers.md)

## D118 · 2026-12-06 · The plugin's version moves for the agents, and the runbook's first line with it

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

Source: [tasks/the-pull-request-readers.md](../tasks/the-pull-request-readers.md)

## D119 · 2026-12-06 · Four of the seven runs are cut; three stay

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

Source: [tasks/the-pull-request-readers.md](../tasks/the-pull-request-readers.md)

## D120 · 2026-12-06 · The box on questions 1-4 asks for what a run can show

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

Source: [tasks/the-pull-request-readers.md](../tasks/the-pull-request-readers.md)

## D121 · 2026-12-06 · The box on the agents being offered asks that each is found by name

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

Source: [tasks/the-pull-request-readers.md](../tasks/the-pull-request-readers.md)

## D122 · 2026-12-07 · The design reader is the repository's choice, asked at adoption and at an upgrade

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

Source: [tasks/the-readers-in-the-strict-staging.md](../tasks/the-readers-in-the-strict-staging.md)

## D123 · 2026-12-07 · The two new questions of the brief are asked in every repository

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

Source: [tasks/the-readers-in-the-strict-staging.md](../tasks/the-readers-in-the-strict-staging.md)

## D124 · 2026-12-07 · The answer on the design reader is a value in `unities.json`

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

Source: [tasks/the-readers-in-the-strict-staging.md](../tasks/the-readers-in-the-strict-staging.md)

## D125 · 2026-12-07 · A decision already in the task file answers a design finding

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

Source: [tasks/the-readers-in-the-strict-staging.md](../tasks/the-readers-in-the-strict-staging.md)

## D126 · 2026-12-07 · The validator answers the brief's two new questions once, under its own

**Decision** — `agents/validator.md` gains one sentence in its second question: where the
repository's `docs/reviewer.md` also asks whether what was asked holds, or whether the
work was asked, those are the validator's questions 1 and 3, asked there of one scene and
here of the whole branch, and each is answered once, under 1 and 3. Its built-in three
questions, for a repository with no brief, are unchanged, and so is its answer's shape.
**Rejected** — Leaving the text as it was: told to "carry out its questions", it would
answer the same thing twice, once for the boxes the branch ticks and once for all of
them. Taking questions 1 and 3 out of the validator and leaving them to the brief: a
repository whose brief still has three questions would then not be asked them at the
merge.
**Why** — The brief asks of a scene, the validator of a branch; at the merge the wider
question contains the narrower.

Source: [tasks/the-readers-in-the-strict-staging.md](../tasks/the-readers-in-the-strict-staging.md)

## D127 · 2026-12-07 · The question on the design reader is asked in strict only, and the answer without a view is no

**Decision** — The runbook asks in its report (3.4, item 6), and the skill with kickoff
question 7, only where the staging is strict and the configuration does not hold
`designReader`. It says what the reader costs. Where the person has no view the answer
is `false`. In adapted the question is not asked, the value is not written and the
adapted paragraph is unchanged. The sentence the strict paragraph gets on a yes says "a
design reader where your agent has one": where a developer has not the plugin installed,
or works with Codex, for which Appendix L defines no such reader, the commit's reader is
the only one and nothing is owed.
**Rejected** — Asking in adapted too, for the developer's side before the pull request:
there the design reader is run at the merge by whoever merges, and no repository staged
adapted has asked for it earlier. A default of yes: it is a second agent run before each
commit that changes source, and the runs recorded above show it reporting what a
decision had settled. Planting the agent in the repository, or a design reader for
Codex, so that every developer has one: the first was rejected when the agents were
shipped (`tasks/the-pull-request-readers.md`, the decision on A), and the second is a
file nobody has asked for and nobody here can run.
**Why** — The developer's ruling made it a choice; a choice nobody has a view on should
cost nothing.

Source: [tasks/the-readers-in-the-strict-staging.md](../tasks/the-readers-in-the-strict-staging.md)

## D128 · 2026-12-07 · A design finding that is left is not written as a review item

**Decision** — Appendix G: a finding of the change's that the change answers is written
into the task file as a review item, without its `Scope:` line, and its boxes are ticked
when they hold. One that is left has a decision for its record, new or already there,
and is not written as an item.
**Rejected** — Writing every finding as a review item, as the draft in `## Context` and
the outline in `docs/pull-request-readers.md` have it for a pull request: the boxes of an
item that is left never hold, so the task would carry open boxes for good, and
`check-unit.mjs --pr` refuses a scene with one.
**Why** — A review item says what must hold; a finding the developer decided against is
a decision.

Source: [tasks/the-readers-in-the-strict-staging.md](../tasks/the-readers-in-the-strict-staging.md)

## D129 · 2026-12-07 · An existing brief gets the two questions added, and keeps what the repository changed

**Decision** — Runbook 4.6: where `docs/reviewer.md` is there with three questions, the
re-run adds the fourth and fifth and corrects the count in the two sentences that give
one. Whatever else the repository changed in the file stays, and the report says so.
**Rejected** — Replacing the file with Appendix G's text: the brief is the repository's
to edit, and a replaced file loses its edits silently. Leaving an existing file alone, as
every other step of the runbook does: no adopted repository would then get the questions.
**Why** — The procedure writes only what is missing; here what is missing is two
questions.

Source: [tasks/the-readers-in-the-strict-staging.md](../tasks/the-readers-in-the-strict-staging.md)

## D130 · 2026-12-07 · The design reader is told to begin its answer with the header

**Decision** — `agents/design-reader.md` gains one sentence: the header's first line is
the first line of the answer. This is beyond what the task asked.
**Rejected** — Leaving it for a task of its own.
**Why** — In the run on `e72ddb6` the answer began with a sentence of its own, and a
tool that reads everything before the first `### ` as `Key: value` lines
(`docs/pull-request-readers.md`) meets that sentence first. The header keys are
unchanged. The other two things those runs showed, `Design rules: read` where there is
no such section and item headings numbered in two answers of three, are not answered
here.

Source: [tasks/the-readers-in-the-strict-staging.md](../tasks/the-readers-in-the-strict-staging.md)

## D131 · 2026-12-07 · 0.7.6

**Decision** — The runbook's first line, `.claude-plugin/plugin.json` and the manifest
carry 2026-12-07 and 0.7.6.
**Rejected** — 0.8.0: the gate and the compilers are unchanged, and nothing an adopted
repository does is refused that was not before.
**Why** — The brief, the runbook and both agents changed, and a change to the procedure
is a version.

Source: [tasks/the-readers-in-the-strict-staging.md](../tasks/the-readers-in-the-strict-staging.md)

## D132 · 2026-12-07 · This repository has the design reader read its commits

**Decision** — Ruled by the developer on 2026-12-07, in chat, asked whether this
repository itself should have it: "Yes, here too". `.claude/hooks/unities.json` holds
`"designReader": true`, and the *Unities* section of `CLAUDE.md` carries the sentence of
Appendix E. Source here is the scripts in `skills/unities-project/files/`; a commit that
changes only the runbook, the skill or the docs is not given to the design reader.
**Rejected** — No, the answer the runbook takes where the person has no view.
**Why** — Claude's reason when asking, which the developer took: this is the cheapest
place to learn how the reader behaves on a staged change, and what the plugin offers to
others is best run where it is made.

Source: [tasks/the-readers-in-the-strict-staging.md](../tasks/the-readers-in-the-strict-staging.md)

## D133 · 2026-12-07 · The two scratch runs count, with the plugin loaded and not installed

**Decision** — Ruled by the developer on 2026-12-07, in chat: "Yes, tick and record".
The last two acceptance boxes are ticked on runs Claude made in a scratch repository.
What the developer was told of them before ruling: that the repository was built by
hand and not by the skill, with no hooks bound; that the plugin was loaded from this
repository's folder (`--plugin-dir`) at 0.7.6 and not installed; and that the commit's
reader reported the false box as a finding and under its list of boxes, without the
words "question 4".

The scene's reader then found more in which the boxes were not met to the letter, none
of it told to the developer before the ruling:

- The commit's reader (the first of the two boxes) was run with no plugin loaded at
  all: its command had no `--plugin-dir`, and it needs none, the brief being a file in
  the repository. No request to it was kept as a file; what it was told is known from
  the command as it was given, and is quoted in the record below. The scratch
  repository has no compiled record, and its manifest lists a test file that was not
  copied in.
- The design reader (the second) ran in a second copy of that repository, not "the
  same repository"; the function it was given differs from the one beside it by two
  values, the status it asks for and the status it sets, not "only by a value"; and
  the one finding's heading is numbered, `### 5. Added beside: …`.
**Rejected** — Leaving both to the developer, as `CLAUDE.md` has it for a box that can
only be checked by running the plugin in a repository, and as Claude first did.
Rewording the two boxes to say "loaded": the boxes stay as they were written, and this
entry says in what they were not met to the letter.
**Why** — The developer asked why the runs were theirs, was told that the rule and not
any incapacity made them so, and that the installed plugin on this machine is 0.7.5,
which Claude would not replace unasked; then asked for the runs, and ruled on them when
they were reported. The brief's answer has no place for a question's number, so no
reader would write one.

Source: [tasks/the-readers-in-the-strict-staging.md](../tasks/the-readers-in-the-strict-staging.md)

## D134 · 2026-12-07 · The task closes on the two runs; the adoption and the upgrade are a task of their own

**Decision** — Ruled by the developer on 2026-12-07, in chat, after the reader's
findings above were put to them: "Yes, close it". The ruling on the last two boxes
stands with everything the entry above lists now known. The task closes with no
adoption or upgrade run that asks the design-reader question, writes `designReader` or
adds the two questions to an existing brief; those runs, and the fifth question raised
against the required doc line, are carried by
`tasks/run-an-adoption-and-an-upgrade-at-0-7-6.md`, opened in this scene.
**Rejected** — Keeping this task open until such a run: its boxes never asked for one,
and a new box here would be acceptance written after the work. Running the two boxes
again to the letter, in one repository, with the plugin installed and a function
differing by one value: what the runs were for, they showed.
**Why** — What the plugin ships was changed and read here; whether the skill carries
the changed runbook out as written is seen only by running it, which is a piece of work
with its own promise.

Source: [tasks/the-readers-in-the-strict-staging.md](../tasks/the-readers-in-the-strict-staging.md)

## D135 · 2026-12-07 · 0.8.0

**Decision** — Ruled by the developer on 2026-12-07, in chat: "Yes, make it 0.8.0". The
plugin is 0.8.0, the first version after 0.7.6, which changed what an adoption is. The
runbook's first line, `.claude-plugin/plugin.json` and the manifest carry it, with the
date unchanged, 2026-12-07. Nothing else of the procedure changes, so a repository at
0.7.6 that re-runs it gets the runbook copy's first line and the manifest's version, and
nothing more. The text that says "since 0.7.6" or "before 0.7.6", in the runbook, the
skill, the README and the spec, stays: that is the version the change came in. The form
is unchanged at 1.0.
**Rejected** — Leaving it at 0.7.6, with the change under a patch number. Renumbering
0.7.6, which is pushed. A minor number for 0.7.4 after the fact, when the validator and
the design reader were shipped: the developer raised it, and by D108 that version
changed no adoption, the two agents being planted nowhere and the runbook's text
untouched; it is also pushed.
**Why** — The same as D108, and done the same way: the minor number follows the version
that changed an adoption. Claude's reason for 0.7.6, that no script changed, is not what
the number marks.
Supersedes: D131

Source: [tasks/the-plugin-is-0-8-0.md](../tasks/the-plugin-is-0-8-0.md)

## D136 · 2026-12-07 · A patch number is part of the work; a minor or a major is the developer's

**Decision** — Ruled by the developer on 2026-12-07, in chat (quoted in `## Context`).
Whoever does a piece of work gives it its patch number, in the same commit, without
asking. A minor or a major number is chosen by the developer. Where the work changes
what an adoption is, which is what the minor number marks, whoever does it says so and
asks before the commit. `CLAUDE.md` (*Division of labour*) and `docs/SPEC.md`
(*Versions*) say so.
**Rejected** — Every version being the developer's to choose, as `CLAUDE.md` read
("decides versions") and as Claude took it: each change would then wait on a question,
and a repository gets a change only through a new version. Every version being part of
the work: the minor number says something to those who adopt, and what it says is the
developer's.
**Why** — The developer's words: without new versions the system does not work upon
update.

Source: [tasks/the-plugin-is-0-8-0.md](../tasks/the-plugin-is-0-8-0.md)

## D137 · 2026-12-09 · Before the first commit, the strict scene is measured from the empty tree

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

Source: [tasks/the-gate-answers-in-a-repository-with-no-commit.md](../tasks/the-gate-answers-in-a-repository-with-no-commit.md)

## D138 · 2026-12-09 · Left unchecked: adapted `--branch` with no `HEAD` and a target that resolves

**Decision** — In adapted, `--branch` with no `HEAD` and a target that resolves and has
adopted (a new repository that has fetched its remote's `main` before its first commit,
or an orphan branch in an adopted repository) still stops with
`git merge-base <target> HEAD exited 128` and exit 1. The gate is unchanged there.
**Rejected** — Answering it in this scene, as the strict case is answered: it was found
by the reader in a scratch repository, and has not happened in one.
**Why** — A check enters the gate because something happened (CLAUDE.md). The case
that happened, at Atrium's kickoff, was strict's; this one waits on the developer's
ruling.

Source: [tasks/the-gate-answers-in-a-repository-with-no-commit.md](../tasks/the-gate-answers-in-a-repository-with-no-commit.md)

## D139 · 2026-12-09 · Left unchecked, by the developer: adapted `--branch` with no `HEAD` and a target that resolves

**Decision** — Ruled by the developer on 2026-12-09, in chat: "Keep it unchecked". The
case stays as the decision above leaves it, until it happens in a repository.
**Rejected** — Answering it in this scene, as the strict case is answered.
**Why** — It was found by a reader in a scratch repository, not in a repository's work,
and the developer keeps the gate to what has happened.

Source: [tasks/the-gate-answers-in-a-repository-with-no-commit.md](../tasks/the-gate-answers-in-a-repository-with-no-commit.md)

## D140 · 2026-12-17 · A record says who someone is in the case; a name only attributes

**Decision** — A task file, a box, a review item, a decision, a comment in the code and
a commit message name a person by their role in the case: the developer, the assignee,
the reviewer, the project owner, the client, a user. A thing that is someone's is named
the same way: a development machine. A name is written only where it attributes: who
raised, validated or reviewed a thing, a commit's author, a copyright line. A quote
keeps its words. An agent that cannot tell who someone is in the case asks. Where no
role says more, the word is the maintainer.
**Rejected** — One fixed word for every case, "the developer" or "the maintainer": the
person is a developer in one scene, the project owner in the next and the client in a
third, and one word would be wrong in two of them. Forbidding the name everywhere,
attribution included: who raised or validated a thing is a fact about a person, and the
developer said those lines are fine. Leaving it to each deployment's `CLAUDE.md`: that
is what was tried, and the name came back.
**Why** — A name in a box or a heading makes the work read as one person's habit, and
makes a check look like it belongs to whoever is named and not to whoever holds the
role. D96 rejected "the maintainer" as the word for the person in a scene, and that
stands: in a scene the word is still the developer. The maintainer is only the word for
the case no role covers.

Source: [tasks/a-record-names-a-role-not-a-person.md](../tasks/a-record-names-a-role-not-a-person.md)

## D141 · 2026-12-17 · The rule is prose in 4.7 and the standing paragraphs; records already written keep their names

**Decision** — 4.7 states the rule once, as *Who a record names*. Both standing
paragraphs of Appendix E carry it as an instruction, since that paragraph is what an
agent in a deployment reads. 4.8 tells the guide to say it, and the template's Context
line asks for a role. No task file or compiled decision written before today is edited,
here or in a deployment.
**Rejected** — Rewriting the names out of earlier records: a record is not rewritten,
as D96 already ruled for this repository. Putting the rule only in the runbook: a
deployed runbook is read at adoption, not at each task.
**Why** — What went wrong was a silence an agent filled with the name it knew. The fix
belongs in what the agent reads every session.

Source: [tasks/a-record-names-a-role-not-a-person.md](../tasks/a-record-names-a-role-not-a-person.md)

## D142 · 2026-12-17 · Left unchecked: a person's name in a record's prose

**Decision** — The gate does not refuse a box, a heading or a record that names a
person. The item's case is `a name in a box or a review heading → the gate is
unchanged`.
**Rejected** — A check in this scene that reads a list of names from the configuration
and refuses them outside an attribution.
**Why** — The case happened in a repository, so the developer may let it into the gate;
that ruling is theirs and has not been given. A check would need the names kept in each
repository's configuration and a rule for what counts as an attribution, which is a
script, a test and a scene of its own.

Source: [tasks/a-record-names-a-role-not-a-person.md](../tasks/a-record-names-a-role-not-a-person.md)

## D143 · 2026-12-17 · 0.8.2

**Decision** — The plugin is 0.8.2: the runbook's first line,
`.claude-plugin/plugin.json` and both manifests.
**Rejected** — Holding the change for the next version that changes a script.
**Why** — A change to the procedure is a version (`CLAUDE.md`, *Code rules*). It adds a
sentence to what a deployment's agent reads and changes nothing in what an adoption is.

Source: [tasks/a-record-names-a-role-not-a-person.md](../tasks/a-record-names-a-role-not-a-person.md)

## D144 · 2026-12-17 · In this repository an attribution still says the developer

**Decision** — 4.7 lets a name attribute, in any repository. This repository does not
use that: its records go on saying the developer in an attribution, as D96 ruled, and
`CLAUDE.md` says so.
**Rejected** — Superseding D96 so that records here name who raised a thing: the
developer said such a line is fine, not that it is wanted, and nothing here needs it
while one person holds every role.
**Why** — A deployment with several people needs to say which of them raised or
validated a thing. Here there is one, and D96 is not reopened for a permission nobody
asked to use.

Source: [tasks/a-record-names-a-role-not-a-person.md](../tasks/a-record-names-a-role-not-a-person.md)

## D145 · 2026-12-17 · A re-run adds the sentences an installed standing paragraph lacks

**Decision** — 4.6: where a standing paragraph is there from an earlier version, the
re-run adds the sentences of this version's paragraph that it lacks, each where Appendix
E has it, keeps whatever else the repository changed, and reports what it added.
Appendix E's first paragraph says `<who>` is a role, never a name.
**Rejected** — Leaving 4.6 as it was, with the rule reaching only new adoptions: the
promise is about repositories that are already adopted. Replacing an installed
paragraph whole: it would drop what the repository changed in it.
**Why** — The reader's third finding was not this change's fault, and this change's
promise does not hold without it. It follows what 4.6 already does for
`docs/reviewer.md`.

Source: [tasks/a-record-names-a-role-not-a-person.md](../tasks/a-record-names-a-role-not-a-person.md)

## D146 · 2026-12-17 · Left unchecked, by the developer: a person's name in a record's prose

**Decision** — Ruled by the developer on 2026-12-17, in chat: "I don't want this
personal preference to be included as a gated practice in Unities." The gate does not
check whom a record names, and the case is not waiting on a later ruling.
**Rejected** — Letting the check in because the case happened in a repository.
**Why** — That a case happened lets the developer admit a check; it does not oblige
them. Whom a record names is a matter of how a project speaks, and the gate refuses
incomplete scenes, not wording.

Source: [tasks/a-record-names-a-role-not-a-person.md](../tasks/a-record-names-a-role-not-a-person.md)

## D147 · 2026-12-17 · A record states roles; what a role is called is the repository's choice

**Decision** — The rule in 4.7 is stated as what a record does, not as what it must
avoid: it refers to a person by the role they hold in the case. The roles people hold in
a repository are the ones its standing paragraph and guide use, and what each is
called is the repository's choice; it may call one by a person's name where it means to.
Where it made no such choice a role is called by its common word, and the maintainer is
the word where no role says more. An agent that cannot tell the role asks. An attribution
may name who did a thing. The paragraph is titled *A record states roles*, and the
standing paragraphs, Appendix E's first paragraph, 4.8, the template and `CLAUDE.md` here
say the same, with no sentence that forbids a name. As before, 4.7 states the rule once
and the standing paragraphs carry it as an instruction, since that paragraph is what an
agent in a deployment reads; and no task file or compiled decision written before today
is edited, here or in a deployment.
**Rejected** — Keeping the wording of 0.8.2, "not their name" and "never with a name":
it ships one person's preference to every adoption as a prohibition. Taking the rule out
of the plugin and leaving it to each person's own instructions: stating roles is useful
to any repository, whatever it calls them. A list of roles in the configuration: nothing
reads it, and the standing paragraph already says who does what.
**Why** — The developer, the same day, in chat: "we're not saying 'don't use names',
we're saying 'state roles'", and "explicit roles (which can be 'Erez' if someone really
wants to)", so that it does "not come up as a 'my way or the highway'". A role is what
makes a box or a ruling someone's; a name is one thing a repository may call a role, and
whether it does is its own business. The task's promise is met in the developer's own
repositories by what they call their roles, not by a rule about names.
Supersedes: D140, D141

Source: [tasks/a-record-names-a-role-not-a-person.md](../tasks/a-record-names-a-role-not-a-person.md)

## D148 · 2026-12-17 · A re-run adds the sentences an installed paragraph lacks and replaces the ones reworded

**Decision** — 4.6: where a standing paragraph is there from an earlier version, the
re-run adds the sentences of this version's paragraph that it lacks, each where Appendix
E has it, puts this version's wording in place of a sentence it reworded, keeps whatever
else the repository changed, and reports what it added and what it replaced. Appendix
E's first paragraph says `<who>` is the role 3.2 found, as the repository calls it.
**Rejected** — Only adding what is lacking, as 0.8.2 said: a deployment at 0.8.2 would
then carry both sentences, one forbidding a name and one not. Replacing an installed
paragraph whole: it would drop what the repository changed in it.
**Why** — 0.8.3 rewords a sentence that 0.8.2 added, and a deployment may hold it. The
rest is D145 as it was, restated because that decision also said `<who>` is never a
name.
Supersedes: D145

Source: [tasks/a-record-names-a-role-not-a-person.md](../tasks/a-record-names-a-role-not-a-person.md)

## D149 · 2026-12-17 · 0.8.3

**Decision** — The plugin is 0.8.3: the runbook's first line,
`.claude-plugin/plugin.json` and both manifests.
**Rejected** — Changing 0.8.2 in place.
**Why** — 0.8.2 is pushed, and a change to the procedure is a version.

Source: [tasks/a-record-names-a-role-not-a-person.md](../tasks/a-record-names-a-role-not-a-person.md)

## D150 · 2026-12-19 · In strict a fix is read by a new reader, and a review box is ticked only on a reader's finding

**Decision** — Ruled by the developer on 2026-12-19, in the words quoted in
`## Context`. After a reading that found something, the fixes are staged and the scene
is read again, by a reader that has seen neither the work nor the fix, and by the design
reader too where the fixes changed source and the repository chose one. A review box is
ticked when a reader that read the fix found it to hold. A reading is clean when the
reader says all five hold and the design reader, where run, reports nothing but what a
decision in the task file answers or what was already there in `HEAD`. After a clean reading the
scene gets only the ticks that reading gives, the `Reviewed by:` line and the compiled
record. Runbook 4.7 said the agent ticks a review box "the reader found to hold"; it now
says that in strict this is the only way one is ticked.
**Rejected** — What happened: the agent ticks the boxes from its own reading of its fix
and the record says no reader saw it. That is a true record of an unread commit. Asking
the developer whether to read the fixes: the readers are part of the unit, not an
option. Counting a design finding that a decision already answers against a clean
reading: that reader may not read the decisions and reports such a case every time, so
no reading would ever be clean.
**Why** — A fix is a change, and a change nobody else read is what the reader is there
to prevent. `tasks/the-readers-in-the-strict-staging.md` closed on a record that ends
"nothing has read the scene since"; that was within the rule as it stood, and is not
after this.

Source: [tasks/a-fix-is-read-before-the-commit.md](../tasks/a-fix-is-read-before-the-commit.md)

## D151 · 2026-12-19 · An unread scene is committed only on the developer's order, given after they were told

**Decision** — Ruled by the developer on 2026-12-19, as quoted. A scene with a review
box open, or one ticked that no reader found to hold, is not committed and nothing of it
is pushed, unless the person orders it after being told what has not been read or does
not hold. The order is a decision in the task file, and `Reviewed by:` says what no
reader saw. Two readings of the developer's words here are Claude's. "Push" is taken as
commit and push: in strict the scene ends at the commit. "Unticked boxes" is taken as
review boxes, and boxes ticked unread with them: an acceptance box that can only be
checked by running the program is left open and handed over by rule (4.7), and a strict
commit carries such boxes as before.
**Rejected** — No exception: the developer keeps the say. Taking the disclosure for the
order, as the agent in the case did when it said the commit was ready and mentioned the
unread fixes beside it.
**Why** — The developer's ruling. The order must come after the telling, or it is not an
order about this.

Source: [tasks/a-fix-is-read-before-the-commit.md](../tasks/a-fix-is-read-before-the-commit.md)

## D152 · 2026-12-19 · The third reading of fixes that still finds something stops the fixing

**Decision** — The count is the developer's, from the sequence quoted in `## Context`:
the reading of the work, then two readings of fixes, each answered; the next reading
that is not clean is not answered. That is the scene's fourth reading and the third
of fixes. The agent tells the person what each round found and what was changed for it,
what the last found, and its own view of each of those: a fault, a case that will not
happen, or a matter of wording. The person rules on each. One ruled left gets a decision
with their reason and no review item, as a design finding that is left
(`tasks/the-readers-in-the-strict-staging.md`); one ruled fixed is fixed and read, and
any later reading that is not clean is theirs too. Claude's choice within the ruling:
the count is of readings that were not clean, not of one finding that comes back.
**Rejected** — Counting only a finding that returns, which is how the developer put it
("something is being ping-ponged"): each reader is new and words a thing its own way, so
whether two findings are one is a judgment the agent would make in its own favour, and a
reader that finds something new every round holds the commit just the same. No bound, as
the first decision alone would leave it. Stopping at the first finding the agent
disagrees with: the reader's finding is answered or decided, as before; the stop is for
when that has not ended.
**Why** — The developer: the readers "may find something that will keep popping up, ad
infinitum". Whether a finding is worth a fourth fix is theirs to say, and they can only
say it if the agent stops.

Source: [tasks/a-fix-is-read-before-the-commit.md](../tasks/a-fix-is-read-before-the-commit.md)

## D153 · 2026-12-19 · Strict only; the adapted paragraph and the brief are unchanged

**Decision** — Both rules are in the strict paragraph of Appendix E and are headed
*(strict)* in Appendix G. The adapted paragraph is unchanged. So is the brief: a reader
is not told which round it is.
**Rejected** — The same sentences in adapted, for the developer's side before the pull
request. Telling a reader what earlier rounds found, so it does not repeat them: it sees
the earlier review sections in the task file it is given, and question 2 already asks it
whether each holds.
**Why** — The developer asked for strict. In adapted the scene is read again at the
merge and the gate there refuses a review item with an open box, so an unread fix does
not merge unread. If the same fault shows on a developer's side there, it is a task.

Source: [tasks/a-fix-is-read-before-the-commit.md](../tasks/a-fix-is-read-before-the-commit.md)

## D154 · 2026-12-19 · Left unchecked: a strict commit with an open review box, or with fixes no reader read

**Decision** — The gate is unchanged. At a strict commit it lets through a review item
with an open box, as before, and it cannot see who ticked a box or which reading
`Reviewed by:` names. The rule is an instruction of the standing paragraph, and runbook
4.11 lists it among what the gate cannot tell.
**Rejected** — Refusing a strict commit that holds an open review box, as the gate does
at a pull request.
**Why** — What happened in the repository was boxes ticked unread, which no script can
see. An open review box at a strict commit did not happen, and a refusal would have no
way to let through the commit the developer orders. This is Claude's ruling to propose;
the developer has not ruled on it.

Source: [tasks/a-fix-is-read-before-the-commit.md](../tasks/a-fix-is-read-before-the-commit.md)

## D155 · 2026-12-19 · 0.8.4

**Decision** — The runbook's first line, `.claude-plugin/plugin.json` and both manifests
carry 2026-12-19 and 0.8.4.
**Rejected** — 0.9.0.
**Why** — A re-run adds sentences to an installed strict paragraph (4.6), as 0.8.2 and
0.8.3 did. No script changed and an adoption asks nothing new.

Source: [tasks/a-fix-is-read-before-the-commit.md](../tasks/a-fix-is-read-before-the-commit.md)

## D156 · 2026-12-21 · At a pull request a finding is answered by the change or ruled left by whoever merges

**Decision** — Ruled by the developer on 2026-12-21, in chat, in the words quoted in
`## Context`. A finding of the validator is answered by the change, or whoever merges
rules that it is left. Their ruling is an entry under `## Decisions` in the task file,
which says who ruled, by role, names the case and gives their reason. The validator reads
the decisions before it writes a finding; one such an entry answers is counted and named
in the header, is not written as an item, and does not decide the recommendation. An
entry that records no ruling by whoever merges answers nothing. Design findings at a pull
request are unchanged: whoever merges already chooses which of them are kept.
**Rejected** — Any decision in the task file answering a finding, whoever wrote it: the
developer would answer their own review, and a tool that reads only the recommendation
would merge on it. Having the readers pass over a planted file that matches the manifest,
which Claude proposed first: the manifest's hashes are written in the same pull request,
so a gate edited by hand with its hash retyped would be passed over as the plugin's.
**Why** — A reader's finding that no change to the code can answer came back every
round, and the pull request could not merge on anything but the lead giving up. The
validator cannot check who wrote an entry; it names the entry in its answer, and whoever
merges reads that answer and knows whether the ruling is theirs.

Source: [tasks/a-finding-ruled-left-does-not-send-a-pull-request-back.md](../tasks/a-finding-ruled-left-does-not-send-a-pull-request-back.md)

## D157 · 2026-12-21 · The item of a finding ruled left is taken out of the review

**Decision** — Ruled by the developer on 2026-12-21, in chat. When a finding already
written as a review item is ruled left, the item is taken out of the `## Review` section
and the decision is its record, as in strict a finding ruled left has a decision and no
item.
**Rejected** — Keeping the item and having the validator report its boxes as holding
because a decision answers them: a box would be ticked for a line the program does not
hold, which the rule for review items forbids, and the gate at the pull request cannot
tell such a tick from any other.
**Why** — The gate refuses a pull request with an open review box, so an item that
stays open holds the merge whatever was ruled.

Source: [tasks/a-finding-ruled-left-does-not-send-a-pull-request-back.md](../tasks/a-finding-ruled-left-does-not-send-a-pull-request-back.md)

## D158 · 2026-12-21 · A fault a reader finds in a planted file at an upgrade is ruled on and sent to the plugin

**Decision** — Runbook Appendix G says that at an upgrade a reader may find a fault in
what the plugin planted; that such a fault is put to whoever merges and, ruled left, is
sent to the plugin as the reader wrote it; and that the planted copy is not edited to
answer it. The same answers a reader that reports the upgrade's change to
`docs/reviewer.md`. The developer agreed to the general rule; that the upgrade is named
in the runbook as a case of it is Claude's choice within the ruling.
**Rejected** — Leaving the upgrade unnamed, as one more case of the general rule: the
agent in the case did have the general idea, recorded the findings as the plugin's, and
still ended by editing a planted script. Saying which copy of the brief a tool gives a
reader: `agents/validator.md` already says the brief is read as the branch has it, and
what a tool hands a reader in its own prompt is the tool's.
**Why** — It is the case that happened, and what was done there, a planted script
changed in place with its hash rewritten, is what the manifest exists to prevent.

Source: [tasks/a-finding-ruled-left-does-not-send-a-pull-request-back.md](../tasks/a-finding-ruled-left-does-not-send-a-pull-request-back.md)

## D159 · 2026-12-21 · The ruled-left findings go on header lines, not under a new `Scope:` value

**Decision** — The validator's answer gains two kinds of header line, written only when
there is such a finding: `Ruled left: <n>`, and one `Left: <the finding> — <the
decision's title>` for each. The header keys that were there, the item shape and the two
`Scope:` values are as they were.
**Rejected** — A third value, `Scope: ruled left`, on an item: `docs/pull-request-readers.md`
records that a merging tool reads the `Scope:` line and writes this pull request's items
into the task file, and what it does with a value it does not know is not known here.
Reporting such a finding as `Scope: already there`, which a tool already shows and does
not send back: it is not true of the finding.
**Why** — A tool reads everything before the first `### ` as `Key: value` lines, and one
is known to add keys of its own there, so a new key is the change least likely to break
a parser. No tool has been run on the new lines.

Source: [tasks/a-finding-ruled-left-does-not-send-a-pull-request-back.md](../tasks/a-finding-ruled-left-does-not-send-a-pull-request-back.md)

## D160 · 2026-12-21 · The adapted standing paragraph gets one sentence; the strict paragraph and the brief are unchanged

**Decision** — The adapted paragraph of Appendix E gains one sentence, after the one on
review items, which a re-run adds to an installed paragraph (4.6). The strict paragraph,
this repository's `CLAUDE.md`, the brief in Appendix G and `docs/reviewer.md` are
unchanged.
**Rejected** — Leaving the rule in Appendix G alone: the agent that answers a review
round reads the standing paragraph, and the agent in the case had only that. The same
sentence in strict: a strict repository has no pull request and no one who merges, and a
finding left there is already the person's to rule on.
**Why** — The rule is an instruction to the developer's agent, and the paragraph is
where such instructions reach it.

Source: [tasks/a-finding-ruled-left-does-not-send-a-pull-request-back.md](../tasks/a-finding-ruled-left-does-not-send-a-pull-request-back.md)

## D161 · 2026-12-21 · Left unchecked: who wrote the decision that records a ruling

**Decision** — The gate is unchanged. It cannot tell a ruling by whoever merges from an
entry the developer wrote that claims one, and neither can the validator.
**Rejected** — A check of the entry's author against the commit's, or a form for a
ruling that the gate parses.
**Why** — It has not happened in a repository. The validator names each such entry in
its answer, which is read by the person whose ruling it claims to be. This is Claude's
ruling to propose; the developer has not ruled on it.

Source: [tasks/a-finding-ruled-left-does-not-send-a-pull-request-back.md](../tasks/a-finding-ruled-left-does-not-send-a-pull-request-back.md)

## D162 · 2026-12-21 · 0.8.5

**Decision** — The runbook's first line, `.claude-plugin/plugin.json` and both manifests
carry 2026-12-21 and 0.8.5.
**Rejected** — 0.9.0.
**Why** — A re-run adds one sentence to an installed adapted paragraph, as 0.8.2 to
0.8.4 added to the strict one. No script changed and an adoption asks nothing new.

Source: [tasks/a-finding-ruled-left-does-not-send-a-pull-request-back.md](../tasks/a-finding-ruled-left-does-not-send-a-pull-request-back.md)

## D163 · 2026-12-21 · One person who is both the developer and whoever merges rules, as whoever merges

**Decision** — Appendix G says that a developer who does not merge does not rule on
their own review, that no agent rules, and that where one person holds both roles they
rule and the decision names them as whoever merges. The README and 4.8 say the same.
This is Claude's reading of the developer's "whoever merges", made to answer the first
cold reader's finding; the developer has not ruled on this case.
**Rejected** — Barring a person who holds both roles, which the first wording did by
saying the developer does not rule: such a repository would have no one to rule, and the
case in `## Context` ended with the person who merges having to rule. Leaving it unsaid.
**Why** — The ruling belongs to the role that decides the merge. What the rule keeps
out is an agent answering its own review, and a developer answering a review that
someone else must still accept.

Source: [tasks/a-finding-ruled-left-does-not-send-a-pull-request-back.md](../tasks/a-finding-ruled-left-does-not-send-a-pull-request-back.md)

## D164 · 2026-12-22 · The changelog compiler compares the last release with `HEAD`, by the gate's rule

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

Source: [tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md](../tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md)

## D165 · 2026-12-22 · The `Recorded in` line names the commit that wrote the printed text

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

Source: [tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md](../tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md)

## D166 · 2026-12-22 · A new record held word for word in two task files is printed once

**Decision** — A record `HEAD` holds word for word in more than one task file, and the
pairing leaves new in each, is printed once, under the first of those files in path
order, as the promise says once. Where one copy is paired with a gone record, the block
gives the correction to the copies in path order, and a copy left new is printed under
its own file. Claude's, answering the second and third cold readers.
**Rejected** — Printing it under each file: the same words twice in one release.
**Why** — The changelog says what was done, and one piece of work is one entry.

Source: [tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md](../tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md)

## D167 · 2026-12-22 · The promise reaches the last release, not every earlier one

**Decision** — Ruled by the developer on 2026-12-22. The promise reads "was not in the
last release" where it read "was in no earlier release". A record that was in an earlier
release, was gone at the last one and is back is printed again.
**Rejected** — Comparing `HEAD` with every release tag: one more comparison per release,
for a record taken out of a release and put back after it.
**Why** — The compiler compares two states, and the last release is the one it is given.

Source: [tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md](../tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md)

## D168 · 2026-12-22 · The rule is written in both scripts, and a test holds them to one answer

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

Source: [tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md](../tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md)

## D169 · 2026-12-22 · The gate's rule is one block of functions, the same text in both scripts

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

Source: [tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md](../tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md)

## D170 · 2026-12-22 · The compiler reads the task files the gate reads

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

Source: [tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md](../tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md)

## D171 · 2026-12-22 · Left unchecked: where a scene's base is not the last release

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

Source: [tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md](../tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md)

## D172 · 2026-12-22 · A record moved word for word into another task file is the release's own

**Decision** — The compiler pairs records across all task files, so a record of the last
release that `HEAD` holds word for word in another file is old and is not printed, and
the gate takes it for the base's own. The two agree, and a test shows it (Acceptance).
This is Claude's reading of the rule the developer ruled on.
**Rejected** — Leaving the case unchecked: the rule answers it, and it agrees with the
gate.
**Why** — A move is not new work, and both scripts read it as none.

Source: [tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md](../tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md)

## D173 · 2026-12-22 · Acceptance recast for one rule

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

Source: [tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md](../tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md)

## D174 · 2026-12-22 · 0.9.0

**Decision** — Ruled by the developer on 2026-12-22: "make it a 0.9.0". The runbook's
first line, `.claude-plugin/plugin.json` and both manifests will carry 0.9.0.
**Rejected** — 0.8.6.
**Why** — On the same history, an adopting repository's next changelog can come out
other than 0.8.5 would print it, though what the gate refuses and the set of files an
adoption plants do not change.

Source: [tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md](../tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md)

## D175 · 2026-12-22 · The task is built in two scenes, the gate's first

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

Source: [tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md](../tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md)

## D176 · 2026-12-27 · The layers of what the plugin ships are named, and the one cold reading is in the core

**Decision** — Ruled by the developer on 2026-12-27, in chat, on the first proposal as
Claude put it that day ("the rest as you suggested"): it is taken. `docs/SPEC.md`, the README and
runbook §0 say which of what the plugin ships is the form, which the record's staging,
which the presence gate, which the one cold reading of the record, and which the reading
discipline. The first four are the core. The names are these until the build finds
better ones, by a decision.
**Rejected** — Leaving all but the form under the one word "tooling". Counting the cold
reading with the reading discipline.
**Why** — Within what §0 calls tooling nothing tells the four apart, so a repository
that adopts cannot tell what the essay says the unities force from the way of reviewing
work that came with it. The cold reading is in the core because §0 quotes "the check belongs in the same
gesture as the writing" in the form's statement on action.

Source: [tasks/the-form-and-the-reading-discipline-are-told-apart.md](../tasks/the-form-and-the-reading-discipline-are-told-apart.md)

## D177 · 2026-12-27 · The reading discipline is not made a choice; D123 stands

**Decision** — Ruled by the developer on 2026-12-27, in chat ("Keep the rounds"). The
second proposal is rejected as written, and so is the narrower one Claude put that day.
The brief keeps its five questions in every repository, as D123 has it, and the rounds
of Appendix G (*A fix is read too*, *When the readings do not end*) stay the rule of
every repository staged strict, unchanged (this file's decision *A reading of fixes
reads the whole scene, as at 0.8.5*). The design reader stays the one chosen part
(D122).
**Rejected** — The second proposal: the rounds, the rulings and the brief's questions 2
to 5 installed on a yes. The narrower one: the brief whole, the rounds installed on a
yes, and by default one reading, after which the agent says what no reader has seen and
the developer decides.
**Why** — D123's reason holds: one reader answering five questions is no further step,
and two texts of the brief are worse than one. The rounds were made at 0.8.4 because an
agent ticked its own boxes on fixes no reader had read; a default without them brings
that back.

Source: [tasks/the-form-and-the-reading-discipline-are-told-apart.md](../tasks/the-form-and-the-reading-discipline-are-told-apart.md)

## D178 · 2026-12-27 · The third proposal is withdrawn

**Decision** — Withdrawn by Claude on 2026-12-27, in chat, and the developer agreed
("the rest as you suggested"). No rule is made for what enters a standing paragraph.
**Rejected** — The third proposal: a sentence enters a standing paragraph because
something happened, as a check enters the gate.
**Why** — It would have kept out little. The sentences of 0.8.4 on reading a fix came
from a case in a repository staged strict, and those of 0.8.5 from a pull request in one
staged adapted; only the stop at the third reading was foreseen by the developer and not
seen. The gate grew by half again under the same rule. What a standing paragraph
suffers from is that each case adds sentences to it and none leaves; where a sentence
goes answers that, which is the decision on sorting what arrives.

Source: [tasks/the-form-and-the-reading-discipline-are-told-apart.md](../tasks/the-form-and-the-reading-discipline-are-told-apart.md)

## D179 · 2026-12-27 · What arrives is sorted as it arrives, in this repository only

**Decision** — Ruled by the developer on 2026-12-27, in chat, on the fourth proposal as
Claude put it that day, which changed it: it is this repository's only; its last
sentence, "Into the core it comes by the third proposal's rule", falls with that
proposal; the places it sorts by gain the reading discipline and a part one staging
has; and it says where what a task adds is written. A task opened here says in its `## Context` which it would change: the
form, the core, the reading discipline that every repository carries, or a part a
repository chooses or one staging has. What it adds to the procedure goes into that
part's text. The rule is a line in this repository's `CLAUDE.md` and `tasks/README.md`.
**Rejected** — Writing it into the planted `tasks/README.md` and template (runbook
Appendix D), for every repository.
**Why** — Only the plugin's repository has a form, a core and chosen parts to sort by. A
repository that adopts has its own work, and the line would say nothing there.

Source: [tasks/the-form-and-the-reading-discipline-are-told-apart.md](../tasks/the-form-and-the-reading-discipline-are-told-apart.md)

## D180 · 2026-12-29 · The rulings are recorded now and built in a later scene

**Decision** — This commit carries this task's six other decisions and ticks the first
acceptance box. The spec, the README, §0, `CLAUDE.md` and `tasks/README.md` are changed
in a scene after it. Appendix G, the standing paragraphs and the scripts are not
changed, and an adoption asks nothing new. §0 is the runbook's, which every adoption
plants whole, so the planted file does change: the third acceptance box applies, that
scene carries a version, and the developer is asked for it. Claude would call it a
patch. No number is given here: 0.8.6 is the first scene of the changelog task's (D175),
and that task is built first (this file's decision *The changelog task is built first*).
The Promise's second half, "I can take
the first without the second", is not kept by these rulings, since the brief's five
questions are in every repository, the rounds in every one staged strict, and only the
design reader is chosen; whether the Promise is recast is asked of the developer before
the last box is ticked.
**Rejected** — Building the rulings in the scene that records them.
**Why** — What a change needs is a decision before it is built, and the version this
build carries depends on another task's, which is built before it.

Source: [tasks/the-form-and-the-reading-discipline-are-told-apart.md](../tasks/the-form-and-the-reading-discipline-are-told-apart.md)

## D181 · 2026-12-29 · A reading of fixes reads the whole scene, as at 0.8.5

**Decision** — Ruled by the developer on 2026-12-29, in chat ("Drop it"). On 2026-12-27
the developer had ruled, on an alternative Claude put that day, that a reading of fixes
be held to the fix; that ruling was written into this file and not committed, and it is
dropped. Appendix G's *A fix is read too* and *When the readings do not end* stay word
for word as they are at 0.8.5, and D150 and D153 stand whole: a reading of fixes is
given the staged scene, a reading is clean as D150 has it, and a reader is not told
which round it is.
**Rejected** — Holding a reading of fixes to the fix: it answers whether each finding of
the reading before is answered, asks the brief's questions of what the fixes changed,
and what it reports of text an earlier reading read does not keep it from being clean.
**Why** — It would reverse part of D150 and part of D153, which rejected telling a
reader what earlier rounds found. The ground for it is one task: only the changelog
task is known to have reached the stop, and some of what its later readers found was in
text the fixes had written, which the rule would not have kept out; at 0.8.4 and 0.8.5
the readings came back clean at the second or the third. Its cost showed twice in this
task's opening: the second reader found the form misdescribed in text the first had
read, and the third found the pull-request readers' runs misstated in text the second
had read. Those were in a check of facts Claude added to the brief. The stop at the
third reading of fixes already bounds what the rounds cost.

Source: [tasks/the-form-and-the-reading-discipline-are-told-apart.md](../tasks/the-form-and-the-reading-discipline-are-told-apart.md)

## D182 · 2026-12-29 · The changelog task is built first

**Decision** — Ruled by the developer on 2026-12-29, in chat ("The changelog task"), on
Claude's recommendation. Both scenes of
`tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md` are built before
this task's build. Their versions stay as D174 and D175 give them, 0.8.6 and 0.9.0, and
this task's build takes a number after them, for which the developer is asked then.
**Rejected** — Building this task first, with a decision in the changelog task that
gives its scenes other numbers.
**Why** — Two decisions already give those numbers, and this task's build needs nothing
the changelog task waits on. Both builds change `docs/SPEC.md` and the runbook, in
different places, so they are built one after the other and not side by side.

Source: [tasks/the-form-and-the-reading-discipline-are-told-apart.md](../tasks/the-form-and-the-reading-discipline-are-told-apart.md)

## D183 · 2026-12-30 · The form is 1.1: its statement on action is the one record, without the check

**Decision** — Ruled by the developer on 2026-12-30, in chat ("We change the form").
The form moves from 1.0 to 1.1. Its statement on action reads: "there is one record, and
anything else is derived from it, never kept in parallel". The sentence "the check
belongs in the same gesture as the writing" is no longer quoted in it. The principle and
the statements on place and on time are as they were, and the form is still four
statements quoted from the essay. D38 is superseded for the check only: that a staging
is not part of the form stands, and so does that everything else the plugin ships is
tooling, whose parts the other task names. The developer left the number open ("1.0.1 or
whatever"); 1.1 is Claude's, since the form's number has two parts, and it is the
developer's to change before the form's new text is built. Until that build, §0, the
README, the spec and `CLAUDE.md` read 1.0, and the form a repository holds to is the one its planted
runbook states.
**Rejected** — Keeping the sentence in the form and leaving open who performs the
check, the developer or a reader, which Claude recommended that day. Removing the
sentence without a new form version.
**Why** — In the developer's words, a check in the concept is "like saying you cannot
commit until your boss code reviews it", and the Unities are a discipline and not a
methodology. What the concept asks is that code, test, document and record are one
scene; whether that scene is read, and by whom, is the choice of the repository that
adopts. D38 kept the sentence so that a check would be in the form and only the reader
in the tooling; the developer now holds that this was the mistake.
Supersedes: D38

Source: [tasks/the-check-leaves-the-form.md](../tasks/the-check-leaves-the-form.md)

## D184 · 2026-12-30 · The form's new text is built with the other task's build

**Decision** — This scene opens the task and records the ruling; it changes no file but
this one, the other task's file and the compiled record. §0, the README, the spec,
`CLAUDE.md` and the skill, which today counts the review in the unit, are changed in the build
of `tasks/the-form-and-the-reading-discipline-are-told-apart.md`, which makes the
readers a repository's choice, and the two arrive in one plugin version, for which the
developer is asked. The essay is not touched by Claude unless its author asks.
**Rejected** — Building the form's text in this scene. A plugin version for the form
alone, before the readers are a choice.
**Why** — A runbook whose form asks for no check and whose procedure still prescribes a
reader in every repository would say two things. The other task's build waits on the
changelog task (D182), so this one does too.

Source: [tasks/the-check-leaves-the-form.md](../tasks/the-check-leaves-the-form.md)

## D185 · 2026-12-30 · The reader, the validator and the design reader are tools a repository chooses

**Decision** — Ruled by the developer on 2026-12-30, in chat: "all three are tools", and
"the Unities don't dictate a tool". What the Unities hold a repository to is code, test,
doc line and record in one scene, in either staging, and the gate checks that they are
there. The cold reader of the record, with its brief and the rounds of Appendix G, the
validator and the design reader are tools the plugin offers. A repository takes all of
them, some or none, and is asked at adoption and at an upgrade. In which staging each is
asked, and what the answer is where no one has a view, is settled in the build; until
then D127 stands, and the design reader is asked about in strict only. The procedure says what
the tools assume: a small scene, one bug, feature or fix in one task, with its test and
its doc line, which is what the Unities already ask.

By proposal. The first is changed: the layers are named, as D176 had it, in
`docs/SPEC.md`, the README and §0, and they are the form, the record's staging and the
presence gate, which are the core, and the tools; the one cold reading is a tool and not
in the core. The second is taken and carried further than it was written: not only the
rounds and the brief's questions 2 to 5 are a choice but the reader whole, and the
validator. The third stays withdrawn (D178). The fourth is in the next decision.

Of D123 this stands: where the reader is taken, its brief is one text with five
questions, and the two newer ones are not a further choice. This falls: that they are
asked in every repository, in both stagings. D122 and D124, the design reader chosen and
its answer kept in `unities.json`, stand. D181 stands: where the reader is taken, a
reading of fixes is as it has it, and the stop at the third reading of fixes is what
bounds the rounds. D150's rule stands there too: in strict a fix is read by a new
reader, a review box is ticked only on a reader's finding, and the developer is not
asked each time whether the fixes are read. Its ground, that the readers are "part of
the unit, not an option", no longer holds for whether a repository has a reader. The Promise stands as written, both halves, and is not recast. That
the form itself no longer asks for a check is the decision of
`tasks/the-check-leaves-the-form.md`.
**Rejected** — One cold reading in the core and the rest chosen, which Claude
recommended that day. D177: the reading in every repository and the design reader the
one chosen part.
**Why** — In the developer's words of 2026-12-30: review was first meant as part of the
unit, but "review begat validator, begat design reader, begat the whole idea of the
Unities becoming less united"; the three are the tools that make the work better, and
they work only where the scene is small, which the Unities see to. A concept that
prescribes a reader is "like saying you cannot commit until your boss code reviews it".
On 2026-12-27 the developer had ruled "Keep the rounds" (D177). On 2026-12-30 they asked
Claude what the Promise's two halves mean, and then said what they had meant by these rulings: a
repository may take the Unities alone, or any of the tools, and for one that takes the
reader the rounds with their stop are the way to keep a commit from becoming "a
whirlwind of reading". The rounds are kept, then, where the reader is; what falls is
that every repository has it.
Supersedes: D123, D176, D177

Source: [tasks/the-form-and-the-reading-discipline-are-told-apart.md](../tasks/the-form-and-the-reading-discipline-are-told-apart.md)

## D186 · 2026-12-30 · What arrives is sorted by the form, the core, a tool or a staging's part

**Decision** — D179 as it was, with the places changed to those that exist after the
decision above. A task opened here says in its `## Context` which it would change: the
form, the core, a tool a repository chooses, or a part one staging has. What it adds to
the procedure goes into that part's text. The rule is this repository's only, a line in
its `CLAUDE.md` and `tasks/README.md`.
**Rejected** — Leaving D179's list, which names "the reading discipline that every
repository carries". Writing the rule into the planted `tasks/README.md` and template
(runbook Appendix D), as D179 rejected.
**Why** — No repository has to carry the reading any more, so the place D179 named is
gone. Its reason for keeping the rule here holds: only the plugin's repository has a
form, a core and tools to sort by.
Supersedes: D179

Source: [tasks/the-form-and-the-reading-discipline-are-told-apart.md](../tasks/the-form-and-the-reading-discipline-are-told-apart.md)

## D187 · 2026-12-30 · What the build after these rulings changes

**Decision** — The build changes what an adoption is, and is no patch. It changes §0,
the spec, the README, the skill (its account of the unit and the questions it asks at
adoption and at an upgrade), the standing paragraphs of Appendix E, and this
repository's `CLAUDE.md` and `tasks/README.md`. In the runbook it changes every place
that asks a repository about a reader or prescribes one: among them §1, which defines
strict by the cold reading, 3.4 and 4.6, which ask about the design reader only and
write the brief in every repository, 4.7 (*The reader*), Appendix D's planted
`tasks/README.md` and template, and in Appendix G the text that makes the reader a
member of the unit. *A fix is read too* and *When the readings do not end* stay word for
word, as D181 has it. It carries the form's new text as well
(`tasks/the-check-leaves-the-form.md`): the Context's "Not asked: a change to any of the
form's four statements" stands for this task, since that change is asked and ruled in
the other task and only built in the same scene. "Or to the essay, which is its
author's" and "removing the readers from the plugin" stand as written. The developer names its version. Four things
are settled in the build, each by a decision before it is built: what the gate asks of
the `Reviewed by:` line where no reader is taken; how a repository's answers are kept,
as D124 keeps the one on the design reader; in which staging each tool is asked about
and what the answer is where no one has a view, which D127 has for the design reader;
and which of the tools this repository takes. Whether the scripts change is open until the first of these is ruled. Should that
ruling change the gate, it changes that one rule and its tests: the Context's "Not
asked: a change to what the gate refuses" gives way for that rule alone, and the last
acceptance box is then read as "with the gate's tests as they were but for that rule".
Should it not, both stand as written. The first acceptance box stays ticked: the
decision on the tools gives the ruling on the first and the second proposal and names
D178 for the third, and the decision on sorting, which supersedes D179, gives it on the
fourth. The changelog
task is still built first (D182).
**Rejected** — Building it in this scene. Calling it a patch, as D180 did.
**Why** — D180 said that the standing paragraphs do not change, that an adoption asks
nothing new and that the Promise's second half is not kept, and none of the three holds
after the ruling on the tools. It also said Appendix G and the scripts do not change,
which now holds for the two sections D181 names only, and for the scripts is not yet
known.
Supersedes: D180

Source: [tasks/the-form-and-the-reading-discipline-are-told-apart.md](../tasks/the-form-and-the-reading-discipline-are-told-apart.md)

## D188 · 2026-12-30 · The gate's `corrections()` becomes `newRecordsOfScene()`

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

Source: [tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md](../tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md)

## D189 · 2026-12-30 · Left unchecked: a merged record in a touched task file outside `tasks/`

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

Source: [tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md](../tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md)

## D190 · 2026-12-31 · Left unchecked: scenes since the release that change one released record, in either order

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

Source: [tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md](../tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md)

## D191 · 2026-12-31 · Each task has its own entry for a new record, though another holds the same words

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

Source: [tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md](../tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md)

## D192 · 2026-12-31 · The closing line names the first commit that wrote the text, not the first that held it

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

Source: [tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md](../tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md)

## D193 · 2026-12-31 · The compiler no longer reads each commit against its parent to find what is new

**Decision** — D164 replaced the way of reading that D107 describes, and did not say so.
D107 is superseded: the compiler counts no records gained by a commit, and it takes the
gate's half-the-words rule, which D107 rejected. What D107 says beside that stands: the
compiler reads no diff text, it prints file names unquoted, and the gate's release check
reads its diff with D97's flags.
**Rejected** — Leaving D107 listed as in force beside D164.
**Why** — A listed decision is reopened by an entry that supersedes it.
Supersedes: D107

Source: [tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md](../tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md)

## D194 · 2026-12-31 · Two faults the design reader found already there are left to their own task

**Decision** — Claude's. With no release tag the first commit counts as the release, so a
record in it is in no changelog; and where a `Reviewed by:` line wraps, only its first line
is left out of the entry and the rest is printed. Both are as they were at 0.8.5 and
neither is changed here.
**Rejected** — Mending them in this scene.
**Why** — `## Context` asks for neither, and each changes what a changelog prints.

Source: [tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md](../tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md)

## D195 · 2026-12-31 · A `rules.task` that is not a string stops the compiler; one that is absent does not

**Decision** — Claude's, answering the review item on D170. Where `unities.json` has no
`rules.task`, whether it has no `rules` or a `rules` without that key, the compiler reads
every file under `tasks/` but `tasks/_*`, as with no `unities.json`. A `rules.task` that is
there and is not a string stops it with exit 1 and a message naming `rules.task`, as one
that will not compile does.
**Rejected** — Stopping where the key is absent, as the gate does: D170 keeps the files
read today. Handing whatever is there to `RegExp`, which takes a number.
**Why** — The gate refuses the same value by the same name.

Source: [tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md](../tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md)

## D196 · 2026-12-31 · A record that repeats a released one word for word is not printed

**Decision** — This follows from D164, which has a record the release held word for word
as old; it is said here because a test of 0.8.5 held the other answer. That test appended
a second "old work" after a released "old work" and expected it printed. Its case is a file
that ended in blank lines, and it now appends "new work"; a test of its own holds that the
repeated record is not printed.
**Rejected** — Counting copies, so that a second copy is new: the gate takes it for the
base's own and asks no reader for it.
**Why** — One rule for both scripts.

Source: [tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md](../tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md)

## D197 · 2026-12-31 · The `Reviewed by:` line is no part of the likeness, in the gate and the compiler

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

Source: [tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md](../tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md)

## D198 · 2026-12-31 · A task's entries stand in the order of its file

**Decision** — Claude's. Under a task's heading the entries stand as the records do in the
file at `HEAD`, where 0.8.5 had them in the order of their commits. The tasks are in path
order, as before.
**Rejected** — The order of the commits the closing lines name: a record corrected late
would move below the ones written after it.
**Why** — The compiler reads two states, and the file's order is the one they hold. A
record is appended, so the two orders are the same for most files.

Source: [tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md](../tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md)

## D199 · 2026-12-31 · The raw text is cut where the block cuts, in `parse()`

**Decision** — Claude's. D169 has the compiler's `records()` stay, to keep each record's raw
text. A function in its place, `parse()`, gives a file's sections by the block's
`sectionsOf()` and the raw text of each, cut at the same headings.
**Rejected** — `records()` as it was: it cut also after a lone CR or a U+2028 inside a line,
where the block does not, so a record the block returned could have had no raw text.
**Why** — Every record the block returns must be found again to be printed.

Source: [tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md](../tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md)

## D200 · 2026-12-31 · With no commit since the release, nothing is new

**Decision** — Claude's. Where `HEAD` is the release given, or older than it, the compiler
prints that there are no task records, as it did.
**Rejected** — Comparing the two states all the same: with an older `HEAD`, a record
removed on the way to the release would be printed, and no commit could be named for it.
**Why** — There is nothing to release.

Source: [tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md](../tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md)

## D201 · 2026-12-31 · Left as it is, by the developer: five cases in which an entry names another task's commit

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

Source: [tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md](../tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md)

## D202 · 2026-12-31 · The six are built as proposed, at 0.9.1

**Decision** — Ruled by the developer on 2026-12-31, in chat, on the six points Claude
proposed in `## Context` ("Build all six"). None is left. Three have decisions of their own
below, which add the reasons.
**Rejected** — Building the five faults without the sixth, the idea, which was offered.
**Why** — Each was seen in a run, and the cut output happens in this repository.

Source: [tasks/the-changelog-compiler-prints-the-same-whole-changelog-everywhere.md](../tasks/the-changelog-compiler-prints-the-same-whole-changelog-everywhere.md)

## D203 · 2026-12-31 · With no release tag, every record is new, the first commit's too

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

Source: [tasks/the-changelog-compiler-prints-the-same-whole-changelog-everywhere.md](../tasks/the-changelog-compiler-prints-the-same-whole-changelog-everywhere.md)

## D204 · 2026-12-31 · An entry names twelve characters of the commit's hash

**Decision** — The developer's ruling on point 3. The compiler cuts the full hash itself.
**Rejected** — Git's short hash, whose length follows `core.abbrev` and the size of the
clone. Seven characters, which a large repository outgrows. The whole hash, which is hard to
read. Having the gate compare hashes by their beginnings: two machines would still write two
changelogs.
**Why** — The gate compares the changelog as text, often on another machine. Changelogs
already released are not rewritten, so one file can hold both lengths.

Source: [tasks/the-changelog-compiler-prints-the-same-whole-changelog-everywhere.md](../tasks/the-changelog-compiler-prints-the-same-whole-changelog-everywhere.md)

## D205 · 2026-12-31 · The `Reviewed by:` attribution runs to the next blank line or heading

**Decision** — The developer's ruling on point 5. One function in the block both scripts
hold, `withoutReader()`, leaves it out of a record, for what is printed and for
`likeness()`. In the gate this changes which records are new only where text follows the
attribution's first line with no blank line between; such text is taken for part of it.
**Rejected** — Leaving out its first line alone, as D197 was built. Taking everything from
`Reviewed by:` to the end of the section: text after a blank line is the record's.
**Why** — More than half the attributions here wrap. D197 says that the line does not count,
and it counted from its second line on.

Source: [tasks/the-changelog-compiler-prints-the-same-whole-changelog-everywhere.md](../tasks/the-changelog-compiler-prints-the-same-whole-changelog-everywhere.md)

## D206 · 2026-12-31 · A `--since` that names a tree or a blob is refused with the unknown names

**Decision** — Claude's. `--since` must name a commit, or a tag of one. The one tree it
takes is the empty one, which the gate passes.
**Rejected** — Taking any tree, as the compiler did.
**Why** — A release is a commit.

Source: [tasks/the-changelog-compiler-prints-the-same-whole-changelog-everywhere.md](../tasks/the-changelog-compiler-prints-the-same-whole-changelog-everywhere.md)

## D207 · 2026-12-31 · A reader that closes the pipe early is not an error

**Decision** — Claude's. The compiler ignores `EPIPE` on its standard output.
**Rejected** — Leaving it. `process.exit()` ended the script before such an error came up;
without that call a long `--dry-run | head` could end in a stack trace.
**Why** — The fix of the cut output would have brought it in.

Source: [tasks/the-changelog-compiler-prints-the-same-whole-changelog-everywhere.md](../tasks/the-changelog-compiler-prints-the-same-whole-changelog-everywhere.md)

## D208 · 2026-12-31 · Left unchecked: an empty heading directly under an attribution

**Decision** — Claude's, on the cold reader's finding; the developer has not ruled on it. A
line of `#` marks and a space with no words, directly under the attribution with no blank
line between, ends it in the text that is printed and not in the text that is compared,
from which trailing blanks are taken. So what follows would be printed, and neither
`likeness()` nor the choice of commit would see it. The scripts are unchanged.
**Rejected** — Taking a line of `#` marks alone for a heading, in the block of both scripts.
**Why** — The reader constructed it. No attribution in this repository has text after it in
its section. A check enters the gate because something happened.

Source: [tasks/the-changelog-compiler-prints-the-same-whole-changelog-everywhere.md](../tasks/the-changelog-compiler-prints-the-same-whole-changelog-everywhere.md)

## D209 · 2026-12-31 · The four older faults are ruled as proposed, at 0.9.2

**Decision** — Ruled by the developer on 2026-12-31, in chat, on the four points Claude
proposed in `## Context` ("Build as proposed"). The first two are built in the compiler, the
third in the runbook, half of the fourth in the compiler. The other half is left, by the
decision "Left unchecked, by the developer: text directly under an attribution, beside words
that are printed".
**Rejected** — A minor version for the tag that the third asks of each release, which the
developer was offered.
**Why** — Each was seen in a run. The tag is what the gate already needed; the runbook did
not say so.

Source: [tasks/the-changelog-compiler-refuses-what-it-does-not-understand.md](../tasks/the-changelog-compiler-refuses-what-it-does-not-understand.md)

## D210 · 2026-12-31 · An argument the changelog compiler does not know stops it

**Decision** — The developer's ruling on point 1. An unknown argument, a second version, or
an option given twice stops the compiler before it reads or writes anything, with one line
that names it, the usage line, and exit 1.
**Rejected** — Taking `--since=<ref>` as a second spelling. A library that parses arguments.
**Why** — A mistyped `--dry-run` wrote the changelog, and a mistyped `--since` compared from
the wrong release without a word.

Source: [tasks/the-changelog-compiler-refuses-what-it-does-not-understand.md](../tasks/the-changelog-compiler-refuses-what-it-does-not-understand.md)

## D211 · 2026-12-31 · Before the first commit there are no records, and that is no error

**Decision** — The developer's ruling on point 2. Where `HEAD` names no commit yet, it is
taken for the empty tree, and the answer is the one for any run that finds nothing, with
exit 0. Where git reads no repository the compiler stops in one line, exit 1.
**Rejected** — Stopping with an error where there is no commit: the runbook's §6 runs the
compiler there, in a new project, and nothing is wrong.
**Why** — Both ended in a stack trace.

Source: [tasks/the-changelog-compiler-refuses-what-it-does-not-understand.md](../tasks/the-changelog-compiler-refuses-what-it-does-not-understand.md)

## D212 · 2026-12-31 · The release boundary is a tag, and every release is tagged

**Decision** — The developer's ruling on point 3. The runbook's report offers the last tag
or none yet; a last release without a tag is tagged at the adoption; each release is tagged
on the commit that brought its changelog to the target. The gate is unchanged.
**Rejected** — A key in the gate's configuration for the boundary: a second place to keep
it, which someone must move at each release. A version as the boundary, which the runbook
offered and the gate never knew.
**Why** — With no tag the gate refused the right second release and passed one that printed
the first release's records again.

Source: [tasks/the-changelog-compiler-refuses-what-it-does-not-understand.md](../tasks/the-changelog-compiler-refuses-what-it-does-not-understand.md)

## D213 · 2026-12-31 · Left unchecked, by the developer: text directly under an attribution, beside words that are printed

**Decision** — The developer's ruling on the half of point 4 that is not built. Such text is
left out of the changelog and nothing says so. A record that prints no words at all is named
on stderr. Standard output, which the gate compares, is the same as before for both.
**Rejected** — A line on stderr for each: it would name every attribution that wraps, more
than half of those here. Printing the text: where the attribution ends is ruled (D205).
**Why** — The compiler cannot tell such text from an attribution that wraps.

Source: [tasks/the-changelog-compiler-refuses-what-it-does-not-understand.md](../tasks/the-changelog-compiler-refuses-what-it-does-not-understand.md)

## D214 · 2026-12-31 · A release pull request whose target has moved is made again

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

Source: [tasks/the-changelog-compiler-refuses-what-it-does-not-understand.md](../tasks/the-changelog-compiler-refuses-what-it-does-not-understand.md)

## D215 · 2026-12-31 · Left unchecked, by the developer: a word that is no version, typed as the version

**Decision** — Ruled by the developer on 2026-12-31, in chat, on the third cold reader's
finding, as Claude proposed. The first word that does not begin with `-` is the version,
whatever it is: `dry-run` typed without its hyphens, as the only argument, writes the
changelog under that heading, as before this change.
**Rejected** — Refusing a version that holds no digit: it would refuse names such as `next`.
**Why** — The compiler would need a rule for what a version looks like, and nobody has met
the case. Before a commit, `git checkout CHANGELOG.md` undoes it.

Source: [tasks/the-changelog-compiler-refuses-what-it-does-not-understand.md](../tasks/the-changelog-compiler-refuses-what-it-does-not-understand.md)

## D216 · 2027-01-01 · The gate takes a first release that creates the changelog

**Decision** — Ruled by the developer on 2027-01-01, in chat ("Change the gate"), on Claude's
proposal. Where the base of a release pull request has no `CHANGELOG.md`, the release check
passes over one first added line that is exactly `# Changelog`; the rest must equal the
compiler's output. Where the file was there, even empty, nothing changes. At 0.9.3.
**Rejected** — Having the adoption create the file: a repository already adopted cannot add
it, since the gate refuses that too, and strict refuses it in a new project's first commit.
Leaving the case unchecked.
**Why** — The skill says that the compiler creates the file at the first release, and the
runbook that a release equal to the compiler's output passes. The gate refused it.

Source: [tasks/the-first-release-may-create-the-changelog.md](../tasks/the-first-release-may-create-the-changelog.md)

## D217 · 2027-01-01 · The commit that plants the gate may mark the changelog and retire the old task files

**Decision** — Ruled by the developer on 2027-01-01, in chat ("Let it through"), on Claude's
proposal. Where `HEAD` holds no `check-unit.mjs` and the scene plants it, `--staged` and
`--branch` do not refuse a change to a shared or retired file. Every other check holds that
commit. At 0.9.4.
**Rejected** — A strict adoption committed by the developer from a shell with `--no-verify`:
a second bypass, and a commit that skips every check. Leaving the case unchecked. Checking
what the adoption writes in those files: more code, for a case nobody has met.
**Why** — The runbook tells the adoption to make both edits (§5.1, §5.2) and to commit them
(§7), and its own gate refused the commit.

Source: [tasks/the-adoption-commit-passes-its-own-gate.md](../tasks/the-adoption-commit-passes-its-own-gate.md)

## D218 · 2027-01-01 · A pull request is not passed over for having forked before the adoption

**Decision** — The new line does not run in `--pr`, which already passes a pull request whose
target has not adopted.
**Rejected** — Asking whether the scene's base holds the gate, in every mode, as the proposal
in `## Context` words it: a pull request forked before the adoption, into a target that has
since adopted, could then edit the changelog or a retired file by hand.
**Why** — The gate refuses that pull request today, and the ruling is about the adoption.

Source: [tasks/the-adoption-commit-passes-its-own-gate.md](../tasks/the-adoption-commit-passes-its-own-gate.md)

## D219 · 2027-01-01 · Left unchecked: the end of a turn is silent on a file resolved by hand while the adoption is merged

**Decision** — While a strict branch that forked before the adoption merges it, `--branch`
says nothing of a `CHANGELOG.md` or a retired file resolved to neither side's text. The
commit, by `--staged`, refuses it.
**Rejected** — Filtering a merge in `--branch` as `--staged` does.
**Why** — `--branch` only advises, the commit still refuses, and nobody has met the case: two
readers found it in the code.

Source: [tasks/the-adoption-commit-passes-its-own-gate.md](../tasks/the-adoption-commit-passes-its-own-gate.md)

## D220 · 2027-01-02 · A finding that cannot be fixed in the change is addressed in one of three ways, in both stagings

**Decision** — Ruled by the developer on 2027-01-02, in chat: such a finding "cannot just
be closed without being addressed, period". The rule is for both stagings. Addressed is
one of three things, and the decision that records it says which:

- a follow-up task is opened in the project. The agent may propose one; it opens one only
  when the developer agrees, never on its own judgement;
- it is reported to the project it belongs to. The developer's word that it was reported
  closes it. Whether that project ever acts on it is never waited for;
- it waits on something outside the project's control, such as a library's release. It is
  closed here, and the decision says what it waits on and why.

**Rejected** — Marking the clause in 4.8 adapted only, which the `## Context` offered.
Giving strict the rule as 0.8.5 wrote it, which Claude proposed there: a ruling that a
finding "is left" names no outcome. Letting the agent open follow-ups by itself: the
developer's reason is that "you end up with 10 tasks opened for each review because the
LLM is too eager to close the task".
**Why** — The developer's words: "We had that one and you end up using it as an escape
hatch." A finding left with no outcome named is glossed over. The report is closed on the
developer's word for the reason an acceptance box never waits on another project: one
project cannot rely on another, and the developer's word is the same as their report
that a feature works where it runs.

A fault a reader finds in a planted file at an upgrade (D158) is the second way: it is
reported to the plugin, and the planted copy is still not edited.

Of D156 this replaces that a ruling to leave such a finding is enough by itself, and that
the finding is then not written as an item: it is an item, and it stays (the next
decision). The rest of D156 stands: the ruling is an entry that says who ruled, by role,
one that records no such ruling answers nothing, and design findings at a pull request
are whoever merges' to keep or not. Of D160 it replaces that strict is left out and that
the adapted sentence reads as it did; that the adapted paragraph carries the rule, that a
re-run adds it stand. That the brief is unchanged falls too (the next decision).

Supersedes: D156, D160

Source: [tasks/the-ruled-left-step-says-which-staging-it-is-for.md](../tasks/the-ruled-left-step-says-which-staging-it-is-for.md)

## D221 · 2027-01-02 · The item of such a finding stays in the review and is ticked on what was done

**Decision** — Ruled by the developer on 2027-01-02, in chat, on the wording Claude put
("record it in the task file that way"). The review item is not taken out. Its *Done
when* is reworded to what was in fact done, for example that the developer confirmed the
fault was reported to the plugin, and is ticked when that holds. Two standing rules give
way for such an item, and for no other. Its line may say what was done, where a *Done
when* line is otherwise a state of the running program. And it is ticked on the person's
word, for each of the three ways, where a review box is otherwise ticked on a reader's
finding (D150): the developer's, and at a pull request once whoever merges has accepted
it. The agent may write the tick; it never supplies the word. That the word is needed for
all three, and not only for the report, was put to the developer by Claude before they
answered "Yes, with a reason". An item the
change does fix keeps both rules, and D150 stands for it.

A later reader, in either staging, checks of such an item that a decision says which way
was taken and on whose word, and not the code path; where one does, the line holds and
does not keep a reading from being clean. The box is then one a reader found to hold, so
D151 stands as it is and no separate order is needed to commit. The brief's second
question gains a sentence that says so, in the scene that builds this. What the
reader checks was put to the developer before they answered "Yes, same rule". That the
line then holds, that the reading stays clean and that no separate order is needed are
Claude's choice, made to answer the second cold reader.
**Rejected** — Taking the item out, as D157 has it: the finding disappears from the
review. Ticking the line as the reviewer wrote it: it would say the fault is gone when it
is not.
**Why** — The developer asked that it be ticked and written down as a decision "so it
won't be just glossed over", and a tick must still be true of what its line says. D157
stands for a finding that is dismissed (the decision *At a pull request whoever merges
may dismiss a finding that is wrong or too minor, with a reason*).

Supersedes: D150, D157

Source: [tasks/the-ruled-left-step-says-which-staging-it-is-for.md](../tasks/the-ruled-left-step-says-which-staging-it-is-for.md)

## D222 · 2027-01-02 · At a pull request the developer says what was done and whoever merges accepts it

**Decision** — Ruled by the developer on 2027-01-02, in chat, on Claude's suggestion.
Where the developer and whoever merges are different people, the developer says which of
the three was done, and the item is closed when whoever merges accepts it. Where one
person is both, or there is no pull request, that person's word is enough. What the task
asked and the review's items are the developer's to address. What the design reader
finds at a pull request is for whoever merges, who may send the pull request back, have
a follow-up opened, or ignore the finding.
**Rejected** — The developer's word alone at a pull request: they would sign off their
own review. Holding a design finding to the three ways as well.
**Why** — It is how the developer closes pull requests in a repository of theirs staged
adapted. A design finding at a pull request was already whoever merges' to keep or not
(D156), and that stays.

Source: [tasks/the-ruled-left-step-says-which-staging-it-is-for.md](../tasks/the-ruled-left-step-says-which-staging-it-is-for.md)

## D223 · 2027-01-02 · At a pull request whoever merges may dismiss a finding that is wrong or too minor, with a reason

**Decision** — Ruled by the developer on 2027-01-02, in chat ("Yes, with a reason"), on
the question Claude put. A finding of the validator that is wrong, or too minor to act
on, may be dismissed by whoever merges; the decision that records it says who ruled, by
role, and the reason. It is never for a real fault that someone would rather not fix, nor
for one that cannot be fixed here, which takes one of the three ways. For such a finding
D156 stands whole, and so does D157: it is not written as an item, and one already
written is taken out, the decision being its record. A reader that reports an upgrade's
change to the brief (D158) is answered this way. That one that will not happen counts as
too minor, and that D157 and D158 hold here, is Claude's reading of the ruling.
**Rejected** — Holding every finding of the validator to a fix or the three ways.
**Why** — A wrong finding has nothing to follow up, report or wait for, and its box could
never hold, so a mistaken reader could hold a pull request for good.

Source: [tasks/the-ruled-left-step-says-which-staging-it-is-for.md](../tasks/the-ruled-left-step-says-which-staging-it-is-for.md)

## D224 · 2027-01-02 · In strict the developer dismisses a finding by the same rule, at any reading

**Decision** — Ruled by the developer on 2027-01-02, in chat ("Yes, same rule"), on the
question Claude put. In strict, at any reading, a finding of the commit's reader that is
wrong or too minor to act on may be dismissed by the developer, with a decision that
gives the reason; at the fourth reading that is what D152 already has for such a finding,
unchanged. A real fault is fixed or, where it cannot be fixed in the change,
closed by one of the three ways, its item staying; that holds at the fourth reading too,
where a real fault that could be fixed is no longer ruled left. No agent dismisses such a
finding: it puts the finding to the developer with its own view. As at a pull request,
one that will not happen counts as too minor, a dismissed finding has no item, and a
reader that reports an upgrade's change to the brief is answered this way. A later
reader that reports a dismissed finding again is answered by its decision, and that does
not keep a reading from being clean. This last, and that the details of the pull request's
rule hold here, is Claude's reading of "same rule".
**Rejected** — Leaving strict as D152 has it: a real fault that could be fixed is left
with a reason only, and before the fourth reading nothing says how a wrong finding is
closed.
**Why** — It is the way out the developer's ruling closes, and the two stagings differed
with no reason for it.

Of D152 this replaces that the person may rule any finding of the commit's reader left
with their reason; of a design finding they still may (the next decision). The
count of readings, the stop at the fourth, what the agent tells the person, and that
what they rule fixed is fixed and read, stand. Of D150 it replaces that only a design
finding is answered by a decision when a reading is judged clean.

Supersedes: D150, D152

Source: [tasks/the-ruled-left-step-says-which-staging-it-is-for.md](../tasks/the-ruled-left-step-says-which-staging-it-is-for.md)

## D225 · 2027-01-02 · In strict a design finding is left only on the developer's word, at any reading

**Decision** — Ruled by the developer on 2027-01-02, in chat ("Fix both"), on the fix
Claude put after the scene's fourth reading. In strict, a design finding of the change's
that the change does not answer is left only when the developer says so; the agent puts
it to them with its own view and does not write the decision on its own word. At the
fourth reading the runbook and D152 already have the person rule on it, and that stands.
Before it the runbook has a decision say why the finding is left and names no one; the
later scene writes whose word it is. The three ways, and the limit to what is wrong or
too minor, are not for design findings; that is Claude's reading of the ruling, told to
the developer before they ordered the commit. One left still has a decision and no review item
(D128), and one a decision already in the task file answers is answered by pointing to it
(D125). At a pull request it is whoever merges', as now.
**Rejected** — Leaving it as the runbook has it, by which an agent can leave a design
finding by writing down a reason.
**Why** — The developer's ruling is that an agent does not close what a reader found.

Source: [tasks/the-ruled-left-step-says-which-staging-it-is-for.md](../tasks/the-ruled-left-step-says-which-staging-it-is-for.md)

## D226 · 2027-01-02 · This repository's "Left unchecked" rule stands beside the new one

**Decision** — Ruled by the developer on 2027-01-02, in chat ("Fix both"), on the fix
Claude put after the scene's fourth reading. A reader's finding whose answer would make
the gate refuse or handle a case it does not is still taken as `CLAUDE.md` has it, *A
check enters the gate because something happened* (D94): its item stays with the *Done
when* `<case> → the gate is unchanged`, a `Left unchecked` decision says why, and the
developer rules. The agent's entry may stand until they do. It is neither a dismissal nor
one of the three ways, and the decisions above do not reach it. Every other real fault the
commit's reader finds here is fixed or closed by one of the three ways; a design finding
is left as the decision above has it.
**Rejected** — Holding such a case to the three ways or to a dismissal.
**Why** — It is not a way out: the case stays written down, and the developer rules on
it.

Source: [tasks/the-ruled-left-step-says-which-staging-it-is-for.md](../tasks/the-ruled-left-step-says-which-staging-it-is-for.md)

## D227 · 2027-01-02 · The order to commit an unread scene is not changed here

**Decision** — The developer's order to commit a scene no reader has found clean (D151)
stays; that it does was in the question the developer answered "Yes, same rule".
**Rejected** — Closing the order too.
**Why** — The ruling is about a finding that is closed. An order closes none: it commits
with what does not hold said.

Source: [tasks/the-ruled-left-step-says-which-staging-it-is-for.md](../tasks/the-ruled-left-step-says-which-staging-it-is-for.md)

## D228 · 2027-01-02 · The ruling is recorded now and built in a later scene

**Decision** — This commit carries the decisions, ticks the first acceptance box and adds
five boxes: on the three ways, on the item that stays, on dismissing a finding, on the
brief's sentence and on whose word leaves a design finding in strict. The ruling asks
more than the boxes written when the task arrived. The runbook, the validator and the docs are
changed in a scene after it, which carries a version; the developer is asked for it if
the work changes what an adoption is. That scene also brings 4.11's bullet on who ruled
into line, and settles what the validator's `Ruled left:` and `Left:` lines (D159) say
of an item that now stays.
**Rejected** — Building it in the scene that records it. Leaving the boxes as they were:
the task could be closed with the ruling unwritten.
**Why** — What a change needs is a decision before it is built.

Source: [tasks/the-ruled-left-step-says-which-staging-it-is-for.md](../tasks/the-ruled-left-step-says-which-staging-it-is-for.md)

## D229 · 2027-01-02 · The ruling is committed with its last fix unread, on the developer's order

**Decision** — Ordered by the developer on 2027-01-02, in chat ("Fix and commit"), after
Claude said what the fifth reading found, the two edits it would make, and that no reader
would have seen them. The edits are in the two decisions on design findings in strict and
on the "Left unchecked" rule; this entry and the fifth review were written with them.
**Rejected** — A sixth reading before the commit.
**Why** — What was found is a matter of wording, and the scene that builds the ruling is
read in its turn.

Source: [tasks/the-ruled-left-step-says-which-staging-it-is-for.md](../tasks/the-ruled-left-step-says-which-staging-it-is-for.md)

## D230 · 2027-01-02 · The runbook says it once, in Appendix G, *A finding that is not fixed*

**Decision** — The section replaces *A finding ruled left (adapted)*, for both stagings.
4.7, 4.8, 4.11, both paragraphs of Appendix E and *When the readings do not end* point to
it. Appendix D and `tasks/README.md` say the one exception to what a *Done when* line is,
since a reader and a developer look for the form there. A re-run adds the brief's new
sentences, and that one, to a repository that has the older files.
**Rejected** — A strict section beside the adapted one: the rule is one, and two texts
of it are how the clause in 4.8 came to fit neither. Keeping the old title, which names
the outcome the ruling ended.
**Why** — A thing is said in one place here, and pointed to.

Source: [tasks/the-ruled-left-step-says-which-staging-it-is-for.md](../tasks/the-ruled-left-step-says-which-staging-it-is-for.md)

## D231 · 2027-01-02 · The validator's two header lines keep their keys and count both kinds of ruling

**Decision** — `Ruled left: <n>` and `Left:` name each finding of the validator that a
ruling answers, whether it was addressed in one of the three ways or dismissed. An item
already in the task file is named there once its boxes are ticked, so that whoever merges
sees a ruling the developer's agent wrote; while they are open they are under `Round:`, and
hold where the entry says which way it was and that whoever merges accepted it. Where the
validator takes a dismissed finding for a real fault that could be fixed, it still counts
it, and says so on the `Left:` line.
**Rejected** — New keys for the two kinds: a tool may parse these, and none has been run
on them yet. Sending a pull request back over a dismissal the validator disagrees with:
it would put a reader's word over the ruling of whoever merges, which is the loop D156
ended.
**Why** — D159 put the lines in the header so that a parser is least likely to break, and
that holds. Whoever merges is told when a dismissal looks like the way out they closed.

Source: [tasks/the-ruled-left-step-says-which-staging-it-is-for.md](../tasks/the-ruled-left-step-says-which-staging-it-is-for.md)

## D232 · 2027-01-02 · 0.9.5

**Decision** — The runbook's first line, `.claude-plugin/plugin.json` and both manifests
carry 2027-01-02 and 0.9.5.
**Rejected** — 0.10.0.
**Why** — An adoption asks nothing new and plants no new file; a re-run rewords
sentences, as 0.8.2 to 0.8.5 did. The number is Claude's to give where that is so, and
the developer is told it before the commit.

Source: [tasks/the-ruled-left-step-says-which-staging-it-is-for.md](../tasks/the-ruled-left-step-says-which-staging-it-is-for.md)
