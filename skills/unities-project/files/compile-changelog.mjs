#!/usr/bin/env node
// Copyright (c) 2026 Erez Schatz, https://github.com/erezschatz/unities. SPDX-License-Identifier: MIT
// compile-changelog <version> [--since <ref>] [--dry-run]
// The only writer CHANGELOG.md has. Compares the "## What was done" sections of the task
// files at the last release with those at HEAD, and prepends the new ones under a version
// heading. What a correction is, and so what is new, is the gate's rule (below).
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync, existsSync } from "node:fs";

// Whatever is not understood stops the compiler here, before anything is read or written:
// a mistyped --dry-run would write the changelog, and a mistyped --since compare from the
// wrong release.
const USAGE = "usage: compile-changelog <version> [--since <ref>] [--dry-run]";
let version, sinceName, dry = false;
const args = process.argv.slice(2);
while (args.length) {
  const arg = args.shift();
  if (arg === "--") continue;             // pnpm and deno task hand on the one npm removes
  if (arg === "--dry-run" && !dry) dry = true;
  else if (arg === "--since" && sinceName === undefined) {
    sinceName = args.shift() ?? "";
    if (!sinceName || sinceName.startsWith("-")) { console.error("--since needs the name of a commit or a tag"); process.exit(1); }
  }
  else if (arg && !arg.startsWith("-") && version === undefined) version = arg;
  else { console.error(`unexpected argument "${arg}"\n${USAGE}`); process.exit(1); }   // unknown, or given twice
}
if (!version && !dry) { console.error(USAGE); process.exit(1); }

// git is started by name with a list of arguments, never through a shell: under Deno a
// shell is one more program to allow, and allowing it allows any program. The buffer is
// large because the task files of a long-lived repository are, together.
// core.quotePath, on by default, prints a file name with a non-ASCII character quoted
// and escaped; off, it is printed as it is.
const run = (args, options) => {
  const result = spawnSync("git", ["-c", "core.quotePath=false", ...args], { stdio: ["pipe", "pipe", "ignore"], maxBuffer: 1 << 30, ...options });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`git ${args.join(" ")} exited ${result.status}`);
  return result.stdout;
};
const git = (args, input = "") => run(args, { encoding: "utf8", input }).trim();
const lines = text => text.split("\n").filter(Boolean);
// Every path below, and git's own `tasks/`, is from the repository root. Started in a
// subfolder, move there first.
const root = repositoryRoot();
if (root !== process.cwd()) process.chdir(root);

function repositoryRoot() {
  const found = spawnSync("git", ["rev-parse", "--show-toplevel"], { encoding: "utf8" });
  if (found.error) throw found.error;
  if (found.status === 0) return found.stdout.trim();
  // Git's own reason: there may be no repository, or one it will not read.
  console.error(`the changelog is compiled from a git repository, and git reads none at ${process.cwd()}: ${found.stderr.trim().split("\n")[0]}`);
  process.exit(1);
}

// ---- per-repo, from the gate's configuration ----
const CONFIG = ".claude/hooks/unities.json";
const stop = message => { console.error(`${CONFIG}: ${message}`); process.exit(1); };
let config = {};
if (existsSync(CONFIG)) try { config = JSON.parse(lf(readFileSync(CONFIG, "utf8"))); }
catch (e) { stop(`not valid JSON: ${e.message}`); }
if (typeof config !== "object" || config === null || Array.isArray(config)) stop("must hold a JSON object");
// The line that closes an entry; {hash} is the first 12 characters of the commit's hash.
if (config.changelog?.recorded !== undefined && typeof config.changelog.recorded !== "string") stop("changelog.recorded must be a string");
const recorded = config.changelog?.recorded || "Recorded in `{hash}`.";
// Which files under tasks/ are task files: the gate's own pattern, so that both read the
// same records. Without one, every file there but tasks/_*.
let TASK = /^tasks\/(?!_)/;
if (config.rules?.task !== undefined) {
  if (typeof config.rules.task !== "string") stop("rules.task must be a regular expression, as a string");
  try { TASK = new RegExp(config.rules.task); } catch (e) { stop(`rules.task is not a valid regular expression: ${e.message}`); }
}

