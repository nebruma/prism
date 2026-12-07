// Generates Prism.js stylesheets (themes/nebruma-dark.css, themes/nebruma-light.css, themes/nebruma.css) from @nebruma/palette.
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { theme, flavorList, darkFlavor, lightFlavor, version, mix } from "@nebruma/palette";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "themes");
mkdirSync(outDir, { recursive: true });

function varsFor(f) {
  const c = f.colors;
  const s = f.syntax;
  const st = f.state;
  const u = f.ui;
  return [
    `--${theme.id}-bg: ${c.base};`,
    `--${theme.id}-bg-inline: ${c.surface0};`,
    `--${theme.id}-fg: ${c.text};`,
    `--${theme.id}-selection: ${u.selection};`,
    `--${theme.id}-border: ${u.border};`,
    `--${theme.id}-line-highlight: ${mix(c.base, u.accent, 0.14)};`,
    `--${theme.id}-line-nr: ${u.line_nr};`,
    `--${theme.id}-comment: ${s.comment};`,
    `--${theme.id}-punct: ${s.punct};`,
    `--${theme.id}-keyword: ${s.keyword};`,
    `--${theme.id}-control: ${s.control};`,
    `--${theme.id}-flow: ${s.flow};`,
    `--${theme.id}-exception: ${s.exception};`,
    `--${theme.id}-function: ${s.function};`,
    `--${theme.id}-type: ${s.type};`,
    `--${theme.id}-param: ${s.param};`,
    `--${theme.id}-string: ${s.string};`,
    `--${theme.id}-escape: ${s.escape};`,
    `--${theme.id}-number: ${s.number};`,
    `--${theme.id}-constant: ${s.constant};`,
    `--${theme.id}-property: ${s.property};`,
    `--${theme.id}-builtin: ${s.builtin};`,
    `--${theme.id}-operator: ${s.operator};`,
    `--${theme.id}-variable: ${s.variable};`,
    `--${theme.id}-tag: ${s.tag};`,
    `--${theme.id}-attr: ${s.attr};`,
    `--${theme.id}-meta: ${s.meta};`,
    `--${theme.id}-heading: ${s.heading};`,
    `--${theme.id}-link: ${s.link};`,
    `--${theme.id}-added: ${st.added};`,
    `--${theme.id}-added-bg: ${mix(c.base, st.added, 0.14)};`,
    `--${theme.id}-removed: ${st.removed};`,
    `--${theme.id}-removed-bg: ${mix(c.base, st.removed, 0.14)};`,
    `--${theme.id}-changed: ${st.changed};`,
  ];
}

function formatBlock(selector, declarations, indent = "") {
  const inner = declarations.map((d) => `${indent}  ${d}`).join("\n");
  return `${indent}${selector} {\n${inner}\n${indent}}`;
}

