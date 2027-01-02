# Spec

When this file and the repository disagree, fix one of them in the same scene.

## Why this project exists

Work done with an agent leaves its reasons in a chat that ends. The Unities are a
discipline that keeps them in the repository instead: one place (every part of the work
is a file), one time (code, test, doc, record and review in the same unit), one action
(one record, the task files, from which everything shared is compiled). This repository
is where that discipline is written down and shipped, as a Claude Code plugin, so that it
can be planted in other repositories and enforced there by scripts rather than requested
by a checklist.

## Scope

What it does:

- **The essay**, `docs/the-unities.md`: the form, where it comes from, what it forces,
  what it costs. The tools it mentions are examples; it prescribes none.
- **The skill**, `skills/unities-project/SKILL.md`: the front door. For a new project it
  runs the kickoff interview and writes `CLAUDE.md`, `docs/SPEC.md` and the task files;
  for an existing repository it plants the runbook and carries it out.
- **The runbook**, `skills/unities-project/UNITIES.md`: the procedure. It installs, in a
  repository, the task record (`tasks/`), the gate and its tests, the Claude Code, git
  and Codex bindings, the changelog compiler and the record compiler. The bindings are
  listings in its appendices (B, C, L); the scripts are files. In adapted it says where
  the gate and the record compiler run, before and after each merge, and not what runs
  them.
- **Running the gate**, `skills/unities-project/RUNNING-THE-GATE.md`: what is known about
  running the gate and the record compiler in CI or a merging tool, with an Azure DevOps
  listing. Not part of an adoption; read when someone asks for one built.
