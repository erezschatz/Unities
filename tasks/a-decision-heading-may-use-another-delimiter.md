# A decision heading may separate its date and title with another delimiter

## Context

Brought in by the developer on 2026-12-01, in chat, with a screenshot from another
repository's merge tool. A pull request there was refused by the record check, so its
readers never ran:

    Invalid record: tasks/<task>.md: a decision heading is "### YYYY-MM-DD · title",
    got "### 2026-12-01 - Return prepared lists …"

The heading had a hyphen where the compiler wants a middle dot (U+00B7). The two look
alike, and so does the bullet (U+2022). Another tool the developer uses accepts any
delimiter between the date and title and writes the dot in its place. The developer asked
whether the compiler could do the same everywhere, or whether that would break something.

The compiler is the only script that parses a decision heading. It identifies a decision
by `<date> · <title>`, built from the parts it captured, and matches that against
`docs/DECISIONS.md`, a file it writes itself. Only the raw heading line would see the
other delimiter, so a decision keeps its number.

**Promise** — A decision whose heading uses a hyphen, a dash or a bullet where the dot
belongs is compiled, not refused. Its number is the one it would have had with the dot.

**Acceptance**

- [x] script: a heading with `-`, `–`, `—`, `•`, `:` or `|` followed by whitespace between the date and the title, or whitespace alone before a title starting with an ASCII letter or digit, compiles to `## D<n> · <date> · <title>`, and the task file is left as written
- [x] script: a decision compiled with `·` keeps its number when its heading's delimiter is changed
- [x] script: a heading whose title starts with punctuation after a listed delimiter keeps that punctuation in its title
- [x] script: a heading with a malformed date, a separator outside the set, a listed delimiter with no whitespace after it, or no title, is refused with the line quoted
- [x] script: two headings that differ only by delimiter are refused as a duplicate
- [x] script: `node --test` at the root passes with the manifest at the new version

## Decisions

### 2026-12-01 · The compiler reads any of a fixed set of delimiters and writes the dot

**Decision** — Between the date and the title, `compile-record.mjs` accepts one of `·`,
`•`, `-`, `–`, `—`, `:` or `|`, which may have whitespace before it and must have
whitespace after it. It also accepts whitespace alone when the title starts with an ASCII
letter or digit: not any Unicode letter, because some characters that look like a
separator are letters to Unicode (U+A78F looks like the dot, U+30FC like a dash). A
title starting with any other character, `Émile` included, is written after a delimiter.
The title must not be empty. The decision's key, and so its heading in
`docs/DECISIONS.md`, always uses ` · `. Every other `###` line under `## Decisions` is
refused with the line quoted. That covers a date not in the form `YYYY-MM-DD`, a
separator outside the set (a lookalike of the dot, `--`, `/`), a delimiter with no
whitespace after it, and a heading with no title. A title that starts with punctuation is
written after a delimiter: `· --check exits 3`.
**Rejected** — Keeping the dot strict, which refuses a record over a character that looks
the same and blocks the review that comes after. Accepting any punctuation as the
delimiter, which would take the first character of a title that starts with one (`--check
exits 3`). Making the delimiter optional before any title, which was the first version
here: a separator outside the set then compiled into the title, and a compiled title can
never be corrected. Rewriting the dot into the task file, as the other tool does: the
compiler is a pure function of the work tree, `--check` must not write, and the task file
is the record the reader reviewed, so the compiler would become a second writer of it.
**Why** — It happened: a pull request in another repository was refused on this alone.
The compiler builds the key from the parts it captures, so reading it more widely changes
no number. Two headings that differ only by delimiter now share a key and are refused as a
duplicate, which is correct because they are the same decision.

## What was done

The first version, as the reader first read it. The answers to the readings below replace
its pattern, its `--check` example and its test counts.

`skills/unities-project/files/compile-record.mjs`: the decision-heading pattern is now
`^### (\d{4}-\d{2}-\d{2})(?:\s*[·•\-–—:|])?\s+(\S.*)$`, with a comment saying why the set
is closed. The key and the refusal message are unchanged. A title that starts with
punctuation keeps it: when the delimiter has no whitespace after it, the optional group
falls away and the punctuation becomes part of the title, so `### 2026-12-01 --check`
compiles as the title `--check`.

`check-unit.test.mjs` has three new tests. Each of the nine heading forms compiles with
the dot, and the task file is not rewritten. A decision compiled with the dot keeps its
number, and `docs/DECISIONS.md` is byte-for-byte the same, after its heading changes to
`-` or to `:` with extra spaces. Five malformed headings are each refused with exit 3 and
the line quoted.

Runbook §4 (*Numbers*) says which delimiters are read and that the task file is left as
written. The plugin is 0.7.2: the runbook's first line, `.claude-plugin/plugin.json`, the
manifest (`make-manifest.mjs`, both copies) and SPEC's "as of 0.7.2". The form is
unchanged at 1.0. The planted `scripts/compile-record.mjs` and
`.claude/hooks/check-unit.test.mjs` were copied from the masters. `node --test` at the
root, on the installed Node: 112 tests, 112 pass.

