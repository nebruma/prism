import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { theme, flavorList, darkFlavor, lightFlavor } from "@nebruma/palette";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

function assertBalancedBraces(css, label) {
  let depth = 0;
  for (const ch of css) {
    if (ch === "{") depth++;
    else if (ch === "}") depth--;
    assert.ok(depth >= 0, `${label}: unexpected closing brace`);
  }
  assert.equal(depth, 0, `${label}: unclosed brace(s)`);
}

const REQUIRED_TOKENS = [
  ".token.comment",
  ".token.punctuation",
  ".token.keyword",
  ".token.keyword.control-flow",
  ".token.function",
  ".token.class-name",
  ".token.parameter",
  ".token.string",
  ".token.regex",
  ".token.number",
  ".token.property",
  ".token.builtin",
  ".token.operator",
  ".token.variable",
  ".token.tag",
  ".token.attr-name",
  ".token.decorator",
  ".token.url",
  ".token.inserted",
  ".token.deleted",
];

for (const f of flavorList) {
  const filePath = join(root, "themes", `${theme.id}-${f.id}.css`);

  test(`themes/${theme.id}-${f.id}.css is valid CSS with all Prism tokens and Nebruma style defaults`, () => {
    const css = readFileSync(filePath, "utf8");
    assert.doesNotMatch(css, /\b(undefined|null|NaN)\b/);
    assertBalancedBraces(css, filePath);

    assert.ok(css.includes(`--${theme.id}-bg: ${f.colors.base};`));
    assert.ok(css.includes(`--${theme.id}-fg: ${f.colors.text};`));
    assert.ok(css.includes(`--${theme.id}-keyword: ${f.syntax.keyword};`));

    for (const sel of REQUIRED_TOKENS) {
      assert.ok(css.includes(sel), `missing selector ${sel}`);
    }

    // Nebruma style defaults: comments italic, declaration keywords italic, control flow upright, parameters italic, functions not bold.
    assert.match(css, /\.token\.comment[\s\S]*?font-style:\s*italic;/);
    assert.match(css, /\.token\.keyword,\s*[\s\S]*?font-style:\s*italic;/);
    assert.match(css, /\.token\.keyword\.control-flow\s*\{[\s\S]*?font-style:\s*normal;/);
    assert.match(css, /\.token\.parameter\s*\{[\s\S]*?font-style:\s*italic;/);
    assert.match(css, /\.token\.function[\s\S]*?font-weight:\s*normal;/);
  });
}

test(`themes/${theme.id}.css supports prefers-color-scheme and data-nebruma overrides`, () => {
  const filePath = join(root, "themes", `${theme.id}.css`);
  const css = readFileSync(filePath, "utf8");
  assert.doesNotMatch(css, /\b(undefined|null|NaN)\b/);
  assertBalancedBraces(css, filePath);

  assert.match(css, /@media \(prefers-color-scheme: light\)/);
  assert.ok(css.includes(`[data-${theme.id}="light"]`));
  assert.ok(css.includes(`[data-${theme.id}="dark"]`));
  assert.ok(css.includes(darkFlavor.colors.base));
  assert.ok(css.includes(lightFlavor.colors.base));
});
