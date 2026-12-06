# Design rules are named in the runbook

## Context

Opened by the developer on 2026-12-06. It is piece D of the proposal recorded in
`tasks/the-pull-request-readers.md`, which shipped the two readers with the plugin as
agents (0.7.4) and decided that naming this section in the runbook is the plugin's, and
a task of its own.

The design reader's fourth question asks whether a change breaks a line under
`## Design rules` in the repository's `CLAUDE.md`, and quotes the line. The runbook does
not name such a section, so an adoption never offers it and a repository has one only if
somebody thought of it. Without the section the reader still runs: it asks its other
questions and says `Design rules: none in CLAUDE.md`.

The section is optional. The gate does not read it.

The text is drafted, in the runbook's voice. Appendix E (the `CLAUDE.md` paragraph),
after the paragraph, as a section the adoption offers and does not require:

```md
## Design rules

<!-- Optional. The repository's own rules for code another unit calls, one per line,
     each a sentence a reader can quote back with a file and a line. Not style, and
     nothing a linter can refuse. Example:
     - A route validates its body at run time before it reads a field.
     - A status is added in one place: the table in `status.ts`. -->
```

Section 4.6, where the adoption writes `CLAUDE.md`, one sentence:

```md
Ask whether the repository has design rules of its own; if it does, write them under
`## Design rules` in `CLAUDE.md`, one line each. The design reader (Appendix G) quotes
them; the gate does not read them.
```

That sentence points to Appendix G for the design reader, which Appendix G describes
only once `tasks/appendix-g-describes-the-pull-request-readers.md` is done. If this task
is done first, the sentence points to `agents/design-reader.md` instead.

Where another agent works in the repository the standing paragraph goes in `AGENTS.md`
(4.10), and the design reader reads `CLAUDE.md` and every file it imports with `@<path>`.
Whether the section then belongs in `AGENTS.md` beside the paragraph, and is still found,
is to be settled in this task.

**Promise** — A repository adopting the Unities is asked whether it has design rules of
its own, and if it has, they are written where the design reader will quote them.

**Acceptance**

- [ ] The assignee checks that Appendix E offers `## Design rules` as an optional section, with its comment and the two example lines, for both stagings
- [ ] The assignee checks that 4.6 has the sentence that asks for the repository's design rules
- [ ] The assignee records, under `## Decisions`, where the section goes in a repository whose standing paragraph is in `AGENTS.md`
- [ ] The assignee runs the skill on a scratch repository, answers that it has two design rules, and `CLAUDE.md` holds them under `## Design rules`, one line each
- [ ] The assignee runs the skill on a scratch repository, answers that it has none, and `CLAUDE.md` has no `## Design rules` section
- [ ] The assignee runs the design reader in the first of those on a branch that breaks one of the two rules, and its third header line reads `Design rules: read` and one finding quotes the rule
- [ ] The assignee checks that the task's commit changes no file in `skills/unities-project/files/` but `manifest.json`
- [ ] The assignee checks that the runbook's first line carries the new date and version, and that `.claude-plugin/plugin.json` and the manifest carry the same version
- [ ] a script: `node --test` at the root passes with the manifest at the new version
