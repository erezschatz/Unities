# The step on a finding ruled left says which staging it is for

## Context

Sent by an adopting repository (Atrium, staged strict) and brought in by the developer on
2027-01-02. The repository was upgrading from 0.8.4 to 0.9.4, and the cold reader of that
upgrade found it. The wording sent is that repository's developer's restatement of the
finding, confirmed by a later reader there, not the first reader's own text.

What it reports, of `skills/unities-project/UNITIES.md` at 0.9.4:

- 4.8 item 5 has the developer's guide say what is done with a finding that should be
  left as it is: "whoever merges rules, and a developer who does not merge does not
  (Appendix G, *A finding ruled left*)". The item has no staging mark, so it applies to
  both stagings; item 6, after it, is marked "Adapted only".
- The section it points to is headed "A finding ruled left (adapted)", and Appendix E has
  the matching sentence in the adapted paragraph only.
- That section also says "Put the finding to whoever merges, with your own view of it, as
  in strict", and its second paragraph begins "An upgrade is where this is met first",
  then speaks of "Its pull request".

So a strict repository cannot tell whether its developer's guide must carry the clause,
or whether its `CLAUDE.md` should say it. That repository followed the unmarked step: its
guide now says the maintainer rules on such a finding, no agent does, and the ruling is a
decision that names them by role. It left the strict paragraph in its `CLAUDE.md` as
Appendix E gives it, and did not edit its copy of the runbook.

It asks that 4.8 item 5 be marked for the staging or stagings it is meant for, and that
Appendix E and Appendix G agree with the mark.

Claude read the runbook at 0.9.4 against the report on the day it arrived. The passages
are there and read as quoted. Three things the report does not say:

- The clause came in with 0.8.5 (`tasks/a-finding-ruled-left-does-not-send-a-pull-request-back.md`).
  A decision there, *The adapted standing paragraph gets one sentence; the strict
  paragraph and the brief are unchanged*, left strict out on purpose: "a strict repository
  has no pull request and no one who merges, and a finding left there is already the
  person's to rule on". No decision there says which staging the clause in 4.8 is for.
- Only the clause is in question. The rest of item 5, how a review round is answered, is
  not about who merges.
- In strict, Appendix G already has three ways past a finding that is not fixed. The person
  may order the commit at any reading, told what does not hold, and the order is a
  decision (*A fix is read too*); they rule on what is still found at the scene's fourth
  reading (*When the readings do not end*); and a design finding may be left by a
  decision (*The design reader at the commit*). And text with no staging mark already
  says that a planted copy is not edited and that its fix is made in the plugin (4.1;
  Appendix A, *The manifest*). What no strict or unmarked passage says is narrower: that a
  finding of the commit's reader, before the fourth reading, can be ruled left with its
  item taken out or not written; and that a reader's finding of a fault in a planted
  file, or of an upgrade's change to the brief, is answered that way at an upgrade, and
  the fault then sent to the plugin as the reader wrote it. The paragraph that says this
  of an upgrade is under the adapted heading.

Open, for the developer to rule before the work starts: whether the clause is marked
adapted only, which keeps to the 0.8.5 decision and leaves what the last point above
says is missing unsaid; or strict is given the rule too, in its own words (the person
rules, at the commit), in 4.8, Appendix E and Appendix G, which needs a decision that
supersedes that one. Claude would propose the second: the upgrade is where a strict
repository met this.

**Promise** — Someone who sets up or upgrades a repository, in either staging, can tell
from the runbook whether their developer's guide and their `CLAUDE.md` must say who rules
on a finding that is left as it is, and who that is.

**Acceptance**

