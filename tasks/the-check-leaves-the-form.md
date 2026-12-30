# The check leaves the form

## Context

Ordered by the developer on 2026-12-30, in chat, while ruling on
`tasks/the-form-and-the-reading-discipline-are-told-apart.md`; drafted by Claude. The
developer had ruled that day that the reader, the validator and the design reader are
tools a repository chooses, and Claude answered that the form stands in the way: its
statement on action, as runbook §0 has it at form version 1.0, quotes two sentences of
the essay, "there is one record, and anything else is derived from it, never kept in
parallel" and "the check belongs in the same gesture as the writing", and D38 put the
second there on purpose, rejecting "the same four statements without the check, leaving
the cold reading to the tooling". Claude put two ways: keep the check in the form and
leave open who performs it, or change the form. The developer ruled the second: "The
check is not part of the Unities", "I cannot, and I don't think I should or want or
suppose to make the check, any check, part of the concept. That's basically like saying
you cannot commit until your boss code reviews it", and "We change the form", with a new
form version.

`docs/SPEC.md` (*The form's version*) has a change to the form made only by a decision
that names the new form version, in a task the developer opened for it (D40). This is
that task.

Not asked: any change to the gate, the readers or what an adoption installs; those are
the other task's. Any change to the essay in the scene that opens this task: the essay
is its author's, and whether its sentence on the check changes is asked of him when the
form's new text is built.

**Promise** — When I adopt the Unities, nothing in the concept makes my commit wait for
a review, mine or anyone's.

**Acceptance**

- [x] the assignee: a decision in this file names the new form version and says how the statement on action reads in it
- [ ] the assignee: runbook §0, the README, `docs/SPEC.md` and `CLAUDE.md` carry the form at the new version, §0 and the README with the plugin version it arrived in, and none of them, nor the skill, says a check or a reading is part of the form or a member of the unit
- [ ] the assignee: the essay's author was asked whether the essay's sentence on the check changes, and the essay is as he left it
- [ ] a script: `node --test` at the root passes

## Decisions

### 2026-12-30 · The form is 1.1: its statement on action is the one record, without the check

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

### 2026-12-30 · The form's new text is built with the other task's build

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
