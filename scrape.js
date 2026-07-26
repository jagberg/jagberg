/**
 * Regenerate the endorsements section of the profile README.
 *
 * Each skill is a GitHub issue titled "Endorse: <skill>". Anyone who reacts to
 * the issue is an endorser; their avatar is rendered inline. This script rewrites
 * only the text between the START/END markers and leaves the rest of the README
 * byte-identical.
 *
 * Approach adapted from https://github.com/psenger/psenger (ISC) - thanks Phil.
 *
 * Env:
 *   GITHUB_TOKEN      - provided by Actions; needs `contents: write`
 *   GITHUB_REPOSITORY - "owner/repo", provided by Actions
 */

const START = "<!--START_SECTION:endorsements-->";
const END = "<!--END_SECTION:endorsements-->";
const TITLE_PREFIX = "Endorse:";
const README_PATH = "README.md";

const [owner, repo] = (process.env.GITHUB_REPOSITORY || "").split("/");

// Required lazily so --self-check runs offline with no node_modules installed.
let _octokit;
function client() {
  if (!_octokit) {
    const { Octokit } = require("@octokit/rest");
    _octokit = new Octokit({ auth: process.env.GITHUB_TOKEN });
  }
  return _octokit;
}

/** Unique endorsers for one issue, in first-reaction order. */
async function endorsersFor(issueNumber) {
  const reactions = await client().paginate(
    client().rest.reactions.listForIssue,
    { owner, repo, issue_number: issueNumber, per_page: 100 }
  );
  const seen = new Map();
  for (const r of reactions) {
    // ponytail: first reaction per user wins; extra reactions are not extra endorsements
    if (r.user && !seen.has(r.user.login)) seen.set(r.user.login, r.user);
  }
  return [...seen.values()];
}

function renderAvatar(user) {
  const src = `${user.avatar_url}&s=20`;
  return `<img alt="${user.login}" title="${user.login}" src="${src}" height="20" width="20" />`;
}

function renderSection(skills) {
  if (skills.length === 0) {
    return "_No endorsements yet._";
  }
  const items = skills
    .map(({ skill, url, endorsers }) => {
      const avatars = endorsers.map(renderAvatar).join(" ");
      const count = endorsers.length;
      return `<li><a href="${url}">${skill}</a> <sub>(${count})</sub> ${avatars}</li>`;
    })
    .join("\n");
  const newIssue =
    `https://github.com/${owner}/${repo}/issues/new?template=endorsement-template.md&title=${encodeURIComponent("Endorse: SKILL_HERE")}`;
  return [
    "<ul>",
    items,
    "</ul>",
    "",
    `<sub>Endorse a skill by reacting to it. <a href="${newIssue}">Suggest a new one</a>.</sub>`,
  ].join("\n");
}

/**
 * Swap the text between the markers, leaving everything else byte-identical.
 * Returns the original string unchanged if the markers are absent or inverted.
 */
function replaceSection(current, rendered) {
  const startAt = current.indexOf(START);
  const endAt = current.indexOf(END);
  if (startAt === -1 || endAt === -1 || endAt < startAt) return current;
  return (
    current.slice(0, startAt + START.length) +
    "\n" + rendered + "\n" +
    current.slice(endAt)
  );
}

async function main() {
  if (!owner || !repo) throw new Error("GITHUB_REPOSITORY is not set");

  const issues = await client().paginate(client().rest.issues.listForRepo, {
    owner, repo, state: "all", per_page: 100,
  });

  const skills = [];
  for (const issue of issues) {
    if (issue.pull_request) continue;
    if (!issue.title.startsWith(TITLE_PREFIX)) continue;
    const skill = issue.title.slice(TITLE_PREFIX.length).trim();
    if (!skill || skill === "SKILL_HERE") continue;
    skills.push({ skill, url: issue.html_url, endorsers: await endorsersFor(issue.number) });
  }
  // most-endorsed first, then alphabetical so ordering is stable between runs
  skills.sort((a, b) => b.endorsers.length - a.endorsers.length || a.skill.localeCompare(b.skill));

  const { data: file } = await client().rest.repos.getContent({ owner, repo, path: README_PATH });
  const current = Buffer.from(file.content, "base64").toString("utf8");

  const updated = replaceSection(current, renderSection(skills));
  if (updated === current && current.indexOf(START) === -1) {
    // Expected while the section is still held back - not an error.
    console.log("Markers not found in README; nothing to do.");
    return;
  }

  if (updated === current) {
    console.log("Endorsements unchanged.");
    return;
  }

  await client().rest.repos.createOrUpdateFileContents({
    owner, repo, path: README_PATH,
    message: "chore: refresh endorsements",
    content: Buffer.from(updated, "utf8").toString("base64"),
    sha: file.sha,
  });
  console.log(`Updated ${skills.length} skill(s).`);
}

/** Offline self-check: node scrape.js --self-check */
function selfCheck() {
  const assert = require("assert");
  const doc = `# Me\n\n${START}\nOLD\n${END}\n\nTail stays.\n`;

  const out = replaceSection(doc, "NEW");
  assert.ok(out.includes("NEW"), "rendered content is inserted");
  assert.ok(!out.includes("OLD"), "old content is removed");
  assert.ok(out.startsWith("# Me\n"), "content before START is untouched");
  assert.ok(out.endsWith("Tail stays.\n"), "content after END is untouched");
  assert.strictEqual((out.match(/START_SECTION/g) || []).length, 1, "markers are not duplicated");

  // absent markers -> unchanged, so a held-back section is a no-op not a crash
  assert.strictEqual(replaceSection("# No markers here\n", "NEW"), "# No markers here\n");
  // inverted markers -> unchanged rather than a corrupted splice
  assert.strictEqual(replaceSection(`${END}x${START}`, "NEW"), `${END}x${START}`);
  // idempotent: running twice with the same input yields the same output
  assert.strictEqual(replaceSection(out, "NEW"), out, "re-running is a no-op");

  assert.ok(renderSection([]).includes("No endorsements yet"), "empty state is handled");
  const one = renderSection([
    { skill: "Engineering Leadership", url: "http://x/1", endorsers: [{ login: "a", avatar_url: "http://a?v=4" }] },
  ]);
  assert.ok(one.includes("Engineering Leadership") && one.includes('alt="a"'), "skill and avatar render");
  assert.ok(one.includes("(1)"), "endorsement count renders");

  console.log("ok");
}

if (process.argv.includes("--self-check")) {
  selfCheck();
} else {
  main().catch((err) => {
    console.error(err.message);
    process.exit(1);
  });
}