- [x] the assignee: the task file holds a decision that records the developer's ruling on which stagings the clause is for, before the runbook is changed
- [x] the assignee: in 4.8 item 5, the clause on a finding left as it is says which staging it is for, or what it is in each, and the rest of the item still applies to both
- [x] the assignee: Appendix E's two paragraphs and the headings and text of Appendix G, *A finding ruled left*, the upgrade paragraph and "as in strict" included, say the same as 4.8 on who rules in each staging
- [x] the assignee: the runbook, in both stagings, gives the three ways a finding that cannot be fixed in the change is closed, says whose word closes each, and has no way to close one that names none of the three, other than what the decisions below leave as it is
- [x] the assignee: nothing the plugin ships or says of itself (the runbook, `agents/validator.md`, the README, `docs/SPEC.md`, `docs/pull-request-readers.md`) still has the item of such a finding taken out of the review
- [x] the assignee: the runbook says, in both stagings, who may dismiss a finding that is wrong or too minor, that the reason is a decision, and that no agent does; in strict it says so for any reading, and no longer lets a real fault that could be fixed be ruled left at the fourth
- [x] the assignee: the second question of the brief, in Appendix G and in this repository's `docs/reviewer.md`, says what a reader checks of an item closed by one of the three ways
- [x] the assignee: the runbook says, as the decision below has it, that in strict a design finding is left only on the developer's word, at any reading
- [x] the assignee: the commit changes no file in `skills/unities-project/files/` but `manifest.json`
- [x] the assignee: the runbook's first line carries the new date and version, and `.claude-plugin/plugin.json` and both manifests carry the same version
- [x] a script: `node --test` at the root passes with the manifest at the new version

## Decisions

### 2027-01-02 · A finding that cannot be fixed in the change is addressed in one of three ways, in both stagings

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

### 2027-01-02 · The item of such a finding stays in the review and is ticked on what was done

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

### 2027-01-02 · At a pull request the developer says what was done and whoever merges accepts it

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

### 2027-01-02 · At a pull request whoever merges may dismiss a finding that is wrong or too minor, with a reason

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

### 2027-01-02 · In strict the developer dismisses a finding by the same rule, at any reading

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

### 2027-01-02 · In strict a design finding is left only on the developer's word, at any reading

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

### 2027-01-02 · This repository's "Left unchecked" rule stands beside the new one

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

### 2027-01-02 · The order to commit an unread scene is not changed here

**Decision** — The developer's order to commit a scene no reader has found clean (D151)
stays; that it does was in the question the developer answered "Yes, same rule".
**Rejected** — Closing the order too.
**Why** — The ruling is about a finding that is closed. An order closes none: it commits
with what does not hold said.

### 2027-01-02 · The ruling is recorded now and built in a later scene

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

### 2027-01-02 · The ruling is committed with its last fix unread, on the developer's order

**Decision** — Ordered by the developer on 2027-01-02, in chat ("Fix and commit"), after
Claude said what the fifth reading found, the two edits it would make, and that no reader
would have seen them. The edits are in the two decisions on design findings in strict and
on the "Left unchecked" rule; this entry and the fifth review were written with them.
**Rejected** — A sixth reading before the commit.
**Why** — What was found is a matter of wording, and the scene that builds the ruling is
read in its turn.

### 2027-01-02 · The runbook says it once, in Appendix G, *A finding that is not fixed*

**Decision** — The section replaces *A finding ruled left (adapted)*, for both stagings.
4.7, 4.8, 4.11, both paragraphs of Appendix E and *When the readings do not end* point to
it. Appendix D and `tasks/README.md` say the one exception to what a *Done when* line is,
since a reader and a developer look for the form there. A re-run adds the brief's new
sentences, and that one, to a repository that has the older files.
**Rejected** — A strict section beside the adapted one: the rule is one, and two texts
of it are how the clause in 4.8 came to fit neither. Keeping the old title, which names
the outcome the ruling ended.
**Why** — A thing is said in one place here, and pointed to.

### 2027-01-02 · The validator's two header lines keep their keys and count both kinds of ruling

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

### 2027-01-02 · 0.9.5

