# The form and the reading discipline are told apart

## Context

Asked by the developer on 2026-12-26, in chat: the plugin began as a way to work by one
concept, the Unities, and has come to hold a good deal of "gated development", hooks and
agents that see to the quality of the work and not only to its being united; has the
project shifted? Claude read the essay, the spec, the runbook, the gate, the compiled
decisions and the history, and answered that it has. Opened on the developer's word the
same day ("Open the task"); drafted by Claude. The reading and the four proposals below
are Claude's, and the developer has ruled on none of them.

What the reading found. The form is four statements quoted from the essay, at 1.0, and
runbook §0 and `docs/SPEC.md` (*The form's version*) call everything else the plugin
ships tooling. Within the tooling there are four things, and nothing tells them apart:

- **The record's staging.** Task files, a record per change, the compiled decisions,
  plan and changelog, one door. It is what the essay says the unities force.
- **The presence gate.** Source, test, doc line and record in one scene, which is the
  essay's unity of time in code; no hand edit of a compiled file, which is its unity of
  action. `check-unit.mjs` was 348 lines at 0.6.0, 398 at 0.6.4, which brought the rule
  that a check enters the gate because something happened (D41, reworded by D94), 594 at
  0.7.0 (2026-11-26) and is 613 at 0.8.5. Most of its growth came after that rule; it
  has all but stopped since 0.7.0.
- **One reading of the record.** The essay asks for a check: "A simultaneous record that
  is wrong is not a record. So the check belongs in the same gesture as the writing, or
  the oral lore has merely been automated." §0 quotes "the check belongs in the same
  gesture as the writing" in the form's statement on action. That the check is a cold
  reading, by a reader that did not write the record, is the runbook's (§0, Appendix G).
  It is the first question of the reader's brief (`docs/reviewer.md`).
- **A reading discipline for the work itself.** The brief's questions 2 to 5, the design
  reader, the validator, a fix read by a new reader, the stop at the third reading of
  fixes, findings ruled left, who ticks a box, who rules. The essay asks for none of it.
  The gate holds part of it: a review item must have its three parts and a *Done when*
  line its `→`, and under `--pr` no *Done when* box of a review item may be open, in
  the review sections a scene adds or changes. The
  rest is prose, in the runbook (4.7, Appendix G, Appendix E and elsewhere) and the
  agents' files.
  Appendix E holds the strict and the adapted standing paragraphs and the design
  reader's sentences, so no one adoption installs all of it; it was 770 words at 0.6.0,
  1029 at 0.8.0 and is 1439 at 0.8.5. Most of what was added is this; the rest is when a
  scene ends, what runs the gate before a merge, and naming people by role.

Where the fourth pulls against what the project says of itself:

- `docs/SPEC.md` says the discipline is to be "enforced there by scripts rather than
  requested by a checklist". That a fix is read, the stop at the third reading, who
  ticks and who rules are requested only, and the spec's own list of what the plugin
  does not do says so of the first, the second and the last.
- The essay says the unity of time is not a Definition of Done: "there is no end gate,
  because there is no 'after.'" A strict scene now has rounds before its commit: a
  reading, fixes, a new reading, up to four, then a ruling. The unit is still one commit.
- The essay's *No who-writes-what rules* asks for a structural answer in place of a
  convention. Who ticks a box, who rules, and whoever merges as against the developer are
  conventions; they are written, and nothing structural holds them.
- The essay's *Known costs*: the unities are worth keeping "only as long as they force a
  better shape, not as a scorecard." The task file
  `tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md` is 729 lines, with
  12 decisions and 22 review items, before any source changed; two of its three commits
  were made with review items open, on the developer's order.
- The spec's list of what the plugin does not do is behind the record on this. It says
  the two pull-request readers have been run only on cases made to be found, and that
  neither the reading of fixes nor the stop at the third has been run in a repository.
  Of the first, `tasks/a-finding-ruled-left-does-not-send-a-pull-request-back.md`
  records a repository staged adapted that took 0.8.4 through a pull request read by
  both pull-request readers; the developer: "it took it about 10 iterations to get that
  across first time, then it bounced back a few times and finally I had to give up and
  just approve." Of the second, this repository's own records: at 0.8.4 and 0.8.5 the
  fixes were read and the readings came back clean at the second or the third, and the
  changelog task reached the stop and was committed on the developer's order. Before
  those rules, a repository staged strict had its commit's reader and the design reader
  read real work, and neither came back clean (`tasks/a-fix-is-read-before-the-commit.md`);
  that is why 0.8.4 made them. So two runs are known where the readings did not end of
  themselves: that pull request, and the changelog task.
- Three of the tasks open now came from the design reader's findings on that one pull
  request, and this repository's own readers read a gate. Much of what the readers find
  is about the gate and about the record's own rules.

One thing found in the record's staging and not in the readers: the essay says a record is
"appended once and never edited afterwards", and since D74 a merged record may be
corrected. The sentence is not one of the form's four statements. The likeness rule
(D75), the cases left unchecked after it and the changelog task named above follow from
D74.

What Claude would rule, as four proposals. The first three each stand without the
others; the fourth uses all three:

1. **The core is the form, the record's staging, the presence gate and one cold
   reading.** The spec, the README and the runbook's §0 say which of what is shipped is
   which.
2. **The reading discipline is chosen, as the design reader already is** (D122). The
   standing paragraph an adoption installs by default holds the core; the rounds, the
   rulings and the brief's questions 2 to 5 are installed on a yes. For questions 4 and
   5 this reverses D123, the developer's ruling of 2026-12-07 that they "are not a
   choice at adoption", which rejected by name "Making them a choice, as the design
   reader is", since the brief would then have two texts to keep right and the validator
   would have to work with either. Taking this proposal as written needs a decision that
   supersedes D123 and answers that.
3. **A sentence enters a standing paragraph because something happened**, as a check
   enters the gate: in a repository, or to something a task file or a test already
   promises. Until then it is recorded and left out. The rule did not stop the gate
   growing: the gate grew by half again after it, some of it by the developer's rulings
   outside the rule's two grounds (D62 is one).
4. **What arrives from a repository is sorted as it arrives.** Asked by the developer
   the same day, in chat: how to go on as ideas keep coming in from projects. Each still
   arrives as a task file, and its Context says which it would change: the form, the
   core, or a part a repository chooses. Into the core it comes by the third proposal's
   rule.

Not asked: a change to any of the form's four statements, or to the essay, which is its
author's; removing the readers from the plugin; a change to what the gate refuses.
Whether the essay's sentence on a record never edited and D74 are to be brought together,
and which way, is the developer's, and a ruling to do so is a task of its own.

**Promise** — When I adopt the Unities I can tell which of what I am held to is the form
and which is a way of reviewing work that came with it, and I can take the first without
the second.

**Acceptance**

- [x] the assignee: a decision in this file records the developer's ruling on each of the four proposals, taken, changed or rejected by name
- [ ] the assignee: `docs/SPEC.md` says which of what the plugin ships is the form, which the record's staging, which the gate and which the reading discipline, as ruled, and its lines on where the readers, the reading of fixes and the stop at the third have been run agree with the task records
- [ ] the assignee: if the ruling changes what an adoption installs, the runbook and the skill carry it, and the developer was asked for the version it arrives in
- [ ] a script: `node --test` at the root passes, with the gate's tests as they were

## Decisions

### 2026-12-27 · The layers of what the plugin ships are named, and the one cold reading is in the core

**Decision** — Ruled by the developer on 2026-12-27, in chat, on the first proposal as
Claude put it that day ("the rest as you suggested"): it is taken. `docs/SPEC.md`, the README and
runbook §0 say which of what the plugin ships is the form, which the record's staging,
which the presence gate, which the one cold reading of the record, and which the reading
discipline. The first four are the core. The names are these until the build finds
better ones, by a decision.
**Rejected** — Leaving all but the form under the one word "tooling". Counting the cold
reading with the reading discipline.
**Why** — Within what §0 calls tooling nothing tells the four apart, so a repository
that adopts cannot tell what the essay says the unities force from the way of reviewing
work that came with it. The cold reading is in the core because §0 quotes "the check belongs in the same
gesture as the writing" in the form's statement on action.

### 2026-12-27 · The reading discipline is not made a choice; D123 stands

**Decision** — Ruled by the developer on 2026-12-27, in chat ("Keep the rounds"). The
second proposal is rejected as written, and so is the narrower one Claude put that day.
The brief keeps its five questions in every repository, as D123 has it, and the rounds
of Appendix G (*A fix is read too*, *When the readings do not end*) stay the rule of
every repository staged strict, unchanged (this file's decision *A reading of fixes
reads the whole scene, as at 0.8.5*). The design reader stays the one chosen part
(D122).
**Rejected** — The second proposal: the rounds, the rulings and the brief's questions 2
to 5 installed on a yes. The narrower one: the brief whole, the rounds installed on a
yes, and by default one reading, after which the agent says what no reader has seen and
the developer decides.
**Why** — D123's reason holds: one reader answering five questions is no further step,
and two texts of the brief are worse than one. The rounds were made at 0.8.4 because an
agent ticked its own boxes on fixes no reader had read; a default without them brings
that back.

### 2026-12-27 · The third proposal is withdrawn

**Decision** — Withdrawn by Claude on 2026-12-27, in chat, and the developer agreed
("the rest as you suggested"). No rule is made for what enters a standing paragraph.
**Rejected** — The third proposal: a sentence enters a standing paragraph because
something happened, as a check enters the gate.
**Why** — It would have kept out little. The sentences of 0.8.4 on reading a fix came
from a case in a repository staged strict, and those of 0.8.5 from a pull request in one
staged adapted; only the stop at the third reading was foreseen by the developer and not
seen. The gate grew by half again under the same rule. What a standing paragraph
suffers from is that each case adds sentences to it and none leaves; where a sentence
goes answers that, which is the decision on sorting what arrives.

### 2026-12-27 · What arrives is sorted as it arrives, in this repository only

**Decision** — Ruled by the developer on 2026-12-27, in chat, on the fourth proposal as
Claude put it that day, which changed it: it is this repository's only; its last
sentence, "Into the core it comes by the third proposal's rule", falls with that
proposal; the places it sorts by gain the reading discipline and a part one staging
has; and it says where what a task adds is written. A task opened here says in its `## Context` which it would change: the
form, the core, the reading discipline that every repository carries, or a part a
repository chooses or one staging has. What it adds to the procedure goes into that
part's text. The rule is a line in this repository's `CLAUDE.md` and `tasks/README.md`.
**Rejected** — Writing it into the planted `tasks/README.md` and template (runbook
Appendix D), for every repository.
**Why** — Only the plugin's repository has a form, a core and chosen parts to sort by. A
repository that adopts has its own work, and the line would say nothing there.

### 2026-12-29 · The rulings are recorded now and built in a later scene

**Decision** — This commit carries this task's six other decisions and ticks the first
acceptance box. The spec, the README, §0, `CLAUDE.md` and `tasks/README.md` are changed
in a scene after it. Appendix G, the standing paragraphs and the scripts are not
changed, and an adoption asks nothing new. §0 is the runbook's, which every adoption
plants whole, so the planted file does change: the third acceptance box applies, that
scene carries a version, and the developer is asked for it. Claude would call it a
patch. No number is given here: 0.8.6 is the first scene of the changelog task's (D175),
and that task is built first (this file's decision *The changelog task is built first*).
The Promise's second half, "I can take
the first without the second", is not kept by these rulings, since the brief's five
questions are in every repository, the rounds in every one staged strict, and only the
design reader is chosen; whether the Promise is recast is asked of the developer before
the last box is ticked.
**Rejected** — Building the rulings in the scene that records them.
**Why** — What a change needs is a decision before it is built, and the version this
build carries depends on another task's, which is built before it.

### 2026-12-29 · A reading of fixes reads the whole scene, as at 0.8.5

**Decision** — Ruled by the developer on 2026-12-29, in chat ("Drop it"). On 2026-12-27
the developer had ruled, on an alternative Claude put that day, that a reading of fixes
be held to the fix; that ruling was written into this file and not committed, and it is
dropped. Appendix G's *A fix is read too* and *When the readings do not end* stay word
for word as they are at 0.8.5, and D150 and D153 stand whole: a reading of fixes is
given the staged scene, a reading is clean as D150 has it, and a reader is not told
which round it is.
**Rejected** — Holding a reading of fixes to the fix: it answers whether each finding of
the reading before is answered, asks the brief's questions of what the fixes changed,
and what it reports of text an earlier reading read does not keep it from being clean.
**Why** — It would reverse part of D150 and part of D153, which rejected telling a
reader what earlier rounds found. The ground for it is one task: only the changelog
task is known to have reached the stop, and some of what its later readers found was in
text the fixes had written, which the rule would not have kept out; at 0.8.4 and 0.8.5
the readings came back clean at the second or the third. Its cost showed twice in this
task's opening: the second reader found the form misdescribed in text the first had
read, and the third found the pull-request readers' runs misstated in text the second
had read. Those were in a check of facts Claude added to the brief. The stop at the
third reading of fixes already bounds what the rounds cost.

### 2026-12-29 · The changelog task is built first

**Decision** — Ruled by the developer on 2026-12-29, in chat ("The changelog task"), on
Claude's recommendation. Both scenes of
`tasks/the-changelog-and-the-gate-tell-a-correction-by-one-rule.md` are built before
this task's build. Their versions stay as D174 and D175 give them, 0.8.6 and 0.9.0, and
this task's build takes a number after them, for which the developer is asked then.
**Rejected** — Building this task first, with a decision in the changelog task that
gives its scenes other numbers.
**Why** — Two decisions already give those numbers, and this task's build needs nothing
the changelog task waits on. Both builds change `docs/SPEC.md` and the runbook, in
different places, so they are built one after the other and not side by side.

### 2026-12-30 · The reader, the validator and the design reader are tools a repository chooses

**Decision** — Ruled by the developer on 2026-12-30, in chat: "all three are tools", and
"the Unities don't dictate a tool". What the Unities hold a repository to is code, test,
doc line and record in one scene, in either staging, and the gate checks that they are
there. The cold reader of the record, with its brief and the rounds of Appendix G, the
validator and the design reader are tools the plugin offers. A repository takes all of
them, some or none, and is asked at adoption and at an upgrade. In which staging each is
asked, and what the answer is where no one has a view, is settled in the build; until
then D127 stands, and the design reader is asked about in strict only. The procedure says what
the tools assume: a small scene, one bug, feature or fix in one task, with its test and
its doc line, which is what the Unities already ask.

By proposal. The first is changed: the layers are named, as D176 had it, in
`docs/SPEC.md`, the README and §0, and they are the form, the record's staging and the
presence gate, which are the core, and the tools; the one cold reading is a tool and not
in the core. The second is taken and carried further than it was written: not only the
rounds and the brief's questions 2 to 5 are a choice but the reader whole, and the
validator. The third stays withdrawn (D178). The fourth is in the next decision.

Of D123 this stands: where the reader is taken, its brief is one text with five
questions, and the two newer ones are not a further choice. This falls: that they are
asked in every repository, in both stagings. D122 and D124, the design reader chosen and
its answer kept in `unities.json`, stand. D181 stands: where the reader is taken, a
reading of fixes is as it has it, and the stop at the third reading of fixes is what
bounds the rounds. D150's rule stands there too: in strict a fix is read by a new
reader, a review box is ticked only on a reader's finding, and the developer is not
asked each time whether the fixes are read. Its ground, that the readers are "part of
the unit, not an option", no longer holds for whether a repository has a reader. The Promise stands as written, both halves, and is not recast. That
the form itself no longer asks for a check is the decision of
`tasks/the-check-leaves-the-form.md`.
**Rejected** — One cold reading in the core and the rest chosen, which Claude
recommended that day. D177: the reading in every repository and the design reader the
one chosen part.
**Why** — In the developer's words of 2026-12-30: review was first meant as part of the
unit, but "review begat validator, begat design reader, begat the whole idea of the
Unities becoming less united"; the three are the tools that make the work better, and
they work only where the scene is small, which the Unities see to. A concept that
prescribes a reader is "like saying you cannot commit until your boss code reviews it".
On 2026-12-27 the developer had ruled "Keep the rounds" (D177). On 2026-12-30 they asked
Claude what the Promise's two halves mean, and then said what they had meant by these rulings: a
repository may take the Unities alone, or any of the tools, and for one that takes the
reader the rounds with their stop are the way to keep a commit from becoming "a
whirlwind of reading". The rounds are kept, then, where the reader is; what falls is
that every repository has it.
Supersedes: D123, D176, D177

### 2026-12-30 · What arrives is sorted by the form, the core, a tool or a staging's part

**Decision** — D179 as it was, with the places changed to those that exist after the
decision above. A task opened here says in its `## Context` which it would change: the
form, the core, a tool a repository chooses, or a part one staging has. What it adds to
the procedure goes into that part's text. The rule is this repository's only, a line in
its `CLAUDE.md` and `tasks/README.md`.
**Rejected** — Leaving D179's list, which names "the reading discipline that every
repository carries". Writing the rule into the planted `tasks/README.md` and template
(runbook Appendix D), as D179 rejected.
**Why** — No repository has to carry the reading any more, so the place D179 named is
gone. Its reason for keeping the rule here holds: only the plugin's repository has a
form, a core and tools to sort by.
Supersedes: D179

### 2026-12-30 · What the build after these rulings changes

**Decision** — The build changes what an adoption is, and is no patch. It changes §0,
the spec, the README, the skill (its account of the unit and the questions it asks at
adoption and at an upgrade), the standing paragraphs of Appendix E, and this
repository's `CLAUDE.md` and `tasks/README.md`. In the runbook it changes every place
that asks a repository about a reader or prescribes one: among them §1, which defines
strict by the cold reading, 3.4 and 4.6, which ask about the design reader only and
write the brief in every repository, 4.7 (*The reader*), Appendix D's planted
`tasks/README.md` and template, and in Appendix G the text that makes the reader a
member of the unit. *A fix is read too* and *When the readings do not end* stay word for
word, as D181 has it. It carries the form's new text as well
(`tasks/the-check-leaves-the-form.md`): the Context's "Not asked: a change to any of the
form's four statements" stands for this task, since that change is asked and ruled in
the other task and only built in the same scene. "Or to the essay, which is its
author's" and "removing the readers from the plugin" stand as written. The developer names its version. Four things
are settled in the build, each by a decision before it is built: what the gate asks of
the `Reviewed by:` line where no reader is taken; how a repository's answers are kept,
as D124 keeps the one on the design reader; in which staging each tool is asked about
and what the answer is where no one has a view, which D127 has for the design reader;
and which of the tools this repository takes. Whether the scripts change is open until the first of these is ruled. Should that
ruling change the gate, it changes that one rule and its tests: the Context's "Not
asked: a change to what the gate refuses" gives way for that rule alone, and the last
acceptance box is then read as "with the gate's tests as they were but for that rule".
Should it not, both stand as written. The first acceptance box stays ticked: the
decision on the tools gives the ruling on the first and the second proposal and names
D178 for the third, and the decision on sorting, which supersedes D179, gives it on the
fourth. The changelog
task is still built first (D182).
**Rejected** — Building it in this scene. Calling it a patch, as D180 did.
**Why** — D180 said that the standing paragraphs do not change, that an adoption asks
nothing new and that the Promise's second half is not kept, and none of the three holds
after the ruling on the tools. It also said Appendix G and the scripts do not change,
which now holds for the two sections D181 names only, and for the scripts is not yet
known.
Supersedes: D180