function rulesBlock() {
  const p = `--${theme.id}`;
  return `code[class*="language-"],
pre[class*="language-"] {
  color: var(${p}-fg);
  background: var(${p}-bg);
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
  font-size: 0.9375em;
  text-align: left;
  white-space: pre;
  word-spacing: normal;
  word-break: normal;
  word-wrap: normal;
  line-height: 1.55;
  tab-size: 2;
  hyphens: none;
}

pre[class*="language-"] {
  padding: 1.1em 1.25em;
  margin: 0.75em 0;
  overflow: auto;
  border-radius: 0.5rem;
  border: 1px solid var(${p}-border);
}

:not(pre) > code[class*="language-"] {
  background: var(${p}-bg-inline);
  padding: 0.15em 0.35em;
  border-radius: 0.3em;
  white-space: normal;
}

code[class*="language-"]::selection,
code[class*="language-"] *::selection,
pre[class*="language-"]::selection,
pre[class*="language-"] *::selection {
  background: var(${p}-selection);
}

/* Line highlight & line numbers plugins */
.line-highlight {
  background: var(${p}-line-highlight);
}

.line-numbers .line-numbers-rows {
  border-right-color: var(${p}-border);
}

.line-numbers-rows > span::before {
  color: var(${p}-line-nr);
}

/* Tokens */
.token.comment,
.token.prolog,
.token.doctype,
.token.cdata {
  color: var(${p}-comment);
  font-style: italic;
}

.token.punctuation {
  color: var(${p}-punct);
}

.token.namespace {
  opacity: 0.8;
}

.token.keyword,
.token.atrule,
.token.rule {
  color: var(${p}-keyword);
  font-style: italic;
}

.token.keyword.control-flow {
  color: var(${p}-control);
  font-style: normal;
}

.token.keyword.module,
.token.keyword.import {
  color: var(${p}-flow);
  font-style: normal;
}

.token.function,
.token.function-variable,
.token.method {
  color: var(${p}-function);
  font-weight: normal;
}

.token.class-name,
.token.maybe-class-name,
.token.type,
.token.type-definition {
  color: var(${p}-type);
}

.token.parameter {
  color: var(${p}-param);
  font-style: italic;
}

.token.string,
.token.char,
.token.template-string,
.token.attr-value,
.token.string-property {
  color: var(${p}-string);
}

.token.escape,
.token.regex {
  color: var(${p}-escape);
}

.token.number,
.token.boolean,
.token.constant,
.token.symbol {
  color: var(${p}-number);
}

.token.property,
.token.property-access {
  color: var(${p}-property);
}

.token.builtin {
  color: var(${p}-builtin);
}

.token.operator,
.token.arrow {
  color: var(${p}-operator);
}

.token.variable {
  color: var(${p}-variable);
}

.token.tag,
.token.selector {
  color: var(${p}-tag);
}

.token.attr-name {
  color: var(${p}-attr);
}

.token.decorator,
.token.annotation,
.token.meta,
.token.directive,
.token.macro {
  color: var(${p}-meta);
}

.token.title,
.token.heading,
.token.important {
  color: var(${p}-heading);
}

.token.important {
  color: var(${p}-exception);
  font-weight: bold;
}

.token.url,
.token.link,
.language-css .token.string,
.style .token.string {
  color: var(${p}-link);
}

.token.inserted {
  color: var(${p}-added);
  background: var(${p}-added-bg);
}

.token.deleted {
  color: var(${p}-removed);
  background: var(${p}-removed-bg);
}

.token.changed {
  color: var(${p}-changed);
}

.token.entity {
  color: var(${p}-escape);
  cursor: help;
}

.token.bold {
  font-weight: bold;
}

.token.italic {
  font-style: italic;
}
`;
}

function buildSingle(f) {
  return `/* ${theme.name} ${f.name} for Prism.js (palette v${version}) */
/* Generated from @nebruma/palette — do not edit by hand. */

${formatBlock(":root", [`color-scheme: ${f.appearance};`, ...varsFor(f)])}

${rulesBlock()}`;
}

function buildAuto() {
  const darkVars = [`color-scheme: ${darkFlavor.appearance};`, ...varsFor(darkFlavor)];
  const lightVars = [`color-scheme: ${lightFlavor.appearance};`, ...varsFor(lightFlavor)];
  return `/* ${theme.name} (auto dark/light) for Prism.js (palette v${version}) */
/* Generated from @nebruma/palette — do not edit by hand. */

${formatBlock(":root", darkVars)}

@media (prefers-color-scheme: light) {
${formatBlock(`:root:not([data-${theme.id}="dark"])`, lightVars, "  ")}
}

${formatBlock(`[data-${theme.id}="light"]`, lightVars)}

${formatBlock(`[data-${theme.id}="dark"]`, darkVars)}

${rulesBlock()}`;
}

for (const f of flavorList) {
  const filename = `${theme.id}-${f.id}.css`;
  writeFileSync(join(outDir, filename), buildSingle(f));
  console.log(`prism: wrote themes/${filename} (palette v${version})`);
}

writeFileSync(join(outDir, `${theme.id}.css`), buildAuto());
console.log(`prism: wrote themes/${theme.id}.css (palette v${version})`);