**Decision** — The runbook's first line, `.claude-plugin/plugin.json` and both manifests
carry 2027-01-02 and 0.9.5.
**Rejected** — 0.10.0.
**Why** — An adoption asks nothing new and plants no new file; a re-run rewords
sentences, as 0.8.2 to 0.8.5 did. The number is Claude's to give where that is so, and
the developer is told it before the commit.

## What was done

2027-01-02, version 0.9.5. Claude did the work, on the developer's order ("Start now").
The rulings under `## Decisions` are built.

Runbook Appendix G has *A finding that is not fixed*, for both stagings, in place of *A
finding ruled left (adapted)*. It says that a person closes such a finding and never an
agent, who that is in each staging, the three ways one that cannot be fixed in the change
is addressed, that its item stays, is reworded to what was done and is ticked on their
word, that one that is wrong or too minor may be dismissed with the reason, that a real
fault that could be fixed is fixed, and that a design finding is the exception. Its
paragraph on upgrades is for both stagings: a fault in a planted file is reported to the
plugin. *A fix is read too*, *When the readings do not end* and *The design reader at the
commit* say the same in their places: whose word ticks such an item, that a ruled finding
does not keep a reading from being clean, what the fourth reading's ruling may be, and
that a design finding is left only on the person's word. 4.6 has a re-run add the new
sentences to an older brief and `tasks/README.md`; 4.7, 4.8 item 5, 4.11, Appendix D and
both paragraphs of Appendix E carry the rule or point to it, and so does the skill's
bullet on answering a review item.

The brief's second question, in Appendix G and in `docs/reviewer.md`, says what a reader
checks of such an item. `tasks/README.md` has the exception to the *Done when* rule.
`CLAUDE.md` has the strict paragraph's new sentences, and leaves a case the gate does not
handle to its *Code rules*. `agents/validator.md` has *A finding ruled on* in place of *A
finding ruled left*, with its header keys as they were. The README, `docs/SPEC.md` and
`docs/pull-request-readers.md` describe the rule as it is now; the README no longer says
the validator was never run on a ruling, which had been untrue since 2026-12-22, and
says it has not been run on the new rule.

No script changed: in `skills/unities-project/files/` only `manifest.json` did, with its
planted copy, so the commit was not given to the design reader.

`node --test` at the root, with the manifest at 0.9.5: 151 tests, 151 pass, 0 fail.

Not done: neither the validator nor the runbook has been run on the new rule in a
repository.

Reviewed by: three read-only Explore subagents of Claude Code that had not seen the work, each carrying out `docs/reviewer.md` on the staged diff. The first and second found what the last two reviews below record; the third read the scene with those answered, found all five to hold and every open line to hold, and nothing but its ticks, this line and the compiled record was written after it. None ran the tests.

## Review · 2027-01-02

By the first cold reader of the scene that records the ruling. It found the ticked
acceptance box to hold; it has no result of the tests.

### The fourth reading still had the way out the ruling closes, and a pull request has none for a finding that should simply stay

**Found** — The decisions kept all of D152, by which a fault may be ruled left with a
reason only. At a pull request, D156 let whoever merges rule any validator finding left;
the decisions ended that and said nothing of one that is wrong, trivial or will not
happen. D158 was not mentioned.

**Done when**

- [x] strict, fourth reading, a fault that cannot be fixed in the change → the decisions say it is closed by one of the three ways and its item stays
- [x] strict, fourth reading, a finding that is wrong, trivial or will not happen → the decisions say it is ruled on as D152 has it, unchanged
- [x] adapted, a validator finding that is wrong, trivial or will not happen, or that reports the upgrade's change to the brief → a decision says who closes it and how, or says it is open for the developer to rule
- [x] adapted, a fault in a planted file at an upgrade (D158) → the decisions say it is the second way, reported to the plugin, and that the planted copy is still not edited
- [x] a design finding at a pull request, and one left at a strict commit (D128) → as the decisions had them