Reviewed by: a read-only Claude subagent that had not seen the work, given
`docs/reviewer.md`; it read the staged diff cold against this file and ran the tests and
compiler probes in a throwaway clone (first reading; its findings are the review below)

## Review · 2026-12-01

The reader's findings, condensed by the agent that did the work. Each finding is about a
fault in what this scene wrote, so it is answered here.

### A separator outside the set, or a dot with no space after it, compiled into the title

**Found** — Because the delimiter group was optional, a separator outside the set fell
through to whitespace alone and became the title's first character. Examples were U+0387
(it looks like `·`), U+2010, U+2212, `--`, `/`, `,` and `·Title`. Once compiled, the
title could not be corrected: fixing the character got the decision refused as retitled.
The first decision said every other heading was "refused as before", which was untrue.

**Done when**

- [x] `### <date> <d> <title>`, `<d>` listed and followed by whitespace → compiles to `<date> · <title>`, number unchanged
- [x] `### <date> <title>`, whitespace alone, title starting with a letter or digit → compiles to `<date> · <title>` (an ASCII letter since the second reading, which replaces this box)
- [x] a title after a listed delimiter → keeps its leading punctuation
- [x] a single separator outside the set (U+0387, U+2010, U+2212, U+22C5, `/`, `,`) → refused, exit 3, line quoted
- [x] `--` or `——` as the separator → refused
- [x] `·Title` → refused
- [x] `### <date> --check exits 3` with whitespace alone → refused, as the decision now states, and tested
- [x] every heading in this repository → same key as before (`--check` exits 0)

**Not asked** — Rewriting the task file; normalising Unicode in titles; changing the date rule.

### A heading with no title compiled, its delimiter becoming the title

**Found** — `### 2026-12-01 ·` and `### 2026-12-01 -` compiled as decisions titled `·`
or `-`.

**Done when**

- [x] `### <date> <d>` with no title, with or without trailing whitespace → refused, exit 3
- [x] `### <date>` alone or with whitespace only → refused, exit 3
- [x] a listed delimiter with a non-empty title → compiles as before

**Not asked** — Any rule on a title's length or content beyond its first character.

### The runbook's *Numbers* bullet read badly after the insertion

**Found** — The new sentences came between "A decision" and "The compiler gives it",
so "it" no longer pointed to the decision. One line ran past the wrap. The bullet also
did not say that whitespace must follow a delimiter, or what happens to a character
outside the set.

**Done when**

- [x] the *Numbers* bullet → names the decision as what receives `D<n>`, wraps like its neighbours, and states the whitespace rule and what is refused, in one place
- [x] `SKILL.md`, the template and the runbook's other mentions of `### YYYY-MM-DD · title` → unchanged; the dot stays the form to write

**Not asked** — Restating the delimiter list anywhere but §4.

### The duplicate claim had no test

**Found** — The *Why* says two headings that differ only by delimiter are refused as a
duplicate. That held when the reader ran it, but no test covered it.

**Done when**

- [x] `· X` and `- X` in one task file → exit 3, the message names the file twice
- [x] the same pair in two task files → exit 3, the message names both
- [x] `· X` and `- Y` → both compile

**Not asked** — A new refusal message.

### Untracked files beside the staged diff

**Found** — `CHANGELOG.md` and `the-gate-finds-its-files-from-the-repository-root.md`
are untracked at the root and are not part of this scene.

**Done when**

- [x] this commit → carries neither file

**Not asked** — Deciding what either file is for.

## What was done

The answer to the first reading. The answer to the second reading below replaces its
`\p{L}\p{N}` branch and `u` flag, its count of refused headings, and its `--check is kept`
line in the accepted-forms test.

Answering the reading. The heading pattern is now
`^### (\d{4}-\d{2}-\d{2})(?:\s*[·•\-–—:|]\s+(\S.*)|\s+([\p{L}\p{N}].*))$` with the `u`
flag. There are two alternatives: a listed delimiter followed by whitespace and a
non-empty title, or whitespace alone and a title that starts with a letter or digit.
Everything else falls through to the existing refusal. The comment says why: a compiled
title can never be corrected. The decision above was corrected to state the rule as
built. Acceptance boxes 3 and 4 were reworded to match it, and a box for the duplicate
case was added.

Tests: the accepted-forms test writes `--check is kept` after a hyphen. The refusal test
now covers 20 headings: the reader's lookalikes and separators outside the set, `--`,
`——`, `·Title`, `--check` after whitespace alone, and six headings with no title. A new
test covers the duplicate: in one file, across two files, and with two distinct titles,
which compile. The runbook's *Numbers* bullet was rewritten as the third item asks. The
manifest was regenerated and the planted copies re-copied. `compile-record.mjs --check`
on this repository passes, so no existing heading changed its key. `node --test` at the
root: 113 tests, 113 pass.

