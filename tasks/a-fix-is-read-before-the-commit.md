# A fix is read before the commit, and readings that do not end go to the developer

## Context

Raised by the developer on 2026-12-19, in chat, from a repository staged strict with
both readers. Neither reader came back clean there. The agent fixed what they found,
ticked the review boxes itself from the changed code, wrote in the record that no reader
had looked at the fixes, and said the commit was ready. Only when the developer asked
"both readers returned clean?" did it say so and offer to run them again. The developer:
"The whole point of the readers is to be run after any change."

What the developer asked for, the same day:

- "it should be explicit on a strict unities, don't finish until the readers finish (if
  they are configured). Whatever you do, don't push with unticked boxes, unless you are
  ordered to after this was disclosed to the user."
- "on the other hand, this might cause a loop, the readers may find something that will
  keep popping up, ad infinitum. If something is being ping-ponged for say two rounds,
  so work done, reader return something, fix, return (1), fix, return (2) fix, the next
  return should cause claude to stop and say 'listen, here's what I got, is that a fair
  assessment, or is that some insane edge case or just a nit pick that we can ignore?'
  and let the user figure out."

The runbook at 0.8.3 says the commit waits for the reader's report (Appendix G, *How the
reviewer is run*) and that the agent ticks a review box the reader found to hold (4.7).
It does not say that a fix is read, and nothing in it bounds the readings.

**Promise** — When my agent says a commit is ready, a reader has read it as it stands,
fixes included; and when the readers will not stop finding things, I am asked instead of
the agent going round again.

**Acceptance**

- [x] the assignee: runbook Appendix G says, for strict, that a fix is read by a new reader, that a review box is ticked only on a reader's finding made after the fix, what a clean reading is, and that a scene is not committed before one unless the person orders it after being told
- [x] the assignee: runbook Appendix G says which reading stops the fixing, what the person is then told, and what becomes of a finding they rule left
- [x] the assignee: the strict paragraph of Appendix E and the *Unities* section of this repository's `CLAUDE.md` carry both rules as instructions to the agent
- [x] the assignee: the adapted paragraph of Appendix E, the brief in Appendix G and `docs/reviewer.md` are unchanged by the diff
- [x] the assignee: the commit changes no file in `skills/unities-project/files/` but `manifest.json`
- [x] the assignee: the runbook's first line carries the new date and version, and `.claude-plugin/plugin.json` and both manifests carry the same version
- [x] a script: `node --test` at the root passes with the manifest at the new version

## Decisions

### 2026-12-19 · In strict a fix is read by a new reader, and a review box is ticked only on a reader's finding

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

### 2026-12-19 · An unread scene is committed only on the developer's order, given after they were told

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

### 2026-12-19 · The third reading of fixes that still finds something stops the fixing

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

### 2026-12-19 · Strict only; the adapted paragraph and the brief are unchanged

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

### 2026-12-19 · Left unchecked: a strict commit with an open review box, or with fixes no reader read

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

### 2026-12-19 · 0.8.4

**Decision** — The runbook's first line, `.claude-plugin/plugin.json` and both manifests
carry 2026-12-19 and 0.8.4.
**Rejected** — 0.9.0.
**Why** — A re-run adds sentences to an installed strict paragraph (4.6), as 0.8.2 and
0.8.3 did. No script changed and an adoption asks nothing new.

## What was done

2026-12-19, version 0.8.4. Claude did the work; the developer asked for it in chat.

Runbook Appendix G has two new paragraphs after *How the reviewer is run*. *A fix is
read too (strict)* says a fix is given to a new reader, with the design reader where the
fixes changed source; that a review box is ticked only on a reader's finding made after
the fix; what a clean reading is; what the scene may still get after one; and that a
scene is not committed or pushed before one except on the person's order, given after
they were told, which is a decision. *When the readings do not end* counts the readings
of fixes, stops the fixing when the third still finds something, and says what the
person is told and what becomes of what they rule.