**Not asked** — a fourth way for a fault that cannot be fixed; a change to the count of readings.

### The reworded, ticked item conflicts with two standing rules that no decision names

**Found** — D150 has a review box ticked only on a reader's finding, and a *Done when*
line is a state of the running program. The decisions did not say that either gives way.

**Done when**

- [x] strict, an item closed by one of the three ways → a decision says whose finding or word ticks its box, and what becomes of D150 for it
- [x] adapted, the same item → the decisions say who ticks it once whoever merges has accepted
- [x] an item closed by one of the three ways → a decision says its *Done when* line may state what was done, as an exception to "a state of the running program"
- [x] any item the change does fix → D150 and the *Done when* rule as they are

**Not asked** — a change to the gate; a new form of review item.

### D156 was partly reversed with no `Supersedes:` line, and D160 without saying what of it stands

**Found** — The first decision named only D160 on its line, said it replaced less of D156
than it does, and did not say what of either stands.

**Done when**

- [x] D156 → it is on a `Supersedes:` line, and the entry says what of it stands and what falls
- [x] D156's "is not written as an item" → the entry says whether it stands for a validator finding not yet in the task file
- [x] D160 → still superseded, and the entry says what of it stands
- [x] D157 → superseded, as now
- [x] D128, D151, D159, D161 and D163 → no `Supersedes:` line names them

**Not asked** — an edit to any compiled decision; a new kind of line for a partial reversal.

## Review · 2027-01-02, the second reading

By the second cold reader, on the scene with the first review answered and the decision
on dismissing a finding added. It found every line of the first review and the ticked
acceptance box to hold.

### A box ticked on the person's word is one D151 refuses to commit and the brief has a reader test against the code

**Found** — The decisions named two rules that give way and left D151 and the brief's
second question standing against such an item.

**Done when**

- [x] strict, an item closed by one of the three ways and ticked on the developer's word → the decisions say the tick does not hold the commit under D151, with no separate order needed
- [x] any other review box ticked that no reader found to hold → D151 as it is
- [x] either staging, a later reader that meets such a ticked item → the decisions say what it checks and that the item does not keep a reading from being clean
- [x] the brief → the decisions agree on whether it changes
- [x] an item the change does fix → read against the code path, as now

**Not asked** — a change to the gate; a new form of review item; building any of it in this scene.

### D152 and D150 were partly reversed with no `Supersedes:` line

**Found** — The decisions narrowed both in prose only.

**Done when**

- [x] D152 → it is on a `Supersedes:` line, and the entry says what falls and what stands
- [x] D150 → it is on a `Supersedes:` line, and the entry says it stands but for an item closed by one of the three ways
- [x] D156, D157 and D160 → superseded, as now
- [x] D128, D159, D161 and D163 → no `Supersedes:` line names them

**Not asked** — an edit to any compiled decision; a new kind of line for a partial reversal.

### In strict, a real fault that could be fixed can still be ruled left at the fourth reading with a reason only

**Found** — A decision then titled *What a person rules on for other reasons is not
changed here*, since replaced before any commit, kept the rest of D152 whole, which
covers real faults too. At a pull request the same case is ruled out.

**Done when**

- [x] strict, fourth reading, a real fault that could be fixed here → a decision says whether it may be ruled left and how it is closed, or says it is open for the developer to rule
- [x] strict, fourth reading, a finding that is wrong, trivial or will not happen → ruled on as D152 has it, as now
- [x] strict, fourth reading, a fault that cannot be fixed here → one of the three ways and its item stays, as now
- [x] adapted, a real fault someone would rather not fix → not dismissed, as now

**Not asked** — a fourth way; a change to the count of readings; a ruling by Claude in the developer's place.

### In strict, before the fourth reading, nothing says how a wrong or trivial finding, or the upgrade's change to the brief, is closed

