// @ts-check
const { execSync } = require('node:child_process');

const G = '\x1b[32m'; // green
const R = '\x1b[31m'; // red
const Y = '\x1b[33m'; // yellow
const X = '\x1b[0m'; // reset

const SEP = '─'.repeat(60);
const violations = {};
let coverageLines = [];

function step(label) {
  process.stdout.write(`  ${label.padEnd(24)}`);
}

function run(cmd) {
  try {
    const output = execSync(cmd, { encoding: 'utf8', stdio: 'pipe' });
    return { ok: true, output };
  } catch (err) {
    return { ok: false, output: (err.stdout + err.stderr).trim() };
  }
}

// ── Prettier ──────────────────────────────────────────────────────────────────
step('Running prettier...');
const prettier = run('npx prettier --write .');
if (prettier.ok) {
  console.log(`${G}done${X}`);
} else {
  console.log(`${R}FAILED${X}`);
  violations['prettier'] = prettier.output;
}

// ── ng lint ───────────────────────────────────────────────────────────────────
step('Running ng lint...');
const lint = run('npx ng lint --fix');
if (lint.ok) {
  console.log(`${G}done${X}`);
} else {
  console.log(`${R}FAILED${X}`);
  violations['ng lint'] = lint.output;
}

// ── stylelint ─────────────────────────────────────────────────────────────────
step('Running stylelint...');
const style = run('npx stylelint "**/*.css"');
if (style.ok) {
  console.log(`${G}done${X}`);
} else {
  console.log(`${R}FAILED${X}`);
  violations['stylelint'] = style.output;
}

// ── ng test ───────────────────────────────────────────────────────────────────
step('Running ng test...');
const test = run('npx ng test --watch=false');
if (test.ok) {
  console.log(`${G}done${X}`);
  coverageLines = test.output
    .split('\n')
    .filter((l) => /(Stmts|Branch|Funcs|Lines|File\s+\|)/.test(l) || /[-─]{5,}/.test(l));
} else {
  console.log(`${R}FAILED${X}`);
  violations['ng test'] = test.output;
}

// ── Report ────────────────────────────────────────────────────────────────────
console.log('');
console.log(SEP);

if (Object.keys(violations).length === 0) {
  console.log(`${G}  ALL CHECKS PASSED${X}`);
  console.log(SEP);
  if (coverageLines.length > 0) {
    console.log('\n  Coverage:');
    for (const line of coverageLines) {
      console.log('  ' + line);
    }
  }
} else {
  const count = Object.keys(violations).length;
  console.log(`${R}  CHECKS FAILED  (${count} check(s) with issues)${X}`);
  console.log(SEP);
  for (const [key, output] of Object.entries(violations)) {
    console.log(`\n${Y}  [${key}]${X}`);
    for (const line of output.split('\n')) {
      console.log('    ' + line);
    }
  }
  console.log('');
}
