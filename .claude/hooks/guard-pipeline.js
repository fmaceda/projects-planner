#!/usr/bin/env node
// PreToolUse guard for the Project Genesis pipeline. It turns the prose
// guardrails into enforcement:
//   - each pipeline subagent writes only the files it owns
//   - nothing under output/<slug>/ is written before its stage's prerequisites
//     are recorded as confirmed in output/<slug>/.genesis/state.json
//   - the scaffolder's Bash is limited to local, non-network commands
//
// Limits: edits to the toolkit itself from the main conversation stay allowed,
// and so do commands the user approves there. The state file is written by the
// main conversation, so this enforces stage order, not that a person said yes.

const fs = require('fs');
const path = require('path');

const CORE = ['prd', 'architecture', 'design', 'rules', 'security', 'best-practices'];
const BASE = ['discovery', 'stack'];

// Which confirmed stages each doc needs before it may be written.
const DOC_PREREQS = {
  'DISCOVERY.md': [],
  'DECISIONS.md': BASE,
  'STACK.md': BASE,
  'PRD.md': BASE,
  'ARCHITECTURE.md': BASE,
  'DESIGN.md': [...BASE, 'prd', 'architecture'],
  'RULES.md': [...BASE, 'prd', 'architecture'],
  'SECURITY.md': [...BASE, 'prd', 'architecture'],
  'BEST_PRACTICES.md': [...BASE, 'prd', 'architecture'],
  'TASKS.md': [...BASE, ...CORE],
  'MEMORY.md': [...BASE, ...CORE],
  'TEST_PLAN.md': [...BASE, ...CORE, 'tasks'],
};
const DEFAULT_DOC_PREREQS = BASE;
const SCAFFOLD_PREREQS = [...BASE, 'architecture', 'rules', 'best-practices', 'scaffold-opted-in'];

// Docs each writing subagent owns. The scaffolder is handled separately.
const AGENT_DOCS = {
  'solutions-architect': ['DECISIONS.md', 'STACK.md'],
  'technical-writer': ['PRD.md', 'ARCHITECTURE.md'],
  'ux-designer': ['DESIGN.md'],
  'standards-keeper': ['RULES.md', 'SECURITY.md', 'BEST_PRACTICES.md'],
  'task-planner': ['TASKS.md', 'MEMORY.md'],
  'qa-planner': ['TEST_PLAN.md'],
};
const NO_WRITE_AGENTS = ['idea-generator', 'doc-reviewer'];
const SCAFFOLDER = 'scaffolder';

// Local commands the scaffolder may run. Anything else, including installs and
// network commands, goes back to the skill to confirm with the user.
const SCAFFOLDER_BASH = [
  /^git( -C \S+)? (init|status|check-ignore|rev-parse)\b/,
  /^git( -C \S+)? branch --show-current$/,
  // Copying the Claude templates into a project's .claude/ folder, and nothing else.
  /^cp( -r)? "?\S*templates\/project-claude\/\S+"? "?\S*\.claude\/\S*"?$/,
  /^(mkdir|ls|pwd|grep|cat|head|test|wc|sort|cd)\b/,
  /^find\b(?!.*(-delete|-exec|-ok))/,
  /^gofmt -l\b/,
  /^true$/,
  // The same inspection commands under their PowerShell names.
  /^(Get-ChildItem|Get-Content|Get-Location|Select-String|Test-Path|Set-Location|Measure-Object|Select-Object|Sort-Object)\b/i,
];
const SHELL_TOOLS = ['Bash', 'PowerShell'];

function deny(reason) {
  process.stdout.write(
    JSON.stringify({
      hookSpecificOutput: {
        hookEventName: 'PreToolUse',
        permissionDecision: 'deny',
        permissionDecisionReason: `Project Genesis guard: ${reason}`,
      },
    }),
  );
  process.exit(0);
}

function readConfirmed(outputDir, slug) {
  try {
    const raw = fs.readFileSync(path.join(outputDir, slug, '.genesis', 'state.json'), 'utf8');
    const confirmed = JSON.parse(raw).confirmed;
    return Array.isArray(confirmed) ? confirmed : [];
  } catch {
    return [];
  }
}