// The last release: --since, or the last tag. Where there has been none it is the empty tree,
// which holds no records, so every record is new, the first commit's too. Git is asked for
// its name, which depends on the repository's hash (SHA-1 or SHA-256); the gate passes it
// as --since.
const emptyTree = git(["hash-object", "-t", "tree", "--stdin"]);
const lastTag = () => { try { return git(["describe", "--tags", "--abbrev=0"]); } catch { return emptyTree; } };
const since = sinceName ?? lastTag();
const release = since === emptyTree ? emptyTree : commitOf(since);
if (!release) { console.error(`--since ${since}: git knows no such commit or tag here`); process.exit(1); }
const sinceWhat = release === emptyTree ? "the beginning" : since;
// Before a branch's first commit there is no HEAD, and no record is committed: the empty
// tree again.
const head = (() => { try { return git(["rev-parse", "-q", "--verify", "HEAD"]); } catch { return emptyTree; } })();
function commitOf(name) {
  if (name.startsWith("^")) return "";    // to git, "all but this commit": it would verify it
  // The name is resolved before it is asked for a commit: added to ":/text", "^{commit}"
  // would be more of the text to look for.
  const verify = what => git(["rev-parse", "-q", "--verify", what]);
  try { return verify(`${verify(name)}^{commit}`); } catch { return ""; }
}

// ---- what is new ----
// Two states are compared, the last release and HEAD, and not the commits between them:
// what a record went through on the way, corrected, removed or added back, does not
// matter, only how it stands.
const parsed = new Map();                 // blob → its sections and records, each blob read once
const before = taskFilesAt(release), now = taskFilesAt(head);
const base = before.flatMap(f => f.sections);
const scene = now.flatMap(f => f.sections);
const released = new Set(base);
const changed = now.flatMap(f => f.records.map(r => r.section)
  .filter(section => !released.has(section)).map(section => ({ file: f.file, section })));

// A task prints the same words once, even where two of its records differ in their Reviewed
// by line. Two tasks that closed with the same words each have their entry.
const entries = [];                       // { file, lines, text, hash }
// The commits since the release, each parent before its children.
const range = ["--reverse", "--topo-order", `${release}..${head}`];
const commits = lines(git(["rev-list", ...range]));
// With no commit since the release (HEAD is the release, or older) nothing is new.
const fresh = commits.length ? newRecords(base, scene, changed) : [];
for (const { file, section } of fresh) {
  const { raw, text } = now.find(f => f.file === file).records.find(r => r.section === section);
  if (entries.some(e => e.file === file && e.text === text)) continue;
  entries.push({ file, lines: printed(raw), text, hash: "" });
  // Said on stderr, as below. Text left out beside words that are printed is not said: it
  // cannot be told from an attribution that wraps.
  if (!text) console.error(`${file}: a record prints no words, and its entry is blank; what stands directly under "Reviewed by:" is taken for part of that line`);
}

// The other changed records were taken for corrections and are not printed. A new record can
// be taken for one where an earlier scene removed a record like it, so each is named, on
// stderr: the gate compares what is on stdout.
for (const c of commits.length ? changed.filter(c => !fresh.includes(c)) : []) {
  const words = printed(c.section).join(" ").trim();
  console.error(`${c.file}: taken for a correction of a released record, not printed: ${words.slice(0, 60) || "(no words)"}`);
}

// An entry names the first of those commits that wrote the words it prints; where two tasks
// print the same words, the first that wrote them in its own file.
if (entries.length) {
  const { wrote, brought } = firstWriters();
  const tasksWith = new Map();            // text → how many entries print it
  for (const { text } of entries) tasksWith.set(text, (tasksWith.get(text) ?? 0) + 1);
  for (const e of entries) {
    const own = tasksWith.get(e.text) > 1 ? wrote.get(inFile(e.file, e.text)) : undefined;
    // Cut here and not by git, whose short hash is as long as the developer's configuration
    // and the size of the clone make it: the gate, on another machine, must get the same.
    e.hash = (own ?? wrote.get(e.text) ?? brought.get(e.text) ?? commits[0]).slice(0, 12);
  }
}

