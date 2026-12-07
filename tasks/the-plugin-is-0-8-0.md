# The plugin is 0.8.0

## Context

Brought in by the developer on 2026-12-07, in chat, after 0.7.6 was pushed. They asked
why the work of `tasks/the-readers-in-the-strict-staging.md` had not merited a version,
and suggested that the validator's arrival in the plugin might have merited a minor
number.

It had been given a version, 0.7.6, a patch number: that task's decision *0.7.6* rejects
0.8.0 because "the gate and the compilers are unchanged". The developer's own ruling on
what the minor number means is D108 (*0.7.0*): it marks a change in what an adoption is.
By that, 0.7.6 was one. An adoption in the strict staging now asks whether a design
reader reads each commit, and writes the answer into the configuration; and the brief
every adopting repository holds asks five questions where it asked three.

Claude then told the developer that versions are theirs to decide and that it had been
wrong to pick 0.7.6 without asking. The developer corrected that, in chat: "minor/major
versions are mine, patches are part of the process, especially since we are dealing in a
system that without new versions will not work upon update." So giving the work a patch
number was right; what was missed was saying that the work changed an adoption, and
asking whether it was a minor.

Asked whether to make the plugin 0.8.0 now, as a change of the number alone, the
developer answered: "Yes, make it 0.8.0".

**Promise** — Someone who sees the plugin go from 0.7 to 0.8 can take it that an adoption
is not what it was, and finds in the spec what the minor number means.

**Acceptance**

- [x] The assignee checks that the runbook's first line, `.claude-plugin/plugin.json` and both copies of the manifest carry 0.8.0
- [x] The assignee checks that the commit changes no file in `skills/unities-project/files/` but `manifest.json`, and in the runbook only its first line
- [x] The assignee checks that `docs/SPEC.md` says what the minor number marks and that the README names 0.8
- [x] a script: `node --test` at the root passes with the manifest at 0.8.0

## Decisions

### 2026-12-07 · 0.8.0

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

### 2026-12-07 · A patch number is part of the work; a minor or a major is the developer's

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

## What was done

2026-12-07, version 0.8.0. By Claude, on the developer's ruling.

The number alone: the runbook's first line reads `2026-12-07 · 0.8.0`, and
`.claude-plugin/plugin.json` and both copies of the manifest carry 0.8.0. No other line
of the runbook changed, and no script.

The docs: the README names 0.8. `docs/SPEC.md` says "as of 0.8.0" over what the plugin
does not do, and its *Versions* paragraph now says what the minor number marks, with the
three times it has moved, and who gives which number. `CLAUDE.md`, *Division of labour*,
said the developer "decides versions"; it now says minor and major versions, that a
patch number is part of the work, and that Claude says so and asks where the work
changes what an adoption is. That edit to `CLAUDE.md` was not asked for; it follows the
developer's correction, and they were told of it.

Checked, by Claude: `node --test` at the root, with the manifest at 0.8.0: 121 tests,
121 pass, 0 fail. The run was started before the edits to `CLAUDE.md`, the spec's
sentence on who gives which number, and this file; the version files and the manifest
were as they are committed.

Not done: no repository has been upgraded from 0.7.6 to 0.8.0.

Reviewed by: a read-only Explore subagent of Claude Code that had not seen the work, carrying out `docs/reviewer.md` on the staged diff. It found all five to hold and three of the four boxes; it did not run the tests.
