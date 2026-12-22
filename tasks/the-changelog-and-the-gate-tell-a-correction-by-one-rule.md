# The changelog compiler and the gate tell a correction from a new record by one rule

## Context

Brought by the developer on 2026-12-21, in chat, as feedback from a repository staged
adapted that took the plugin's 0.8.4 through a pull request. Opened on the developer's
word the same day ("Open the tasks"); drafted by Claude. The finding is the design
reader's there, of 2026-12-20, with cases added by that repository's cold readers over
the rounds that followed. It names planted files, which are the plugin's.

The finding. Since D74 and D75 a changed `## What was done` may be a correction, which
is not a record. Two scripts decide which, each its own way:

- The gate, `check-unit.mjs` (`corrections()` and `likeness()`, lines 388 to 430 at
  0.8.4): a changed record corrects one the scene no longer holds, in any task file,
  when at least half its words are that record's, counted against the longer of the two.
  Words are split at spaces, with their case and punctuation, and the `Reviewed by:`
  line counts. It compares the whole scene with its base.
- The changelog compiler, `compile-changelog.mjs` (lines 68 to 126): for each commit and
  each task file, the number of new records is the number the file gained, and a file
  that gained none is passed over. Which records are the new ones is decided by the
  share of lowercased words two records have in common, without punctuation or the
  `Reviewed by:` line, with no least share. It compares each commit with its parent.

So what the gate requires a reader for and what the changelog publishes are not the
same records. The cases sent, in three kinds:

- **One commit, one rule each.** A commit removes record A from a file and writes an
  unlike record B there: the gate holds B to a reader, and the compiler, seeing the
  count unchanged, never publishes it. That repository ran it: 0.6.8 printed B, 0.8.4
  printed "(no task records since …)". A commit removes A from one file and writes a
  correction of it into another: the gate asks no reader, and the compiler publishes it
  as new. A commit corrects A heavily into A′ and adds B, with B more like A than A′ is:
  the compiler takes B for the correction and publishes A′. Read against the code here,
  the two scripts part on this in two places only. Where A′ and B are both less than
  half like A, the gate holds both to a reader and the compiler prints A′ alone. Where
  the two measures rank A′ and B differently against A, each pairs a different one. Where
  B is at least half like A and the measures agree, the gate pairs B with A as well, and
  the two give the same answer.
- **Several commits of one pull request.** The gate judges the pull request against its
  base; the compiler judges each commit. A record added in one commit and corrected in
  later ones is published as first committed, without what the reviews changed: "the
  ordinary life of any PR that is bounced and corrected", and of a record corrected
  before a release in a strict repository too. A record added and later removed is
  published though no merged tree holds it. A merged record removed and added back is
  published a second time. A record corrected in steps, each at least half like the one
  before and the last less than half like the first, is new to the gate and nothing to
  the compiler.
- **A record moved word for word, by hand, into another task file.** The gate takes it
  for the base's own; the compiler, seeing that file gain a record, publishes it again.
  The reviewer's *Not asked* leaves out how moved records are paired. D74 leaves out
  records copied by hand between task files, and does not speak of a move. This is not
  the correction written into another file, above, which is rewritten and is asked for.

Not asked, there: no third score or threshold; one definition, with one threshold and
one treatment of words, that both scripts apply, written once; no new configuration key
or flag; no change to what the gate refuses.

What is known here. D77 is the developer's ruling on one case: a new record that shares
at least half the words of the record it deletes passes as that record's correction, and
the gate is not made to catch it. One that shares less is new and is held to a reader
(D75), which is the first case above. Nothing in this task changes the gate's answer.
The scripts stand alone today: each is planted by copy, none imports another, and small
helpers are written in each.

What Claude proposed on 2026-12-21, which the developer has not ruled on:

1. The compiler applies the gate's rule to each commit: the same words, the same half,
   paired across every task file the commit touched, with no count of records per file.
2. A published entry follows its record through later commits: a correction replaces its
   text, a removal takes the entry out, and the commit named is still the first.
3. The correction made in steps is left unchecked.
4. Where the one definition lives is open: a file both scripts import, which is written
   once and is one more planted file, perhaps a change in what an adoption is; or the
   same function in both with a test that holds them to one answer.

**Promise** — Every record that stands in a task file at the release, and was in no
earlier release, reaches the changelog once, with every correction made to it by then;
and a correction never reaches the changelog as a record of its own.

**Acceptance**

- [ ] the assignee: decisions in this file record where the one definition lives and what the compiler does over several commits, each as the developer ruled or as Claude chose and says so; the decision on several commits holds to the promise, and to the box below on a record corrected in a later commit
- [ ] the assignee: a decision in this file says, of a record corrected in steps until it is less than half like the merged original, and of a record moved word for word into another task file, each on its own: either the compiler and the gate agree on it and a test shows that, or the case is left unchecked and the decision says the promise does not reach it
- [ ] a script: a test in which one commit removes record A from a task file and writes an unlike record B there → B is in the compiler's `--dry-run` output, once, and the gate asks B for its `Reviewed by:` line
- [ ] a script: a test in which one commit removes A from one task file and writes a correction of it, at least half alike, into another → the gate and the compiler give the same answer, and no entry is printed that the gate took for a correction
- [ ] a script: a test in which one commit rewrites A into A′ and adds B to the same file, A′ and B both less than half like A → the compiler prints both, and the gate asks both for a reader
- [ ] a script: a test in which one commit corrects A into A′, at least half like A, and adds B, less than half like A → the compiler prints B and not A′, and the gate asks B alone for a reader
- [ ] a script: a test in which one commit changes A into A′ and adds B, with A′ and B such that the gate's measure and the compiler's measure at 0.8.5 rank them differently against A → the compiler prints the record the gate judges new
- [ ] a script: tests in which a record is appended, a record is corrected in place and is at least half like what it was, a record is moved within its own task file, and a task file is renamed with its records → the first is printed once and the other three are not printed, as now, and the gate takes none of the other three for a new record, as now
- [ ] a script: a test in which a record is added in one commit and corrected in a later one, since the last release → the compiler prints it once, with the corrected text
- [ ] a script: tests in which a record is added in one commit and removed in a later one, and in which a released record is removed in one commit and added back in a later one → what the compiler prints in each is what the first box's decision on several commits says
- [ ] the assignee: Appendix F of the runbook and `docs/SPEC.md` say what the compiler takes for a new record
