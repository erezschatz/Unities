# The strict staging gets the validator's question and the design reader

## Context

Opened by the developer on 2026-12-07, from a question in chat: now that the validator
and the design reader ship with the plugin (`tasks/the-pull-request-readers.md`, 0.7.4),
how do they become part of the workflow, in the strict staging above all, since a
repository staged adapted already has them run by a merging tool. The proposal below is
Claude's, made in that chat from a reading of the two agent files, `docs/reviewer.md`
and the runbook at 0.7.5. The developer asked for it to be drafted as a task; nothing in
it is ruled yet, and each choice it makes is recorded under `## Decisions` when the work
is done.

Neither agent fits a strict scene as written. Both read a branch against its target from
the merge base, and a strict scene is a staged diff against `HEAD`, read before the
commit exists. The proposal brings the two in by different ways.

**The validator's question is folded into the brief.** What the validator asks beyond
the commit's reader is two things: whether what was asked holds in the code (the Promise
and each Acceptance box), and whether the diff holds work nothing asked for. Both become
questions of `docs/reviewer.md` (Appendix G), scoped to the scene. Reasons given:

- The strict staging gets them with the one reader it already has, at the moment it
  already reads, and the gate is unchanged.
- The runbook says the review at the merge is a second reading, and that what it sends
  back is what the scene's own reader should have found (§1). Today the validator asks
  what the scene's reader is never asked, in either staging.
- The validator already carries out `docs/reviewer.md`, so there is no second copy of
  the questions.

The alternative, running `unities:validator` at a commit, was set aside in the chat: the
agent would need a second way of being given its change, its `Recommendation:` has
nobody to merge or send back, and a task in strict may take several commits, so "each
acceptance box" is not a question for every one of them.

**The design reader is a second reader at the commit.** It cannot be folded: its point
is that it never sees the developer's account. So the agent learns to read a staged
change, and the runbook says when it is run in strict and what becomes of its findings.

Drafted text, to be read again before it goes in. Appendix G, the brief, two questions
after the third (and *all three* in the answer's first sentence becomes *all five*; the
last sentence of the shape, on which boxes hold, names question 4 beside question 2):

```md
4. **Does what was asked hold?** For each acceptance box the diff ticks: does it hold in
   the code path, and not only in the box's wording or a test's name? If the diff ticks
   the task's last open box: is the **Promise** kept, and is anything the `## Context`
   asked left undone?
5. **Was it asked?** Is there work in the diff that no part of the task's `## Context`
   asked for, no review item asks for, and no entry under `## Decisions` records?
```

`agents/design-reader.md`, under *What you are given*, a second form:

```md
You may be given a staged change in place of a branch: a scene about to be committed.
Then the base is `HEAD`, the diff is `git diff --cached`, a file as the change has it is
`git show :<path>`, and *already there* means there in `HEAD`. On the second header line
write `Commit: staged   Base: <HEAD sha>   Target: none`. Everything else is as for a
branch.
```

Appendix E, the strict paragraph, after the sentence on the reader:

```md
Where the commit changes source, give the staged diff and the task's `## Context`, and
nothing else of the task file, to a design reader where the agent has one. Each of its
findings that is this change's is answered before the commit: by the change, or by a
decision that says why it is left.
```

Appendix G, a paragraph saying what that sentence means: that the plugin's
`unities:design-reader` is such a reader; that a finding of the scene's is written into
the task file as a review item with its `Scope:` line taken out; that one already there
is shown to the developer and is a task of its own if it is worth doing; that the gate
asks for no trace of the design reader, and `Reviewed by:` may name both.

To be settled in the work, each as a decision:

- Whether the validator's text changes. Its first and third questions ask of the whole
  branch what questions 4 and 5 ask of a scene, and its second says to carry out the
  brief's questions, so with the new brief it is asked some things twice. A repository
  whose `docs/reviewer.md` still has three questions must be read as before.
- Whether the design reader is prescribed for every commit that changes source, or
  left to be asked for. It has been run only on whole branches; how much it says about
  a small staged change is not known. The first acceptance box is that run.
- What a repository does where the plugin is not installed. The agents are planted
  nowhere (`tasks/the-pull-request-readers.md`, the decision on A), so "where the agent
  has one" leaves such a repository with the commit's reader only.
- Whether the adapted paragraph gets the same sentence, for the developer's side before
  the pull request. The proposal leaves it as it is: there the readers are run at the
  merge. The two new questions of the brief reach both stagings.
- Codex (Appendix L) has one reader, which carries out `docs/reviewer.md` and so gets
  the two questions. The proposal defines no design reader for Codex.

How this stands to the two open reader tasks. The draft in
`tasks/appendix-g-describes-the-pull-request-readers.md` ends: "A repository staged
strict has no pull request, and the commit's reader is its only one." If that task is
done first, this one replaces the sentence; if this one is, the sentence is corrected
when that draft goes in. `tasks/design-rules-are-named-in-the-runbook.md` is not
touched: the design reader's fourth question reads the same section from a staged change.

This is a change to the procedure and to a file every adopting repository holds
(`docs/reviewer.md`), so it is a version, and each repository re-runs the runbook to get
it. This repository's own `CLAUDE.md` and `docs/reviewer.md` carry the same text and
change with it.

**Promise** — In a repository staged strict, a commit is read for whether what the task
asked holds in the code and whether anything in it was not asked, and a commit that
changes source can be read for its design by a reader that has not seen the developer's
account; neither needs a pull request.

**Acceptance**

- [ ] The assignee runs `unities:design-reader` on three staged changes that touch source, in this repository or one set up for it, before any runbook text is written, and records under `## Decisions` how many findings each gave and whether the runbook prescribes the reader or leaves it to be asked for
- [ ] The assignee checks that the brief in Appendix G and this repository's `docs/reviewer.md` hold the same five questions, word for word
- [ ] The assignee reads `agents/validator.md` against the new brief and records under `## Decisions` whether its text changes
- [ ] The assignee checks that the header keys `Design findings`, `Commit` and `Design rules` in `agents/design-reader.md` are spelled as before, against the list in `docs/pull-request-readers.md`
- [ ] The assignee checks that the strict paragraph in Appendix E and the *Unities* section of this repository's `CLAUDE.md` both carry the sentence on the design reader, or that a decision says why neither does
- [ ] In a scratch repository under the Unities staged strict, with the plugin installed at this version, the assignee stages a change that ticks an acceptance box the code does not meet, asks for the commit's reader, and it reports the box under question 4
- [ ] In the same repository the assignee stages a change that adds a function differing from one beside it only by a value, asks for `unities:design-reader` on the staged change, and it reports one finding under *Added beside* that reads `Scope: this PR` and whose second header line begins `Commit: staged`
- [ ] The assignee checks that the task's commit changes no file in `skills/unities-project/files/` but `manifest.json`, so the gate refuses and requires nothing it did not before
- [ ] The assignee checks that the runbook's first line carries the new date and version, and that `.claude-plugin/plugin.json` and the manifest carry the same version
- [ ] a script: `node --test` at the root passes with the manifest at the new version