**Found** — The decision on dismissing a finding is for a pull request only, and D152 is
for the fourth reading.

**Done when**

- [x] strict, first to third reading, a finding that is wrong, trivial or will not happen → a decision says who closes it and how, or says it is open for the developer to rule
- [x] strict, any reading, a reader that reports the upgrade's change to the brief → the same
- [x] strict, any reading, a fault in a planted file → the second way, as now
- [x] adapted, the same cases → the decision on dismissing a finding, as now

**Not asked** — letting an agent dismiss a finding; a change to the count of readings.

## Review · 2027-01-02, the third reading

By the third cold reader, on the scene with the second review answered. It found every
line of both reviews and the ticked acceptance box to hold.

### A decision says a design finding in strict is the person's to keep or not, and the runbook does not say so

**Found** — The decision on the order and the design finding gave that as its reason. In
strict, Appendix E and Appendix G have a decision say why a design finding is left and
name nobody who rules.

**Done when**

- [x] strict, a design finding of this change's that is left at the commit → the decisions say whose word leaves it, or say that the runbook names no one and that this is open for the developer to rule
- [x] that decision's sentence on who keeps a design finding in strict → true of the runbook as it stands, or stated as something the later scene is to write
- [x] the sentence that no agent dismisses a finding → the decisions say whether it covers a design finding
- [x] a design finding at a pull request → whoever merges', as now
- [x] a design finding that a decision already in the task file answers (D125) → answered by pointing to it, as now
- [x] a design finding left at a strict commit → a decision and no review item (D128), as now

**Not asked** — holding design findings to the three ways; a `Supersedes:` line for D128; a change to the runbook in this scene.

### Three things put to the developer before a "yes" are recorded as Claude's reading or as not ruled on

**Found** — The word needed for all three ways, what a later reader checks, and the order
to commit an unread scene were each put to the developer before an answer.

**Done when**

- [x] the word needed for all three ways → the decision says it was put to the developer, and before which answer
- [x] what a later reader checks of such an item → the same
- [x] that the line then holds, the reading stays clean and no separate order is needed → Claude's choice, as now
- [x] the order to commit an unread scene (D151) → the decision says it was in the question the developer answered, and stays
- [x] a design finding left at the commit (D128) → not ruled on by name, as now
- [x] the other attributions to Claude in the two decisions on dismissing a finding → as now

**Not asked** — a change to any rule; a new ruling from the developer.

### No acceptance box covers dismissing a finding, the end of "ruled left" for a fixable fault, or the brief's new sentence

**Found** — The two boxes added covered only the three ways and the item that stays, so
the task could be closed with the rest unwritten.

**Done when**

- [x] the rule on dismissing a finding, both stagings → an acceptance box holds the later scene to it: who, for what, with a reason, and never an agent
- [x] strict, fourth reading, a real fault that could be fixed → an acceptance box holds the runbook to no longer letting it be ruled left
- [x] the brief's sentence on an item closed by one of the three ways → an acceptance box names Appendix G's copy and `docs/reviewer.md`
- [x] the last decision's account of the boxes it adds → true of the boxes as they then stand
- [x] the boxes already there → as they are

**Not asked** — building any of it in this scene; a box that waits on another repository.

## Review · 2027-01-02, the fourth reading

By the fourth cold reader, on the scene with the third review answered. It found every
line of the three reviews to hold but the one left open above, and the ticked acceptance
box to hold. Being the scene's fourth reading and not clean, it was put to the developer
with what each round had found; the developer ruled both findings fixed. The third
review's line that a design finding left at the commit is "not ruled on by name" was true
when it was read; the developer has since ruled on it.

### A decision says the runbook names no one for a design finding left in strict, and at the fourth reading it names the person

**Found** — A decision, since replaced before any commit, said that of every reading.
Appendix G, *When the readings do not end*, and D152 have the person rule on what the
fourth reading finds, design findings included; and the decision on strict did not say
whether what it replaces of D152 reaches them.

