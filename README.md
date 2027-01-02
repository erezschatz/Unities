# The Unities

A working discipline for software projects, after the dramatic unities: one place, one
time, one action.

- **Place.** Everything the work consists of lives in the repository as files: spec,
  decisions, plan, tasks, code, tests, changelog. The test is whether a fresh session,
  a person or an agent, can pick the work up from the repository alone.
- **Time.** The test, the doc line and the task record are written in the same scene as
  the code they describe. Nothing is recorded later; whatever is unwritten when a
  session ends is lost.
- **Action.** There is one record, the task files. Decisions, plan and changelog are
  compiled from them and never edited by hand.

Taken together: the work, its record and its location are the same thing at the same
time.

**The form is at version 1.0**, since plugin 0.6.3 (2026-11-19), when it was first
numbered. The form is four statements quoted from the essay: that sentence and one for
each unity. They are written out in the runbook's
[§0](skills/unities-project/UNITIES.md#0-the-form). The form has a version of its own,
apart from the plugin's: the plugin's number moves with the gate, the compilers and the
runbook, and the form's moves only when one of the four statements does. Someone who has
learned the form at 1.0 has nothing to learn again until that number moves.

The Unities are constraints, not fixes. They force the work into a better shape, and
they cost something; the essay names the costs.

## What is here

| Path | What it is |
| --- | --- |
| [`docs/the-unities.md`](docs/the-unities.md) | The essay: the form, where it comes from, what it forces, what it costs. Start here. |
| [`skills/unities-project/SKILL.md`](skills/unities-project/SKILL.md) | The front door. It runs the kickoff interview for a new project, or migrates an existing repository. |
| [`skills/unities-project/UNITIES.md`](skills/unities-project/UNITIES.md) | The runbook. The skill plants it in a repository as `docs/UNITIES.md` and carries it out: the task record, the gate script and its tests, the two compilers. This copy is the master. |
| [`skills/unities-project/RUNNING-THE-GATE.md`](skills/unities-project/RUNNING-THE-GATE.md) | What runs the gate before a merge and the record compiler after it is the adopter's choice; this is read only when someone asks for one built. It holds what is known: making the gate binding, the merge man as a job, and an Azure DevOps listing. |
| [`skills/unities-project/files/`](skills/unities-project/files/) | The scripts the runbook plants, as files: the gate, its tests, the two compilers, and a manifest of their hashes. They are copied as they are; each repository keeps its own values in one configuration file. |
| [`agents/`](agents/) | Two read-only agents that read a pull request before it merges: [`validator`](agents/validator.md) and [`design-reader`](agents/design-reader.md). See *Reading a pull request*. |
| `tasks/` | The record of this repository's own work, one file per task. |
| [`CLAUDE.md`](CLAUDE.md), [`docs/SPEC.md`](docs/SPEC.md) | How to work in this repository, and what the plugin is and how a version is made. |
| `docs/DECISIONS.md`, `docs/PLAN.md` | Compiled from `tasks/`; read, never written. |

## Two stagings

The form says what a scene is, not how long one is. A repository chooses once.

- **Strict: the commit is the scene.** `git commit` refuses an incomplete scene; the end
  of an agent's turn says what is missing, since a turn may end to ask. For one developer,
  or a team that already commits complete units.
- **Adapted: the pull request is the scene.** Commits on the branch are free. The pull
  request must be complete, and a required check refuses it otherwise.

Strict is the ideal. Adapted is what a team repository with a pull-request policy
accepts, and it was learned by trying strict on one.

## Using it

This repository is a Claude Code plugin named `unities`, with one skill, and the
marketplace it is installed from. From a shell:

```
claude plugin marketplace add erezschatz/Unities
claude plugin install unities@erezschatz
```

A new version is fetched by asking for it:

```
claude plugin marketplace update erezschatz
claude plugin update unities@erezschatz
```

Installed, the skill is run inside a repository:

```
/unities:unities-project
```

For a new project it asks the kickoff questions, then writes the files a fresh session
needs. For an existing repository it plants the runbook and carries it out. A repository
that already has an older `docs/UNITIES.md` gets the newer one, and the run installs only
what changed.

The gate and the compilers are Node scripts with no dependencies. They need git and
Node; the tests are run with Node 22.

The runbook also binds the same gate to Codex. That binding was written from Codex's
documentation and has not yet been verified under Codex.

## Reading a pull request

The plugin also ships two read-only agents that read a branch before it merges. Neither
changes anything. They are for repositories that merge through pull requests (the
adapted staging); a repository in the strict staging has no pull request and gets what
they ask another way (*Reading a commit in the strict staging*, below).

- **`unities:validator`** compares what the task asked (its Promise and Acceptance), what
  the diff does and what the task file says was done, and answers `Recommendation: merge`
  or `send back`, with findings in the review-item shape of `tasks/README.md`.
- **`unities:design-reader`** asks five fixed design questions of what the diff adds or
  changes: how many entry points a concept has, how many places change for one more
  case, where a value crossing a boundary is checked at run time, the repository's own
  `## Design rules` in `CLAUDE.md` if it has that section, and what the branch already
  has that a new function copies. It is not shown the developer's account of the change,
  and it does not recommend.

Ask for either by name, with a branch and a target: "validate `task/4711-offline-mode`
against `main`". Both say of every finding whether it is this pull request's
(`Scope: this PR`) or was there at the merge base (`Scope: already there`). Whoever asked
writes this pull request's findings into the task file as a `## Review · <date>` section,
without the `Scope:` line, which is not part of that shape; a finding already there is
not the developer's to fix and is not written.

A finding that the change does not fix is closed by a person, in either staging, and
never by an agent: by whoever merges, or by the developer where there is no pull request.
One that cannot be fixed in the change is addressed in one of three ways: a follow-up task
the developer agreed to, a report to the project it belongs to, which the developer says was made,
or a decision that says what it waits on. Its review item stays, says what was done, and
is ticked on the developer's word, once whoever merges has accepted it where there is a
pull request. One that is wrong or too minor may be dismissed with a reason.
Each is a decision in the task file that names who ruled, by role; a real fault that could
be fixed is fixed. This is what an upgrade needs when a reader finds a fault in a script
the plugin planted: it is reported to the plugin, and the planted copy is not edited
(runbook, Appendix G, *A finding that is not fixed*). The validator counts a finding so
answered on a `Ruled left:` line in its header, names it and the decision on a `Left:`
line, and does not send the pull request back for it; a decision that records no such
ruling answers nothing. Since 0.8.5 a finding could be ruled left with a reason alone;
since 0.9.5 it cannot, and the validator has not been run on the new rule.

Both were in daily use on pull requests before they were shipped here. From the plugin
they have been run only in a repository made for it, the validator once and the design
reader twice, on cases made to be found; that is all the running the design reader's
last question has had (`tasks/the-pull-request-readers.md`).

## Reading a commit in the strict staging

In the strict staging the scene is a commit, and it is read before it is made.

- **What the validator asks is asked by the reader of every commit.** The brief every
  adopting repository holds, `docs/reviewer.md`, asks five questions since 0.7.6. The
  two new ones are whether each acceptance box the change ticks holds in the code, and
  whether anything in the change was not asked. They are asked in both stagings; a
  repository gets them when it next runs the skill.
- **The design reader is the repository's choice.** The adoption asks a repository
  staged strict whether `unities:design-reader` is to read each commit that changes
  source, and keeps the answer in `.claude/hooks/unities.json` (`"designReader"`). On a
  yes, the agent that does the work gives it the staged diff and the task's `## Context`
  and nothing else. What it finds is left only on your word. Ask for it by hand the same
  way: "run the design reader on the staged change", with the Context in the request.
- **A fix is read too.** Since 0.8.4 the agent gives the scene to a new reader after
  each round of fixes, ticks a review box only on a reader's finding, and does not
  commit before a reading comes back clean. When the third reading of fixes, the scene's
  fourth, is still not clean it stops and asks you to rule on what is left: a fault is
  fixed or addressed, as above, and what is wrong or too minor may be dismissed. Nothing
  checks this; it is an instruction in the standing paragraph (runbook, Appendix G).

The design reader may not read the task's decisions, so it will sometimes report a case
a decision already settled; pointing to that decision is the whole answer (runbook,
Appendix G). On three past commits of this repository, staged again, it gave one or two
findings each. Those runs had the staged-change instructions in the request; the agent
file now carries them, and has been run so once, on a case made to be found
(`tasks/the-readers-in-the-strict-staging.md`).

## Changing it

A change to the procedure is a change to `skills/unities-project/UNITIES.md` or to a
script in `skills/unities-project/files/` here, a new date and version on the runbook's
first line, a new plugin version, then a re-run on each repository. Copies in other repositories are deployments and are never edited in place.

Each change to this repository arrives as a task file in `tasks/`, and carries its record
with it.

## Status

Version 0.8; the exact number is in `.claude-plugin/plugin.json`. In use in several repositories, solo and team. The tests run with
`node --test` at the root of this repository.

## Licence

The plugin is under the MIT licence: the skill, the runbook, and every script and
template the runbook plants in a repository. See [`LICENSE`](LICENSE).

The prose is under
[Creative Commons Attribution-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-sa/4.0/):
the essay in `docs/` and this README.
