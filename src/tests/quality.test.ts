// E16, E17, E18: purity and explicit types in src/utils/, checked by reading the files (no browser).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { join } from "node:path";
import ts from "typescript";
import { REPO_ROOT, parseTypeScript, readRepoFile } from "./helpers/briefing.ts";

const utilsFiles = readdirSync(join(REPO_ROOT, "src", "utils"))
  .filter((file) => file.endsWith(".ts"))
  .map((file) => `src/utils/${file}`);

function isExported(node: ts.Node): boolean {
  return ts.canHaveModifiers(node) && (ts.getModifiers(node) ?? []).some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword);
}

test("src/utils/ has the 5 domain files", () => {
  assert.deepEqual(
    utilsFiles.map((file) => file.replace("src/utils/", "")),
    ["collections.ts", "levels.ts", "search.ts", "transformations.ts", "validations.ts"],
  );
});

for (const file of utilsFiles) {
  const text = readRepoFile(file);
  const source = parseTypeScript(file, text);

  test(`${file}: no current time, randomness, console or process`, () => {
    assert.doesNotMatch(text, /new Date\(\s*\)/, "new Date() without arguments");
    assert.doesNotMatch(text, /\bDate\.now\b/, "Date.now");
    assert.doesNotMatch(text, /\bMath\.random\b/, "Math.random");
    assert.doesNotMatch(text, /\bconsole\./, "console");
    // Node's global process object; a parameter named `process` (a SelectionProcess) is allowed.
    assert.doesNotMatch(text, /\bprocess\.(env|argv|exit|cwd|stdout|stderr|stdin|platform|hrtime|nextTick|memoryUsage)\b/, "process");
  });

  test(`${file}: no top-level let or var, no export let (no shared mutable state)`, () => {
    const mutable = source.statements
      .filter(ts.isVariableStatement)
      .filter((statement) => (statement.declarationList.flags & ts.NodeFlags.Const) === 0)
      .map((statement) => statement.getText(source).split("\n")[0] ?? "");
    assert.deepEqual(mutable, []);
  });

  test(`${file}: every exported function has an explicit return type`, () => {
    const missing = source.statements
      .filter(ts.isFunctionDeclaration)
      .filter((fn) => isExported(fn) && fn.type === undefined)
      .map((fn) => fn.name?.text ?? "(anonymous)");
    assert.deepEqual(missing, []);
  });
}
