# What tells the gate that a scene is an upgrade

## Context

Brought by the developer on 2026-12-21, in chat, as feedback from a repository staged
adapted that took the plugin's 0.8.4 through a pull request. Opened on the developer's
word the same day ("Open the tasks"); drafted by Claude. The finding is the design
reader's there, of 2026-12-20, and came back at the pull request's third round on
2026-12-21. It names planted files, which are the plugin's.

The finding. `check-unit.mjs:164-168` at 0.8.4 calls a scene an upgrade when the planted
manifest's `version` differs from the base's, and nothing else. The comment above it says
the gate checks the manifest "by hash", which is true of the files the manifest lists and
not of its `version`. So a scene that changes one word of the manifest and nothing the
plugin planted is an upgrade, and may rewrite the head of `docs/DECISIONS.md` above its
decisions, which any other scene is refused.

This is known here. D84 made the version the signal, on the developer's ruling. D86
records the case as not built, on Claude's ruling, which the developer has not ruled on:
what the case reaches is the introduction of two files, never a decision, and requiring
a changed script would refuse an upgrade that changed only the runbook.

What is new since D86:

- The case was raised in a repository's own review and held its pull request. Nobody is
  known to have made such a scene.
- That repository built a fix in its planted copy, which this plugin's 0.8.5 now says is
  not done (`tasks/a-finding-ruled-left-does-not-send-a-pull-request-back.md`). The
  developer has the patch. Its rule: a scene is an upgrade when the manifest's `version`
  is a release number (`x.y.z`) later than the base's, and a file that both manifests
  list differs from what the base held.
- That repository's own reader showed what the fix leaves: one comment line added to a
  planted file, its hash retyped, a later version, and the head rewritten, passes. The
  hash is written in the same scene, so the gate cannot tell a release's copy from an
  edited one.
- The cost D86 named stands. The manifest lists the four scripts and no runbook, so
  under that rule a release that changes only `UNITIES.md`, or only adds a planted file,
  is no upgrade and cannot rewrite a head.
- If the plugin takes the patch byte for byte, the repository that wrote it meets its
  own rule at its next upgrade: its base already holds those bytes, so a release with no
  other planted file changed is, to its gate, a version raised with nothing changed.

The reviewer's cases, as written there:

- a scene whose manifest changes only `version`, every hash as at the base and no
  planted file changed, that edits the head of `docs/DECISIONS.md` → refused, as at the
  base
- the same with a version no release has, or a lower one → refused
- a real upgrade, a new `version` with planted files that match the new hashes, that
  changes the head above the decisions recorded before adoption → accepted, as now
- an upgrade that edits one of those decisions → refused with the upgrade message, as now
- a scene that edits the head with no manifest change → refused, as now

Not asked, there: no new configuration key, no signature for the manifest, no change to
how planted files are hashed.

This is a finding whose answer would make the gate refuse what it lets through, so it is
the developer's to let in (`CLAUDE.md`, *A check enters the gate because something
happened*). What Claude would rule: left unchecked, by the developer, with the comment
at `check-unit.mjs:164` corrected to say what is and is not checked. The patch narrows
the case from one edited word to two edited files and does not close it, and it brings a
rule for what a release may contain that the plugin does not have today.

**Promise** — I know whether a pull request that only retypes the manifest's version can
rewrite the introduction of my compiled files, because the plugin either refuses it or
says plainly that it does not.

**Acceptance**

- [ ] the assignee: a decision in this file records the developer's ruling on the case, and names D86 as superseded or as standing
- [ ] the assignee: the comment above the upgrade test in `check-unit.mjs` and the sentence on an upgrade in runbook 4.7 say what the gate checks, as ruled
- [ ] a script: if the ruling changes the gate, `node --test` at the root passes with a test for each of the reviewer's five cases; if it does not, the tests are as they were
- [ ] the assignee: if the ruling changes the gate, runbook 4.7 or the skill says what an upgrade does when a release changes no file it already planted