- **The scripts**, `skills/unities-project/files/`: `check-unit.mjs` (the gate),
  `check-unit.test.mjs`, `compile-changelog.mjs`, `compile-record.mjs`, and
  `manifest.json` with their sha256 hashes and the plugin's version. They are planted by
  copy; a repository's own values live in its `.claude/hooks/unities.json`, among them
  `"plan": false` for one that keeps no compiled plan. In the compiled plan a task
  with a record reads `done` only when no box in its file is open, and
  `recorded, N boxes open` until then. The gate refuses a change held to a task change
  that adds no `## What was done` section: touching a task file is not recording. Since
  0.8.6 the gate's rule for telling a correction of a record from a new record is one
  block of functions in `check-unit.mjs`, between two comment lines, that read no git and
  no file: the gate gathers the sections of the base and of the scene, says which of the
  scene's records are changed, and the block returns those that are new. What the gate
  refuses did not change with it. Since 0.9.0 the changelog compiler carries the same
  block, held by a test to the same text, and by it compares the records of the last
  release with those at `HEAD`: a record the release held word for word is old, one the
  block pairs with a released record that is gone is a correction, and every other is
  new and printed once under its task file, as it stands at `HEAD`. Since 0.9.0, too, the
  `Reviewed by:` line is not counted in the block's measure of how alike two records are, in
  the gate as in the compiler. The commits between are read only to name,
  in the entry's closing line, the first that wrote the printed text, in the task's own file
  where two tasks print the same. It reads the files
  under `tasks/` that `rules.task` matches. Since 0.9.1 its output arrives whole through a
  pipe, which is how the gate reads it; it closes each entry with 12 characters of the
  commit's hash, whatever git's configuration or the clone; it stops in one line on a
  `--since` that names no commit; and it names on stderr each record it took for a
  correction. With no tag, it and the gate's release check take every record for new, the
  first commit's too. And the `Reviewed by:` attribution, left out of the entry and of the
  measure of likeness in both scripts, runs to the next blank line or heading, since it may
  wrap. Since 0.9.2 the changelog compiler stops, before it writes, on an argument it does
  not know or is given twice; answers that there are no records where there is no commit
  yet, and stops in one line, with git's reason, where git reads no repository; and names on stderr a record
  that prints no words. The release boundary is a tag and nothing else, and the runbook
  has every release tagged. Since 0.9.3 the gate's release check takes a first release that
  creates `CHANGELOG.md`: where the base has none, one first line that is the compiler's
  title, `# Changelog`, is passed over
  (`tasks/the-first-release-may-create-the-changelog.md`). Since 0.9.4 the gate does not
  refuse, at the commit that first plants it, a change to `CHANGELOG.md` or to a retired
  file, which the adoption itself makes; what it writes there is not checked
  (`tasks/the-adoption-commit-passes-its-own-gate.md`). All three scripts read a file
  with CRLF line endings or a byte-order mark as they read it without. All three find the
  repository root themselves, so each answers from a subfolder as from the root, and the
  gate says so when it is started outside a repository. The gate's release
  check sets git's diff output back to its defaults (colour, external tools and text
  conversion off, `a/` and `b/` prefixes, three lines of context, the default algorithm);
  the changelog compiler reads no diff text, only task files as commits hold them (and a
  task's title from the work tree), and reads file names unquoted. So a developer's own git settings for these do not change what
  either decides. The gate
  judges an open task's acceptance boxes by its rule as it is now; a task closed at the
  scene's base, and still closed in it, is judged only on the boxes the scene adds, edits
  or copies.
  `make-manifest.mjs` rewrites the manifest and is not planted.
- **The pull-request readers**, `agents/validator.md` and `agents/design-reader.md`: two
  read-only Claude Code agents, addressed as `unities:validator` and
  `unities:design-reader`, that read a branch against its target before it merges. They
  are shipped as they are and planted nowhere, and the gate asks for no trace of either
  (`tasks/the-pull-request-readers.md`). What a tool that parses their answers relies
  on, and the two pieces left with such a tool, are in `docs/pull-request-readers.md`.
  The runbook does not describe the validator. What it asks beyond the commit's reader
  is, since 0.7.6, the fourth and fifth question of the brief every repository holds
  (`docs/reviewer.md`, runbook Appendix G), in both stagings. The design reader also
  reads a staged change, and the runbook offers it to a repository staged strict as a
  second reader of each commit that changes source: the adoption asks, the answer is
  `designReader` in the repository's `unities.json`, which no script reads, and only on
  a yes does the standing paragraph name it (`tasks/the-readers-in-the-strict-staging.md`).
- **The plugin manifest**, `.claude-plugin/plugin.json`, and beside it the marketplace
  file, `.claude-plugin/marketplace.json`: one marketplace, `erezschatz`, listing this
  plugin at the repository's root, so it is installed as `unities@erezschatz`. The
  file says whose marketplace it is (its own one-line description, and the owner, which
  Claude Code requires). The plugin's entry carries no version and no description; both
  are read from `plugin.json`.

What it explicitly does not do, as of 0.9.5:

- The changelog and the gate can part where several scenes since the last release changed
  the same released record: the gate judged each scene against its own base, and the
  compiler judges `HEAD` against the release. The known cases are left unchecked
  (`tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md`).

- Nothing checks that a release was tagged. Where it was not, the next one repeats its
  records and the gate passes them. Nor does the gate see that a release pull request's
  target has moved since the release was compiled, in which case the tag covers a record
  that no changelog holds; the runbook has such a release made again. Nor does the compiler say that it left out text standing
  directly under a `Reviewed by:` line, where the record has other words to print
  (`tasks/the-changelog-compiler-refuses-what-it-does-not-understand.md`).

- Nothing checks who ruled on a finding that is not fixed. Since 0.9.5 the runbook has a
  person close each, in both stagings (the developer, or whoever merges at a pull
  request): one that cannot be fixed in the change by a follow-up task, a report to the
  project it belongs to or a decision that says what it waits on, its item staying and
  ticked on their word; one that is wrong or too minor by a dismissal with the reason.
  A decision that only claims the ruling reads the same to the gate and to the validator,
  and so does a tick on a word nobody gave. None of this has been run in a repository
  (`tasks/the-ruled-left-step-says-which-staging-it-is-for.md`). Under the rule of 0.8.5,
  by which a finding could be ruled left with a reason alone, the validator was run on
  such a decision and on one that records no ruling, in a repository set up for the check,
  and answered merge, with its two header lines, and send back; a third run, on a ruling
  that names fewer cases, sent back for the cases it left out; no merging tool has been
  run on those lines (`tasks/a-finding-ruled-left-does-not-send-a-pull-request-back.md`).

- Nothing checks that a scene's fixes were read, or that the readings were stopped at
  the third reading of fixes: both are instructions of the strict standing paragraph
  since 0.8.4, and neither has been run in a repository
  (`tasks/a-fix-is-read-before-the-commit.md`).

- The design reader has read a staged change from the agent file once, on a case made
  to be found, in a scratch repository built by hand with the plugin loaded from this
  folder; before that, three times with the instructions given in the request, on past
  commits of this repository. It has not been run in a repository that chose it at an
  adoption, and no adoption has been run that asks the question or writes
  `designReader` (`tasks/the-readers-in-the-strict-staging.md`).
- The brief's fifth question, as worded, is raised against the doc line the gate itself
  requires; seen in one run and not answered (the same task's second record).

- The two pull-request readers have been run from the plugin only on cases made to be
  found, not on a live pull request (`tasks/the-pull-request-readers.md`).
- The Codex binding has not been run under Codex (`tasks/verify-the-codex-binding.md`),
  and the gate has not been run on Windows outside WSL
  (`tasks/run-the-gate-under-cmd-exe.md`).

## Architecture

**Master and deployments.** The runbook and the scripts in this repository are the only
masters. Each repository that adopts the Unities holds a deployment of the runbook at
`docs/UNITIES.md`, whose first line carries the master's date and version, and copies of
the scripts with the manifest. When the skill runs on a repository with an older copy,
it replaces the copy and re-runs the procedure, which is idempotent and so installs only
what changed. Deployments are never edited in place; a change to the procedure is a
change here. The gate refuses a planted script whose hash is not the manifest's, in a
scene that touches one (runbook Appendix A).

**Versions.** A change to the procedure gets a new date and version on the runbook's
first line, the same version in `.claude-plugin/plugin.json`, and a regenerated
`manifest.json`, which carries it, in the same commit. The
version changes with the work, not at a separate release step. The minor number marks a
change in what an adoption is: 0.6.0 shipped the scripts as files, 0.7.0 followed the
adapted adoption building nothing to run its gate, and 0.8.0 follows 0.7.6, from which
an adoption asks about a design reader and every brief asks five questions
(`tasks/the-plugin-is-0-8-0.md`). 0.9.0 marks something else, by the developer's ruling:
from it the changelog compiler can print another changelog from the same history. A patch number is part of the work and is given by
whoever does it, since a repository gets a change only through a new version; a minor
or a major number is the developer's to choose, so whoever does work that changes an
adoption says so and asks.

**How the gate grows.** A check enters the gate because something happened: in a
repository, or to something a task file or a test already promises. A case a reader
constructed is recorded, left unchecked, until the developer lets it into the gate (`CLAUDE.md`,
*Code rules*).

**The form's version.** The form is four statements quoted from the essay: the principle
and one for each unity. They are read, with the version, in the runbook's §0; the README states
the version and points there. The form is at 1.0, since
plugin 0.6.3 (2026-11-19), when it was first numbered. A change to the form is a change
to one of the four statements. It is made only by a decision that names the new form
version, in a task the developer opened for it, and §0 and the README then name the plugin
version it arrived in. A staging says how much of the form a repository holds to and is
not part of it. Everything else the plugin ships is tooling and moves the plugin's
version only.

**Releases.** The compiled `CHANGELOG.md` starts at the adoption; its boundary is the
local tag `v0.5.5` on the last commit before it. A release is
`node scripts/compile-changelog.mjs <version>`, run by the developer and committed from their shell
with `CHANGELOG.md` and `.claude-plugin/plugin.json` only, and that commit is tagged
(runbook 4.7). Nothing checks a shell commit
here (there is no git hook); a release committed through Claude Code is refused as a
hand edit of `CHANGELOG.md` (D8).

**This repository under its own rule.** It runs the strict staging. It plants no
`docs/UNITIES.md`: it carries out the master in place. Its own gate, tests and compilers
(`.claude/hooks/`, `scripts/`) are copies of the files in `skills/unities-project/files/`,
with the manifest, and its values are in `.claude/hooks/unities.json`.

**Roles here** (`rules` in that file): source is the scripts in
`skills/unities-project/files/` other than the tests; test is the tests there; procedure
is the runbook, the skill and the file on running the gate (`UNITIES.md`, `SKILL.md`,
`RUNNING-THE-GATE.md`); doc is `docs/` other than the
compiled `DECISIONS.md` and `PLAN.md`, and `README.md`, `CLAUDE.md`, `AGENTS.md`; task is `tasks/`; shared is `CHANGELOG.md`. Nothing is retired, and
`.claude-plugin/plugin.json` and `manifest.json` are in no role. A script change requires
a test, a doc and a task change; a change to the runbook or the skill, a doc and a task
change.

## Stack

| Dependency | What it replaces | Why it is rote |
| --- | --- | --- |
| Node (built-ins only: `node:child_process`, `node:crypto`, `node:fs`, `node:path`, `node:url`; the tests add `node:test`, `node:assert/strict`, `node:os`) | — | Runs the gate, the compilers and the tests; Deno and Bun run the same files. The README says Node 22; the developer's machine has 26. |
| git | — | The gate reads the scene from git; the changelog compiler reads the records of the last release and of `HEAD` from git, and history for the commit each entry names. |
| Claude Code hooks (`Stop`, `PreToolUse`) | a Definition-of-Done checklist | The bindings that make the gate fire; documented by Claude Code. |

No package dependencies. Adding one needs a row here and a decision.
