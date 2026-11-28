// The test page and the demo, checked by reading the files (no browser needed).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { join } from "node:path";
import { REPO_ROOT, readRepoFile } from "./helpers/briefing.ts";

const page = readRepoFile("src/index.html");
const pageScript = readRepoFile("src/page.ts");
const demo = readRepoFile("src/demo.ts");

function cspOf(html: string): string {
  return html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)">/)?.[1] ?? "";
}

test("the test page is English: <html lang=\"en\">", () => {
  assert.match(page, /<html lang="en">/);
});

test("the test page has the same Content-Security-Policy as the Milestone 2 site", () => {
  const siteCsp = cspOf(readRepoFile("index.html"));
  assert.notEqual(siteCsp, "");
  assert.equal(cspOf(page), siteCsp);
});

test("the test page has exactly one h1", () => {
  assert.equal(page.match(/<h1[\s>]/g)?.length, 1);
});

test("the test page has no inline script and no on…= event attribute", () => {
  const scripts = [...page.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)];
  assert.ok(scripts.length > 0);
  for (const [, attributes = "", body = ""] of scripts) {
    assert.match(attributes, /\ssrc="/, "every script loads a file");
    assert.equal(body.trim(), "", "no inline script content");
  }
  assert.doesNotMatch(page, /\son[a-z]+\s*=/i);
});

test("page.ts writes no HTML strings and never reads the current time", () => {
  for (const unsafe of ["innerHTML", "outerHTML", "insertAdjacentHTML", "eval(", "document.write"]) {
    assert.ok(!pageScript.includes(unsafe), unsafe);
  }
  assert.doesNotMatch(pageScript, /new Date\(\s*\)|Date\.now\(/);
});

test("every exported function of src/utils/ is used in src/demo.ts", () => {
  const utilsDir = join(REPO_ROOT, "src", "utils");
  const exported = readdirSync(utilsDir)
    .filter((file) => file.endsWith(".ts"))
    .flatMap((file) => [...readRepoFile(`src/utils/${file}`).matchAll(/^export function (\w+)/gm)].map((match) => match[1] ?? ""));
  assert.ok(exported.length >= 30, `found ${exported.length} exported functions`);
  const missing = exported.filter((name) => !new RegExp(`\\b${name}\\b`).test(demo));
  assert.deepEqual(missing, []);
});