**Done when**

- [x] strict, a design finding still there at the fourth reading → the decisions say that the runbook and D152 have the person rule on it, and whether that stands
- [x] strict, a design finding left before the fourth reading → the decisions say the runbook names no one, and whose word it is as the developer has ruled
- [x] the sentence on what the strict decision replaces of D152 → says whether it reaches design findings, and agrees with the decision on them
- [x] strict, fourth reading, a finding of the commit's reader → as the strict decision has it, now
- [x] a design finding at a pull request → whoever merges', as now
- [x] D125 and D128 → stay, as now

**Not asked** — holding design findings to the three ways; a change to the runbook in this scene.

### The decisions do not say what becomes of this repository's "Left unchecked" rule

**Found** — `CLAUDE.md`, *Code rules*, and D94 have a case the gate does not handle
written down and not built. It fits neither a dismissal nor the three ways, and no
decision said whether the rule stands.

**Done when**

- [x] this repository, a reader's finding that would make the gate refuse or handle a new case → the decisions say whether the `Left unchecked` rule stands beside the new one
- [x] the same finding before the developer has ruled → the decisions agree on whether the agent's `Left unchecked` entry may stand meanwhile
- [x] the `Left unchecked` decisions already compiled → as they are
- [x] any other real fault the commit's reader finds here → fixed or closed by one of the three ways

**Not asked** — a change to the gate; an edit to `CLAUDE.md` in this scene.

## Review · 2027-01-02, the fifth reading

By the fifth cold reader, on the scene with the fourth review answered. It found the
ticked acceptance box to hold, and every line of the reviews but the last of the fourth;
the third review's line on "not ruled on by name" it found overtaken, as the fourth says.
It was put to the developer, who ordered the fix and the commit. No reader had seen the
fix when it was committed, so the boxes below and that last line were committed open. The
first reader of the scene that builds the ruling found the six below to hold. The last
line of the fourth has since been narrowed to the commit's reader, as the decision was.

### The "Left unchecked" decision held every other real fault to the three ways, and the decision on design findings exempts some

**Found** — The first said "every other real fault a reader finds here", which takes in
the design reader's; the second says the three ways are not for design findings, and did
not say that this is Claude's reading.

**Done when**

- [x] this repository, a real fault the commit's reader finds that is not a case for the gate → the decisions say it is fixed or closed by one of the three ways, as now
- [x] this repository, a design finding of the change's that the change does not answer → the two decisions say the same of how it is left
- [x] the sentence that the three ways are not for design findings in strict → the decision says whether it is the developer's ruling or Claude's reading of it
- [x] a finding of either reader that would make the gate refuse or handle a new case → the `Left unchecked` rule, as now
- [x] a design finding at a pull request → whoever merges', as now
- [x] D125 and D128 → stand, as now

**Not asked** — holding design findings to the three ways; a change to `CLAUDE.md`, the gate or the runbook in this scene; a new `Supersedes:` line.

## Review · 2027-01-02, of the scene that builds the ruling

By the first cold reader of that scene. It found all eleven acceptance boxes to hold, the
tests on the reported result, the Promise to be kept, and the six lines of the fifth
reading's review to hold.

### Three shipped passages still gave the old rule with no exception

**Found** — `skills/unities-project/SKILL.md` (the bullet on review items), runbook
Appendix G, *What the reader verifies*, question 2, and `agents/validator.md`, question 2
where a repository has no brief, had a review line hold only in the program or the code.

**Done when**

- [x] an agent answering a review item from `SKILL.md`, whose finding cannot be fixed in the change → the text gives the exception or points to Appendix G, *A finding that is not fixed*
- [x] Appendix G's summary of question 2, for such an item → agrees with the brief's second question
- [x] the validator in a repository with no `docs/reviewer.md`, for such an item, box open or ticked → its line is judged by the entry, as *A finding ruled on* says
- [x] an item the change does fix, in all three places → judged by the running program or the code path, as now