// wrote: for each record's printed text, the first commit whose task files hold it more
// times than each of its parents' do; and the same for the text in one file, kept under
// inFile(), which a rename carries to the file's new name.
// brought: the first merge that holds the text more times than one parent's do. It wrote
// nothing, and is named only where no commit since the release wrote the text: the merge of
// an older branch brought back a record the release had lost.
// One git process lists what every commit changed, against each of its parents, and one
// reads every version: a process or two for each commit would take half a minute over two
// thousand of them.
function firstWriters() {
  // Each commit's changes against each parent: [{ from, file, before, after }], the file's
  // name and blob in the parent and in the commit.
  const steps = new Map(commits.map(commit => [commit, []]));
  const raw = git(["diff-tree", "--stdin", "-r", "-m", "--root", "--raw", "--no-abbrev", "-M", "-l1000", "--", "tasks/"], commits.join("\n") + "\n");
  let changes;
  for (const line of lines(raw)) {
    // A commit's line, once for each parent it differs from, then a line for each file:
    // ":<mode> <mode> <blob before> <blob after> <status>\t<file>", and for a rename the
    // file's new name after its old one.
    if (!line.startsWith(":")) { steps.get(line).push(changes = []); continue; }
    const [change, from, file = from] = line.split("\t");
    const [, , before, after] = change.split(" ");
    // A name that is no task file's holds no records: zeros, as git gives for no file.
    const none = after.replace(/./g, "0");
    changes.push({ from, file, before: TASK.test(from) ? before : none, after: TASK.test(file) ? after : none });
  }
  readBlobs([...steps.values()].flat(2).flatMap(c => [c.before, c.after]));
  const parents = new Map(lines(git(["rev-list", "--parents", ...range])).map(l => l.split(" ")).map(([commit, ...of]) => [commit, of.length]));

  const wrote = new Map(), brought = new Map();
  const note = (map, key, commit) => { if (!map.has(key)) map.set(key, commit); };
  for (const [commit, against] of steps) {
    const gains = against.map(gained);
    // A parent git lists no change against holds what the commit holds.
    const differsFromAll = against.length >= parents.get(commit);
    const more = key => differsFromAll && gains.every(g => g.get(key) > 0);
    against.forEach((changes, i) => {
      for (const { from, file, after } of changes)
        for (const { text } of parsed.get(after).records) {
          if (more(text)) note(wrote, text, commit);
          else if (gains[i].get(text) > 0) note(brought, text, commit);
          const own = inFile(file, text), old = inFile(from, text);
          if (more(own)) note(wrote, own, commit);
          else if (from !== file && wrote.has(old)) note(wrote, own, wrote.get(old));
        }
    });
  }
  return { wrote, brought };
}
// How many more times these changes leave each text held, in all and in each file, a
// renamed file being the one it was.
function gained(changes) {
  const gain = new Map();
  const count = (key, by) => gain.set(key, (gain.get(key) ?? 0) + by);
  for (const { file, before, after } of changes)
    for (const [blob, by] of [[before, -1], [after, 1]])
      for (const { text } of parsed.get(blob).records) { count(text, by); count(inFile(file, text), by); }
  return gain;
}
function inFile(file, text) { return `${file}\0${text}`; }