The strict paragraph of Appendix E carries both as three sentences to the agent, after
the sentence on the reader. Where the repository chose a design reader the paragraph
now gets two sentences, not one: the second, new, sends a round of fixes that changed
source back to it and says which of its findings do not keep a reading from being
clean. Runbook 4.7 says a review box in strict is ticked only by a
reading after the fix; 4.11 lists what the gate cannot tell of this; §7 names the
re-reading and the person's ruling among what remains manual. The skill's line on
answering a review item points to the rule.

This repository's `CLAUDE.md` carries the three sentences and the design reader's second. The README has a bullet under
*Reading a commit in the strict staging*, and `docs/SPEC.md` says, as of 0.8.4, that
nothing checks the rule and that it has not been run in a repository.

The runbook's first line, `plugin.json` and both copies of the manifest carry 0.8.4. No
script changed, so the commit was not given to the design reader. The adapted paragraph,
the brief and `docs/reviewer.md` are untouched.

`node --test` at the root, Node 26.15.0, with the manifest at 0.8.4: 125 tests, 125
pass, 0 fail.

Not done: no agent has been run under the new paragraph, in this repository or another,
on a reading that found something.

Reviewed by: two read-only Explore subagents of Claude Code that had not seen the work, each carrying out `docs/reviewer.md` on the staged diff. The first read the work, and its two findings are the review below. The second read the scene with those answered, found all five to hold and every line of the review to hold, and nothing but its ticks, this line and the compiled record was written after it. Neither ran the tests.

## Review · 2026-12-19

By the first cold reader, on the staged scene before its `Reviewed by:` line. It found
questions 1, 3 and 5 to hold, and acceptance boxes 1, 2, 4, 5 and 6; it did not run the
tests.

### The standing paragraph does not send fixes back to the design reader

**Found** — Appendix E, the strict paragraph, and the same text in `CLAUDE.md`: "give
the staged diff to a new reader", one reader, and no word on what clean means for the
design reader. That was only in Appendix G. An agent that reads only the paragraph is
told to run one reader again; the case in `## Context` was of both.

**Done when**

- [x] strict, `"designReader": true`, a round of fixes changes source → the standing paragraph in Appendix E and in `CLAUDE.md` tells the agent to give the staged diff and `## Context` to the design reader again, and to wait for its report before the commit
- [x] strict, `"designReader": true`, a round of fixes changes only the record or the docs → the paragraph does not ask for the design reader again
- [x] strict, `"designReader": true` → the paragraph says that a design finding a decision in the task file answers, or one already in `HEAD`, does not stop a reading from being clean
- [x] strict, `"designReader": false` or no design reader available → the paragraph mentions no second reader, as now
- [x] adapted paragraph, Appendix G brief, `docs/reviewer.md` → unchanged

**Not asked** — no gate check, no change to the brief, no change to the adapted
paragraph.

### What starts another round, and what counts toward the stop, is "found something", not "not clean"

**Found** — Appendix G started the next round "after a reading that found something",
stopped when the third reading of fixes "still finds something", and counted "readings
that found anything", while its definition of a clean reading leaves out a design
finding a decision answers. So a reading it calls clean could start another and add to
the count. The definition also left out a finding already in `HEAD`. `CLAUDE.md` had the
same wording, and 4.11 said "the third of them", which reads as the third reading.

**Done when**

- [x] a reading where the cold reader says all five hold and the design reader reports only cases a decision answers, or cases already in `HEAD` → the reading is clean: no next round, no addition to the count, the commit may proceed
- [x] a reading where the cold reader reports a finding → it is answered, read again, and counted
- [x] a reading where the design reader reports a finding of this change's that no decision answers → it is answered, read again, and counted
- [x] the reading of the work (the first) with findings → answered, not counted
- [x] the third reading of fixes (the scene's fourth) not clean → the agent stops and puts the findings to the person, as Appendix G says now
- [x] 4.11, Appendix G, Appendix E, `CLAUDE.md`, README and SPEC → all name the same reading as the stop (the third reading of fixes, the scene's fourth)

**Not asked** — no change to the count the developer gave, nothing that tracks findings
across rounds, and no gate check.