**Not asked** — the whole rule repeated in any of the three; a change to the brief.

### At a pull request, an item closed by one of the three ways and already ticked was named to nobody

**Found** — `agents/validator.md`, *The answer*, left such an item out of both `Left:`
and `Round:`, while the validator, 4.11 and Appendix G say the reader names the entry.

**Done when**

- [x] adapted, an item closed by one of the three ways, its boxes ticked → the validator's answer names the finding and the decision, so whoever merges can tell whether the ruling is theirs
- [x] the same item with its boxes open → under `Round:`, as now, and not named twice
- [x] the same item ticked, with no entry that records a ruling by whoever merges → the validator reports it
- [x] a dismissed finding, or an addressed one with no item → counted under `Ruled left:` and named on `Left:`, as now
- [x] a ticked item the change did fix → not on those lines, as now
- [x] the decision on the two header lines, 4.11 and Appendix G → say the same as the validator

**Not asked** — a new header key; a check in the gate; a pull request sent back over a ruling that whoever merges did make.

### In adapted, whoever merges had to agree to a follow-up before it was opened; the decisions have the developer agree

**Found** — Appendix G, the adapted paragraph of Appendix E and the README.

**Done when**

- [x] adapted, developer and whoever merges are different people, a follow-up task → Appendix G, Appendix E and the README say whose agreement opens it, as the decisions have it
- [x] adapted, the closing of that item → when whoever merges accepts, as now
- [x] one person who is both, and strict → that person's word, as now
- [x] an agent on its own judgement, either staging → opens none, as now
- [x] a follow-up for a design finding at a pull request → whoever merges' to ask for, as now

**Not asked** — a change to the other two ways; a new ruling where the recorded ones already answer it.

### The last open line of the fourth reading's review was wider than the decisions

**Found** — It said "a reader" where the decision, since the fifth reading, says the
commit's reader.

**Done when**

- [x] this repository, any other real fault the commit's reader finds → the line says so, and the decisions say it is fixed or closed by one of the three ways, as now
- [x] this repository, a design finding of the change's that is left → the line does not claim it, and the decisions leave it on the developer's word, as now
- [x] the other three lines of that item → as they are

**Not asked** — holding design findings to the three ways; a change to the decisions.

## Review · 2027-01-02, of the scene that builds the ruling, the second reading

By the second cold reader of that scene, with the review above answered. It found every
line then open, the acceptance boxes and the Promise to hold, the tests on the reported
result.

### `docs/pull-request-readers.md` had an addressed item's boxes under `Round:` only, and a ticked one is named on `Left:`

**Found** — The bullet on `Ruled left:` and `Left:` gave the case of open boxes as the
whole rule.

**Done when**

- [x] an addressed item with its boxes ticked → the doc says it is counted under `Ruled left:` and named on `Left:`, as the validator does
- [x] an addressed item with its boxes open → the doc says its boxes are under `Round:` and that it is not named twice, as now in the validator
- [x] a dismissed finding, or an addressed one with no item → on the two lines, as now
- [x] the keys, their place in the header and the warning that no tool has been run on them → as now

**Not asked** — a new header key; a change to `agents/validator.md`.

### Runbook 4.6 had "the same sentence" added to `tasks/README.md`, and it is a different one

**Found** — 4.6 spoke of the brief's sentences and then of "the same sentence", which is
Appendix D's own.

**Done when**

- [x] an upgrade where `tasks/README.md` lacks the exception → 4.6 names the sentence to add as Appendix D's own, on the exception to what a *Done when* line is
- [x] an upgrade where `docs/reviewer.md` lacks the brief's new sentences → those are added to it, as now
- [x] either file already has its text → nothing is added, as now
- [x] whatever else the repository changed in either file → stays, as now

**Not asked** — a change to the text of Appendix D or of the brief.