// The task files a commit holds, in path order, each { file, sections, records }.
function taskFilesAt(commit) {
  const files = lines(git(["ls-tree", "-r", commit, "--", "tasks/"]))
    .map(l => /^\d+ blob ([0-9a-f]+)\t(.+)$/.exec(l))
    .filter(m => m && TASK.test(m[2]))
    .map(([, blob, file]) => ({ file, blob }))
    .sort((a, b) => a.file < b.file ? -1 : 1);
  readBlobs(files.map(f => f.blob));
  return files.map(({ file, blob }) => ({ file, ...parsed.get(blob) }));
}
// Reads the blobs not read before, all by one git process: `git cat-file --batch` answers
// each with "<blob> blob <size>\n", then <size> bytes, then "\n". What is not a blob (the
// zeros git gives for a file that was not there, a submodule) holds no records.
function readBlobs(blobs) {
  const wanted = [...new Set(blobs)].filter(b => !parsed.has(b));
  if (!wanted.length) return;
  const out = run(["cat-file", "--batch"], { input: wanted.join("\n") + "\n" });
  let at = 0;
  for (const blob of wanted) {
    const start = out.indexOf(10, at) + 1;
    const size = / blob (\d+)$/.exec(out.toString("utf8", at, start - 1))?.[1];
    if (size === undefined) { parsed.set(blob, parse("")); at = start; continue; }
    const end = start + Number(size);
    parsed.set(blob, parse(out.toString("utf8", start, end)));
    at = end + 1;
  }
}
// A file's sections, and its records: each as the rule below compares it (section), the
// words of it that are printed (text), and as it was written (raw), since a line's two
// trailing spaces, a Markdown line break, are not compared and do reach the changelog. The
// raw text is cut at the lines sectionsOf() takes for headings, "## " and something after
// it, so the two lists run side by side.
function parse(text) {
  const sections = sectionsOf(text);
  const raw = `\n${lf(text)}`.split(/\n(?=## [^\n]*[^ \t\n])/).slice(1);
  return { sections, records: sections.map((section, i) => ({ section, raw: raw[i], text: printed(section).join("\n") })).filter(r => isRecord(r.section)) };
}
// What of a record is printed: not its heading or who read it. Blank lines inside
// it are its paragraph and list breaks: they are kept, and the ends trimmed.
function printed(record) {
  const kept = withoutReader(record);
  let a = 0, b = kept.length;
  while (a < b && !kept[a].trim()) a++;
  while (b > a && !kept[b - 1].trim()) b--;
  return kept.slice(a, b);
}
// ---- the rule of corrections: the same text in check-unit.mjs and compile-changelog.mjs ----
// From a task file's text to which changed records are new. These functions read no git
// and no file: each script gathers the sections and says which records are changed.
// A Windows checkout commits and hands back CRLF line endings, and some editors put a
// byte-order mark first; neither is content. Without this a line such as "- [ ] box\r"
// matches none of the patterns that end in (.+)$.
function lf(text) { return text.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n"); }
function isRecord(section) { return /^## What was done/.test(section); }
function sectionsOf(text) {   // the "## " sections of a file; line endings and trailing blanks are not content
  const out = [];
  for (const raw of lf(text).split("\n")) {
    const line = raw.replace(/[ \t]+$/, "");
    if (line.startsWith("## ")) out.push(line);
    else if (out.length) out[out.length - 1] += "\n" + line;
  }
  return out.map(section => section.replace(/\n+$/, ""));
}
// A record's lines without its heading and without who read it. That may wrap, so it runs
// from "Reviewed by:" to the next blank line or heading.
function withoutReader(record) {
  let reader = false;
  return record.split("\n").slice(1).filter(line => {
    if (/^Reviewed by:/.test(line)) reader = true;
    else if (!line.trim() || /^#+ /.test(line)) reader = false;
    return !reader;
  });
}
// The share of the longer section's words that both hold. The heading and who read it are
// not counted: they are much the same in every record, and beside a short one they would
// decide.
function likeness(a, b) {
  const words = s => withoutReader(s).join(" ").split(/\s+/).filter(Boolean);
  const left = new Map();
  for (const w of words(b)) left.set(w, (left.get(w) ?? 0) + 1);
  let shared = 0;
  for (const w of words(a)) if (left.get(w) > 0) { shared++; left.set(w, left.get(w) - 1); }
  const longer = Math.max(words(a).length, words(b).length);
  return longer ? shared / longer : 1;   // two records with no words are alike
}
// A changed record is a correction of one the base held when at least half its words are
// that record's, and the base held that record more times than the scene still does. Each
// such record corrects at most one, so a new record cannot pass as a second correction of
// the same one; as many are paired as can be, across all task files read in path order, so
// every mode gives the same answer. Moving a record by hand into another file and
// rewriting it there is not told from new work, and is not meant to be.
// base, scene: every section of every task file, as many times as each is held.
// changed: the changed records, each as { file, section }, in path order; the caller says
// which they are. Returns those of them that are new, in the order given.
function newRecords(base, scene, changed) {
  const gone = [];
  const left = new Map();
  for (const s of scene) left.set(s, (left.get(s) ?? 0) + 1);
  for (const s of base) {
    if (left.get(s) > 0) left.set(s, left.get(s) - 1);
    else if (isRecord(s)) gone.push(s);
  }
  // Each changed record's possible originals, closest first.
  const partners = changed.map(c => gone
    .map((g, j) => [likeness(c.section, g), j])
    .filter(([l]) => l >= 0.5)
    .sort((a, b) => b[0] - a[0] || a[1] - b[1])
    .map(([, j]) => j));
  // Pair as many as can be paired: taking the closest pair first can leave a second
  // correction with no original when a different pairing would have found both theirs.
  // A changed record takes a free original, or one whose holder can move to another. The
  // closest records try first, so where not all can be paired, the closest are.
  const best = i => partners[i].length ? likeness(changed[i].section, gone[partners[i][0]]) : 0;
  const order = changed.map((_, i) => i).sort((x, y) => best(y) - best(x) || x - y);
  const holder = new Array(gone.length).fill(-1);
  const take = (i, tried) => {
    for (const j of partners[i]) {
      if (tried.has(j)) continue;
      tried.add(j);
      if (holder[j] < 0 || take(holder[j], tried)) { holder[j] = i; return true; }
    }
    return false;
  };
  for (const i of order) take(i, new Set());
  // How many times each changed record's text is a correction. Records with the same text
  // cannot be told apart, so a correction goes to the first of them in the order given.
  const corrected = new Map();
  for (const i of holder) if (i >= 0) corrected.set(changed[i].section, (corrected.get(changed[i].section) ?? 0) + 1);
  return changed.filter(c => {
    if (!(corrected.get(c.section) > 0)) return true;
    corrected.set(c.section, corrected.get(c.section) - 1);
    return false;
  });
}
// ---- end of the rule of corrections ----

// ---- the entry ----
// The hash goes once per record. Ordering is by task path, then as the records stand in
// the file, so the output is deterministic for the gate.
const title = f => {
  if (!existsSync(f)) return f.replace(/^tasks\//, "").replace(/\.md$/, "");
  const m = lf(readFileSync(f, "utf8")).match(/^#\s+(.+)$/m);
  return m ? m[1].trim() : f;
};
const formatEntry = e => `${e.lines.join("\n")}\n\n${recorded.replaceAll("{hash}", e.hash)}`;
const today = new Date().toISOString().slice(0, 10);
const tasks = [...new Set(entries.map(e => e.file))];
let out = `## ${version ?? "<version>"} — ${today}\n\n`;
for (const file of tasks) {
  out += `### ${title(file)}\n\n${entries.filter(e => e.file === file).map(formatEntry).join("\n\n")}\n\n`;
}
// -----------------------------------------------------------

if (dry || entries.length === 0) {
  // No process.exit() after this: it would drop what a pipe has not taken yet, and the gate
  // reads this through one. A reader that closes the pipe early (`| head`) is no error.
  process.stdout.on("error", e => { if (e.code !== "EPIPE") throw e; });
  process.stdout.write(entries.length ? out : `(no task records since ${sinceWhat})\n`);
} else writeChangelog();

function writeChangelog() {
  const path = "CHANGELOG.md";
  const marker = /<!-- Compiled from tasks\/.*?-->\n?/;
  let existing = existsSync(path) ? lf(readFileSync(path, "utf8")) : "# Changelog\n\n";
  if (marker.test(existing)) existing = existing.replace(marker, m => m + "\n" + out);
  else {
    const i = existing.indexOf("\n", existing.indexOf("# ")) + 1;
    existing = existing.slice(0, i) + "\n" + out + existing.slice(i);
  }
  writeFileSync(path, existing);
  console.log(`CHANGELOG.md: ${entries.length} record(s) from ${tasks.length} task(s) since ${sinceWhat}`);
}
