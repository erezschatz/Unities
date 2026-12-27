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

- [ ] the assignee: a decision in this file records the developer's ruling on each of the four proposals, taken, changed or rejected by name
- [ ] the assignee: `docs/SPEC.md` says which of what the plugin ships is the form, which the record's staging, which the gate and which the reading discipline, as ruled, and its lines on where the readers, the reading of fixes and the stop at the third have been run agree with the task records
- [ ] the assignee: if the ruling changes what an adoption installs, the runbook and the skill carry it, and the developer was asked for the version it arrives in
- [ ] a script: `node --test` at the root passes, with the gate's tests as they were