Reviewed by: the same reader, on a second reading, which ran these corrections and its
earlier probes in a fresh throwaway clone (its findings are the review below)

## Review · 2026-12-01, second reading

The reader's findings on the corrections, condensed by the agent that did the work.

### A lookalike that Unicode counts as a letter still compiled into the title

**Found** — The whitespace-alone branch took any `\p{L}` or `\p{N}` first character, so
U+A78F (it looks like the dot), U+30FC, U+4E00 and U+0640 (they look like a dash), U+02D0
(it looks like a colon) and `²` compiled into the title. The decision said they were
refused.

**Done when**

- [x] `### <date> ꞏ <title>`, U+30FC, U+4E00, U+0640, U+02D0 after whitespace alone → refused, exit 3
- [x] whitespace alone and a title starting with an ASCII letter or digit → compiles to `<date> · <title>`
- [x] `Émile` after whitespace alone → refused, as the decision states; after a listed delimiter → compiles
- [x] every heading in this repository → same key as before (`--check` exits 0)

**Not asked** — A confusables table; Unicode normalisation of titles.

### The first record still described the superseded pattern as current

**Found** — The first `## What was done` quoted the old pattern, said `--check` after
whitespace compiles, and gave the old test counts. Nothing marked them as replaced.

**Done when**

- [x] a reader of the task file → finds no sentence presented as current that the compiler contradicts
- [x] the second `## What was done` → unchanged in what it claims

**Not asked** — Removing the first reading's review.

### Acceptance box 1 said whitespace alone compiles, with no condition

**Found** — Box 1 left out the condition on the title's first character.

**Done when**

- [x] acceptance box 1 → states the ASCII letter-or-digit condition, in the decision's terms

**Not asked** — A change to the promise.

## What was done

Answering the second reading. The whitespace-alone branch now takes only `[A-Za-z0-9]`
as the title's first character, and the regular expression has no `u` flag again. The
comment and the decision say why it is ASCII only; the runbook's *Numbers* bullet states
the rule without the reason.
The refusal test adds U+A78F, U+30FC, U+02D0 and `Émile` after whitespace alone. The
accepted-forms test now has `- Émile is kept` in place of `- --check is kept`, since
`-1 is kept` already covers leading punctuation. The first `## What was done` opens by
saying what of it the later answers replace. Acceptance box 1 states the condition. The
manifest was regenerated and the planted copies re-copied. `compile-record.mjs --check`
on this repository passes.

Reviewed by: the same reader, on a third reading, which ran every earlier probe against
these corrections in a fresh throwaway clone (its findings are the review below)

## Review · 2026-12-01, third reading

The reader's findings, condensed by the agent that did the work. All of them are about
prose; the reader found that the compiler matches the decision in every clause.

### The runbook's *Numbers* bullet ran past the wrap again

**Found** — The answer to the second reading left one line at 99 characters.

**Done when**

- [x] every line of the bullet → no longer than its neighbours
- [x] the bullet's wording → unchanged apart from the rewrap

**Not asked** — Any other rewording of §4.

### The second record still presented the `\p{L}` pattern as current

**Found** — It quoted the replaced pattern, the `u` flag and 20 refused headings, with
no note that the third record replaces them.

**Done when**

- [x] a reader of the task file → finds no sentence presented as current that the compiler contradicts, in any of the records
- [x] the second record → still says what it did, opened by a note of what the third replaces

**Not asked** — Removing either earlier review.

### A first-reading box said "letter" where the code now means an ASCII letter

**Found** — `Émile` after whitespace alone is refused, so the box held only for ASCII.

**Done when**

- [x] that box → notes that the second reading replaces it

**Not asked** — A change to the decision.

### The third record said the runbook gives the reason for ASCII only

**Found** — Only the comment and the decision give it.

**Done when**

- [x] the third record → claims of the runbook only what the bullet says

**Not asked** — The lookalike examples in the runbook.

## What was done

Answering the third reading, prose only. The *Numbers* bullet was rewrapped. The second
record opens with a note of what the third replaces. The first-reading box notes that the
second reading replaces it. The third record no longer claims the runbook gives the
reason. Nothing in the scripts or tests changed.

Reviewed by: the same reader, on a fourth reading, which checked these corrections
against the staged diff byte for byte in a fresh throwaway clone (its one finding is the
review below)

## Review · 2026-12-01, fourth reading

### The second record's note left out the replaced accepted-forms test line

**Found** — The second record says the accepted-forms test writes `--check is kept`
after a hyphen. The third answer replaced that line, but the second record's opening note
did not name it.

**Done when**

- [x] the second record's opening note → also names the `--check is kept` line as replaced
- [x] every other sentence of the second record → unchanged

**Not asked** — Any change to the tests or the compiler.

## What was done

Answering the fourth reading: the second record's opening note now also names the
`--check is kept` test line as replaced. Nothing else changed.

Reviewed by: the same reader, on a fifth reading, which compared every staged file byte
for byte with its fourth-reading clone and found nothing to fix
