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

- [ ] the assignee: the task file holds a decision that records the developer's ruling on which stagings the clause is for, before the runbook is changed
- [ ] the assignee: in 4.8 item 5, the clause on a finding left as it is says which staging it is for, or what it is in each, and the rest of the item still applies to both
- [ ] the assignee: Appendix E's two paragraphs and the headings and text of Appendix G, *A finding ruled left*, the upgrade paragraph and "as in strict" included, say the same as 4.8 on who rules in each staging
- [ ] the assignee: the commit changes no file in `skills/unities-project/files/` but `manifest.json`
- [ ] the assignee: the runbook's first line carries the new date and version, and `.claude-plugin/plugin.json` and both manifests carry the same version
- [ ] a script: `node --test` at the root passes with the manifest at the new version
