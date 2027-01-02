# The README is a door

## Context

From a reading of the README on 2026-12-31, as someone who has never seen the project
reads it. Repositories worked under the Unities point here as the way they are worked,
so this README is where their readers land.

What the reading found:

- The first three paragraphs are right: the three unities, a sentence each, and what they
  come to taken together.
- The fourth paragraph is where a visitor is lost: "The form is at version 1.0, since
  plugin 0.6.3 (2026-11-19), when it was first numbered." It answers a question nobody
  who has just arrived has asked.
- From *Reading a pull request* on, the README is a history of versions ("Since 0.8.5 a
  finding can also be ruled left", "since 0.7.6", "Since 0.8.4"), with what has and has
  not been run. All of it is true and belongs to someone already using the plugin.
- The essay, `docs/the-unities.md`, is the best account of the form and is reached by a
  table row.
- That this is a Claude Code plugin is first said under *Using it*, halfway down.

Not asked: any change to the runbook, the skill, the scripts or the essay. What the
README says now about versions and about what has been run is moved, not dropped.

**Promise** — Someone who arrives from another repository's "worked under the Unities"
knows, before scrolling, what the Unities are, that this is a plugin for Claude Code,
where to read why, and how to try it.

**Acceptance**

- [ ] Claude: the README, in order, says what the Unities are, sends the reader to the essay, says that the repository is a Claude Code plugin and what installing it does to a repository, and gives the install commands; nothing about versions comes before these
- [ ] Claude: the two stagings stay in the README, in a few sentences
- [ ] Claude: the account of the form's version, of the readers, and of what each has and has not been run on is in a file under `docs/`, complete, and the README links to it
- [ ] Claude: every sentence the README had before this task is either still in it or in that file; a list of the moved sections is in this task's record
- [ ] Claude: every command and path the README names runs or exists as written
- [ ] Developer: reads the README on github.com signed out, and the first screen says what the promise says
