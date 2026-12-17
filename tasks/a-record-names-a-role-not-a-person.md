# A record names a role, not a person

## Context

Raised by the developer on 2026-12-17, in chat, from a multi-developer repository in the
adapted staging. A review there had the heading "Erez's browser checks are still open",
and acceptance boxes that began "Erez draws, in the browser on the branch" and "Erez, in
the browser on the branch". The developer: "I asked over and over again to stop using my
name", and "is there a system-wide way of not having my name becoming a part of the
code? 'Validated by Erez' fine, 'Raised by Erez' fine, but 'Erez' browser checks?' Why
does it have to be mine?" Asked which word should stand in its place: "it should be who
the person is, the project owner, the client, a user, any development machine and so on
rather than a name. IF I have to pick a generic name I'll have 'a/the maintainer'
because that seems to be a good catchall, but I mean, you can just ask 'who are
you/he/they/them in this case', no?"

On 2026-11-26 this repository's own rules were changed to name a role
(`tasks/the-rules-name-a-role-not-a-person.md`, D96). That scene changed `CLAUDE.md` and
`docs/SPEC.md` here and shipped nothing: the runbook, the standing paragraphs of
Appendix E and the task template say nothing about whom a record names, so an agent in a
deployment writes the name it knows.

**Promise** — I do not find my name in my projects' code and records, except where it
says who raised, validated or reviewed something.

**Acceptance**

- [x] the assignee: runbook 4.7 says a record names a role, where a name may still be written, that an agent that cannot tell the role asks, and which word stands where no role says more
- [x] the assignee: both standing paragraphs of Appendix E carry the rule as an instruction to the agent, and this repository's `CLAUDE.md` says the same
- [x] the assignee: the task template, in Appendix D and planted here, asks for a role in its Context line, and the developer's guide (4.8) is told to say whom a record names
- [x] a script: `node --test` at the root passes with the manifest at the new version

## Decisions

### 2026-12-17 · A record says who someone is in the case; a name only attributes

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

### 2026-12-17 · The rule is prose in 4.7 and the standing paragraphs; records already written keep their names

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

### 2026-12-17 · Left unchecked: a person's name in a record's prose

