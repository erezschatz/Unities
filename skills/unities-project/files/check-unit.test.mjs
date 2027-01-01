// Copyright (c) 2026 Erez Schatz, https://github.com/erezschatz/unities. SPDX-License-Identifier: MIT
// Run with: node --test   (in the plugin: the master; in a repository: its planted copy)
// The same file in every repository. The throwaway repositories these tests build carry
// their own configuration, FIXTURE, so the tests pin the script's behaviour and not the
// roles of the repository they happen to run in.
import test from "node:test";
import assert from "node:assert/strict";
import { execSync, spawn, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { copyFileSync, existsSync, mkdtempSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// One path in each role of FIXTURE.
const SOURCE = "src/x.ts";
const TEST = "tests/x.test.ts";
const DOC = "docs/a.md";
const TASK = "tasks/1-t.md";
const SHARED = "CHANGELOG.md";
const RETIRED = "TODO.md";
const CONFIG = ".claude/hooks/unities.json";
const MANIFEST = ".claude/hooks/unities.manifest.json";
const FIXTURE = {
  scene: "pr",
  rules: {
    source: "^src/",
    test: "^tests?/",
    doc: "^(docs/|(^|/)(README|CLAUDE|AGENTS)\\.md$)",
    task: "^tasks/(?!README\\.md$)[^/_][^/]*\\.md$",
    shared: "^CHANGELOG\\.md$",
    retired: "^(TODO\\.md|TASKS\\.md|ROADMAP\\.md)$",
  },
  required: ["test", "doc", "task"],
  base: "origin/main",
  releaseFiles: "^(CHANGELOG\\.md|package\\.json|deno\\.json)$",
};

// The scripts sit side by side in the plugin, and in .claude/hooks/ and scripts/ once planted.
const here = dirname(fileURLToPath(import.meta.url));
const hook = join(here, "check-unit.mjs");
const sibling = name => existsSync(join(here, name)) ? join(here, name) : resolve(here, "../../scripts", name);
const compiler = sibling("compile-changelog.mjs");
const recordCompiler = sibling("compile-record.mjs");
const DECISIONS = "docs/DECISIONS.md";
const PLAN = "docs/PLAN.md";

// A repo whose main branch has adopted the hook, unless told otherwise.
function repo({ adopted = true, config = FIXTURE } = {}) {
  const dir = mkdtempSync(join(tmpdir(), "check-unit-"));
  const git = (args) => execSync(`git ${args}`, { cwd: dir, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
  const write = (file, text) => { mkdirSync(dirname(join(dir, file)), { recursive: true }); writeFileSync(join(dir, file), text); };
  git("init -q -b main");
  git("config user.email t@example.com");
  git("config user.name t");
  git("config commit.gpgsign false");
  write(CONFIG, JSON.stringify(config, null, 2) + "\n");
  write(SHARED, "# Changelog\n\n<!-- Compiled from tasks/ by scripts/compile-changelog.mjs. Do not edit below this line by hand. -->\n");
  write(RETIRED, "Tasks now live in tasks/, one file each.\n");
  write(SOURCE, "base\n");
  write(DOC, "base\n");
  if (adopted) {
    mkdirSync(join(dir, ".claude/hooks"), { recursive: true });
    copyFileSync(hook, join(dir, ".claude/hooks/check-unit.mjs"));
    mkdirSync(join(dir, "scripts"), { recursive: true });
    copyFileSync(compiler, join(dir, "scripts/compile-changelog.mjs"));
    copyFileSync(recordCompiler, join(dir, "scripts/compile-record.mjs"));
  }
  // The merge man: compiles docs/DECISIONS.md and docs/PLAN.md from the task files.
  const compile = () => execSync("node scripts/compile-record.mjs", { cwd: dir, stdio: "ignore" });
  const read = (file) => readFileSync(join(dir, file), "utf8");
  if (adopted) compile();
  git("add -A");
  git("commit -q -m base");
  git("tag v0");
  const commit = (message) => { git("add -A"); git(`commit -q -m ${message}`); };
  return { dir, git, write, commit, compile, read };
}

function run(dir, args, { scene = "pr", stdin = "" } = {}) {
  return spawnSync("node", [hook, ...args], {
    cwd: dir, input: stdin, encoding: "utf8", env: { ...process.env, UNITIES_SCENE: scene },
  });
}

const complete = (write) => {
  write(TEST, "test\n");
  write(DOC, "documented\n");
  write(TASK, "# t\n\n## What was done\n\ndone\n\nReviewed by: a reader\n");
};

// ---- the gate (both stagings) ----

test("a pull request that changes source without its record is refused", () => {
  const { dir, git, write, commit } = repo();
  git("checkout -q -b feature");
  write(SOURCE, "changed\n");
  commit("wip");
  const result = run(dir, ["--pr", "main"]);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /no \w+ change/);
});

test("work-in-progress commits are fine once the pull request as a whole carries its record", () => {
  const { dir, git, write, commit } = repo();
  git("checkout -q -b feature");
  write(SOURCE, "stage 1\n");
  commit("stage-1");
  write(SOURCE, "stage 2\n");
  commit("stage-2");
  complete(write);
  commit("record");
  assert.equal(run(dir, ["--pr", "main"]).status, 0);
});

test("a pull request editing the compiled changelog by hand is refused", () => {
  const { dir, git, write, commit } = repo();
  git("checkout -q -b feature");
  write(SHARED, "hand edit\n");
  commit("edit");
  assert.match(run(dir, ["--pr", "main"]).stderr, /CHANGELOG\.md does not equal/);
});

test("a pull request deleting the compiled changelog is refused", () => {
  const { dir, git, commit } = repo();
  git("checkout -q -b feature");
  git(`rm -q ${SHARED}`);
  commit("delete");
  const result = run(dir, ["--pr", "main"]);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /CHANGELOG\.md/);
});

test("a pull request editing a retired file is refused", () => {
  const { dir, git, write, commit } = repo();
  git("checkout -q -b feature");
  write(RETIRED, "- [ ] a new item, in the old place\n");
  commit("edit");
  const result = run(dir, ["--pr", "main"]);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /shared file edited directly: TODO\.md/);
});

test("a pull request deleting a retired file is not refused", () => {
  const { dir, git, commit } = repo();
  git("checkout -q -b feature");
  git(`rm -q ${RETIRED}`);
  commit("retire");
  const result = run(dir, ["--pr", "main"]);
  assert.equal(result.status, 0);
  assert.doesNotMatch(result.stderr, /shared file/);
});

test("a release pull request whose changelog equals the compiler's output passes", () => {
  const { dir, git, write, commit } = repo();
  git("checkout -q -b feature");
  write(SOURCE, "changed\n");
  complete(write);
  commit("feature");
  git("checkout -q main");
  git("merge -q --no-ff -m merge feature");
  git("checkout -q -b release");
  execSync("node scripts/compile-changelog.mjs 1.0.0 --since v0", { cwd: dir, stdio: "ignore" });
  commit("release");
  const ok = run(dir, ["--pr", "main"]);
  assert.equal(ok.status, 0, ok.stderr);
  // then a hand edit to the compiled section
  const path = join(dir, SHARED);
  writeFileSync(path, execSync(`cat ${path}`, { encoding: "utf8" }).replace("done", "done, and more"));
  commit("tamper");
  const bad = run(dir, ["--pr", "main"]);
  assert.equal(bad.status, 1);
  assert.match(bad.stderr, /does not equal the compiler's output/);
});

test("with no tag at its base, a release pull request is compared with nothing: every record is new, the first commit's too", () => {
  const { dir, git, write, commit, read } = repo();
  git("tag -d v0");
  // The record is in the first commit, and a second history, with a first commit of its
  // own, is merged in.
  write(OTHER, taskFile("u", readRecord("in the first commit")));
  git("add -A");
  git("commit -q --amend -m base");
  git("checkout -q --orphan imported");
  git("rm -rfq .");
  write("tasks/3-v.md", taskFile("v", readRecord("in the other first commit")));
  commit("imported");
  git("checkout -q main");
  git("merge -q --allow-unrelated-histories -m merge imported");
  assert.equal(git("rev-list --max-parents=0 HEAD").trim().split("\n").length, 2);
  git("checkout -q -b feature");
  write(SOURCE, "changed\n");
  complete(write);
  commit("feature");
  git("checkout -q main");
  git("merge -q --no-ff -m merge feature");
  git("checkout -q -b release");
  const said = execSync("node scripts/compile-changelog.mjs 1.0.0", { cwd: dir, encoding: "utf8" });
  assert.match(said, /3 record\(s\) from 3 task\(s\) since the beginning/);
  for (const text of ["done", "in the first commit", "in the other first commit"]) assert.match(read(SHARED), new RegExp(`^${text}$`, "m"));
  commit("release");
  const ok = run(dir, ["--pr", "main"]);
  assert.equal(ok.status, 0, ok.stderr);
});

test("a first release pull request may create the changelog, under the compiler's title and nothing else", () => {
  const { dir, git, write, commit, read } = repo();
  git(`rm -q ${SHARED}`);
  complete(write);
  commit("no-changelog");
  git("checkout -q -b release");
  execSync("node scripts/compile-changelog.mjs 1.0.0", { cwd: dir, stdio: "ignore" });
  const created = read(SHARED);
  assert.match(created, /^# Changelog\n\n## 1\.0\.0/);
  commit("release");
  const ok = run(dir, ["--pr", "main"]);
  assert.equal(ok.status, 0, ok.stderr);
  const refused = {
    "an entry edited": created.replace("done", "done, and more"),
    "a line under the title": created.replace("# Changelog\n", "# Changelog\n\nhello\n"),
    "another title": created.replace("# Changelog", "# History"),
    "the title twice": "# Changelog\n" + created,
    "a title and no release": "# Changelog\n",
  };
  for (const [what, text] of Object.entries(refused)) {
    write(SHARED, text);
    commit("tamper");
    const bad = run(dir, ["--pr", "main"]);
    assert.equal(bad.status, 1, what);
    assert.match(bad.stderr, /does not equal the compiler's output/, what);
  }
  // A changelog that was there keeps its title, even where it was empty.
  git("checkout -q main");
  write(SHARED, "");
  commit("empty-changelog");
  git("checkout -q -b retitled");
  write(SHARED, created);
  commit("retitled");
  const retitled = run(dir, ["--pr", "main"]);
  assert.equal(retitled.status, 1);
  assert.match(retitled.stderr, /does not equal the compiler's output/);
});

test("a record compiler that cannot be run is refused, naming run; one that answers is not", () => {
  const { dir, git, write, commit } = repo();
  git("checkout -q -b feature");
  write(SOURCE, "changed\n");
  complete(write);
  write(CONFIG, JSON.stringify({ ...FIXTURE, run: "no-such-runtime-for-the-unities" }));
  commit("feature");
  const missing = run(dir, ["--pr", "main"]);
  assert.equal(missing.status, 1);
  assert.match(missing.stderr, /record compiler could not be run \(`no-such-runtime-for-the-unities scripts\/compile-record\.mjs --check` did not start: ENOENT\); check "run" in \.claude\/hooks\/unities\.json/);
  // Any exit that is not one of the compiler's answers is refused the same way.
  write(CONFIG, JSON.stringify({ ...FIXTURE, run: "node -e process.exit(9)" }));
  commit("nine");
  assert.match(run(dir, ["--pr", "main"]).stderr, /record compiler could not be run \(.* exited 9\)/);
  // "node" spelled out answers as the default does.
  write(CONFIG, JSON.stringify({ ...FIXTURE, run: "node" }));
  commit("node");
  const ok = run(dir, ["--pr", "main"]);
  assert.equal(ok.status, 0, ok.stderr);
});

test("a pull request into a target that has not adopted the hook is not checked", () => {
  const { dir, git, write, commit } = repo({ adopted: false });
  git("checkout -q -b feature");
  write(SOURCE, "changed\n");
  write(SHARED, "hand edit\n");
  commit("edit");
  assert.equal(run(dir, ["--pr", "main"]).status, 0);
});

test("a target the checkout does not know is an error, not a target that has not adopted", () => {
  const { dir, git, write, commit } = repo();
  git("checkout -q -b feature");
  write(SOURCE, "changed\n");
  commit("wip");
  const result = run(dir, ["--pr", "origin/mian"]);
  assert.equal(result.status, 2);
  assert.match(result.stderr, /origin\/mian is not a commit this checkout knows/);
  // A commit id the checkout never fetched, and a name that is not a commit, are refused too.
  const unfetched = "1234567890123456789012345678901234567890";
  for (const name of [unfetched, `main:${SOURCE}`]) {
    const other = run(dir, ["--pr", name]);
    assert.equal(other.status, 2, name);
    assert.match(other.stderr, /is not a commit this checkout knows/);
  }
});

test("on a CI merge commit, HEAD^1 is the target and only the PR's changes count", () => {
  const { dir, git, write, commit } = repo();
  git("checkout -q -b feature");
  write(SOURCE, "changed\n");
  commit("feature");
  git("checkout -q main");
  write(DOC, "changed on main\n");   // on the target only; not the PR's doing
  commit("main");
  git("merge -q --no-ff -m merge feature");
  const result = run(dir, ["--pr", "HEAD^1"]);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /no \w+ change/);
});

// ---- acceptance boxes (both stagings, every mode) ----

test("a task file whose acceptance box names an outcome is refused", () => {
  const { dir, git, write, commit } = repo();
  git("checkout -q -b feature");
  write(SOURCE, "changed\n");
  complete(write);
  write(TASK, "# t\n\n## Context\n\n**Acceptance**\n\n- [ ] the user uninstalled the old app and started to use the new one\n- [ ] new schema is running in production\n\n## What was done\n\ndone\n\nReviewed by: a reader\n");
  commit("record");
  const result = run(dir, ["--pr", "main"]);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /acceptance box in tasks\/1-t\.md names an outcome/);
  assert.match(result.stderr, /running in production/);
});

test("a task file whose acceptance boxes name the assignee's checks passes, in every mode", () => {
  const { dir, git, write, commit, compile } = repo();
  git("checkout -q -b feature");
  write(SOURCE, "changed\n");
  complete(write);
  write(TASK, "# t\n\n## Context\n\n**Promise** — you no longer need the old app.\n\n**Acceptance**\n\n- [ ] every record from the old app exported and verified in the new one by the programmer\n- [ ] each ported workflow run end to end on the phone, logged\n- [x] `npm test` green\n\n## What was done\n\ndone\n\nReviewed by: a reader\n");
  git("add -A");
  assert.equal(run(dir, ["--staged"]).status, 0);
  commit("record");
  assert.equal(run(dir, ["--pr", "main"]).status, 0);
  compile();   // strict: the commit is also the merge, so it carries the compiled record
  git("add -A");
  assert.equal(run(dir, ["--staged"], { scene: "commit" }).status, 0);
  assert.equal(run(dir, ["--branch"], { scene: "commit" }).status, 0);
});

test("strict: an outcome acceptance box is refused at the commit, not only at merge", () => {
  const { dir, write, git } = repo();
  write(TASK, "# t\n\n- [ ] feature replaced old by active users\n");
  git("add -A");
  const result = run(dir, ["--staged"], { scene: "commit" });
  assert.equal(result.status, 2);
  assert.match(result.stderr, /names an outcome/);
});

test("a rule made after a task closed does not reach its boxes; an open task is held to today's rule", () => {
  // A box today's rule refuses, written before the rule was: committed on main directly,
  // as if the pattern had been narrower then.
  const old = "- [x] the user uninstalled the old app";
  const closed = `# t\n\n## Context\n\n**Acceptance**\n\n${old}\n\n## What was done\n\ndone\n\nReviewed by: a reader\n`;
  const open = `# t\n\n## Context\n\n**Acceptance**\n\n${old}\n- [ ] a check still to do\n\n## What was done\n\ndone\n\nReviewed by: a reader\n`;
  const unrecorded = `# t\n\n## Context\n\n**Acceptance**\n\n${old}\n`;
  const added = "\n## What was done\n\nmore\n\nReviewed by: a reader\n";
  const scene = (atBase, now) => {
    const { dir, git, write, commit } = repo();
    write(TASK, atBase);
    commit("before-the-rule");
    git("checkout -q -b feature");
    write(SOURCE, "changed\n");
    write(TEST, "test\n");
    write(DOC, "documented\n");
    write(TASK, now);
    commit("feature");
    const pr = run(dir, ["--pr", "main"]);
    git("checkout -q main");
    git("merge -q --squash feature");
    const staged = run(dir, ["--staged"]);
    return [pr, staged];
  };
  for (const result of scene(closed, closed + added))
    assert.doesNotMatch(result.stderr, /names an outcome/, "closed task, its old box left alone");
  for (const result of scene(closed, closed.replace(old, `${old}, every one`) + added))
    assert.match(result.stderr, /names an outcome/, "closed task, its old box edited");
  for (const result of scene(closed, closed.replace("## What was done", "- [ ] new schema is running in production\n\n## What was done") + added))
    assert.match(result.stderr, /running in production/, "closed task, a box added");
  for (const result of scene(open, open.replace("- [ ] a check still to do", "- [x] a check still to do") + added))
    assert.match(result.stderr, /uninstalled the old app/, "open task: today's rule");
  for (const result of scene(unrecorded, unrecorded + added))
    assert.match(result.stderr, /uninstalled the old app/, "a task with no record: open");
  // Each acceptance box the base held passes once, anywhere outside a review; a second
  // copy of it is the scene's.
  for (const result of scene(closed, closed.replace(old, `${old}\n${old}`) + added))
    assert.match(result.stderr, /uninstalled the old app/, "closed task, the old box copied");
  for (const result of scene(closed, closed.replace(old, `  ${old}`) + added))
    assert.doesNotMatch(result.stderr, /names an outcome/, "closed task, the old box re-indented");
  for (const result of scene(closed, closed.replace("[x]", "[X]") + added))
    assert.match(result.stderr, /uninstalled the old app/, "closed task, the old box edited to [X]");
  const reviewed = `${closed}\n## Review · 2026-01-01\n\n### an item\n\n**Found** — here\n\n**Done when**\n\n- [x] the user sees the message → shown\n\n**Not asked** — more\n`;
  for (const result of scene(reviewed, reviewed.replace(old, `${old}\n- [x] the user sees the message → shown`) + added))
    assert.match(result.stderr, /the user sees the message/, "closed task, a review line copied into Acceptance");
  // A scene that reopens the task is held to today's rule, as an open task is.
  for (const result of scene(closed, closed.replace(old, `${old}\n- [ ] a new check`) + added))
    assert.match(result.stderr, /uninstalled the old app/, "closed task reopened by the scene");
  // Closed is a record and no open box outside a fenced block: a box quoted in a fence is
  // not open.
  const quoted = closed.replace("## What was done", "```\n- [ ] a quoted box\n```\n\n## What was done");
  for (const result of scene(quoted, quoted + added))
    assert.doesNotMatch(result.stderr, /names an outcome/, "closed task, an open box only in a fence");
});

// ---- the reader (both stagings, every mode) ----

test("a record without a Reviewed by line is refused; the one with it passes", () => {
  const { dir, git, write, commit } = repo();
  git("checkout -q -b feature");
  write(SOURCE, "changed\n");
  complete(write);
  write(TASK, "# t\n\n## What was done\n\ndone, nobody read it\n");
  git("add -A");
  const staged = run(dir, ["--staged"], { scene: "commit" });
  assert.equal(staged.status, 2);
  assert.match(staged.stderr, /no "Reviewed by:" line/);
  commit("record");
  assert.match(run(dir, ["--pr", "main"]).stderr, /no "Reviewed by:" line/);
  write(TASK, "# t\n\n## What was done\n\ndone, nobody read it\n\nReviewed by: colleague\n");
  commit("reviewed");
  assert.equal(run(dir, ["--pr", "main"]).status, 0);
});

test("only records this scene adds are asked for a reader; earlier and migrated ones are not", () => {
  const { dir, git, write, commit } = repo();
  write(TASK, "# t\n\n## Context\n\nMigrated from TODO.md on 2026-01-01\n\n## What was done\n\nDone before adoption; no record.\n");
  commit("migrated");
  git("checkout -q -b feature");
  write(SOURCE, "changed\n");
  write(TEST, "test\n");
  write(DOC, "documented\n");
  write(TASK, "# t\n\n## Context\n\nMigrated from TODO.md on 2026-01-01\n\n## What was done\n\nDone before adoption; no record.\n\n## What was done\n\nnew work\n\nReviewed by: a reader\n");
  commit("new");
  const ok = run(dir, ["--pr", "main"]);
  assert.equal(ok.status, 0, ok.stderr);
});

test("the compiler writes a changelog whose history since the release is longer than 1 MiB", () => {
  const { dir, write, commit, read } = repo();
  // About 1.06 MiB of record, and 1.1 MiB of git log -p: past Node's default buffer of 1 MiB.
  const body = Array.from({ length: 40_000 }, (_, i) => `line ${i} of a long record`).join("\n");
  write(SOURCE, "changed\n");
  write(TEST, "test\n");
  write(DOC, "documented\n");
  write(TASK, `# t\n\n## What was done\n\n${body}\n\nReviewed by: a reader\n`);
  commit("long");
  const result = spawnSync("node", ["scripts/compile-changelog.mjs", "1.0.0", "--since", "v0"], { cwd: dir, encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr);
  assert.match(read(SHARED), /^## 1\.0\.0 — /m);
  assert.match(read(SHARED), /line 39999 of a long record/);
});

test("the compiler leaves the Reviewed by line out of the changelog", () => {
  const { dir, git, write, commit } = repo();
  write(SOURCE, "changed\n");
  complete(write);
  commit("feature");
  const out = execSync("node scripts/compile-changelog.mjs --dry-run --since v0", { cwd: dir, encoding: "utf8" });
  assert.match(out, /done/);
  assert.doesNotMatch(out, /Reviewed by/);
});

test("the release check and the compiler decide the same under the developer's git configuration", () => {
  // Each setting changes the text git diff and git log -p print; the repository's own
  // configuration stands in for the developer's, since it outranks the global one.
  const settings = [
    [],
    ["color.ui", "always"],
    ["color.diff", "always"],
    ["diff.noprefix", "true"],
    ["diff.mnemonicPrefix", "true"],
    ["diff.external", "node ext.mjs"],
    ["diff.context", "10"],
    ["diff.interHunkContext", "10"],
    ["diff.renames", "false"],
    ["diff.algorithm", "patience"],
    ["core.quotePath", "true"],
  ];
  // An older release whose entry has a list line beginning "+"; a task file, already
  // released, that the scene renames to a name git quotes, adds a record to above its
  // review and ticks the review's box well below it.
  const released = "# t\n\n## What was done\n\nold work\n\nReviewed by: a reader\n";
  const review = "\n## Review · 2026-01-01\n\n### an item\n\n**Found** — here\n\n**Done when**\n\n- [ ] a case → an outcome\n\n**Not asked** — more\n";
  const renamed = "tasks/1-renamed-café.md";
  for (const setting of settings) {
    const { dir, git, write, commit, read } = repo();
    const label = setting.join("=") || "no setting";
    write("ext.mjs", 'console.log("an external diff tool printed this");\n');
    if (setting.length) git(`config ${setting[0]} "${setting[1]}"`);
    write(SHARED, read(SHARED) + "\n## 0.9.0 — 2026-01-01\n\n### t\n\n+ first item\n+ second item\n\nRecorded in `0000000`.\n");
    write(TASK, released + review);
    commit("released");
    git("tag v1");
    git("checkout -q -b feature");
    write(SOURCE, "changed\n");
    write(TEST, "test\n");
    write(DOC, "documented\n");
    git(`mv ${TASK} ${renamed}`);
    write(renamed, released + "\n## What was done\n\nnew work\n++ a line that begins with two plus signs\n\nReviewed by: a reader\n" + review.replace("- [ ]", "- [x]"));
    commit("feature");
    git("checkout -q main");
    git("merge -q --no-ff -m merge feature");
    git("checkout -q -b release");
    const compiled = spawnSync("node", ["scripts/compile-changelog.mjs", "1.0.0", "--since", "v1"], { cwd: dir, encoding: "utf8" });
    assert.equal(compiled.status, 0, `${label}: ${compiled.stderr}`);
    const entry = read(SHARED).split("## 0.9.0")[0];
    assert.match(entry, /^new work\n\+\+ a line that begins with two plus signs\n\nRecorded in/m, label);
    assert.doesNotMatch(entry, /old work|Reviewed by|\[x\]/, label);
    commit("release");
    const ok = run(dir, ["--pr", "main"]);
    assert.equal(ok.status, 0, `${label}: ${ok.stderr}`);
    // A line added by hand to the compiled section, even one that begins "++", is refused.
    write(SHARED, read(SHARED).replace("++ a line", "++ a hand-added line\n++ a line"));
    commit("tamper");
    assert.match(run(dir, ["--pr", "main"]).stderr, /does not equal the compiler's output/, label);
  }
});

test("a record is compiled with its text wherever in the task file it was written; a correction is not a record", () => {
  const record = text => `## What was done\n\n${text}\n\nReviewed by: a reader\n`;
  const compile = (before, after) => {
    const { dir, write, commit } = repo();
    write(TASK, before);
    commit("before");
    write(TASK, after);
    commit("after");
    return execSync("node scripts/compile-changelog.mjs --dry-run --since HEAD~1", { cwd: dir, encoding: "utf8" });
  };
  const old = `# t\n\n${record("old work")}`;
  const above = compile(old, `# t\n\n${record("new work")}\n${record("old work")}`);
  assert.match(above, /^new work\n\nRecorded in/m, "inserted above an older record");
  assert.doesNotMatch(above, /old work/);
  const below = compile(old, `${old}\n${record("new work")}`);
  assert.match(below, /^new work\n\nRecorded in/m, "appended after an older record");
  assert.doesNotMatch(below, /old work/);
  const longer = "old work on the parser, its cache and the log";
  const both = compile(`# t\n\n${record(longer)}`, `# t\n\n${record("new work")}\n${record(`${longer}, corrected`)}`);
  assert.match(both, /^new work\n\nRecorded in/m, "inserted above an older record that is corrected at once");
  assert.doesNotMatch(both, /old work/);
  const corrected = compile(`# t\n\n${record(longer)}`, `# t\n\n${record(`${longer}, corrected`)}`);
  assert.match(corrected, /no task records since/, "a correction alone");
  // An appended record whose words the last one already has, or that has none of its own,
  // is still the new one: the last record is not changed by what comes after it.
  const shared = compile(`# t\n\n${record("Recompiled the record and the plan.")}`, `# t\n\n${record("Recompiled the record and the plan.")}\n${record("Recompiled the plan.")}`);
  assert.match(shared, /^Recompiled the plan\.\n\nRecorded in/m, "appended, its words all in the last record");
  assert.doesNotMatch(shared, /record and the plan/);
  const wordless = compile(old, `${old}\n${record("--")}`);
  assert.match(wordless, /^--\n\nRecorded in/m, "appended, with no words");
  const blank = compile(`${old}\n\n`, `${old}\n\n${record("new work")}`);
  assert.match(blank, /^new work\n\nRecorded in/m, "appended after a file that ended in blank lines");
  assert.doesNotMatch(blank, /old work/);
  const spaced = compile(old, old.replace("old work", "old work   ") + "\n\n");
  assert.match(spaced, /no task records since/, "only trailing blanks changed");
  // The same appended record, when the commit also touches the record above it.
  const last = `# t\n\n${record("Recompiled the record and the plan.")}`;
  for (const [touch, label] of [
    [last.replace("the plan.", "the plan.   "), "the last record given trailing spaces"],
    [last.replace("and the plan", "and plan"), "the last record corrected, losing a word"],
    [last.replace("the plan.", "the plan and the notes."), "the last record corrected, gaining words"],
  ]) {
    const out = compile(last, `${touch}\n${record("Recompiled the plan.")}`);
    assert.match(out, /^Recompiled the plan\.\n\nRecorded in/m, label);
    assert.doesNotMatch(out, /record and|the notes/, label);
  }
  // Compared without trailing spaces, compiled with them: two of them are a line break.
  const broken = compile(old, `${old}\n${record("First line with a hard break  \nsecond line")}`);
  assert.match(broken, /^First line with a hard break  \nsecond line$/m, "a Markdown line break kept");
});

test("a --dry-run longer than a pipe holds arrives whole, and the gate passes its release", () => {
  const { dir, git, write, commit } = repo();
  const body = Array.from({ length: 10_000 }, (_, i) => `line ${i} of a long record`).join("\n");   // about 270 KiB
  write(TASK, taskFile("t", readRecord(body)));
  commit("long");
  const result = spawnSync("node", ["scripts/compile-changelog.mjs", "--dry-run", "--since", "v0"], { cwd: dir, encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /line 9999 of a long record\n\nRecorded in/);
  git("checkout -q -b release");
  execSync("node scripts/compile-changelog.mjs 1.0.0", { cwd: dir, stdio: "ignore" });
  commit("release");
  const gate = run(dir, ["--pr", "main"]);
  assert.equal(gate.status, 0, gate.stderr);
  // A reader that stops early, as `| head` does, is not answered with a stack trace.
  const head = spawnSync("sh", ["-c", "node scripts/compile-changelog.mjs --dry-run --since v0 | head -1"], { cwd: dir, encoding: "utf8" });
  assert.match(head.stdout, /^## <version>/);
  assert.equal(head.stderr, "");
});

test("a --since with no value, or one that names no commit, stops the compiler in one line", () => {
  const { dir, read } = repo();
  const changelog = read(SHARED);
  for (const [args, said] of [
    [["1.0.0", "--since"], /^--since needs the name of a commit or a tag\n$/],
    [["--since", "--dry-run"], /^--since needs the name of a commit or a tag\n$/],
    [["1.0.0", "--since", ""], /^--since needs the name of a commit or a tag\n$/],
    [["1.0.0", "--since", "nope"], /^--since nope: git knows no such commit or tag here\n$/],
    [["1.0.0", "--since", ":/no such message"], /^--since :\/no such message: git knows no such commit or tag here\n$/],
    [["1.0.0", "--since", "^v0"], /^--since \^v0: git knows no such commit or tag here\n$/],
    [["1.0.0", "--since", "HEAD^{tree}"], /^--since HEAD\^\{tree\}: git knows no such commit or tag here\n$/],
  ]) {
    const result = spawnSync("node", ["scripts/compile-changelog.mjs", ...args], { cwd: dir, encoding: "utf8" });
    assert.equal(result.status, 1, args.join(" "));
    assert.match(result.stderr, said);
    assert.equal(result.stdout, "");
  }
  // Any way git has of naming a commit is taken: a tag, HEAD, the text of its message.
  for (const name of ["v0", "HEAD", ":/base"]) {
    const result = spawnSync("node", ["scripts/compile-changelog.mjs", "1.0.0", "--since", name], { cwd: dir, encoding: "utf8" });
    assert.equal(result.stdout, `(no task records since ${name})\n`, result.stderr);
    assert.equal(result.status, 0);
  }
  assert.equal(read(SHARED), changelog);
});

test("an argument the changelog compiler does not know, or one given twice, stops it before it writes", () => {
  const { dir, write, commit, read } = repo();
  write(TASK, taskFile("t", readRecord("the work")));
  commit("work");
  const changelog = read(SHARED);
  const compile = args => spawnSync("node", ["scripts/compile-changelog.mjs", ...args], { cwd: dir, encoding: "utf8" });
  const usage = "usage: compile-changelog <version> [--since <ref>] [--dry-run]\n";
  for (const [args, named] of [
    [["1.0.0", "--since=v0"], "--since=v0"],
    [["1.0.0", "--dryrun"], "--dryrun"],
    [["--sinse", "HEAD"], "--sinse"],
    [["1.0.0", "-n"], "-n"],
    [["1.0.0", "2.0.0"], "2.0.0"],
    [["", "--dry-run"], ""],
    [["1.0.0", "--since", "v0", "--since", "HEAD"], "--since"],
    [["--dry-run", "--dry-run"], "--dry-run"],
  ]) {
    const result = compile(args);
    assert.equal(result.status, 1, args.join(" "));
    assert.equal(result.stderr, `unexpected argument "${named}"\n${usage}`);
    assert.equal(result.stdout, "");
  }
  assert.equal(compile([]).stderr, usage);
  assert.equal(compile([]).status, 1);
  assert.equal(read(SHARED), changelog);
  // What it does know is taken in any order, and after the "--" that pnpm and deno task
  // hand on from `run changelog -- <version>`.
  for (const args of [["1.0.0", "--since", "v0", "--dry-run"], ["--dry-run", "--since", "v0", "1.0.0"], ["--since", "v0", "1.0.0", "--dry-run"],
    ["--", "1.0.0", "--since", "v0", "--dry-run"]]) {
    const result = compile(args);
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /^## 1\.0\.0 — [^]*^the work$/m);
  }
  assert.equal(read(SHARED), changelog);
});

test("before the first commit the changelog compiler has no records to print; outside a repository it says so", () => {
  const { dir, git, write, commit, read } = repo();
  write(TASK, taskFile("t", readRecord("the work")));
  commit("work");
  const changelog = read(SHARED);
  const compile = (args, cwd = dir) => spawnSync("node", [compiler, ...args], { cwd, encoding: "utf8" });
  // A branch with no commit yet, in a repository whose other branch has some.
  git("checkout -q --orphan empty");
  for (const [args, since] of [[["--dry-run"], "the beginning"], [["1.0.0"], "the beginning"], [["1.0.0", "--since", "v0"], "v0"]]) {
    const result = compile(args);
    assert.equal(result.stdout, `(no task records since ${since})\n`, result.stderr);
    assert.equal(result.stderr, "");
    assert.equal(result.status, 0);
  }
  assert.equal(read(SHARED), changelog);
  // And a repository with no commit at all.
  const bare = mkdtempSync(join(tmpdir(), "check-unit-no-commit-"));
  execSync("git init -q -b main", { cwd: bare });
  const none = compile(["--dry-run"], bare);
  assert.equal(none.stdout, "(no task records since the beginning)\n", none.stderr);
  assert.equal(none.status, 0);

  const outside = compile(["--dry-run"], mkdtempSync(join(tmpdir(), "check-unit-no-repo-")));
  assert.equal(outside.status, 1);
  assert.match(outside.stderr, /^the changelog is compiled from a git repository, and git reads none at [^\n]+: fatal: [^\n]+\n$/);
  assert.equal(outside.stdout, "");
  // A repository that git refuses, as it does one another user owns, is not called missing.
  const refused = spawnSync("node", [compiler, "--dry-run"], { cwd: dir, encoding: "utf8", env: { ...process.env, LC_ALL: "C", GIT_TEST_ASSUME_DIFFERENT_OWNER: "1" } });
  assert.equal(refused.status, 1);
  assert.match(refused.stderr, /^[^\n]+: fatal: detected dubious ownership [^\n]+\n$/);
});

test("an entry's hash is as long whatever core.abbrev says, and the gate agrees across the two", () => {
  const { dir, git, write, commit } = repo();
  write(TASK, taskFile("t", readRecord("the work")));
  commit("work");
  const full = git("rev-parse HEAD").trim();
  git("checkout -q -b release");
  git("config core.abbrev 20");
  execSync("node scripts/compile-changelog.mjs 1.0.0", { cwd: dir, stdio: "ignore" });
  commit("release");
  for (const abbrev of ["20", "7", "auto"]) {
    git(`config core.abbrev ${abbrev}`);
    const out = execSync("node scripts/compile-changelog.mjs --dry-run --since v0", { cwd: dir, encoding: "utf8" });
    assert.equal(/Recorded in `([0-9a-f]+)`/.exec(out)[1], full.slice(0, 12), abbrev);
    const gate = run(dir, ["--pr", "main"]);
    assert.equal(gate.status, 0, abbrev + gate.stderr);
  }
});

// ---- the changelog compiler: the last release against HEAD, by the gate's rule ----

const OTHER = "tasks/2-u.md";
const TEN_WORDS = "one two three four five six seven eight nine ten";   // a record of ten words
const readRecord = (text, reader = "a reader") => `## What was done\n\n${text}\n\nReviewed by: ${reader}\n`;
const unreadRecord = text => `## What was done\n\n${text}\n`;
const taskFile = (name, ...records) => `# ${name}\n\n${records.join("\n")}`;

// A release, tagged v1, that holds these task files, and a branch from it.
function releasedWith(tasks, { config = FIXTURE } = {}) {
  const r = repo({ config });
  for (const [file, text] of Object.entries(tasks)) r.write(file, text);
  r.commit("release");
  r.git("tag v1");
  r.git("checkout -q -b feature");
  // Commits what the work tree holds and says which commit that was.
  const at = message => { r.commit(message); return r.git("rev-parse --short=12 HEAD").trim(); };
  const compiler = () => spawnSync("node", ["scripts/compile-changelog.mjs", "--dry-run"], { cwd: r.dir, encoding: "utf8" });
  // What the compiler prints: each entry as { task, text, hash }, in order.
  const entries = () => {
    const result = compiler();
    assert.equal(result.status, 0, result.stderr);
    if (/^\(no task records since v1\)\n$/.test(result.stdout)) return [];
    return result.stdout.split(/^### /m).slice(1).flatMap(part => {
      const task = part.slice(0, part.indexOf("\n"));
      return [...part.slice(part.indexOf("\n")).matchAll(/\n\n([^]*?)\n\nRecorded in `([0-9a-f]+)`\./g)]
        .map(([, text, hash]) => ({ task, text, hash }));
    });
  };
  const texts = () => entries().map(e => e.text);
  // The files of the records the gate asks a reader for, once for each record.
  const asked = () => [...run(r.dir, ["--pr", "main"]).stderr.matchAll(/record in (\S+) has no "Reviewed by:" line/g)].map(m => m[1]);
  return { ...r, at, compiler, entries, texts, asked };
}

test("the gate and the changelog compiler hold the rule of corrections as the same text", () => {
  const block = file => {
    const text = readFileSync(file, "utf8").replace(/\r\n/g, "\n");
    const found = /^\/\/ ---- the rule of corrections: [^]*?^\/\/ ---- end of the rule of corrections ----$/m.exec(text);
    assert.ok(found, `no block in ${file}`);
    return found[0];
  };
  const inGate = block(hook);
  assert.equal(block(compiler), inGate);
  for (const name of ["lf", "isRecord", "sectionsOf", "withoutReader", "likeness", "newRecords"])
    assert.match(inGate, new RegExp(`^function ${name}\\(`, "m"), name);
});

test("one commit: the compiler prints the records the gate asks a reader for, and no correction", () => {
  const a = TEN_WORDS;
  const unlike = "something else entirely";
  // A removed, and an unlike record written in its place.
  let r = releasedWith({ [TASK]: taskFile("t", readRecord(a)) });
  r.write(TASK, taskFile("t", unreadRecord(unlike)));
  r.commit("replaced");
  assert.deepEqual(r.texts(), [unlike]);
  assert.deepEqual(r.asked(), [TASK]);
  // A removed from one file, and a correction of it written in another.
  r = releasedWith({ [TASK]: taskFile("t", readRecord(a)) });
  r.write(TASK, "# t\n");
  r.write(OTHER, taskFile("u", unreadRecord(a.replace("ten", "eleven"))));
  r.commit("moved-and-corrected");
  assert.deepEqual(r.texts(), []);
  assert.deepEqual(r.asked(), []);
  // A rewritten until it is less than half like what it was, and another record added.
  r = releasedWith({ [TASK]: taskFile("t", readRecord(a)) });
  r.write(TASK, taskFile("t", unreadRecord("one two three, and the rest of it is new"), unreadRecord(unlike)));
  r.commit("rewritten");
  assert.deepEqual(r.texts(), ["one two three, and the rest of it is new", unlike]);
  assert.deepEqual(r.asked(), [TASK, TASK]);
  // A corrected, and an unlike record added.
  r = releasedWith({ [TASK]: taskFile("t", readRecord(a)) });
  r.write(TASK, taskFile("t", unreadRecord(a.replace("ten", "eleven")), unreadRecord(unlike)));
  r.commit("corrected-and-added");
  assert.deepEqual(r.texts(), [unlike]);
  assert.deepEqual(r.asked(), [TASK]);
});

test("the compiler prints what the gate's pairing leaves unpaired", () => {
  const a = TEN_WORDS;
  // Two records at least half like the one gone: the closer is its correction.
  const closer = a.replace("ten", "eleven"), further = a.replace("eight nine ten", "x y z");
  for (const order of [[closer, further], [further, closer]]) {
    const r = releasedWith({ [TASK]: taskFile("t", unreadRecord(a)) });
    r.write(TASK, taskFile("t", ...order.map(unreadRecord)));
    r.commit("both");
    assert.deepEqual(r.texts(), [further]);
    assert.deepEqual(r.asked(), [TASK]);
  }
  // The gate's words keep their case and punctuation: the same words written otherwise are
  // other words, and a record that has none of the old ones is new.
  let r = releasedWith({ [TASK]: taskFile("t", unreadRecord("fixed the parser")) });
  r.write(TASK, taskFile("t", unreadRecord("Fixed, The Parser.")));
  r.commit("case");
  assert.deepEqual(r.texts(), ["Fixed, The Parser."]);
  assert.deepEqual(r.asked(), [TASK]);
  r = releasedWith({ [TASK]: taskFile("t", unreadRecord("fixed the parser today")) });
  r.write(TASK, taskFile("t", unreadRecord("Fixed the parser today.")));
  r.commit("half");
  assert.deepEqual(r.texts(), [], "two words of four are half");
  assert.deepEqual(r.asked(), []);
  // The Reviewed by line's words do not count: however it is rewritten the record is the one
  // it was, and beside short records that share it, it does not decide which is which.
  r = releasedWith({ [TASK]: taskFile("t", readRecord(a, "a reader")) });
  r.write(TASK, taskFile("t", readRecord(a, "another reader")));
  r.commit("reader");
  assert.deepEqual(r.texts(), []);
  r = releasedWith({ [TASK]: taskFile("t", readRecord("done", "a")) });
  r.write(TASK, taskFile("t", readRecord("done", "somebody else, who read all of it twice")));
  r.commit("long-reader");
  assert.deepEqual(r.texts(), []);
  // Nor does a record with no other words become a new one.
  r = releasedWith({ [TASK]: "# t\n\n## What was done, nothing\n\nReviewed by: a\n" });
  r.write(TASK, "# t\n\n## What was done, nothing\n\nReviewed by: somebody else entirely\n");
  r.commit("wordless");
  assert.deepEqual(r.texts(), []);
  const reader = "a cold reader (a read-only subagent that had not seen the work), given the staged diff and this file";
  r = releasedWith({ [TASK]: taskFile("t", readRecord(a, reader)) });
  r.write(TASK, taskFile("t", readRecord(`${a}, and seven more words that correct it`, reader)));
  r.write(OTHER, taskFile("u", readRecord("new work", reader)));
  r.commit("short");
  assert.deepEqual(r.texts(), ["new work"]);
});

test("a record appended is printed; one corrected, moved in its file, or renamed with it is not", () => {
  const a = TEN_WORDS, b = "a second record of the release";
  const released = { [TASK]: taskFile("t", unreadRecord(a), unreadRecord(b)) };
  let r = releasedWith(released);
  r.write(TASK, taskFile("t", unreadRecord(a), unreadRecord(b), unreadRecord("new work")));
  r.commit("appended");
  assert.deepEqual(r.texts(), ["new work"]);
  assert.deepEqual(r.asked(), [TASK]);
  r = releasedWith(released);
  r.write(TASK, taskFile("t", unreadRecord(a.replace("ten", "eleven")), unreadRecord(b)));
  r.commit("corrected");
  assert.deepEqual(r.texts(), []);
  assert.deepEqual(r.asked(), []);
  r = releasedWith(released);
  r.write(TASK, taskFile("t", unreadRecord(b), unreadRecord(a)));
  r.commit("moved");
  assert.deepEqual(r.texts(), []);
  assert.deepEqual(r.asked(), []);
  r = releasedWith(released);
  r.git(`mv ${TASK} ${OTHER}`);
  r.commit("renamed");
  assert.deepEqual(r.texts(), []);
  assert.deepEqual(r.asked(), []);
  // Moved word for word into another task file.
  r = releasedWith(released);
  r.write(TASK, taskFile("t", unreadRecord(a)));
  r.write(OTHER, taskFile("u", unreadRecord(b)));
  r.commit("split");
  assert.deepEqual(r.texts(), []);
  assert.deepEqual(r.asked(), []);
});

test("a record held more than once is counted as the gate counts it, and printed once", () => {
  const a = TEN_WORDS, like = a.replace("ten", "eleven");
  // The release holds A twice; one copy is corrected.
  let r = releasedWith({ [TASK]: taskFile("t", readRecord(a)), [OTHER]: taskFile("u", readRecord(a)) });
  r.write(OTHER, taskFile("u", readRecord(like)));
  r.commit("one-corrected");
  assert.deepEqual(r.texts(), []);
  // Two tasks that close with the same words each have their entry, and one task has one,
  // whether or not the line that is not printed is the same.
  for (const reader of ["a reader", "another reader"]) {
    r = releasedWith({ "docs/a.md": "released\n" });
    r.write(OTHER, taskFile("u", readRecord("new work", reader)));
    r.write(TASK, taskFile("t", readRecord("new work")));
    r.commit("twice");
    assert.deepEqual(r.entries().map(e => [e.task, e.text]), [["t", "new work"], ["u", "new work"]], reader);
    r = releasedWith({ [TASK]: "# t\n" });
    r.write(TASK, taskFile("t", readRecord("new work"), readRecord("new work", reader)));
    r.commit("twice-in-one");
    assert.deepEqual(r.texts(), ["new work"], reader);
  }
  // One of two copies is the correction of a record that is gone; the other is new, and is
  // printed under its own file.
  r = releasedWith({ [TASK]: taskFile("t", readRecord(a)) });
  r.write(TASK, taskFile("t", readRecord(like)));
  r.write(OTHER, taskFile("u", readRecord(like)));
  r.commit("copied");
  assert.deepEqual(r.entries().map(e => [e.task, e.text]), [["u", like]]);
  // A copy of a record the release holds is the release's own.
  r = releasedWith({ [TASK]: taskFile("t", readRecord(a)) });
  r.write(TASK, taskFile("t", readRecord(a), readRecord(a)));
  r.commit("repeated");
  assert.deepEqual(r.texts(), []);
});

test("an entry is the record as it stands at HEAD, and names the commit that wrote that text", () => {
  const start = () => releasedWith({ [TASK]: "# t\n" });
  let r = start();
  r.write(TASK, taskFile("t", readRecord("first wording")));
  r.commit("added");
  r.write(TASK, taskFile("t", readRecord("second wording")));
  let hash = r.at("corrected");
  r.write(DOC, "later\n");
  r.commit("later");
  assert.deepEqual(r.entries(), [{ task: "t", text: "second wording", hash }]);
  // What is not printed does not move the commit: the reader's line, trailing spaces.
  for (const [first, last, text] of [
    [unreadRecord("the work"), readRecord("the work"), "the work"],
    [readRecord("the work", "one"), readRecord("the work", "two"), "the work"],
    [readRecord("the work\nand more"), readRecord("the work  \nand more"), "the work  \nand more"],
  ]) {
    r = start();
    r.write(TASK, taskFile("t", first));
    hash = r.at("added");
    r.write(TASK, taskFile("t", last));
    r.commit("touched");
    assert.deepEqual(r.entries(), [{ task: "t", text, hash }]);
  }
  // Removed and added back: the commit that first held it.
  r = start();
  r.write(TASK, taskFile("t", readRecord("the work")));
  hash = r.at("added");
  r.write(TASK, "# t\n");
  r.commit("removed");
  assert.deepEqual(r.texts(), []);
  r.write(TASK, taskFile("t", readRecord("the work")));
  r.commit("back");
  assert.deepEqual(r.entries(), [{ task: "t", text: "the work", hash }]);
});

test("an entry whose words the release already held names the commit that wrote the new record", () => {
  const long = "somebody else, who read all of it twice";
  // Written in another file, after a commit that has nothing to do with it.
  let r = releasedWith({ [TASK]: taskFile("t", readRecord("done", "a")) });
  r.write(DOC, "changed\n");
  r.commit("unrelated");
  r.write(OTHER, taskFile("u", readRecord("done", long)));
  let hash = r.at("written");
  assert.deepEqual(r.entries(), [{ task: "u", text: "done", hash }]);
  // Two tasks closed with the same words in two commits: each names its own.
  r = releasedWith({ [TASK]: "# t\n" });
  r.write(OTHER, taskFile("u", readRecord("done")));
  hash = r.at("second-task");
  r.write(TASK, taskFile("t", readRecord("done")));
  const later = r.at("first-task");
  assert.deepEqual(r.entries(), [{ task: "t", text: "done", hash: later }, { task: "u", text: "done", hash }]);
  // And still does when either file is renamed afterwards.
  for (const [from, to, order] of [[TASK, "tasks/3-t.md", ["u", "t"]], [OTHER, "tasks/0-u.md", ["u", "t"]]]) {
    const s = releasedWith({ [TASK]: "# t\n" });
    s.write(OTHER, taskFile("u", readRecord("done")));
    const u = s.at("second-task");
    s.write(TASK, taskFile("t", readRecord("done")));
    const t = s.at("first-task");
    s.git(`mv ${from} ${to}`);
    s.commit("renamed");
    assert.deepEqual(s.entries(), order.map(task => ({ task, text: "done", hash: { u, t }[task] })), to);
  }
  // Or both in one commit, whichever was written first.
  for (const [first, second] of [[["t", TASK], ["u", OTHER]], [["u", OTHER], ["t", TASK]]]) {
    const s = releasedWith({ [TASK]: "# t\n" });
    const hashes = {};
    for (const [task, file] of [first, second]) {
      s.write(file, taskFile(task, readRecord("done")));
      hashes[task] = s.at(task);
    }
    s.git(`mv ${TASK} tasks/7-t.md`);
    s.git(`mv ${OTHER} tasks/8-u.md`);
    s.commit("renamed");
    assert.deepEqual(s.entries(), ["t", "u"].map(task => ({ task, text: "done", hash: hashes[task] })), `${first[0]} first`);
  }
  // Or one in the commit that writes the other.
  r = releasedWith({ [TASK]: "# t\n" });
  r.write(TASK, taskFile("t", readRecord("done")));
  hash = r.at("first-task");
  r.git(`mv ${TASK} tasks/7-t.md`);
  r.write("tasks/8-u.md", taskFile("u", readRecord("done")));
  const both = r.at("renamed-and-written");
  assert.deepEqual(r.entries(), [{ task: "t", text: "done", hash }, { task: "u", text: "done", hash: both }]);
  // Or in the merge that brings the two together.
  r = releasedWith({ [TASK]: "# t\n" });
  r.write(OTHER, taskFile("u", readRecord("done")));
  hash = r.at("on-the-branch");
  r.git("checkout -q main");
  r.write(TASK, taskFile("t", readRecord("done")));
  const onMain = r.at("on-main");
  r.git("merge -q --no-commit --no-ff feature");
  r.git(`mv ${TASK} tasks/7-t.md`);
  r.commit("merge");
  assert.deepEqual(r.entries(), [{ task: "u", text: "done", hash }, { task: "t", text: "done", hash: onMain }]);
  // A task file renamed before the release: the commit that wrote the record, not the rename.
  r = releasedWith({ [TASK]: "# t\n" });
  r.write(TASK, taskFile("t", readRecord("the work")));
  hash = r.at("written");
  r.git(`mv ${TASK} ${OTHER}`);
  r.commit("renamed");
  assert.deepEqual(r.entries(), [{ task: "t", text: "the work", hash }]);
});

test("a released record removed and added back is not printed; one the last release lacked is", () => {
  const r = releasedWith({ [TASK]: taskFile("t", readRecord("the work")) });
  r.write(TASK, "# t\n");
  r.commit("removed");
  assert.deepEqual(r.texts(), []);
  r.write(TASK, taskFile("t", readRecord("the work")));
  r.commit("back");
  assert.deepEqual(r.texts(), []);
  // A release made while the record was gone, and the record back after it.
  r.write(TASK, "# t\n");
  r.commit("removed-again");
  r.git("tag -f v1");
  r.write(TASK, taskFile("t", readRecord("the work")));
  r.commit("back-again");
  assert.deepEqual(r.texts(), ["the work"]);
});

test("a record written by a merge names the merge; one on two branches, the first git lists", () => {
  let r = releasedWith({ [TASK]: "# t\n" });
  r.write("docs/b.md", "theirs\n");
  r.commit("theirs");
  r.git("checkout -q main");
  r.write("docs/c.md", "ours\n");
  r.commit("ours");
  r.git("merge -q --no-commit --no-ff feature");
  r.write(TASK, taskFile("t", readRecord("written in the merge")));
  const merge = r.at("merge");
  assert.deepEqual(r.entries(), [{ task: "t", text: "written in the merge", hash: merge }]);

  r = releasedWith({ [TASK]: "# t\n" });
  r.write(TASK, taskFile("t", readRecord("on both")));
  const here = r.at("here");
  r.git("checkout -q main");
  r.write("docs/c.md", "ours\n");
  r.write(TASK, taskFile("t", readRecord("on both")));
  const there = r.at("there");
  r.git("merge -q --no-ff -m merge feature");
  const listed = r.git("rev-list --reverse --topo-order --abbrev-commit --abbrev=12 v1..HEAD").trim().split("\n");
  const first = listed.find(c => c === here || c === there);
  assert.deepEqual(r.entries(), [{ task: "t", text: "on both", hash: first }]);
});

// Against a parent that forked before the release, a merge gains everything the release
// brought. It wrote none of it.
test("a merge with a branch older than the release is not named for words the release held", () => {
  const forked = () => {
    const r = repo();
    r.git("checkout -q -b older");
    r.write("docs/b.md", "older\n");
    r.commit("older");
    r.git("checkout -q main");
    r.write(TASK, taskFile("t", readRecord("done")));
    r.commit("release");
    r.git("tag v1");
    return r;
  };
  const named = r => {
    r.git("add -A");
    r.git("commit -q -m written");
    const out = execSync("node scripts/compile-changelog.mjs --dry-run --since v1", { cwd: r.dir, encoding: "utf8" });
    return { hashes: [...out.matchAll(/Recorded in `([0-9a-f]+)`/g)].map(m => m[1]), written: r.git("rev-parse --short=12 HEAD").trim() };
  };
  for (const [on, merged] of [["main", "older"], ["older", "main"]]) {
    // The same words in another task; in two others; and again in the task that held them.
    for (const files of [[OTHER], [OTHER, "tasks/3-v.md"], [TASK]]) {
      const r = forked();
      r.git(`checkout -q ${on}`);
      r.git(`merge -q --no-ff -m merge ${merged}`);
      for (const file of files)
        r.write(file, taskFile("x", ...(file === TASK ? [readRecord("done")] : []), readRecord("done", "somebody else")));
      const { hashes, written } = named(r);
      assert.deepEqual(hashes, files.map(() => written), `${merged} into ${on}: ${files}`);
    }
  }
  // A record the release had lost, brought back by the older branch: only the merge has it.
  const r = repo();
  r.write(TASK, taskFile("t", readRecord("done")));
  r.commit("written");
  r.git("branch older");
  r.write(TASK, "# t\n");
  r.commit("lost");
  r.git("tag v1");
  r.git("checkout -q older");
  r.write("docs/b.md", "older\n");
  r.commit("older");
  r.git("checkout -q main");
  r.git("merge -q --no-commit --no-ff older");
  r.git("checkout older -- tasks/1-t.md");
  r.commit("merge");
  const out = execSync("node scripts/compile-changelog.mjs --dry-run --since v1", { cwd: r.dir, encoding: "utf8" });
  assert.match(out, new RegExp(`^done\n\nRecorded in .${r.git("rev-parse --short=12 HEAD").trim()}`, "m"));
});

test("the compiler reads the task files rules.task matches, under tasks/ alone", () => {
  const a = TEN_WORDS, like = a.replace("ten", "eleven");
  const withTask = task => ({ ...FIXTURE, rules: { ...FIXTURE.rules, task } });
  // tasks/notes.md is not a task file here: its record is not printed, and the one it lost
  // is not what the new record corrects.
  let r = releasedWith({ "tasks/notes.md": taskFile("n", readRecord(a)) }, { config: withTask("^tasks/\\d[^/]*\\.md$") });
  r.write("tasks/notes.md", taskFile("n", readRecord("a note")));
  r.write(TASK, taskFile("t", readRecord(like)));
  r.commit("work");
  assert.deepEqual(r.texts(), [like]);
  // A file outside tasks/ is not read, whatever the pattern matches.
  r = releasedWith({ [TASK]: "# t\n" }, { config: withTask("\\.md$") });
  r.write("notes/1-n.md", taskFile("n", readRecord("a note")));
  r.write(TASK, taskFile("t", readRecord("the work")));
  r.commit("work");
  assert.deepEqual(r.texts(), ["the work"]);
  // With no configuration, or none for this, every file under tasks/ but tasks/_*.
  for (const configure of [r => r.git(`rm -q ${CONFIG}`), r => r.write(CONFIG, JSON.stringify({ rules: {} })), r => r.write(CONFIG, "{}")]) {
    r = releasedWith({ [TASK]: "# t\n" });
    configure(r);
    r.write("tasks/_template.md", taskFile("template", readRecord("not a record")));
    r.write("tasks/old/README.md", taskFile("old", readRecord("in a subfolder")));
    r.write(TASK, taskFile("t", readRecord("the work")));
    r.commit("work");
    assert.deepEqual(r.texts(), ["the work", "in a subfolder"]);
  }
});

test("who read a record is left out as far as it wraps, up to a blank line or a heading, and no further", () => {
  const wrapped = "a cold reader, given\n`docs/reviewer.md` and the staged diff;\nit found all to hold";
  for (const [record, text] of [
    [readRecord("the work", wrapped), "the work"],
    [readRecord("the work", `one\nReviewed by: ${wrapped}`), "the work"],
    [readRecord("the work", `${wrapped}\n\nand a word after it`), "the work\n\n\nand a word after it"],
    [readRecord("the work", `${wrapped}\n#### A part\n\nof the record`), "the work\n\n#### A part\n\nof the record"],
    [readRecord("the work\nReviewed by nobody\nyet", wrapped), "the work\nReviewed by nobody\nyet"],
  ]) {
    const r = releasedWith({ [TASK]: "# t\n" });
    r.write(TASK, taskFile("t", record));
    r.commit("work");
    assert.deepEqual(r.texts(), [text]);
  }
});

test("a record taken for a correction is named on stderr, and what is printed does not change", () => {
  const like = TEN_WORDS.replace("ten", "eleven");
  const r = releasedWith({ [TASK]: taskFile("t", readRecord(TEN_WORDS)) });
  assert.equal(r.compiler().stderr, "");
  // The released record is removed in one commit; one like it is written, elsewhere, in a later.
  r.write(TASK, "# t\n");
  r.commit("removed");
  assert.equal(r.compiler().stderr, "");
  r.write(OTHER, taskFile("u", readRecord(like), readRecord("unlike it in every word")));
  r.commit("written");
  assert.deepEqual(r.texts(), ["unlike it in every word"]);
  assert.equal(r.compiler().stderr, `${OTHER}: taken for a correction of a released record, not printed: ${like}\n`);
  // A release that is written names it as well.
  const written = spawnSync("node", ["scripts/compile-changelog.mjs", "1.0.0"], { cwd: r.dir, encoding: "utf8" });
  assert.equal(written.status, 0, written.stderr);
  assert.match(written.stderr, /^tasks\/2-u\.md: taken for a correction/);
  assert.match(r.read(SHARED), /^unlike it in every word$/m);
  // And so does a run that finds nothing to print.
  r.write(OTHER, taskFile("u", readRecord(like)));
  r.commit("alone");
  const { stdout, stderr } = r.compiler();
  assert.equal(stdout, "(no task records since v1)\n");
  assert.match(stderr, /^tasks\/2-u\.md: taken for a correction/);
});

test("a record that prints no words is named on stderr; text left out beside printed words is not", () => {
  const r = releasedWith({ [TASK]: "# t\n" });
  r.write(TASK, taskFile("t", "## What was done\n\nthe work\n\nReviewed by: a reader\nwords left out\n"));
  r.commit("words");
  assert.equal(r.compiler().stderr, "");
  assert.deepEqual(r.texts(), ["the work"]);
  r.write(OTHER, taskFile("u", "## What was done\n\nReviewed by: a reader\nall the words it has\n"));
  r.commit("no-words");
  const { status, stdout, stderr } = r.compiler();
  assert.equal(status, 0);
  assert.match(stderr, /^tasks\/2-u\.md: a record prints no words[^\n]*\n$/);
  assert.match(stdout, /^the work$/m);
  assert.match(stdout, /^### u$/m);
  assert.doesNotMatch(stdout, /prints no words|all the words/);
});

test("a rules.task that is not a string, or will not compile, stops the changelog compiler by name", () => {
  const { write, compiler } = releasedWith({ [TASK]: "# t\n" });
  for (const task of ["^tasks/(", 5, null, ["^tasks/"]]) {
    write(CONFIG, JSON.stringify({ ...FIXTURE, rules: { ...FIXTURE.rules, task } }));
    const result = compiler();
    assert.equal(result.status, 1, JSON.stringify(task));
    assert.match(result.stderr, /unities\.json: rules\.task /);
    assert.doesNotMatch(result.stderr, /\n\s+at /);
  }
});

// ---- adapted staging: commits and turns warn ----

test("adapted: a commit with an incomplete scene warns but is not refused", () => {
  const { dir, write, git } = repo();
  write(SOURCE, "wip\n");
  git("add -A");
  const result = run(dir, ["--staged"]);
  assert.equal(result.status, 0);
  assert.match(result.stderr, /no \w+ change.*pull request will be refused/);
});

test("a clean merge commit does not warn about what the other branch recorded", () => {
  const { dir, git, write, commit } = repo();
  git("checkout -q -b other");
  write(SOURCE, "base\nmore\n");
  complete(write);
  commit("other");
  git("checkout -q main");
  write("docs/b.md", "ours\n");
  commit("ours");
  git("merge --no-commit --no-ff other");
  assert.equal(run(dir, ["--staged"]).stderr, "");
});

test("adapted: the Stop hook advises the agent once, in its context, and never blocks", () => {
  const { dir, git, write, commit } = repo();
  git("checkout -q -b feature");
  write(SOURCE, "stage 1\n");
  commit("stage-1");
  const stop = (active) => JSON.stringify({ hook_event_name: "Stop", cwd: dir, stop_hook_active: active });
  const first = run(dir, ["--branch", "main"], { stdin: stop(false) });
  assert.equal(first.status, 0);
  assert.match(JSON.parse(first.stdout).hookSpecificOutput.additionalContext, /no \w+ change/);
  const second = run(dir, ["--branch", "main"], { stdin: stop(true) });
  assert.equal(second.status, 0);
  assert.match(JSON.parse(second.stdout).systemMessage, /no \w+ change/);
  complete(write);   // uncommitted and untracked still count
  assert.equal(run(dir, ["--branch", "main"], { stdin: stop(false) }).stdout, "");
});

// ---- strict staging: commits and turns refuse ----

test("strict: a commit with an incomplete scene is refused", () => {
  const { dir, write, git } = repo();
  write(SOURCE, "wip\n");
  git("add -A");
  const result = run(dir, ["--staged"], { scene: "commit" });
  assert.equal(result.status, 2);
  assert.match(result.stderr, /Complete the record in this same change before committing it/);
  assert.doesNotMatch(result.stderr, /revert/);
});

test("strict: deleting a retired file is a complete scene on its own", () => {
  const { dir, git } = repo();
  git(`rm -q ${RETIRED}`);
  assert.equal(run(dir, ["--staged"], { scene: "commit" }).status, 0);
});

test("the scene that installs the gate may mark the changelog and retire a task file; the next one may not", () => {
  const { dir, git, write, commit } = repo({ adopted: false });
  git("checkout -q -b before");   // a branch that forked before the adoption
  git("checkout -q main");
  const gate = ".claude/hooks/check-unit.mjs";
  write(gate, readFileSync(hook, "utf8"));
  write(SHARED, "# Changelog\n\n<!-- marked at adoption -->\n");
  write(RETIRED, "Tasks now live in tasks/, one file each.\n\n---\n\n- [ ] an old item\n");
  // The rest of the adoption is held as any scene is.
  write(SOURCE, "changed\n");
  git("add -A");
  const incomplete = run(dir, ["--staged"], { scene: "commit" });
  assert.equal(incomplete.status, 2);
  assert.match(incomplete.stderr, /no test change; no doc change; no task change/);
  assert.doesNotMatch(incomplete.stderr, /shared file/);
  complete(write);
  git("add -A");
  for (const [mode, scene] of [["--staged", "commit"], ["--branch", "commit"], ["--staged", "pr"]]) {
    const result = run(dir, [mode], { scene });
    assert.equal(result.status, 0, `${scene} ${mode}: ${result.stderr}`);
    assert.equal(result.stderr, "", `${scene} ${mode}`);
  }
  commit("adopt");
  for (const file of [SHARED, RETIRED]) {
    write(file, "hand edit\n");
    git("add -A");
    for (const mode of ["--staged", "--branch"]) {
      const result = run(dir, [mode], { scene: "commit" });
      assert.equal(result.status, 2, `${mode} ${file}`);
      assert.match(result.stderr, new RegExp(`shared file edited directly: ${file.replace(".", "\\.")}`));
    }
    git("reset -q --hard");
  }
  // A new project's first commit plants the gate too.
  const first = unborn();
  first.write(gate, readFileSync(hook, "utf8"));
  first.write(SHARED, "# Changelog\n");
  complete(first.write);
  execSync("git add -A", { cwd: first.dir });
  for (const mode of ["--staged", "--branch"])
    assert.equal(run(first.dir, [mode], { scene: "commit" }).status, 0, `first commit, ${mode}`);
  // A pull request is measured against a target that has adopted, wherever it forked.
  git("checkout -q before");
  write(RETIRED, "hand edit\n");
  commit("edit");
  const late = run(dir, ["--pr", "main"]);
  assert.equal(late.status, 1);
  assert.match(late.stderr, /shared file edited directly: TODO\.md/);
});

test("strict: where HEAD has no gate, a commit that does not plant it is held to the shared files", () => {
  const { dir, git, write, commit } = repo({ adopted: false });
  const refused = (file) => {
    const result = run(dir, ["--staged"], { scene: "commit" });
    assert.equal(result.status, 2, file);
    assert.match(result.stderr, new RegExp(`shared file edited directly: ${file.replace(".", "\\.")}`));
  };
  const plant = () => write(".claude/hooks/check-unit.mjs", readFileSync(hook, "utf8"));
  git("checkout -q -b before");
  write("docs/b.md", "ours\n");
  commit("unrelated");
  git("checkout -q -b edited");
  write(RETIRED, "- [ ] an item added on the branch\n");
  commit("item");
  // The gate is in the work tree and not in the commit.
  git("checkout -q main");
  plant();
  write(SHARED, "hand edit\n");
  git(`add ${SHARED}`);
  refused(SHARED);
  // The adoption, then the two older branches merge it.
  write(RETIRED, "Tasks now live in tasks/, one file each.\n\n---\n\n- [ ] an old item\n");
  complete(write);
  commit("adopt");
  git("checkout -q before");
  git("merge -q --no-commit --no-ff main");
  const clean = run(dir, ["--staged"], { scene: "commit" });
  assert.equal(clean.status, 0, clean.stderr);
  git("merge --abort");
  git("checkout -q edited");
  assert.throws(() => git("merge -q --no-commit --no-ff main"));   // both changed TODO.md
  write(RETIRED, "a resolution that is neither side's\n");
  git("add -A");
  refused(RETIRED);
});

test("strict: PreToolUse ignores shell commands that are not a git commit", () => {
  const { dir, write, git } = repo();
  write(SOURCE, "wip\n");
  git("add -A");
  const pre = (command) => JSON.stringify({ hook_event_name: "PreToolUse", cwd: dir, tool_input: { command } });
  assert.equal(run(dir, ["--staged"], { scene: "commit", stdin: pre("npm test && echo $(date)") }).status, 0);
  assert.equal(run(dir, ["--staged"], { scene: "commit", stdin: pre("git commit -m \"$(cat <<'EOF'\nwip\nEOF\n)\"") }).status, 2);
});

// A scene ends at its commit; a turn may end to ask or discuss (runbook §1).
test("strict: the Stop hook never sends the agent back; it tells it once what is missing, then tells the person", () => {
  const { dir, write, compile } = repo();
  write(SOURCE, "wip\n");
  const stop = (active) => JSON.stringify({ hook_event_name: "Stop", cwd: dir, stop_hook_active: active });
  const first = run(dir, ["--branch"], { scene: "commit", stdin: stop(false) });
  assert.equal(first.status, 0);
  const advice = JSON.parse(first.stdout).hookSpecificOutput.additionalContext;
  assert.match(advice, /no \w+ change/);
  assert.match(advice, /If you stopped to ask or to discuss, that is fine/);
  assert.doesNotMatch(advice, /revert/);
  const second = run(dir, ["--branch"], { scene: "commit", stdin: stop(true) });
  assert.equal(second.status, 0);
  assert.match(JSON.parse(second.stdout).systemMessage, /no \w+ change/);
  complete(write);
  compile();
  assert.equal(run(dir, ["--branch"], { scene: "commit", stdin: stop(false) }).status, 0);
});

// ---- a new project, before its first commit ----

// Initialised and configured, nothing committed: there is no HEAD yet.
function unborn() {
  const dir = mkdtempSync(join(tmpdir(), "check-unit-unborn-"));
  const write = (file, text) => { mkdirSync(dirname(join(dir, file)), { recursive: true }); writeFileSync(join(dir, file), text); };
  execSync("git init -q -b main", { cwd: dir, stdio: "ignore" });
  write(CONFIG, JSON.stringify(FIXTURE, null, 2) + "\n");
  return { dir, write };
}

test("before the first commit, --branch answers in both stagings; with nothing but the configuration it says nothing", () => {
  const { dir } = unborn();
  for (const scene of ["commit", "pr"]) {
    for (const args of [["--branch"], ["--branch", "HEAD"]]) {
      const result = run(dir, args, { scene });
      assert.equal(result.status, 0, `${scene} ${args.join(" ")}: ${result.stderr}`);
      assert.equal(result.stdout, "");
      assert.doesNotMatch(result.stderr, /Error|\n\s+at /);
    }
  }
});

test("strict, before the first commit: --branch names what the work tree lacks, as it does after one, and passes once it is complete", () => {
  const { dir, write } = unborn();
  write(SOURCE, "wip\n");
  const first = run(dir, ["--branch", "HEAD"], { scene: "commit" });
  const committed = repo();
  committed.write(SOURCE, "wip\n");
  const later = run(committed.dir, ["--branch", "HEAD"], { scene: "commit" });
  assert.equal(later.status, 2);
  assert.equal(first.status, 2);
  assert.equal(first.stderr, later.stderr);
  assert.match(first.stderr, /no test change; no doc change; no task change/);
  complete(write);
  const done = run(dir, ["--branch", "HEAD"], { scene: "commit" });
  assert.equal(done.status, 0, done.stderr);
  assert.equal(done.stderr, "");
  // Adapted measures from the target, which does not exist yet: it says nothing.
  write(SOURCE, "more\n");
  write(TEST, "");
  assert.equal(run(dir, ["--branch"], { scene: "pr" }).stdout, "");
});

test("strict, before the first commit, with the scripts and manifest planted: the compiled record is checked, and a complete kickoff says nothing", () => {
  const { dir, write } = unborn();
  const planted = {
    ".claude/hooks/check-unit.mjs": hook,
    ".claude/hooks/check-unit.test.mjs": fileURLToPath(import.meta.url),
    "scripts/compile-changelog.mjs": compiler,
    "scripts/compile-record.mjs": recordCompiler,
    [MANIFEST]: existsSync(join(here, "manifest.json")) ? join(here, "manifest.json") : join(here, "unities.manifest.json"),
  };
  for (const [to, from] of Object.entries(planted)) write(to, readFileSync(from, "utf8"));
  write(SOURCE, "first\n");
  complete(write);
  const stale = run(dir, ["--branch", "HEAD"], { scene: "commit" });
  assert.equal(stale.status, 2);
  assert.match(stale.stderr, /compiled record is out of date/);
  execSync("node scripts/compile-record.mjs", { cwd: dir, stdio: "ignore" });
  const done = run(dir, ["--branch", "HEAD"], { scene: "commit" });
  assert.equal(done.status, 0, done.stderr);
  assert.equal(done.stderr + done.stdout, "");
});

test("before the first commit, the Stop hook tells the agent what is missing and never refuses the turn", () => {
  const { dir, write } = unborn();
  write(SOURCE, "wip\n");
  const stop = (active) => JSON.stringify({ hook_event_name: "Stop", cwd: dir, stop_hook_active: active });
  const first = run(dir, ["--branch"], { scene: "commit", stdin: stop(false) });
  assert.equal(first.status, 0, first.stderr);
  assert.match(JSON.parse(first.stdout).hookSpecificOutput.additionalContext, /no test change/);
  const second = run(dir, ["--branch"], { scene: "commit", stdin: stop(true) });
  assert.equal(second.status, 0);
  assert.match(JSON.parse(second.stdout).systemMessage, /no test change/);
  const adapted = run(dir, ["--branch"], { scene: "pr", stdin: stop(false) });
  assert.equal(adapted.status, 0);
  assert.equal(adapted.stdout, "");
});

// ---- the same script, called from Codex's hooks (4.10) ----

test("codex, adapted: the Stop hook continues the turn once with the note, then lets go and tells the person", () => {
  const { dir, git, write, commit } = repo();
  git("checkout -q -b feature");
  write(SOURCE, "stage 1\n");
  commit("stage-1");
  const stop = (active) => JSON.stringify({ hook_event_name: "Stop", cwd: dir, turn_id: "t1", stop_hook_active: active });
  const first = run(dir, ["--branch", "--codex", "main"], { stdin: stop(false) });
  assert.equal(first.status, 0);
  const told = JSON.parse(first.stdout);
  assert.equal(told.decision, "block");
  assert.match(told.reason, /no \w+ change/);
  assert.match(told.reason, /fine to keep/);
  assert.equal(told.hookSpecificOutput, undefined);   // Codex documents no such field at Stop
  const second = run(dir, ["--branch", "--codex", "main"], { stdin: stop(true) });
  assert.equal(second.status, 0);
  assert.match(JSON.parse(second.stdout).systemMessage, /no \w+ change/);
  complete(write);
  assert.equal(run(dir, ["--branch", "--codex", "main"], { stdin: stop(false) }).stdout, "");
});

test("codex: the flag is not read as the base, wherever it stands", () => {
  const { dir, git, write, commit } = repo();
  git("checkout -q -b feature");
  write(SOURCE, "changed\n");
  commit("wip");
  const plain = run(dir, ["--pr", "main"]);
  for (const args of [["--pr", "--codex", "main"], ["--pr", "main", "--codex"]]) {
    const flagged = run(dir, args);
    assert.equal(flagged.status, plain.status);
    assert.equal(flagged.stderr, plain.stderr);
  }
});

test("codex, strict: Stop continues the turn once with the note, as in adapted; PreToolUse refuses the commit", () => {
  const { dir, write, git } = repo();
  write(SOURCE, "wip\n");
  const stop = (active) => JSON.stringify({ hook_event_name: "Stop", cwd: dir, turn_id: "t1", stop_hook_active: active });
  const first = run(dir, ["--branch", "--codex"], { scene: "commit", stdin: stop(false) });
  assert.equal(first.status, 0);
  const cont = JSON.parse(first.stdout);
  assert.equal(cont.decision, "block");
  assert.match(cont.reason, /no \w+ change.*If you stopped to ask or to discuss, that is fine/s);
  const second = run(dir, ["--branch", "--codex"], { scene: "commit", stdin: stop(true) });
  assert.equal(second.status, 0);
  assert.match(JSON.parse(second.stdout).systemMessage, /no \w+ change/);
  git("add -A");
  const pre = (command) => JSON.stringify({ hook_event_name: "PreToolUse", cwd: dir, tool_name: "Bash", tool_input: { command } });
  assert.equal(run(dir, ["--staged", "--codex"], { scene: "commit", stdin: pre("npm test") }).status, 0);
  assert.equal(run(dir, ["--staged", "--codex"], { scene: "commit", stdin: pre("git commit -m wip") }).status, 2);
});

// ---- the compiled record: docs/DECISIONS.md and docs/PLAN.md ----

const decision = (date, title, extra = "") =>
  `### ${date} · ${title}\n\n**Decision** — yes.\n**Rejected** — no.\n**Why** — because.\n${extra}`;
const taskWith = (...decisions) =>
  `# t\n\n## Context\n\nasked\n\n## Decisions\n\n${decisions.join("\n")}\n## What was done\n\ndone\n\nReviewed by: a reader\n`;

test("a decision written in a task file is compiled with the next number, and the plan lists the task", () => {
  const { write, compile, read } = repo();
  write(DECISIONS, "# Decisions\n\n## D1 · 2026-01-01 · written by hand before\n\nkept\n");
  write(TASK, taskWith(decision("2026-11-11", "One file per unit", "Milestone: After 03: sync proven\nNot in scope: tablets\n")));
  compile();
  assert.match(read(DECISIONS), /written by hand before\n\nkept\n\n<!-- Compiled from tasks\//);
  assert.match(read(DECISIONS), /## D2 · 2026-11-11 · One file per unit\n\n\*\*Decision\*\* — yes\./);
  assert.match(read(DECISIONS), /Source: \[tasks\/1-t\.md\]/);
  assert.match(read(PLAN), /- \[1-t\]\(\.\.\/tasks\/1-t\.md\) — t · done/);
  assert.match(read(PLAN), /## Milestones\n\n- After 03: sync proven \(D2\)/);
  assert.match(read(PLAN), /## Not in scope\n\n- tablets \(D2\)/);
  const before = read(DECISIONS) + read(PLAN);
  compile();
  assert.equal(read(DECISIONS) + read(PLAN), before);
});

test("a task with a record and an open box is recorded, not done, and the plan says how many are open", () => {
  const { write, compile, read } = repo();
  const record = "## What was done\n\ndone\n\nReviewed by: a reader\n";
  write(TASK, `# t\n\n## Context\n\n**Acceptance**\n\n- [x] script: one\n- [ ] the assignee: two\n\n${record}`);
  write("tasks/2-u.md", `# u\n\n## Context\n\n- [ ] the assignee: one\n\n${record}\n## Review · 2026-11-22\n\n### a finding\n\n**Done when**\n\n* [ ] a case → an outcome\n`);
  write("tasks/3-v.md", "# v\n\n## Context\n\n- [ ] the assignee: not started\n");
  compile();
  assert.match(read(PLAN), /— t · recorded, 1 box open\n/);
  assert.match(read(PLAN), /— u · recorded, 2 boxes open\n/);
  assert.match(read(PLAN), /— v\n/);                       // no record: open, and no count
  write(TASK, read(TASK).replace("- [ ] the assignee: two", "- [x] the assignee: two"));
  compile();
  assert.match(read(PLAN), /— t · done\n/);
});

test("a box quoted in a fenced block is not an open box", () => {
  const { write, compile, read } = repo();
  write(TASK, "# t\n\n## Context\n\n- [x] script: one\n\nThe template reads:\n\n```\n- [ ] <actor>: <check>\n```\n\n## What was done\n\ndone\n\nReviewed by: a reader\n");
  compile();
  assert.match(read(PLAN), /— t · done\n/);
});

test("a compiled decision keeps its number whatever is compiled after it", () => {
  const { write, compile, read } = repo();
  write(TASK, taskWith(decision("2026-11-11", "Second by date")));
  compile();
  write("tasks/0-earlier.md", taskWith(decision("2026-10-01", "First by date")));
  compile();
  assert.match(read(DECISIONS), /## D1 · 2026-11-11 · Second by date[^]*## D2 · 2026-10-01 · First by date/);
});

test("a decision heading with another delimiter compiles with the dot and keeps its number", () => {
  const { write, compile, read } = repo();
  const headings = ["- Hyphen", "– En dash", "— Em dash", "• Bullet", ": Colon", "| Bar", "Whitespace alone", "· -1 is kept", "- Émile is kept"];
  write(TASK, taskWith(...headings.map((h, i) => decision(`2026-12-0${i + 1}`, "x").replace("· x", h))));
  compile();
  const titles = [...read(DECISIONS).matchAll(/^## D\d+ · \d{4}-\d{2}-\d{2} · (.+)$/gm)].map(m => m[1]);
  assert.deepEqual(titles, ["Hyphen", "En dash", "Em dash", "Bullet", "Colon", "Bar", "Whitespace alone", "-1 is kept", "Émile is kept"]);
  assert.match(read(TASK), /^### 2026-12-01 - Hyphen$/m);   // the task file is left as written
});

test("a compiled decision keeps its number when its heading's delimiter changes", () => {
  const { write, compile, read } = repo();
  write(TASK, taskWith(decision("2026-12-01", "First"), decision("2026-12-02", "Second")));
  compile();
  const before = read(DECISIONS);
  write(TASK, read(TASK).replace("2026-12-01 · First", "2026-12-01 - First").replace("2026-12-02 · Second", "2026-12-02:   Second"));
  compile();
  assert.equal(read(DECISIONS), before);
  assert.match(before, /## D1 · 2026-12-01 · First\n[^]*## D2 · 2026-12-02 · Second\n/);
});

test("two headings that differ only by delimiter are one decision, refused as a duplicate", () => {
  const { dir, write } = repo();
  const compiler = () => spawnSync("node", ["scripts/compile-record.mjs"], { cwd: dir, encoding: "utf8" });
  write(TASK, taskWith(decision("2026-12-01", "Same"), decision("2026-12-01", "x").replace("· x", "- Same")));
  assert.equal(compiler().status, 3);
  assert.ok(compiler().stderr.includes(`two decisions are both "2026-12-01 · Same" (${TASK}, ${TASK})`), compiler().stderr);
  write(TASK, taskWith(decision("2026-12-01", "Same")));
  write("tasks/2-u.md", taskWith(decision("2026-12-01", "x").replace("· x", "- Same")));
  assert.ok(compiler().stderr.includes(`two decisions are both "2026-12-01 · Same" (${TASK}, tasks/2-u.md)`), compiler().stderr);
  write("tasks/2-u.md", taskWith(decision("2026-12-01", "x").replace("· x", "- Other")));
  assert.equal(compiler().status, 0);
});

test("a decision heading with a malformed date, an unlisted delimiter or no title is refused", () => {
  const { dir, write } = repo();
  const refused = [
    "### 2026-12-1 · Short day", "### 01-12-2026 · Day first", "### 2026-12-01-No space", "### A heading that is no decision",
    "### 2026-12-01 · Greek ano teleia", "### 2026-12-01 ‐ Unicode hyphen", "### 2026-12-01 − Minus", "### 2026-12-01 ⋅ Dot operator",
    "### 2026-12-01 / Slash", "### 2026-12-01 , Comma", "### 2026-12-01 -- Two hyphens", "### 2026-12-01 —— Two dashes",
    "### 2026-12-01 ꞏ Sinological dot", "### 2026-12-01 ー Prolonged mark", "### 2026-12-01 ː Triangular colon", "### 2026-12-01 Émile after whitespace alone",
    "### 2026-12-01 ·No space after", "### 2026-12-01 --check after whitespace alone",
    "### 2026-12-01", "### 2026-12-01 ", "### 2026-12-01 ·", "### 2026-12-01 · ", "### 2026-12-01 -", "### 2026-12-01 :  ",
  ];
  for (const heading of refused) {
    write(TASK, taskWith(heading + "\n"));
    const result = spawnSync("node", ["scripts/compile-record.mjs"], { cwd: dir, encoding: "utf8" });
    assert.equal(result.status, 3, heading);
    assert.ok(result.stderr.includes(`got "${heading}"`), result.stderr);
  }
});

test("a decision that supersedes another takes that one's lines out of the plan", () => {
  const { write, compile, read } = repo();
  write(TASK, taskWith(decision("2026-11-01", "No tablets", "Not in scope: tablets\n")));
  compile();
  assert.match(read(PLAN), /- tablets \(D1\)/);
  write("tasks/2-u.md", taskWith(decision("2026-11-11", "Tablets after all", "Supersedes: D1\n")));
  compile();
  assert.doesNotMatch(read(PLAN), /tablets \(D1\)/);
  assert.match(read(DECISIONS), /## D1 · 2026-11-01 · No tablets/);   // the old entry stays
});

test("adapted: a pull request that writes its decision in its task file passes", () => {
  const { dir, git, write, commit } = repo();
  git("checkout -q -b feature");
  write(SOURCE, "changed\n");
  complete(write);
  write(TASK, taskWith(decision("2026-11-11", "One file per unit")));
  commit("feature");
  const ok = run(dir, ["--pr", "main"]);
  assert.equal(ok.status, 0, ok.stderr);
});

test("adapted: a pull request that touches the compiled record is refused, by hand or by compiler", () => {
  const { dir, git, write, commit, compile, read } = repo();
  git("checkout -q -b by-hand");
  write(SOURCE, "changed\n");
  complete(write);
  write(DECISIONS, read(DECISIONS) + "\n## D1 · 2026-11-11 · appended by hand\n");
  commit("by-hand");
  assert.match(run(dir, ["--pr", "main"]).stderr, /compiled record edited in this scene: docs\/DECISIONS\.md/);
  git("checkout -q main");
  git("checkout -q -b by-compiler");
  write(SOURCE, "changed\n");
  complete(write);
  compile();
  commit("by-compiler");
  const result = run(dir, ["--pr", "main"]);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /compiled record edited in this scene: docs\/PLAN\.md/);
});

test("what the target did after the branch forked is not the pull request's doing", () => {
  const { dir, git, write, commit, compile } = repo();
  git("checkout -q -b feature");
  write(SOURCE, "changed\n");
  complete(write);
  commit("feature");
  git("checkout -q main");
  write("tasks/2-u.md", taskWith(decision("2026-11-19", "Decided on the target")));
  compile();   // the merge man recompiled the record on the target; the branch is now behind
  commit("main");
  git("checkout -q feature");
  const ok = run(dir, ["--pr", "main"]);
  assert.equal(ok.status, 0, ok.stderr);
  // A caller that still passes the fork point itself gets the same answer.
  assert.equal(run(dir, ["--pr", git("merge-base main HEAD").trim()]).status, 0);
  // And the branch's own edit to the compiled record is still refused.
  write(DECISIONS, "by hand\n");
  commit("by-hand");
  const own = run(dir, ["--pr", "main"]);
  assert.equal(own.status, 1);
  assert.match(own.stderr, /compiled record edited in this scene: docs\/DECISIONS\.md/);
});

test("a pull request with no history in common with its target stops with an error", () => {
  const { dir, git, write, commit } = repo();
  git("checkout -q --orphan elsewhere");
  write(SOURCE, "changed\n");
  commit("elsewhere");
  const result = run(dir, ["--pr", "main"]);
  assert.equal(result.status, 2);
  assert.match(result.stderr, /no merge base between main and HEAD/);
});

test("the compiled record does not count as the doc change", () => {
  const { dir, git, write, commit, compile } = repo();
  write(SOURCE, "changed\n");
  write(TEST, "test\n");
  write(TASK, taskWith(decision("2026-11-11", "One file per unit")));
  compile();
  git("add -A");
  const result = run(dir, ["--staged"], { scene: "commit" });
  assert.equal(result.status, 2);
  assert.match(result.stderr, /no doc change/);
});

test("the compile after a merge: only the compiled files, equal to the compiler's output", () => {
  const { dir, git, write, commit, compile, read } = repo();
  git("checkout -q -b feature");
  write(SOURCE, "changed\n");
  complete(write);
  write(TASK, taskWith(decision("2026-11-11", "One file per unit")));
  commit("feature");
  git("checkout -q main");
  git("merge -q --no-ff -m merge feature");
  git("checkout -q -b record");
  compile();
  commit("compile");
  const ok = run(dir, ["--pr", "main"]);
  assert.equal(ok.status, 0, ok.stderr);
  write(DECISIONS, read(DECISIONS).replace("because", "because I say so"));
  commit("tamper");
  assert.match(run(dir, ["--pr", "main"]).stderr, /compiled record is out of date/);
  compile();
  write(PLAN, "# Plan\n\nA milestone added by hand above the line.\n" + read(PLAN).slice(read(PLAN).indexOf("\n<!-- Compiled")));
  commit("head");
  assert.match(run(dir, ["--pr", "main"]).stderr, /hand-written head of docs\/PLAN\.md was edited/);
});

test("removing or retitling a compiled decision is refused in every staging", () => {
  const { dir, git, write, commit, compile } = repo();
  write(SOURCE, "changed\n");
  complete(write);
  write(TASK, taskWith(decision("2026-11-11", "One file per unit")));
  compile();
  commit("compiled");
  git("checkout -q -b feature");
  write(TASK, taskWith(decision("2026-11-11", "One file per unit, on second thought")));
  commit("retitle");
  const result = run(dir, ["--pr", "main"]);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /D1 .* is compiled .* never removed or retitled/);
  git("add -A");
  assert.equal(run(dir, ["--branch"], { scene: "commit" }).status, 0);   // nothing uncommitted
  write(TASK, taskWith(decision("2026-11-11", "Retitled again")));
  assert.equal(run(dir, ["--branch"], { scene: "commit" }).status, 2);
});

test("strict: a commit whose compiled record is out of date is refused; compiled and staged, it passes", () => {
  const { dir, git, write, compile } = repo();
  write(SOURCE, "changed\n");
  complete(write);
  write(TASK, taskWith(decision("2026-11-11", "One file per unit")));
  git("add -A");
  const stale = run(dir, ["--staged"], { scene: "commit" });
  assert.equal(stale.status, 2);
  assert.match(stale.stderr, /compiled record is out of date/);
  compile();
  assert.match(run(dir, ["--staged"], { scene: "commit" }).stderr, /compiled record not staged/);
  git("add -A");
  assert.equal(run(dir, ["--staged"], { scene: "commit" }).status, 0);
});

test("a file that is not compiled yet at the base is an ordinary file", () => {
  const { dir, git, write, commit } = repo();
  git("checkout -q -b old");
  write(DECISIONS, "# Decisions\n\n## D1 · 2026-01-01 · by hand\n");   // main as it was before this version
  write(PLAN, "# Plan\n\n| 01 | by hand |\n");
  commit("old");
  git("checkout -q -b upgrade");
  write(DECISIONS, "# Decisions\n\n## D1 · 2026-01-01 · by hand\n\ntidied during the upgrade\n");
  write(SOURCE, "changed\n");
  complete(write);
  commit("upgrade");
  const result = run(dir, ["--pr", "old"]);
  assert.equal(result.status, 0, result.stderr);
});

// ---- review rounds (both stagings) ----

const review = (...items) => `# t\n\n## What was done\n\ndone\n\nReviewed by: a reader\n\n## Review · 2026-11-11\n\n${items.join("\n")}`;
const item = (boxes, { found = "**Found** — created rows stay in the preview after a partial import.\n\n", notAsked = "**Not asked** — no schema change.\n" } = {}) =>
  `### Rows after a partial import\n\n${found}**Done when**\n\n${boxes.join("\n")}\n\n${notAsked}`;

test("a review item names every case as case → outcome, and what was not asked", () => {
  const { dir, git, write, commit } = repo();
  git("checkout -q -b feature");
  write(SOURCE, "changed\n");
  complete(write);
  write(TASK, review(item(["- [x] keep only the failed rows importable"])));
  commit("review");
  assert.match(run(dir, ["--pr", "main"]).stderr, /"keep only the failed rows importable" is not "case → outcome"/);
  write(TASK, review(item(["- [x] rows created → removed"], { notAsked: "" })));
  commit("no-not-asked");
  assert.match(run(dir, ["--pr", "main"]).stderr, /needs \*\*Found\*\*, \*\*Done when\*\* with a box per case, and \*\*Not asked\*\*/);
});

test("a pull request with an open review item does not merge; a commit on the way is not held to it", () => {
  const { dir, git, write, commit } = repo();
  git("checkout -q -b feature");
  write(SOURCE, "changed\n");
  complete(write);
  const boxes = (tick) => [`- [x] rows created → removed`, `- [${tick}] rows never sent → stay, with their error, not importable`, `- [x] the user edits the default → it is no longer refreshed`];
  write(TASK, review(item(boxes(" "))));
  git("add -A");
  assert.equal(run(dir, ["--staged"]).stderr, "");
  commit("review");
  const open = run(dir, ["--pr", "main"]);
  assert.equal(open.status, 1);
  assert.match(open.stderr, /review item "Rows after a partial import" in tasks\/1-t\.md is still open/);
  write(TASK, review(item(boxes("x"))));
  commit("closed");
  const ok = run(dir, ["--pr", "main"]);
  assert.equal(ok.status, 0, ok.stderr);
});

test("a review round from before this rule is left alone", () => {
  const { dir, git, write, commit } = repo();
  write(TASK, "# t\n\n## Review\n\n### Barrages\n\n- [ ] keep only the failed rows importable\n");
  commit("old");
  git("checkout -q -b feature");
  write(SOURCE, "changed\n");
  write(TEST, "test\n");
  write(DOC, "documented\n");
  write(TASK, "# t\n\n## Review\n\n### Barrages\n\n- [ ] keep only the failed rows importable\n\n## What was done\n\ndone\n\nReviewed by: a reader\n");
  commit("new");
  const ok = run(dir, ["--pr", "main"]);
  assert.equal(ok.status, 0, ok.stderr);
});

// ---- the scripts as files: configuration and manifest ----

const sha256 = text => createHash("sha256").update(text.replace(/\r\n/g, "\n")).digest("hex");
const PLANTED = {
  ".claude/hooks/check-unit.mjs": hook,
  "scripts/compile-changelog.mjs": compiler,
  "scripts/compile-record.mjs": recordCompiler,
};
// A repository planted the way the runbook plants: the files copied, the manifest beside them.
function planted() {
  const r = repo();
  const files = Object.fromEntries(Object.keys(PLANTED).map(f => [f, sha256(r.read(f))]));
  r.write(MANIFEST, JSON.stringify({ version: "test", files }, null, 2) + "\n");
  r.commit("manifest");
  return r;
}

test("the roles are read from the configuration file", () => {
  const { dir, git, write, read } = repo();
  write(CONFIG, JSON.stringify({ ...FIXTURE, rules: { ...FIXTURE.rules, source: "^lib/" } }));
  git("add -A"); git("commit -q -m lib-is-source");
  write("src/y.ts", "not source here\n");
  git("add -A");
  assert.equal(run(dir, ["--staged"], { scene: "commit" }).status, 0);
  write("lib/y.ts", "source here\n");
  git("add -A");
  const result = run(dir, ["--staged"], { scene: "commit" });
  assert.equal(result.status, 2);
  assert.match(result.stderr, /no test change/);
  assert.ok(read(CONFIG).includes("^lib/"));
});

test("without its configuration the gate stops and names the file", () => {
  const { dir, git } = repo();
  git(`rm -q ${CONFIG}`);
  const result = run(dir, ["--staged"], { scene: "commit" });
  assert.equal(result.status, 2);
  assert.match(result.stderr, /\.claude\/hooks\/unities\.json is missing/);
});

test("a planted script edited in place is refused, naming the file, in every mode", () => {
  const { dir, git, write, read, commit } = planted();
  git("checkout -q -b feature");
  write("scripts/compile-record.mjs", read("scripts/compile-record.mjs") + "// a local fix\n");
  const edited = /planted file edited: scripts\/compile-record\.mjs/;
  const branch = run(dir, ["--branch"], { scene: "commit" });   // strict Stop: the work tree
  assert.equal(branch.status, 2);
  assert.match(branch.stderr, edited);
  git("add -A");
  const staged = run(dir, ["--staged"], { scene: "commit" });
  assert.equal(staged.status, 2);
  assert.match(staged.stderr, edited);
  commit("local-fix");
  const pr = run(dir, ["--pr", "main"]);
  assert.equal(pr.status, 1);
  assert.match(pr.stderr, /planted file edited: scripts\/compile-record\.mjs/);
});

test("a planted copy equal to the plugin's passes; deleting one is refused", () => {
  const { dir, git, write, read, compile } = planted();
  // The same bytes copied again, as an upgrade to an unchanged file does.
  write(".claude/hooks/check-unit.mjs", readFileSync(hook, "utf8"));
  write(TASK, "# t\n\n## Context\n\nopened\n");
  compile();
  git("add -A");
  const same = run(dir, ["--staged"], { scene: "commit" });
  assert.equal(same.status, 0, same.stderr);
  git("reset -q --hard");
  git("rm -q scripts/compile-changelog.mjs");
  const gone = run(dir, ["--staged"], { scene: "commit" });
  assert.equal(gone.status, 2);
  assert.match(gone.stderr, /planted file missing: scripts\/compile-changelog\.mjs/);
  assert.ok(read(MANIFEST).includes("compile-changelog"));
});

test("an upgrade copies a script and the manifest together, and passes", () => {
  const { dir, git, write, read } = planted();
  const next = read("scripts/compile-record.mjs") + "// the plugin's next version\n";
  const manifest = JSON.parse(read(MANIFEST));
  manifest.files["scripts/compile-record.mjs"] = sha256(next);
  write("scripts/compile-record.mjs", next);
  write(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
  git("add -A");
  assert.equal(run(dir, ["--staged"], { scene: "commit" }).status, 0);
});

// An upgrade is told by the planted manifest's version (tasks/an-upgrade-may-rewrite-the-head.md).
const upgradeManifest = r => {
  const manifest = JSON.parse(r.read(MANIFEST));
  manifest.version = "next";
  r.write(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
};
const STALE = "An introduction the next version makes wrong.";
const OLD = "## D1 · 2026-01-01 · Decided before adoption\n\nKept as it was.\n";
// A planted repository whose DECISIONS.md head holds an introduction and a decision from before adoption.
function withOldHead() {
  const r = planted();
  const text = r.read(DECISIONS);
  r.write(DECISIONS, `# Decisions\n\n${STALE}\n\n${OLD}\n${text.slice(text.indexOf("<!-- Compiled"))}`);
  r.compile();
  r.commit("old-head");
  return r;
}
const rewriteIntro = r => r.write(DECISIONS, r.read(DECISIONS).replace(STALE, "An introduction for the next version."));

test("strict: an upgrade may rewrite a compiled file's head above its old decisions; no other scene may", () => {
  const r = withOldHead();
  rewriteIntro(r);
  r.git("add -A");
  const plain = run(r.dir, ["--staged"], { scene: "commit" });
  assert.equal(plain.status, 2);
  assert.match(plain.stderr, /the hand-written head of docs\/DECISIONS\.md was edited/);
  upgradeManifest(r);
  r.git("add -A");
  const upgrade = run(r.dir, ["--staged"], { scene: "commit" });
  assert.equal(upgrade.status, 0, upgrade.stderr);
  // The decision recorded before adoption stays closed, upgrade or not.
  r.write(DECISIONS, r.read(DECISIONS).replace("Kept as it was.", "Rewritten."));
  r.git("add -A");
  const old = run(r.dir, ["--staged"], { scene: "commit" });
  assert.equal(old.status, 2);
  assert.match(old.stderr, /the decisions in the hand-written head of docs\/DECISIONS\.md, recorded before adoption, were edited/);
});

test("an upgrade keeps old decisions closed from their first D<n> · line or heading, and only them", () => {
  const variants = [
    ["## D1 — Decided before adoption\n\nKept as it was.\n", "refused"],
    ["### 2026-01-01 · Decided before adoption\n\nKept as it was.\n", "refused"],
  ];
  for (const [entry] of variants) {
    const r = planted();
    const text = r.read(DECISIONS);
    r.write(DECISIONS, `# Decisions\n\n${STALE}\n\n${entry}\n${text.slice(text.indexOf("<!-- Compiled"))}`);
    r.compile();
    r.commit("old-head");
    upgradeManifest(r);
    r.write(DECISIONS, r.read(DECISIONS).replace("Kept as it was.", "Rewritten."));
    r.git("add -A");
    assert.equal(run(r.dir, ["--staged"], { scene: "commit" }).status, 2, entry);
  }
  // A blank line added between the introduction and the first decision is the introduction's.
  let r = withOldHead();
  upgradeManifest(r);
  r.write(DECISIONS, r.read(DECISIONS).replace(`${STALE}\n\n`, `${STALE}\n\n\n`));
  r.git("add -A");
  const blank = run(r.dir, ["--staged"], { scene: "commit" });
  assert.equal(blank.status, 0, blank.stderr);
  // A head with no decisions is the upgrade's throughout; so is a PLAN.md head, headings and all.
  r = planted();
  const plan = r.read(PLAN);
  r.write(PLAN, `# Plan\n\n## Phases\n\n${STALE}\n\n${plan.slice(plan.indexOf("<!-- Compiled"))}`);
  r.compile();
  r.commit("plan-head");
  upgradeManifest(r);
  r.write(PLAN, r.read(PLAN).replace(STALE, "Phases for the next version."));
  r.git("add -A");
  const planUp = run(r.dir, ["--staged"], { scene: "commit" });
  assert.equal(planUp.status, 0, planUp.stderr);
});

test("adapted: an upgrade's pull request may rewrite the head and nothing below the marker", () => {
  const r = withOldHead();
  r.git("checkout -q -b upgrade");
  rewriteIntro(r);
  upgradeManifest(r);
  r.commit("upgrade");
  const up = run(r.dir, ["--pr", "main"]);
  assert.equal(up.status, 0, up.stderr);
  // Without the version, the same head edit is refused: a pull request of the compiled files
  // alone is the compile, held to the head as strict is.
  r.git("checkout -q main");
  r.git("checkout -q -b plain");
  rewriteIntro(r);
  r.commit("plain");
  assert.match(run(r.dir, ["--pr", "main"]).stderr, /the hand-written head of docs\/DECISIONS\.md was edited/);
  // With anything else beside it, it is a compiled file edited in the scene.
  r.write(DOC, "documented\n");
  r.commit("plain-and-doc");
  assert.match(run(r.dir, ["--pr", "main"]).stderr, /compiled record edited in this scene: docs\/DECISIONS\.md/);
  // An upgrade that also changes what the compiler wrote is refused the same way.
  r.git("checkout -q main");
  r.git("checkout -q -b below");
  rewriteIntro(r);
  upgradeManifest(r);
  r.write(DECISIONS, r.read(DECISIONS) + "\nWritten by hand below the marker.\n");
  r.commit("below");
  assert.match(run(r.dir, ["--pr", "main"]).stderr, /compiled record edited in this scene: docs\/DECISIONS\.md/);
});

test("a checkout that writes CRLF has not edited a planted script", () => {
  const { dir, git, write, read } = planted();
  write("scripts/compile-record.mjs", read("scripts/compile-record.mjs").replace(/\n/g, "\r\n"));
  assert.equal(run(dir, ["--branch"], { scene: "commit" }).status, 0);
});

test("the plugin's manifest holds the hash of every file it ships", { skip: !existsSync(join(here, "manifest.json")) && "not the plugin: this copy is planted" }, () => {
  const manifest = JSON.parse(readFileSync(join(here, "manifest.json"), "utf8"));
  const shipped = [".claude/hooks/check-unit.mjs", ".claude/hooks/check-unit.test.mjs", "scripts/compile-changelog.mjs", "scripts/compile-record.mjs"];
  assert.deepEqual(Object.keys(manifest.files).sort(), shipped.sort());
  for (const [file, hash] of Object.entries(manifest.files)) {
    const master = join(here, file.split("/").pop());
    assert.equal(hash, sha256(readFileSync(master, "utf8")), `${file}: run node ${join(here, "make-manifest.mjs")}`);
  }
});

test("deleting the planted manifest is refused, and the scripts are still judged against it", () => {
  const { dir, git, write, read, commit } = planted();
  git("checkout -q -b feature");
  git(`rm -q ${MANIFEST}`);
  const deleted = /planted manifest deleted: \.claude\/hooks\/unities\.manifest\.json/;
  const branch = run(dir, ["--branch"], { scene: "commit" });
  assert.equal(branch.status, 2);
  assert.match(branch.stderr, deleted);
  write("scripts/compile-record.mjs", read("scripts/compile-record.mjs") + "// a local fix\n");
  git("add -A");
  const staged = run(dir, ["--staged"], { scene: "commit" });
  assert.equal(staged.status, 2);
  assert.match(staged.stderr, deleted);
  assert.match(staged.stderr, /planted file edited: scripts\/compile-record\.mjs/);
  commit("no-manifest");
  const pr = run(dir, ["--pr", "main"]);
  assert.equal(pr.status, 1);
  assert.match(pr.stderr, deleted);
});

test("a scene that touches no planted file is not judged by the manifest; a clean tree passes", () => {
  const { dir, git, write, compile } = planted();
  assert.equal(run(dir, ["--branch"], { scene: "commit" }).status, 0);
  write(SOURCE, "changed\n");
  git("add -A");
  const result = run(dir, ["--staged"], { scene: "commit" });
  assert.equal(result.status, 2);
  assert.doesNotMatch(result.stderr, /planted/);
  complete(write);
  compile();
  git("add -A");
  assert.equal(run(dir, ["--staged"], { scene: "commit" }).status, 0);
});

test("without its configuration: other commands pass, a commit is refused, a Stop lets go on its second pass", () => {
  const { dir, git } = repo();
  git(`rm -q ${CONFIG}`);
  const pre = (command) => JSON.stringify({ hook_event_name: "PreToolUse", cwd: dir, tool_input: { command } });
  const stop = (active) => JSON.stringify({ hook_event_name: "Stop", cwd: dir, stop_hook_active: active });
  assert.equal(run(dir, ["--staged"], { scene: "commit", stdin: pre("ls") }).status, 0);
  const commit = run(dir, ["--staged"], { scene: "commit", stdin: pre("git commit -m x") });
  assert.equal(commit.status, 2);
  assert.match(commit.stderr, /unities\.json is missing/);
  const first = run(dir, ["--branch"], { scene: "commit", stdin: stop(false) });
  assert.equal(first.status, 2);
  assert.match(first.stderr, /unities\.json is missing/);
  const second = run(dir, ["--branch"], { scene: "commit", stdin: stop(true) });
  assert.equal(second.status, 0);
  assert.match(JSON.parse(second.stdout).systemMessage, /unities\.json is missing/);
  assert.equal(run(dir, ["--pr", "main"]).status, 2);
});

test("in the plugin's own repository a changed master must arrive in its planted copy", () => {
  const { dir, git, write, read, compile } = planted();
  const PLUGIN = "plugin/files";
  // The masters beside the copies, and the configuration that says where they are.
  for (const [file] of Object.entries(PLANTED)) write(`${PLUGIN}/${file.split("/").pop()}`, read(file));
  write(`${PLUGIN}/manifest.json`, read(MANIFEST));
  write(CONFIG, JSON.stringify({ ...FIXTURE, plugin: PLUGIN }));
  git("add -A"); git("commit -q -m masters");
  const next = read(`${PLUGIN}/compile-record.mjs`) + "// the next version\n";
  const manifest = JSON.parse(read(MANIFEST));
  manifest.files["scripts/compile-record.mjs"] = sha256(next);
  write(`${PLUGIN}/compile-record.mjs`, next);
  write(`${PLUGIN}/manifest.json`, JSON.stringify(manifest, null, 2) + "\n");
  git("add -A");
  const stale = run(dir, ["--staged"], { scene: "commit" });
  assert.equal(stale.status, 2);
  assert.match(stale.stderr, /planted copy out of date: scripts\/compile-record\.mjs/);
  assert.match(stale.stderr, /planted copy out of date: \.claude\/hooks\/unities\.manifest\.json/);
  write("scripts/compile-record.mjs", next);
  write(MANIFEST, read(`${PLUGIN}/manifest.json`));
  compile();
  git("add -A");
  const copied = run(dir, ["--staged"], { scene: "commit" });
  assert.equal(copied.status, 0, copied.stderr);
  git("commit -q -m copied");
  write(DOC, "a doc change only\n");
  git("add -A");
  assert.equal(run(dir, ["--staged"], { scene: "commit" }).status, 0);
});

test("in the plugin's repository a broken master manifest is refused by name, and a Stop lets go", () => {
  const { dir, git, write, read } = planted();
  write("plugin/files/manifest.json", read(MANIFEST));
  write(CONFIG, JSON.stringify({ ...FIXTURE, plugin: "plugin/files" }));
  git("add -A"); git("commit -q -m masters");
  write("plugin/files/manifest.json", "{");
  git("add -A");
  const staged = run(dir, ["--staged"], { scene: "commit" });
  assert.equal(staged.status, 2);
  assert.match(staged.stderr, /plugin\/files\/manifest\.json is not valid JSON/);
  const stop = run(dir, ["--branch"], { scene: "commit", stdin: JSON.stringify({ hook_event_name: "Stop", cwd: dir, stop_hook_active: true }) });
  assert.equal(stop.status, 0);
  assert.match(JSON.parse(stop.stdout).systemMessage, /manifest\.json is not valid JSON/);
});

test("required may hold a list per role: a procedure needs its doc and task, not a test", () => {
  const { dir, git, write, compile } = repo();
  write(CONFIG, JSON.stringify({
    ...FIXTURE,
    rules: { ...FIXTURE.rules, procedure: "^procedure/" },
    required: { source: ["test", "doc", "task"], procedure: ["doc", "task"] },
  }));
  git("add -A"); git("commit -q -m procedure-role");
  write("procedure/RUNBOOK.md", "a step\n");
  git("add -A");
  const alone = run(dir, ["--staged"], { scene: "commit" });
  assert.equal(alone.status, 2);
  assert.match(alone.stderr, /no doc change; no task change/);
  assert.doesNotMatch(alone.stderr, /no test change/);
  write(DOC, "documented\n");
  write(TASK, "# t\n\n## What was done\n\ndone\n\nReviewed by: a reader\n");
  compile();
  git("add -A");
  const recorded = run(dir, ["--staged"], { scene: "commit" });
  assert.equal(recorded.status, 0, recorded.stderr);
  write(SOURCE, "changed too\n");
  git("add -A");
  const source = run(dir, ["--staged"], { scene: "commit" });
  assert.equal(source.status, 2);
  assert.match(source.stderr, /no test change/);
});

test("required naming a role that rules does not have stops the gate", () => {
  const { dir, git, write } = repo();
  write(CONFIG, JSON.stringify({ ...FIXTURE, required: { source: ["test"], procedure: ["doc"] } }));
  git("add -A");
  const result = run(dir, ["--staged"], { scene: "commit" });
  assert.equal(result.status, 2);
  assert.match(result.stderr, /required names "procedure"/);
});

test("a required that is not a list or a map, misses source, or names no own role stops the gate", () => {
  const { dir, git, write } = repo();
  const stop = JSON.stringify({ hook_event_name: "Stop", cwd: dir, stop_hook_active: true });
  const cases = [
    [null, /required must be a list of roles, or a map/],
    [5, /required must be a list of roles, or a map/],
    ["test", /required must be a list of roles, or a map/],
    [{ procedure: ["doc"] }, /required has no "source"/],
    [{}, /required has no "source"/],
    [[], /required has no "source", or an empty one/],
    [{ source: [] }, /required has no "source", or an empty one/],
    [{ source: "test" }, /required\.source must be a list of roles/],
    [{ source: ["test"], toString: ["doc"] }, /required names "toString"/],
    [["test", "constructor"], /required names "constructor"/],
  ];
  for (const [required, message] of cases) {
    write(CONFIG, JSON.stringify({ ...FIXTURE, required }));
    write(SOURCE, `changed ${JSON.stringify(required)}\n`);
    git("add -A");
    const result = run(dir, ["--staged"], { scene: "commit" });
    assert.equal(result.status, 2, JSON.stringify(required));
    assert.match(result.stderr, message);
    assert.match(result.stderr, /\.claude\/hooks\/unities\.json/);
    const second = run(dir, ["--branch"], { scene: "commit", stdin: stop });
    assert.equal(second.status, 0);
    assert.match(JSON.parse(second.stdout).systemMessage, message);
  }
  write(CONFIG, JSON.stringify({ ...FIXTURE, rules: { ...FIXTURE.rules, extra: 7 } }));
  git("add -A");
  assert.match(run(dir, ["--staged"], { scene: "commit" }).stderr, /rules\.extra must be a regular expression/);
  assert.match(JSON.parse(run(dir, ["--branch"], { scene: "commit", stdin: stop }).stdout).systemMessage, /rules\.extra must be a regular expression/);
});

// ---- which sections a scene added ----

const RECORD_OLD = "# t\n\n## What was done\n\nan old record, read before the gate asked\n";

test("a second record is judged alone; the first, with the same heading, is not the scene's", () => {
  const { dir, git, write, commit, read } = repo();
  write(TASK, RECORD_OLD);
  commit("old-record");
  git("checkout -q -b feature");
  write(SOURCE, "changed\n");
  write(TEST, "test\n");
  write(DOC, "documented\n");
  write(TASK, read(TASK) + "\n## What was done\n\nthe new record\n\nReviewed by: a reader\n");
  commit("new-record");
  const pr = run(dir, ["--pr", "main"]);
  assert.equal(pr.status, 0, pr.stderr);
});

test("a second review round with the same heading is judged alone", () => {
  const { dir, git, write, commit, read } = repo();
  // A round from before the rule: an item without its three parts, left alone.
  write(TASK, "# t\n\n## Review · 2026-11-11\n\n### Old\n\nfix it\n");
  commit("old-review");
  git("checkout -q -b feature");
  write(TASK, read(TASK) + "\n## Review · 2026-11-11\n\n### New\n\n**Found** — here\n\n**Done when**\n\n- [x] a case → an outcome\n\n**Not asked** — more\n");
  commit("new-review");
  const pr = run(dir, ["--pr", "main"]);
  assert.equal(pr.status, 0, pr.stderr);
});

test("a record the scene adds without a reader is still refused in every mode, after an older one", () => {
  const { dir, git, write, commit, read, compile } = repo();
  write(TASK, RECORD_OLD + "\nReviewed by: a reader\n");
  compile();
  commit("old-record");
  const scene = () => {
    write(TASK, read(TASK) + "\n## What was done\n\nthe new record, unread\n");
    compile();
  };
  const unread = /record in tasks\/1-t\.md has no "Reviewed by:" line/;
  scene();
  const branch = run(dir, ["--branch"], { scene: "commit" });
  assert.equal(branch.status, 2);
  assert.match(branch.stderr, unread);
  git("add -A");
  const staged = run(dir, ["--staged"], { scene: "commit" });
  assert.equal(staged.status, 2);
  assert.match(staged.stderr, unread);
  git("checkout -q -b feature");
  commit("unread");
  const pr = run(dir, ["--pr", "main"]);
  assert.equal(pr.status, 1);
  assert.match(pr.stderr, unread);
});


const RECORD_READ = "## What was done\n\nan older record\n\nReviewed by: a reader\n";
const RECORD_NEW_UNREAD = "## What was done\n\na new record, unread\n";
const RECORD_NEW_READ = "## What was done\n\na new record\n\nReviewed by: another reader\n";
// A plain substring, not a RegExp built from the file name: scanners flag a constructed RegExp as ReDoS.
const unreadIn = file => `record in ${file} has no "Reviewed by:" line`;
// Every mode, on a scene the caller has written but not committed: strict --branch, adapted
// --branch, strict --staged, and --pr once committed on a branch.
function everyMode(r) {
  const { dir, git, compile, commit } = r;
  compile();
  const out = {
    branch: run(dir, ["--branch"], { scene: "commit" }),
    adapted: run(dir, ["--branch"], { scene: "pr" }),
  };
  git("add -A");
  out.staged = run(dir, ["--staged"], { scene: "commit" });
  commit("scene");
  out.pr = run(dir, ["--pr", "main"]);
  return out;
}
function onBranch(baseTask, file = TASK) {
  const r = repo();
  r.write(file, baseTask);
  r.compile();
  r.commit("base-task");
  // Adapted --branch measures from origin/main; give it one.
  r.git("update-ref refs/remotes/origin/main HEAD");
  r.git("checkout -q -b feature");
  return r;
}

test("an unread record inserted above an older read one is refused in every mode", () => {
  const r = onBranch(`# t\n\n${RECORD_READ}`);
  r.write(TASK, `# t\n\n${RECORD_NEW_UNREAD}\n${RECORD_READ}`);
  const out = everyMode(r);
  for (const mode of ["branch", "staged"]) { assert.equal(out[mode].status, 2, mode); assert.ok(out[mode].stderr.includes(unreadIn(TASK)), out[mode].stderr); }
  assert.match(JSON.stringify(out.adapted.stdout + out.adapted.stderr), /has no \\"Reviewed by:\\" line/);
  assert.equal(out.pr.status, 1);
});

test("a read record inserted above an older pre-rule one passes in every mode", () => {
  const r = onBranch("# t\n\n## What was done\n\nan old record, before the rule\n");
  r.write(TASK, `# t\n\n${RECORD_NEW_READ}\n## What was done\n\nan old record, before the rule\n`);
  const out = everyMode(r);
  for (const mode of ["branch", "staged"]) assert.equal(out[mode].status, 0, `${mode}: ${out[mode].stderr}`);
  assert.doesNotMatch(out.adapted.stdout + out.adapted.stderr, /Reviewed by/);
  assert.equal(out.pr.status, 0, out.pr.stderr);
});

test("a review round inserted above an older one with the same heading is judged alone", () => {
  const old = "## Review · 2026-11-11\n\n### Old\n\nfix it\n";
  const fresh = "## Review · 2026-11-11\n\n### New\n\n**Found** — here\n\n**Done when**\n\n- [x] a case → an outcome\n\n**Not asked** — more\n";
  const r = onBranch(`# t\n\n${old}`);
  r.write(TASK, `# t\n\n${fresh}\n${old}`);
  const out = everyMode(r);
  for (const mode of ["branch", "staged"]) assert.equal(out[mode].status, 0, `${mode}: ${out[mode].stderr}`);
  assert.equal(out.pr.status, 0, out.pr.stderr);
});

test("an older record the scene corrects is not refused, with or without a reader line", () => {
  const pre = "# t\n\n## What was done\n\nan old record, before the rule\n";
  let r = onBranch(pre);
  r.write(TASK, "# t\n\n## What was done\n\nan old record, before the rule\nwith a line added\n");
  let out = everyMode(r);
  for (const mode of ["branch", "staged"]) assert.equal(out[mode].status, 0, `${mode}: ${out[mode].stderr}`);
  assert.equal(out.pr.status, 0, out.pr.stderr);
  r = onBranch(pre);
  r.write(TASK, "# t\n\n## What was done\n\nan old record, before the rule\n\nReviewed by: a reader, at last\n");
  out = everyMode(r);
  for (const mode of ["branch", "staged"]) assert.equal(out[mode].status, 0, `${mode}: ${out[mode].stderr}`);
  assert.equal(out.pr.status, 0, out.pr.stderr);
});

test("a renamed task file keeps its older records; only the new one is judged", () => {
  const old = "tasks/t.md";
  const pre = "# t\n\n## What was done\n\nan old record, before the rule\n";
  // Read: passes everywhere.
  let r = onBranch(pre, old);
  r.git(`mv ${old} ${TASK}`);
  r.write(TASK, `${pre}\n${RECORD_NEW_READ}`);
  let out = everyMode(r);
  for (const mode of ["branch", "staged"]) assert.equal(out[mode].status, 0, `${mode}: ${out[mode].stderr}`);
  // A rename changes the compiled plan, which an adapted pull request does not carry;
  // what matters here is that no record is charged.
  assert.doesNotMatch(out.pr.stderr, /Reviewed by/);
  // Unread: refused once, for the new record.
  r = onBranch(pre, old);
  r.git(`mv ${old} ${TASK}`);
  r.write(TASK, `${pre}\n${RECORD_NEW_UNREAD}`);
  out = everyMode(r);
  assert.equal(out.staged.status, 2);
  assert.equal(out.staged.stderr.match(/has no "Reviewed by:" line/g).length, 1);
  // Renamed in the work tree only: the old path gone, the new one untracked.
  r = onBranch(pre, old);
  r.write(TASK, `${pre}\n${RECORD_NEW_READ}`);
  execSync(`rm ${old}`, { cwd: r.dir });
  r.compile();
  assert.equal(run(r.dir, ["--branch"], { scene: "commit" }).status, 0);
});

test("line endings rewritten to CRLF do not make the older records new", () => {
  const pre = "# t\n\n## What was done\n\nan old record, before the rule\n";
  let r = onBranch(pre);
  r.write(TASK, `${pre}\n${RECORD_NEW_READ}`.replace(/\n/g, "\r\n"));
  let out = everyMode(r);
  for (const mode of ["branch", "staged"]) assert.equal(out[mode].status, 0, `${mode}: ${out[mode].stderr}`);
  assert.equal(out.pr.status, 0, out.pr.stderr);
  r = onBranch(pre);
  r.write(TASK, `${pre}\n${RECORD_NEW_UNREAD}`.replace(/\n/g, "\r\n"));
  out = everyMode(r);
  assert.equal(out.staged.status, 2);
  assert.equal(out.staged.stderr.match(/has no "Reviewed by:" line/g).length, 1);
});

test("## after a U+2028, a U+2029 or a lone CR inside a line is not a heading", () => {
  for (const sep of [" ", " ", "\r"]) {
    const r = onBranch("# t\n\n## Context\n\nopened\n");
    r.write(TASK, `# t\n\n## Context\n\nopened\n\nnote${sep}## What was done\n\nnot a record\n`);
    const out = everyMode(r);
    assert.doesNotMatch(out.staged.stderr, /Reviewed by/, JSON.stringify(sep));
  }
});

// The second reading's cases: nothing a scene deletes, and no length, stands for a new section.

const refusedEverywhere = (out, label) => {
  for (const mode of ["branch", "staged"]) { assert.equal(out[mode].status, 2, `${label} ${mode}`); }
  assert.match(out.adapted.stdout + out.adapted.stderr, /Incomplete scene/, `${label} adapted`);
  assert.equal(out.pr.status, 1, `${label} pr`);
};
const passesEverywhere = (out, label) => {
  for (const mode of ["branch", "staged"]) assert.equal(out[mode].status, 0, `${label} ${mode}: ${out[mode].stderr}`);
  // Adapted: a branch never carries the compiled plan, which a new task file changes; only
  // the record and review messages are this test's business.
  assert.doesNotMatch(out.adapted.stdout + out.adapted.stderr, /Reviewed by|review item/, `${label} adapted`);
};

test("an older record deleted does not let a new unread one through", () => {
  const r = onBranch(`# t\n\n${RECORD_READ}`);
  r.write(TASK, `# t\n\n${RECORD_NEW_UNREAD}`);
  refusedEverywhere(everyMode(r), "deleted record");
});

test("an older review round deleted does not let an incomplete new one through", () => {
  const r = onBranch("# t\n\n## Review · 2026-11-11\n\n### Old\n\nfix it\n");
  r.write(TASK, "# t\n\n## Review · 2026-11-11\n\n### New\n\nno parts\n");
  refusedEverywhere(everyMode(r), "deleted round");
});

test("another task file deleted does not let an unread record through", () => {
  const r = onBranch(`# t\n\n${RECORD_READ}`);
  r.write("tasks/2-u.md", `# u\n\n${RECORD_READ}`);
  r.compile(); r.commit("second-task");
  r.git("rm -q tasks/2-u.md");
  r.write(TASK, `# t\n\n${RECORD_READ}\n${RECORD_NEW_UNREAD}`);
  refusedEverywhere(everyMode(r), "other file deleted");
});

test("a long new record does not hide behind a short edited one", () => {
  const r = onBranch(`# t\n\n${RECORD_READ}`);
  const long = "## What was done\n\n" + "a paragraph\n\n".repeat(5) + "unread\n";
  r.write(TASK, `# t\n\n${RECORD_READ.replace("an older record", "an older record, fixed")}\n${long}`);
  refusedEverywhere(everyMode(r), "long new record");
});

test("records that only moved, by split or copy, with the original kept or not, are not the scene's", () => {
  const two = `# t\n\n## What was done\n\nfirst, before the rule\n\n## What was done\n\nsecond, before the rule\n`;
  // Split, the original kept.
  let r = onBranch(two);
  r.write(TASK, "# t\n\n## What was done\n\nfirst, before the rule\n");
  r.write("tasks/2-u.md", `# u\n\n## What was done\n\nsecond, before the rule\n\n${RECORD_NEW_READ}`);
  passesEverywhere(everyMode(r), "split kept");
  // Split, the original deleted, a new unread record in one part.
  r = onBranch(two);
  r.git(`rm -q ${TASK}`);
  r.write("tasks/1-a.md", `# a\n\n## What was done\n\nfirst, before the rule\n\n${RECORD_NEW_UNREAD}`);
  r.write("tasks/1-b.md", "# b\n\n## What was done\n\nsecond, before the rule\n");
  let out = everyMode(r);
  refusedEverywhere(out, "split deleted");
  assert.equal(out.staged.stderr.match(/has no "Reviewed by:" line/g).length, 1);
  assert.ok(out.staged.stderr.includes(unreadIn("tasks/1-a.md")), out.staged.stderr);
  // Copied, with a new record in the copy: read passes, unread is refused for it alone.
  r = onBranch(two);
  r.write("tasks/2-u.md", `${two}\n${RECORD_NEW_READ}`);
  passesEverywhere(everyMode(r), "copy read");
  r = onBranch(two);
  r.write("tasks/2-u.md", `${two}\n${RECORD_NEW_UNREAD}`);
  out = everyMode(r);
  assert.equal(out.staged.stderr.match(/has no "Reviewed by:" line/g).length, 1);
});

test("a rename staged before its deletion is still a move", () => {
  const pre = "# t\n\n## What was done\n\nan old record, before the rule\n";
  const r = onBranch(pre, "tasks/t.md");
  r.write(TASK, `${pre}\n${RECORD_NEW_READ}`);
  r.compile();
  r.git(`add ${TASK} docs`);   // the new name staged, the old one not yet removed
  assert.equal(run(r.dir, ["--staged"], { scene: "commit" }).status, 0);
});

test("a task file that is new in the scene is judged throughout", () => {
  const r = onBranch("# t\n\n## Context\n\nopened\n");
  r.write("tasks/2-u.md", `# u\n\n${RECORD_NEW_UNREAD}`);
  refusedEverywhere(everyMode(r), "new file");
});

test("corrected older records are not asked for a reader, only the new one is; after a rename too", () => {
  const two = "# t\n\n## What was done\n\nfirst, before the rule\n\n## What was done\n\nsecond, before the rule\n";
  let r = onBranch(two);
  r.write(TASK, `${two.replace("first,", "first, fixed,").replace("second,", "second, fixed,")}\n${RECORD_NEW_UNREAD}`);
  let out = everyMode(r);
  assert.equal(out.staged.status, 2);
  assert.equal(out.staged.stderr.match(/has no "Reviewed by:" line/g).length, 1);
  r = onBranch("# t\n\n## What was done\n\nan old record, before the rule\n", "tasks/t.md");
  r.git(`mv tasks/t.md ${TASK}`);
  r.write(TASK, `# t\n\n## What was done\n\nan old record, before the rule, fixed\n\n${RECORD_NEW_READ}`);
  out = everyMode(r);
  for (const mode of ["branch", "staged"]) assert.equal(out[mode].status, 0, `${mode}: ${out[mode].stderr}`);
});

// The base as several task files, then a branch, as onBranch does for one.
function onBranchWith(tasks) {
  const r = repo();
  for (const [file, text] of Object.entries(tasks)) r.write(file, text);
  r.compile();
  r.commit("base-tasks");
  r.git("update-ref refs/remotes/origin/main HEAD");
  r.git("checkout -q -b feature");
  return r;
}

test("a correction passes when its record is also in another file, is one of two alike, or has a close new record beside it", () => {
  const shared = "# t\n\n## What was done\n\nshared record, before the rule\n";
  let r = onBranchWith({ [TASK]: shared, "tasks/2-u.md": shared });
  r.write(TASK, shared.replace("before the rule", "before the rule, fixed"));
  passesEverywhere(everyMode(r), "also in another file");
  const twice = "# t\n\n## What was done\n\nthe same record, before the rule\n\n## What was done\n\nthe same record, before the rule\n";
  r = onBranchWith({ [TASK]: twice });
  r.write(TASK, twice.replace(/before the rule\n$/, "before the rule, fixed\n"));
  passesEverywhere(everyMode(r), "one of two alike");
  // A new read record in an earlier file, close to the corrected one: the correction is
  // still the correction, in every mode, whatever order the files are read in.
  const old = "# t\n\n## What was done\n\na record about the parser and its tests, before the rule\n";
  r = onBranchWith({ "tasks/5-t.md": old });
  r.write("tasks/5-t.md", old.replace("before the rule", "before the rule, fixed"));
  r.write("tasks/0-a.md", "# a\n\n## What was done\n\na record about the parser and its tests\n\nReviewed by: a reader\n");
  passesEverywhere(everyMode(r), "close new record");
  // Two records corrected, where the closest pair first would leave the second with none.
  const words = (from, to, tag) => Array.from({ length: to - from + 1 }, (_, k) => `${tag}${from + k}`).join(" ");
  const a = words(1, 10, "a"), b = `${words(1, 5, "a")} ${words(6, 10, "b")}`;
  const both = `# t\n\n## What was done\n\n${a}\n\n## What was done\n\n${b}\n`;
  r = onBranchWith({ [TASK]: both });
  // The first: a with one word changed (0.9 to a, 0.5 to b). The second: 0.8 to a, 0.4 to b.
  const first = a.replace("a10", "x10");
  const second = `${words(1, 4, "a")} ${words(6, 9, "a")} y9 y10`;
  r.write(TASK, `# t\n\n## What was done\n\n${first}\n\n## What was done\n\n${second}\n`);
  passesEverywhere(everyMode(r), "two corrections");
});

// At a merge the scene is the files the merge commit itself writes, and only their records
// are the scene's changed ones. A record the other branch corrected arrives in a file the
// merge takes unchanged, so it is not paired, and the record it corrected is still gone:
// a record the merge writes that is mostly that one is taken for its correction.
test("at a merge, a record the merge writes is paired with a record the other branch corrected", () => {
  const a = "a record about the parser and its tests, with a line on the cache and one on the log";
  const merging = (written) => {
    const r = repo();
    r.write(TASK, `# t\n\n## What was done\n\n${a}\n\nReviewed by: a reader\n`);
    r.commit("base-task");
    r.git("checkout -q -b other");
    r.write(TASK, `# t\n\n## What was done\n\n${a}, fixed\n\nReviewed by: a reader\n`);
    r.commit("corrected");
    r.git("checkout -q main");
    r.write("docs/b.md", "ours\n");
    r.commit("ours");
    r.git("merge --no-commit --no-ff other");
    r.write("tasks/2-u.md", `# u\n\n## What was done\n\n${written}\n`);
    r.git("add -A");
    return run(r.dir, ["--staged"]);
  };
  // Less like the gone record than the other branch's correction is, and still half like it.
  const alike = merging("a record about the parser and its tests, with a line on the cache");
  assert.equal(alike.status, 0);
  assert.doesNotMatch(alike.stderr, /Reviewed by/, "taken for a correction, and asked no reader");
  const unlike = merging("something else entirely, done in the merge");
  assert.match(unlike.stderr, /record in tasks\/2-u\.md has no "Reviewed by:" line/, "a new record is asked for its reader");
});

// A file outside tasks/ that rules.task matches is a task file when the scene touches it:
// its new record is the scene's, though the sections of the base and of the scene are
// gathered under tasks/ alone.
test("a new record in a touched file outside tasks/ that rules.task matches is asked for its reader", () => {
  const config = { ...FIXTURE, rules: { ...FIXTURE.rules, task: "^(tasks|notes)/(?!README\\.md$)[^/_][^/]*\\.md$" } };
  const { dir, git, write, commit } = repo({ config });
  git("checkout -q -b feature");
  write("notes/1-n.md", "# n\n\n## What was done\n\ndone, and read by nobody\n");
  commit("note");
  const result = run(dir, ["--pr", "main"]);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /record in notes\/1-n\.md has no "Reviewed by:" line/);
});

// A correction is allowed and is not a record (runbook 4.7): with source, a box ticked or a
// line added inside a merged record does not answer "no record"; a new record still does.
test("source with a corrected merged record and no new one is refused as no record", () => {
  const merged = "## What was done\n\ndone, with a box:\n\n- [ ] a check → an outcome\n\nReviewed by: a reader\n";
  const sourced = r => { r.write(SOURCE, "changed\n"); r.write(TEST, "test\n"); r.write(DOC, "documented\n"); };
  const noRecord = /no record: a task file changed but no "## What was done" section was added/;
  for (const [label, corrected] of [
    ["box ticked", merged.replace("- [ ]", "- [x]")],
    ["line added", merged.replace("Reviewed by:", "one more line\n\nReviewed by:")],
  ]) {
    let r = onBranch(`# t\n\n${merged}`);
    sourced(r);
    r.write(TASK, `# t\n\n${corrected}`);
    let out = everyMode(r);
    for (const mode of ["branch", "staged"]) { assert.equal(out[mode].status, 2, `${label} ${mode}`); assert.match(out[mode].stderr, noRecord); }
    assert.equal(out.pr.status, 1, label);
    assert.match(out.pr.stderr, noRecord);
    // The same correction with a new, read record passes.
    r = onBranch(`# t\n\n${merged}`);
    sourced(r);
    r.write(TASK, `# t\n\n${corrected}\n${RECORD_NEW_READ}`);
    out = everyMode(r);
    for (const mode of ["branch", "staged"]) assert.equal(out[mode].status, 0, `${label} + new ${mode}: ${out[mode].stderr}`);
    // A ticked box changes the compiled plan, which an adapted pull request does not carry;
    // only the record messages are this test's business there.
    assert.doesNotMatch(out.pr.stderr, /no record|Reviewed by/, `${label} + new pr`);
    // The correction alone, with no source change, passes.
    r = onBranch(`# t\n\n${merged}`);
    r.write(TASK, `# t\n\n${corrected}`);
    passesEverywhere(everyMode(r), `${label} alone`);
  }
});

// The Reviewed by line is no part of the likeness: a short merged record replaced by an
// unlike one is a new record, however long the line they share.
test("a short record that shares only its Reviewed by line with the one it replaces is the scene's record", () => {
  for (const reader of [
    "Reviewed by: a reader that had not seen the work, given the staged diff and this file",
    "Reviewed by: a reader that had not seen the work,\ngiven the staged diff and this file;\nit found every line to hold",
  ]) {
    const scene = written => {
      const r = onBranch(`# t\n\n## What was done\n\nold work here\n\n${reader}\n`);
      r.write(SOURCE, "changed\n");
      r.write(TEST, "test\n");
      r.write(DOC, "documented\n");
      r.write(TASK, `# t\n\n## What was done\n\n${written}\n\n${reader}\n`);
      return everyMode(r);
    };
    passesEverywhere(scene("something else"), "a new record");
    refusedEverywhere(scene("old work there"), "a correction, and no record");
  }
  // A record with no words but that line, the line rewritten, is still the one it was.
  const r = onBranch("# t\n\n## What was done, nothing\n\nReviewed by: a\n");
  r.write(SOURCE, "changed\n");
  r.write(TEST, "test\n");
  r.write(DOC, "documented\n");
  r.write(TASK, "# t\n\n## What was done, nothing\n\nReviewed by: somebody else entirely\n");
  refusedEverywhere(everyMode(r), "a wordless correction, and no record");
});

test("trailing spaces or tabs, removed or added, do not make an older record the scene's", () => {
  const pre = "# t\n\n## What was done\n\nfirst line  \nsecond line, before the rule\n";
  let r = onBranch(pre);
  r.write(TASK, `${pre.replace("first line  ", "first line")}\n \n${RECORD_NEW_READ}`);
  let out = everyMode(r);
  for (const mode of ["branch", "staged"]) assert.equal(out[mode].status, 0, `${mode}: ${out[mode].stderr}`);
  assert.equal(out.pr.status, 0, out.pr.stderr);
  // A tab inside a line is a change, and a change to an older record is a correction.
  r = onBranch(pre);
  r.write(TASK, `${pre.replace("second line", "second\tline")}\n${RECORD_NEW_READ}`);
  out = everyMode(r);
  for (const mode of ["branch", "staged"]) assert.equal(out[mode].status, 0, `${mode}: ${out[mode].stderr}`);
});

// ---- a repository that keeps no plan ("plan": false in the configuration) ----

const NO_PLAN = { ...FIXTURE, plan: false };

test("with the plan switched off the compiler writes the decisions and no plan, and its check passes", () => {
  const { dir, write, compile, read } = repo({ config: NO_PLAN });
  assert.equal(existsSync(join(dir, PLAN)), false);
  write(TASK, taskWith(decision("2026-11-11", "One file per unit", "Milestone: After 03: sync proven\n")));
  compile();
  assert.match(read(DECISIONS), /## D1 · 2026-11-11 · One file per unit/);
  assert.equal(existsSync(join(dir, PLAN)), false);
  assert.equal(spawnSync("node", ["scripts/compile-record.mjs", "--check"], { cwd: dir }).status, 0);
});

test("with the plan switched off, strict: a commit is held to the decisions alone and gains no plan", () => {
  const { dir, git, write, compile } = repo({ config: NO_PLAN });
  write(SOURCE, "changed\n");
  complete(write);
  write(TASK, taskWith(decision("2026-11-11", "One file per unit")));
  git("add -A");
  assert.match(run(dir, ["--staged"], { scene: "commit" }).stderr, /compiled record is out of date/);
  compile();
  git("add -A");
  const ok = run(dir, ["--staged"], { scene: "commit" });
  assert.equal(ok.status, 0, ok.stderr);
  assert.equal(existsSync(join(dir, PLAN)), false);
});

test("with the plan switched off, adapted: the compile after a merge is the decisions alone", () => {
  const { dir, git, write, commit, compile } = repo({ config: NO_PLAN });
  git("checkout -q -b feature");
  write(SOURCE, "changed\n");
  complete(write);
  write(TASK, taskWith(decision("2026-11-11", "One file per unit")));
  commit("feature");
  assert.equal(run(dir, ["--pr", "main"]).status, 0);
  git("checkout -q main");
  git("merge -q --no-ff -m merge feature");
  git("checkout -q -b record");
  compile();
  commit("compile");
  assert.equal(git("diff --name-only main HEAD").trim(), DECISIONS);
  const ok = run(dir, ["--pr", "main"]);
  assert.equal(ok.status, 0, ok.stderr);
});

test("with the plan switched off, a docs/PLAN.md that was compiled before is an ordinary doc", () => {
  const { dir, git, write, commit, read } = repo();        // the base compiles a plan
  write(CONFIG, JSON.stringify(NO_PLAN, null, 2) + "\n");
  commit("switch");
  git("checkout -q -b feature");
  write(SOURCE, "changed\n");
  complete(write);
  write(PLAN, read(PLAN) + "\nA line written by hand.\n");
  commit("feature");
  const ok = run(dir, ["--pr", "main"]);
  assert.equal(ok.status, 0, ok.stderr);
});

test("a plan setting that is not true or false stops the gate, naming the configuration", () => {
  const { dir, git, write } = repo();
  write(CONFIG, JSON.stringify({ ...FIXTURE, plan: "no" }, null, 2) + "\n");
  write(SOURCE, "changed\n");
  git("add -A");
  const result = run(dir, ["--staged"], { scene: "commit" });
  assert.equal(result.status, 2);
  assert.match(result.stderr, /unities\.json: plan must be true or false/);
  // The compiler reads the same key and stops on the same value, and on a file that is not JSON.
  const compiler = () => spawnSync("node", ["scripts/compile-record.mjs", "--check"], { cwd: dir, encoding: "utf8" });
  assert.equal(compiler().status, 3);
  assert.match(compiler().stderr, /unities\.json: plan must be true or false/);
  write(CONFIG, "{ not json");
  assert.equal(compiler().status, 3);
  assert.match(compiler().stderr, /unities\.json: not valid JSON/);
});

test("a configuration that is not an object, or whose rules are not a map, is refused by name", () => {
  const { dir, write } = repo();
  const cases = [
    ["null", /unities\.json must hold a JSON object/],
    ["[]", /unities\.json must hold a JSON object/],
    ["5", /unities\.json must hold a JSON object/],
    [JSON.stringify({ ...FIXTURE, rules: null }), /unities\.json: rules must be a map from role to regular expression/],
    [JSON.stringify({ ...FIXTURE, rules: ["^src/"] }), /unities\.json: rules must be a map/],
    [JSON.stringify({ ...FIXTURE, rules: "^src/" }), /unities\.json: rules must be a map/],
  ];
  for (const [text, message] of cases) {
    write(CONFIG, text);
    const result = run(dir, ["--staged"], { scene: "commit" });
    assert.equal(result.status, 2, text);
    assert.match(result.stderr, message);
    assert.doesNotMatch(result.stderr, /TypeError|at readConfig/);
  }
});

test("a rule or releaseFiles that will not compile is refused by name, and a Stop lets go on its second pass", () => {
  const { dir, write } = repo();
  const stop = (active) => JSON.stringify({ hook_event_name: "Stop", cwd: dir, stop_hook_active: active });
  write(CONFIG, JSON.stringify({ ...FIXTURE, rules: { ...FIXTURE.rules, source: "(" } }));
  const first = run(dir, ["--branch"], { scene: "commit", stdin: stop(false) });
  assert.equal(first.status, 2);
  assert.match(first.stderr, /unities\.json: rules\.source is not a valid regular expression: /);
  assert.doesNotMatch(first.stderr, /SyntaxError: Invalid regular expression: \/\(\/: Unterminated group\n\s+at /);
  const second = run(dir, ["--branch"], { scene: "commit", stdin: stop(true) });
  assert.equal(second.status, 0);
  assert.match(JSON.parse(second.stdout).systemMessage, /rules\.source is not a valid regular expression/);
  // A role of the repository's own is held to the same.
  write(CONFIG, JSON.stringify({ ...FIXTURE, rules: { ...FIXTURE.rules, procedure: "[" } }));
  assert.match(run(dir, ["--pr", "main"]).stderr, /rules\.procedure is not a valid regular expression/);
  for (const [releaseFiles, message] of [
    [null, /releaseFiles must be a regular expression, as a string/],
    [3, /releaseFiles must be a regular expression, as a string/],
    ["(", /releaseFiles is not a valid regular expression/],
  ]) {
    write(CONFIG, JSON.stringify({ ...FIXTURE, releaseFiles }));
    const result = run(dir, ["--staged"], { scene: "commit" });
    assert.equal(result.status, 2);
    assert.match(result.stderr, message);
  }
});

test("a run setting that is not a non-empty string is refused by name", () => {
  const { dir, write } = repo();
  for (const value of [5, "", "  ", null, ["deno"]]) {
    write(CONFIG, JSON.stringify({ ...FIXTURE, run: value }));
    const result = run(dir, ["--staged"], { scene: "commit" });
    assert.equal(result.status, 2, JSON.stringify(value));
    assert.match(result.stderr, /unities\.json: run must be the command that replaces "node", as a non-empty string/);
  }
});

test("the compilers stop on a configuration that is not an object, naming it", () => {
  const { dir, write } = repo();
  const record = () => spawnSync("node", ["scripts/compile-record.mjs", "--check"], { cwd: dir, encoding: "utf8" });
  const changelog = () => spawnSync("node", ["scripts/compile-changelog.mjs", "--dry-run"], { cwd: dir, encoding: "utf8" });
  for (const text of ["null", "[]", "7"]) {
    write(CONFIG, text);
    assert.equal(record().status, 3, text);
    assert.match(record().stderr, /unities\.json: must hold a JSON object/);
    assert.equal(changelog().status, 1, text);
    assert.match(changelog().stderr, /unities\.json: must hold a JSON object/);
  }
  write(CONFIG, "{ not json");
  assert.equal(changelog().status, 1);
  assert.match(changelog().stderr, /unities\.json: not valid JSON/);
  assert.doesNotMatch(changelog().stderr, /SyntaxError[^\n]*\n\s+at /);
  for (const recorded of [5, null, { text: "x" }]) {
    write(CONFIG, JSON.stringify({ ...FIXTURE, changelog: { recorded } }));
    assert.equal(changelog().status, 1, JSON.stringify(recorded));
    assert.match(changelog().stderr, /unities\.json: changelog\.recorded must be a string/);
  }
});

test("no planted script starts a program through a shell", () => {
  for (const file of [hook, compiler, recordCompiler]) {
    const text = readFileSync(file, "utf8");
    // child_process's exec, execSync and a shell option; a regular expression's .exec is not one.
    assert.doesNotMatch(text, /\bexecSync\b|(?<!\.)\bexec\(|shell:\s*true/, file);
  }
});

// Appendix H's Deno line for the gate. Under Deno a program the gate starts must be
// allowed by name, and the environment is read whole because a child is given all of it.
const DENO_GATE = ["run", "--allow-run=git,deno", "--allow-read", "--allow-env"];
const deno = spawnSync("deno", ["--version"], { encoding: "utf8" });
test("under Deno, with Appendix H's permissions, the gate refuses an incomplete scene and passes a complete one",
  { skip: deno.error ? "Deno is not installed here" : false }, () => {
  const { dir, git, write, compile } = repo({ config: { ...FIXTURE, run: "deno run --allow-read --allow-write=docs" } });
  const gate = args => spawnSync("deno", [...DENO_GATE, join(dir, ".claude/hooks/check-unit.mjs"), ...args],
    { cwd: dir, input: "", encoding: "utf8", env: { ...process.env, UNITIES_SCENE: "commit" } });
  write(SOURCE, "changed\n");
  git("add -A");
  const incomplete = gate(["--staged"]);
  assert.equal(incomplete.status, 2, incomplete.stderr);
  assert.match(incomplete.stderr, /Incomplete scene: no test change/);
  assert.doesNotMatch(incomplete.stderr, /NotCapable|Requires|Command failed/);
  complete(write);
  compile();
  git("add -A");
  const ok = gate(["--staged"]);
  assert.equal(ok.status, 0, ok.stderr);
  // The record compiler runs under Deno, through "run": a decision not yet compiled is refused.
  write(TASK, `${readFileSync(join(dir, TASK), "utf8")}\n## Decisions\n\n### 2026-11-24 · A choice\n\n**Decision** — this\n**Rejected** — that\n**Why** — because\n`);
  git("add -A");
  const stale = gate(["--staged"]);
  assert.equal(stale.status, 2, stale.stderr);
  assert.match(stale.stderr, /compiled record is out of date/);
  // Without "run" the compilers would be started with node, which Deno does not allow:
  // refused, naming run, not passed unchecked.
  write(CONFIG, JSON.stringify(FIXTURE));
  git("add -A");
  const unset = gate(["--staged"]);
  assert.equal(unset.status, 2, unset.stderr);
  assert.match(unset.stderr, /record compiler could not be run \(`node scripts\/compile-record\.mjs --check` was not allowed to start \(under Deno, --allow-run must name it\)\); check "run"/);
});

// The gate run by hand from a script or an agent's shell, whose stdin is a pipe held open
// and never written to. Killed after ten seconds, so a gate that waits shows as a failure.
function runWithOpenStdin(dir, args, { scene = "pr", written = "" } = {}) {
  return new Promise(resolve => {
    const child = spawn("node", [hook, ...args], { cwd: dir, env: { ...process.env, UNITIES_SCENE: scene } });
    if (written) child.stdin.write(written);
    let stdout = "", stderr = "";
    child.stdout.on("data", d => stdout += d);
    child.stderr.on("data", d => stderr += d);
    const killer = setTimeout(() => child.kill(), 10_000);
    child.on("close", (status, signal) => {
      clearTimeout(killer);
      child.stdin.destroy();
      resolve({ status, signal, stdout, stderr });
    });
  });
}

test("with stdin held open and never written, every mode answers instead of waiting", async () => {
  const { dir, git, write } = repo();
  for (const [args, scene] of [[["--branch"], "commit"], [["--staged"], "commit"], [["--branch", "main"], "pr"], [["--pr", "main"], "pr"]]) {
    const result = await runWithOpenStdin(dir, args, { scene });
    assert.equal(result.signal, null, `${args.join(" ")} (${scene}) was killed waiting on stdin`);
    assert.equal(result.status, 0, result.stderr);
    // --pr never reads stdin, so it has nothing to say about it.
    if (args[0] === "--pr") assert.doesNotMatch(result.stderr, /stdin stayed open/);
    else assert.match(result.stderr, /stdin stayed open with no hook input/);
  }
  // Part of a hook's JSON, then silence: the gate does not wait for the rest, and says so.
  const partial = await runWithOpenStdin(dir, ["--branch"], { scene: "commit", written: '{"hook_event_name":' });
  assert.equal(partial.signal, null, "partial input held open was killed waiting on stdin");
  assert.equal(partial.status, 0, partial.stderr);
  assert.match(partial.stderr, /stdin stayed open with an unfinished hook input/);
  // A whole hook input with stdin left open is read: the second Stop pass lets go, as it does with stdin closed.
  write(SOURCE, "changed\n");
  const whole = await runWithOpenStdin(dir, ["--branch"], { scene: "commit", written: JSON.stringify({ hook_event_name: "Stop", cwd: dir, stop_hook_active: true }) });
  assert.equal(whole.signal, null);
  assert.equal(whole.status, 0, whole.stderr);
  assert.match(JSON.parse(whole.stdout).systemMessage, /Incomplete scene/);
  assert.doesNotMatch(whole.stderr, /stdin stayed open/);
  // Without a hook's JSON the gate goes on as a run by hand: an incomplete scene is still refused.
  write(SOURCE, "changed\n");
  git("add -A");
  const staged = await runWithOpenStdin(dir, ["--staged"], { scene: "commit" });
  assert.equal(staged.signal, null);
  assert.equal(staged.status, 2);
  assert.match(staged.stderr, /Incomplete scene/);
});

// ---- CRLF line endings and a byte-order mark are not content ----

const crlf = text => text.replace(/\n/g, "\r\n");
const BOM = "\uFEFF";
const FORMS = [crlf, text => BOM + text, text => BOM + crlf(text)];

test("a task file with CRLF line endings or a byte-order mark compiles to the same record", () => {
  const text = taskWith(decision("2026-11-11", "One file per unit", "Milestone: After 03: sync proven\n"));
  const compiled = (t) => {
    const { write, compile, read } = repo();
    write(TASK, t);
    compile();
    return read(DECISIONS) + read(PLAN);
  };
  const plain = compiled(text);
  assert.match(plain, /## D1 · 2026-11-11 · One file per unit/);
  assert.match(plain, /- After 03: sync proven \(D1\)/);
  for (const form of FORMS) assert.equal(compiled(form(text)), plain);
});

test("compiled files checked out with CRLF are still equal to the compiler's output", () => {
  const { dir, write, compile, read } = repo();
  write(TASK, taskWith(decision("2026-11-11", "One file per unit")));
  compile();
  write(DECISIONS, crlf(read(DECISIONS)));
  write(PLAN, crlf(read(PLAN)));
  assert.equal(spawnSync("node", ["scripts/compile-record.mjs", "--check"], { cwd: dir }).status, 0);
});

test("a record committed with CRLF line endings or a byte-order mark compiles to the same changelog entry", () => {
  const text = "# t\n\n## What was done\n\ndone\nsecond line\n\nReviewed by: a reader\n";
  const entry = (t) => {
    const { dir, git, write, commit } = repo();
    git("config core.autocrlf false");
    write(SOURCE, "changed\n");
    write(TEST, "test\n");
    write(DOC, "documented\n");
    write(TASK, t);
    commit("feature");
    const out = execSync("node scripts/compile-changelog.mjs --dry-run --since v0", { cwd: dir, encoding: "utf8" });
    return out.replace(/`[0-9a-f]{7,}`/g, "`hash`");
  };
  const plain = entry(text);
  assert.match(plain, /### t\n\ndone\nsecond line\n\nRecorded in `hash`\./);
  for (const form of FORMS) assert.equal(entry(form(text)), plain);
});

test("the gate reads a task file with CRLF line endings or a byte-order mark as it reads LF", () => {
  const texts = {
    outcome: "# t\n\n## Context\n\n**Acceptance**\n\n- [ ] new schema is running in production\n\n## What was done\n\ndone\n\nReviewed by: a reader\n",
    read: "# t\n\n## What was done\n\ndone\n\nReviewed by: a reader\n",
    unread: "# t\n\n## What was done\n\ndone\n",
    open: review(item([`- [x] rows created → removed`, `- [ ] rows never sent → stay`])),
    shapeless: review("### No parts\n\nfix it\n"),
  };
  const pr = (t) => {
    const { dir, git, write, commit } = repo();
    git("config core.autocrlf false");
    git("checkout -q -b feature");
    write(SOURCE, "changed\n");
    write(TEST, "test\n");
    write(DOC, "documented\n");
    write(TASK, t);
    commit("record");
    const result = run(dir, ["--pr", "main"]);
    return `${result.status}\n${result.stderr}`;
  };
  const plain = Object.fromEntries(Object.entries(texts).map(([name, t]) => [name, pr(t)]));
  assert.match(plain.outcome, /names an outcome/);
  assert.match(plain.read, /^0\n/);
  assert.match(plain.unread, /no "Reviewed by:" line/);
  assert.match(plain.open, /is still open/);
  assert.match(plain.shapeless, /^1\n/);
  for (const form of FORMS)
    for (const [name, t] of Object.entries(texts)) assert.equal(pr(form(t)), plain[name], name);
});

// ---- a touched task file is not a recorded scene ----

const OPENED = "# t\n\n## Context\n\nasked\n\n**Acceptance**\n\n- [ ] script: it works\n";
const RECORDED = OPENED + "\n## What was done\n\ndone\n\nReviewed by: a reader\n";
const unrecorded = (write, task = OPENED) => {
  write(SOURCE, "changed\n");
  write(TEST, "test\n");
  write(DOC, "documented\n");
  write(TASK, task);
};

test("adapted: source with its test, doc and a touched task file but no record is refused at the pull request, and only warned of at the commit", () => {
  const { dir, git, write, commit } = repo();
  git("checkout -q -b feature");
  unrecorded(write);
  git("add -A");
  const staged = run(dir, ["--staged"]);
  assert.equal(staged.status, 0);
  assert.match(staged.stderr, /no record: /);
  commit("no-record");
  const result = run(dir, ["--pr", "main"]);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /no record: a task file changed but no "## What was done" section was added/);
  write(TASK, RECORDED);
  commit("record");
  assert.equal(run(dir, ["--pr", "main"]).status, 0);
});

test("strict: the same scene is refused at the commit and at the end of the turn, and passes once the record is added", () => {
  const { dir, git, write, compile } = repo();
  unrecorded(write);
  compile();
  git("add -A");
  for (const mode of ["--staged", "--branch"]) {
    const result = run(dir, [mode], { scene: "commit" });
    assert.equal(result.status, 2);
    assert.match(result.stderr, /no record: /);
    assert.doesNotMatch(result.stderr, /out of date|no \w+ change/);   // the record is all that is missing
  }
  write(TASK, RECORDED);
  compile();
  git("add -A");
  assert.equal(run(dir, ["--staged"], { scene: "commit" }).status, 0);
  assert.equal(run(dir, ["--branch"], { scene: "commit" }).status, 0);
});

test("a record the base already held is not this scene's: a line added elsewhere in that task file is refused", () => {
  const { dir, git, write, commit } = repo();
  write(TASK, RECORDED);
  commit("an-earlier-scene");
  git("checkout -q -b feature");
  unrecorded(write, RECORDED.replace("asked", "asked, and one more line"));
  commit("touched");
  const result = run(dir, ["--pr", "main"]);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /no record: /);
});

test("a scene that only opens a task, and changes no source, passes in both stagings", () => {
  let r = repo();
  r.git("checkout -q -b feature");
  r.write(TASK, OPENED);
  r.commit("open-a-task");
  assert.equal(run(r.dir, ["--pr", "main"]).status, 0);
  r = repo();
  r.write(TASK, OPENED);
  r.compile();
  r.git("add -A");
  assert.equal(run(r.dir, ["--staged"], { scene: "commit" }).status, 0);
});

test("a role held to a task change is held to a record; a role held to less is not", () => {
  const config = { ...FIXTURE, rules: { ...FIXTURE.rules, procedure: "^procedure/", notes: "^notes/" },
    required: { source: ["test", "doc", "task"], procedure: ["doc", "task"], notes: ["doc"] } };
  let r = repo({ config });
  r.git("checkout -q -b feature");
  r.write("procedure/RUNBOOK.md", "a step\n");
  r.write(DOC, "documented\n");
  r.write(TASK, OPENED);
  r.commit("procedure");
  const result = run(r.dir, ["--pr", "main"]);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /no record: /);
  r = repo({ config });
  r.git("checkout -q -b feature");
  r.write("notes/n.md", "a note\n");
  r.write(DOC, "documented\n");
  r.write(TASK, OPENED);
  r.commit("notes");
  assert.equal(run(r.dir, ["--pr", "main"]).status, 0);
});

// ---- started in a subfolder of the repository ----

// The folder SOURCE is in. Git names a scene's files from the root, so the gate and the
// compilers must read and write there wherever they are started.
const SUB = dirname(SOURCE);
const answer = result => [result.status, result.stdout, result.stderr];
// Runs the gate at the root and in the subfolder, and returns the answer both gave.
const fromBoth = (dir, args, options) => {
  const atRoot = run(dir, args, options);
  assert.deepEqual(answer(run(join(dir, SUB), args, options)), answer(atRoot), `${args.join(" ")} from ${SUB}/`);
  return atRoot;
};

test("the gate answers from a subfolder as from the root, in every mode: incomplete, complete, and with no configuration", () => {
  let r = repo();
  r.git("checkout -q -b feature");
  r.write(SOURCE, "changed\n");
  r.commit("wip");
  const refused = fromBoth(r.dir, ["--pr", "main"]);
  assert.equal(refused.status, 1);
  assert.match(refused.stderr, /no \w+ change/);
  complete(r.write);
  r.commit("record");
  assert.equal(fromBoth(r.dir, ["--pr", "main"]).status, 0);

  r = repo();
  r.write(SOURCE, "wip\n");
  r.git("add -A");
  for (const mode of ["--staged", "--branch"]) {
    const result = fromBoth(r.dir, [mode], { scene: "commit" });
    assert.equal(result.status, 2);
    assert.match(result.stderr, /no \w+ change/);
  }
  complete(r.write);
  r.compile();
  r.git("add -A");
  for (const mode of ["--staged", "--branch"]) assert.equal(fromBoth(r.dir, [mode], { scene: "commit" }).status, 0);

  r.git(`rm -q -f ${CONFIG}`);
  for (const args of [["--staged"], ["--branch"], ["--pr", "main"]]) {
    const result = fromBoth(r.dir, args, { scene: "commit" });
    assert.equal(result.status, 2);
    assert.match(result.stderr, /unities\.json is missing/);
  }
});

test("a hook whose cwd is a subfolder is answered as one whose cwd is the root", () => {
  const { dir, write, git, compile } = repo();
  write(SOURCE, "wip\n");
  git("add -A");
  const pre = (cwd) => JSON.stringify({ hook_event_name: "PreToolUse", cwd, tool_input: { command: "git commit -m x" } });
  const stop = (cwd, active) => JSON.stringify({ hook_event_name: "Stop", cwd, stop_hook_active: active });
  const sub = join(dir, SUB);
  const commit = run(dir, ["--staged"], { scene: "commit", stdin: pre(sub) });
  assert.equal(commit.status, 2);
  assert.match(commit.stderr, /no \w+ change/);
  assert.deepEqual(answer(commit), answer(run(dir, ["--staged"], { scene: "commit", stdin: pre(dir) })));
  for (const active of [false, true]) {
    const end = run(dir, ["--branch"], { scene: "commit", stdin: stop(sub, active) });
    assert.match(end.stdout, /no \w+ change/);
    assert.deepEqual(answer(end), answer(run(dir, ["--branch"], { scene: "commit", stdin: stop(dir, active) })));
  }
  complete(write);
  compile();
  git("add -A");
  assert.equal(run(dir, ["--staged"], { scene: "commit", stdin: pre(sub) }).status, 0);
  assert.equal(run(dir, ["--branch"], { scene: "commit", stdin: stop(sub, false) }).stdout, "");
});

test("started in a subfolder, the gate reads a scene's files from the root: an outcome box in a task file is caught", () => {
  const { dir, write, compile } = repo();
  write(TASK, "# t\n\n## Context\n\n**Acceptance**\n\n- [ ] the user is happy with it\n");
  compile();
  const result = fromBoth(dir, ["--branch"], { scene: "commit" });
  assert.equal(result.status, 2);
  assert.match(result.stderr, /acceptance box in tasks\/1-t\.md names an outcome, not a check/);
});

test("started in a subfolder, the gate still runs the compiled-record check", () => {
  const { dir, git, write, compile } = repo();
  write(SOURCE, "changed\n");
  complete(write);
  write(TASK, taskWith(decision("2026-11-11", "One file per unit")));
  git("add -A");
  const stale = fromBoth(dir, ["--staged"], { scene: "commit" });
  assert.equal(stale.status, 2);
  assert.match(stale.stderr, /compiled record is out of date/);
  compile();
  git("add -A");
  assert.equal(fromBoth(dir, ["--staged"], { scene: "commit" }).status, 0);
});

test("the compilers, started in a subfolder, read and write the root's tasks/, docs/ and CHANGELOG.md", () => {
  const { dir, write, commit, read } = repo();
  const sub = join(dir, SUB);
  write(SOURCE, "changed\n");
  write(TASK, taskWith(decision("2026-11-11", "One file per unit")));
  execSync("node ../scripts/compile-record.mjs", { cwd: sub, stdio: "ignore" });
  assert.match(read(DECISIONS), /## D1 · 2026-11-11 · One file per unit/);
  assert.match(read(PLAN), /\[1-t\]\(\.\.\/tasks\/1-t\.md\)/);
  assert.equal(spawnSync("node", ["../scripts/compile-record.mjs", "--check"], { cwd: sub }).status, 0);
  commit("feature");
  execSync("node ../scripts/compile-changelog.mjs 1.0.0 --since v0", { cwd: sub, stdio: "ignore" });
  assert.match(read(SHARED), /## 1\.0\.0 — [\s\S]*### t\n\ndone\n/);
  for (const stray of ["docs", "tasks", SHARED]) assert.equal(existsSync(join(sub, stray)), false, `${SUB}/${stray}`);
});

test("outside any git repository the gate says so, and does not call the configuration missing", () => {
  const dir = mkdtempSync(join(tmpdir(), "check-unit-no-repo-"));
  for (const args of [["--staged"], ["--branch"], ["--pr", "main"]]) {
    const result = run(dir, args, { scene: "commit" });
    assert.equal(result.status, 2);
    assert.match(result.stderr, /is not inside a git repository's work tree/);
    assert.doesNotMatch(result.stderr, /is missing/);
  }
  const stop = JSON.stringify({ hook_event_name: "Stop", cwd: dir, stop_hook_active: true });
  const second = run(dir, ["--branch"], { scene: "commit", stdin: stop });
  assert.equal(second.status, 0);
  assert.match(JSON.parse(second.stdout).systemMessage, /is not inside a git repository's work tree/);
});
test("the record compiler stays in a root that has no .git of its own, though a folder above has one", () => {
  // A work tree whose git directory is elsewhere (GIT_DIR) holds no `.git`. Here it sits
  // inside another repository, whose `.git` the compiler must not climb to.
  const outer = repo();
  const proj = join(outer.dir, "proj");
  const inProj = (file, text) => outer.write(join("proj", file), text);
  inProj(CONFIG, JSON.stringify(FIXTURE, null, 2) + "\n");
  inProj("scripts/compile-record.mjs", readFileSync(recordCompiler, "utf8"));
  inProj(SOURCE, "base\n");
  inProj(TASK, taskWith(decision("2026-11-11", "One file per unit")));
  const compileIn = folder => spawnSync("node", [join(proj, "scripts/compile-record.mjs")], { cwd: folder, encoding: "utf8" });
  assert.equal(compileIn(proj).status, 0);
  assert.match(readFileSync(join(proj, DECISIONS), "utf8"), /One file per unit/);
  assert.doesNotMatch(outer.read(DECISIONS), /One file per unit/);
  // From a subfolder of it, the configuration marks the root.
  inProj(TASK, taskWith(decision("2026-11-11", "One file per unit"), decision("2026-11-12", "A second one")));
  assert.equal(compileIn(join(proj, SUB)).status, 0);
  assert.match(readFileSync(join(proj, DECISIONS), "utf8"), /A second one/);
  assert.equal(existsSync(join(proj, SUB, "docs")), false);

  // The gate, in that work tree, checks its record and not the outer repository's.
  const env = { ...process.env, UNITIES_SCENE: "commit", GIT_DIR: join(outer.dir, "proj.git"), GIT_WORK_TREE: proj };
  const git = args => spawnSync("git", args, { cwd: proj, env, encoding: "utf8" });
  assert.equal(git(["init", "-q"]).status, 0);
  assert.equal(git(["rev-parse", "--show-toplevel"]).stdout.trim().endsWith("proj"), true);
  inProj(TASK, taskWith(decision("2026-11-11", "One file per unit"), decision("2026-11-12", "A second one"), decision("2026-11-13", "A third, not compiled")));
  git(["add", "-A"]);
  const stale = spawnSync("node", [hook, "--staged"], { cwd: proj, env, input: "", encoding: "utf8" });
  assert.equal(stale.status, 2);
  assert.match(stale.stderr, /compiled record is out of date/);
});

test("the record compiler, where no folder above holds .git or the configuration, works in the folder it was started in", () => {
  const dir = mkdtempSync(join(tmpdir(), "check-unit-no-root-"));
  mkdirSync(join(dir, "tasks"));
  writeFileSync(join(dir, TASK), taskWith(decision("2026-11-11", "One file per unit")));
  assert.equal(spawnSync("node", [recordCompiler], { cwd: dir }).status, 0);
  assert.match(readFileSync(join(dir, DECISIONS), "utf8"), /One file per unit/);
});