function requirePrereqs(needed, confirmed, target) {
  const missing = needed.filter((stage) => !confirmed.includes(stage));
  if (missing.length > 0) {
    deny(`${target} needs these stages confirmed first: ${missing.join(', ')}. Run them, or /resume-project.`);
  }
}

function checkScaffolderBash(command) {
  const withoutSafeRedirects = command.replace(/2>\s*(\/dev\/null|\$null)|2>&1/g, '');
  if (/[>`]|\$\(/.test(withoutSafeRedirects)) {
    deny('the scaffolder can only run plain commands: no redirects or command substitution. Use Write for files.');
  }
  for (const segment of withoutSafeRedirects.split(/&&|\|\||;|\||\n/)) {
    const part = segment.trim();
    if (part && !SCAFFOLDER_BASH.some((allowed) => allowed.test(part))) {
      deny(`the scaffolder may not run "${part}". List it in your final response so the skill can ask the user.`);
    }
  }
}

function checkWrite(filePath, agent, cwd, projectDir) {
  const toPosix = (p) => path.resolve(cwd, p).replace(/\\/g, '/');
  const target = toPosix(filePath);
  const prefix = `${toPosix(projectDir)}/output/`;
  const insideOutput = target.toLowerCase().startsWith(prefix.toLowerCase());

  if (!insideOutput) {
    if (agent in AGENT_DOCS || agent === SCAFFOLDER) {
      deny(`${agent} may only write inside output/<slug>/, not ${target}.`);
    }
    return; // Main conversation: this is maintenance of the toolkit itself.
  }

  const [slug, ...rest] = target.slice(prefix.length).split('/');
  if (rest.length === 0) {
    if (agent in AGENT_DOCS || agent === SCAFFOLDER) deny(`${agent} may not write directly in output/.`);
    return;
  }

  const relative = rest.join('/');
  const confirmed = readConfirmed(prefix, slug);

  if (relative.toLowerCase().startsWith('.genesis/')) {
    if (agent) deny('only the main conversation records pipeline state.');
    return;
  }

  if (relative.toLowerCase().startsWith('docs/')) {
    const doc = rest.slice(1).join('/');
    if (agent === SCAFFOLDER) deny('the scaffolder must never write under docs/.');
    if (agent in AGENT_DOCS && !AGENT_DOCS[agent].includes(doc)) {
      deny(`${agent} may only write ${AGENT_DOCS[agent].join(', ')}, not ${doc}.`);
    }
    if (doc === 'DISCOVERY.md' && agent) deny('only the main conversation writes DISCOVERY.md.');
    requirePrereqs(DOC_PREREQS[doc] ?? DEFAULT_DOC_PREREQS, confirmed, `docs/${doc}`);
    return;
  }

  if (agent in AGENT_DOCS) deny(`${agent} may only write docs, not ${relative}.`);
  requirePrereqs(SCAFFOLD_PREREQS, confirmed, relative);
}

function main() {
  const input = JSON.parse(fs.readFileSync(0, 'utf8'));
  const agent = input.agent_type || '';
  const tool = input.tool_name;
  const toolInput = input.tool_input || {};
  const cwd = input.cwd || process.cwd();
  const projectDir = process.env.CLAUDE_PROJECT_DIR || cwd;

  if (SHELL_TOOLS.includes(tool)) {
    if (agent === SCAFFOLDER) checkScaffolderBash(String(toolInput.command || ''));
    return;
  }

  if (NO_WRITE_AGENTS.includes(agent)) deny(`${agent} never writes files.`);
  const filePath = toolInput.file_path || toolInput.notebook_path;
  if (filePath) checkWrite(filePath, agent, cwd, projectDir);
}

try {
  main();
} catch (error) {
  // A broken guard must not lock anyone out of the toolkit; say so and allow.
  process.stderr.write(`guard-pipeline: ${error.message}\n`);
}