**Decision** — The gate does not refuse a box, a heading or a record that names a
person. The item's case is `a name in a box or a review heading → the gate is
unchanged`.
**Rejected** — A check in this scene that reads a list of names from the configuration
and refuses them outside an attribution.
**Why** — The case happened in a repository, so the developer may let it into the gate;
that ruling is theirs and has not been given. A check would need the names kept in each
repository's configuration and a rule for what counts as an attribution, which is a
script, a test and a scene of its own.

### 2026-12-17 · 0.8.2

**Decision** — The plugin is 0.8.2: the runbook's first line,
`.claude-plugin/plugin.json` and both manifests.
**Rejected** — Holding the change for the next version that changes a script.
**Why** — A change to the procedure is a version (`CLAUDE.md`, *Code rules*). It adds a
sentence to what a deployment's agent reads and changes nothing in what an adoption is.

## What was done

Runbook 4.7 has a new paragraph, *Who a record names*, after *Acceptance boxes*: a
record names a role and not a person, a name is written only where it attributes, a
quote keeps its words, an agent that cannot tell the role asks, the maintainer is the
word where no role says more, earlier records keep their names, and the gate does not
check it. Both standing paragraphs of Appendix E carry it in one sentence before their
last. `CLAUDE.md` here carries a shorter sentence, with this repository's roles and a
pointer to 4.7. 4.8, item 3,
tells the developer's guide to say whom a record names. The template's Context line, in
Appendix D and in `tasks/_template.md`, reads "by whom (their role here, not their
name)".

The plugin is 0.8.2: the runbook's first line, `.claude-plugin/plugin.json`, both
manifests and SPEC's "as of 0.8.2". No script changed and the form is unchanged at 1.0.
A deployment gets the sentence in its standing paragraph only when it upgrades.

`node --test` at the root, Node 22.23.5: 125 tests, 124 pass, 1 skipped, 0 fail.

Reviewed by: a read-only Claude Code subagent (Explore) that had not seen the work, given
`docs/reviewer.md`; it read the staged diff cold and did not run the tests. It found
boxes 1 to 3 to hold and left box 4 to the reported run. Its five findings are the
review below, answered before commit.

## Review · 2026-12-17

The reader's findings, condensed by the agent that did the work.

### This repository's rule let a name attribute, where D96 says the developer

**Found** — `CLAUDE.md`'s new sentence said "a name only attributes". D96 has this
repository's records say the developer in an attribution too, and no decision said which
holds here.

**Done when**

- [x] an attribution in a record of this repository → `CLAUDE.md` and a decision both say the developer, and D96 stands
- [x] an attribution in a deployment's record → the name may be written (4.7)
- [x] a quote's words, here and in a deployment → kept as said
- [x] copyright lines, the plugin's `author` and the `erezschatz` handle → unchanged

**Not asked** — any edit to D96 or to a record written before 2026-12-17.

### The standing paragraph's `<who>` could be filled with a name

**Found** — Appendix E, both paragraphs, has "<who> does" and "hand to <who>", and
nothing said what fills it. An adoption could write the name there, beside the sentence
that says not to.

**Done when**

- [x] Appendix E, strict and adapted, as an adoption installs it → `<who>` is a role, by the appendix's own first paragraph
- [x] `Reviewed by: <who>` (4.7, Appendix D, Appendix G) → still names the reader

**Not asked** — a gate check for names; a configuration key for the role.

### An upgrade did not bring a new sentence into a paragraph already installed

**Found** — 4.6 appends Appendix E "unless an equivalent paragraph is already there",
so a deployment at 0.8.1 that re-runs the procedure kept its paragraph without the new
sentence. Earlier changes to Appendix E left the same gap.

**Done when**

- [x] a deployment with an earlier paragraph re-runs the procedure → 4.6 has it add the sentences it lacks, and the report says what was added
- [x] a paragraph the repository edited → its other wording stays
- [x] a new adoption → the paragraph is appended whole, as before

**Not asked** — rewriting a deployment's earlier records; a script that compares the paragraph.

### The "Left unchecked" decision pointed to an item that was not written

**Found** — The decision said "the item's case is" and the task file had no review item.

**Done when**

- [x] a name in a box or a review heading → the gate is unchanged
- [x] a name in a record's prose → the gate is unchanged

**Not asked** — a gate check for names.

### The record said `CLAUDE.md` has "the same sentence"

**Found** — The sentence in `CLAUDE.md` is shorter than Appendix E's and lists fewer roles.

**Done when**

- [x] the first record's account of the `CLAUDE.md` sentence → says it is shorter, with this repository's roles

**Not asked** — any other change to `CLAUDE.md`.

## Decisions

### 2026-12-17 · In this repository an attribution still says the developer

**Decision** — 4.7 lets a name attribute, in any repository. This repository does not
use that: its records go on saying the developer in an attribution, as D96 ruled, and
`CLAUDE.md` says so.
**Rejected** — Superseding D96 so that records here name who raised a thing: the
developer said such a line is fine, not that it is wanted, and nothing here needs it
while one person holds every role.
**Why** — A deployment with several people needs to say which of them raised or
validated a thing. Here there is one, and D96 is not reopened for a permission nobody
asked to use.

### 2026-12-17 · A re-run adds the sentences an installed standing paragraph lacks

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

## What was done

Answering the reading. `CLAUDE.md` says this repository still writes the developer where
4.7 lets a name attribute, and a decision says D96 stands. Appendix E's first paragraph
says `<who>` is filled with a role and never a name. 4.6 has a re-run add the sentences
an installed standing paragraph lacks and report them. The finding about the gate is
written as a review item beside its *Left unchecked* decision. The first record says the
`CLAUDE.md` sentence is shorter. `docs/DECISIONS.md` and `docs/PLAN.md` were recompiled.
No script changed, so the tests were not run again.

Reviewed by: a second read-only Claude Code subagent (Explore) that had not seen the
work, given `docs/reviewer.md`; it read the staged diff cold, found every *Done when*
line of the review above to hold in the changed text, and did not run the tests.

## Decisions

### 2026-12-17 · Left unchecked, by the developer: a person's name in a record's prose

**Decision** — Ruled by the developer on 2026-12-17, in chat: "I don't want this
personal preference to be included as a gated practice in Unities." The gate does not
check whom a record names, and the case is not waiting on a later ruling.
**Rejected** — Letting the check in because the case happened in a repository.
**Why** — That a case happened lets the developer admit a check; it does not oblige
them. Whom a record names is a matter of how a project speaks, and the gate refuses
incomplete scenes, not wording.
