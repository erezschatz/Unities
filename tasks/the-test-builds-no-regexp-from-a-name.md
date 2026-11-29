# The test builds no RegExp from a file name

## Context

Brought in by the developer on 2026-11-29, in chat. A Wiz SAST scan of a repository that
plants the scripts reports rule `WS-I013-JAVASCRIPT-00092` (ReDoS, CWE-1333), which flags
every `new RegExp(...)` built from a non-literal. Four sites carry it, each twice (master
and planted copy): three in `check-unit.mjs`, compiling the patterns in
`.claude/hooks/unities.json`, and one in `check-unit.test.mjs`, the `unreadIn` helper,
which built a pattern from a fixed file name. The developer asked for the test one to be
fixed; the gate's three are suppressed in Wiz, on their side.

**Promise** — The test file no longer trips the scanner's ReDoS rule; the gate is unchanged.

**Acceptance**

- [x] script: `check-unit.test.mjs` (master and planted) has no `new RegExp`
- [x] script: `node --test` at the root passes with the manifest at the new version

## Decisions

### 2026-11-29 · The gate keeps compiling its configured patterns; only the test changes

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

## What was done

`skills/unities-project/files/check-unit.test.mjs`: `unreadIn` returns
`record in <file> has no "Reviewed by:" line` as a plain string, with a comment saying
why, and its two callers (the unread-record test and the split-task test) use
`assert.ok(stderr.includes(...), stderr)` in place of `assert.match`. The match is as exact
as before: the old pattern escaped every `.` and `/` in the name, so it matched only the
literal text.

Because a planted file's hash changed, the plugin is 0.7.1: the runbook's first line,
`.claude-plugin/plugin.json`, the manifest (`make-manifest.mjs`, both copies) and
SPEC's "as of 0.7.1". The form is unchanged at 1.0. The planted test copied over
`.claude/hooks/check-unit.test.mjs`. `node --test` at the root, on Node 26.13.1: 109
tests, 109 pass.

Reviewed by: a read-only Claude Code subagent (Explore) that had not seen the work, given
`docs/reviewer.md`. It applied the staged diff in a throwaway clone, ran the suite (109 of
109), the manifest maker and the record compiler (both unchanged), and confirmed the
`includes` checks accept and reject the same stderr as the escaped pattern did, since
neither file name holds another metacharacter. It found nothing to fix.
