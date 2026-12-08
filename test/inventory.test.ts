import { test } from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, dirname } from 'node:path'
import { scanInstructions, scanInventory, shadowsFor, type Inventory, type ShadowSource, type SkillItem } from '../src/host/inventory.ts'

function tree(files: Record<string, string>): string {
  const base = mkdtempSync(join(tmpdir(), 'loadout-'))
  for (const [path, content] of Object.entries(files)) {
    const full = join(base, path)
    mkdirSync(dirname(full), { recursive: true })
    writeFileSync(full, content)
  }
  return base
}

function skill(name: string, description = `${name} skill`, extra = ''): string {
  return `---\nname: ${name}\ndescription: ${description}\n${extra}---\n# ${name}\n`
}

function homes(base: string) {
  return { dshHome: join(base, 'dsh'), agentsHome: join(base, 'agents') }
}

test('lists a global skill as on when no loadout.json exists', async (t) => {
  const base = tree({ 'agents/skills/tdd/SKILL.md': skill('tdd', 'Test first.') })
  t.after(() => rmSync(base, { recursive: true }))
  const inventory = await scanInventory(homes(base))
  assert.equal(inventory.skills.length, 1)
  assert.deepEqual(pick(inventory.skills[0]), {
    name: 'tdd',
    description: 'Test first.',
    level: 'global',
    source: 'user-agents',
    state: 'on',
    file: join(base, 'agents/skills/tdd/SKILL.md'),
    entry: join(base, 'agents/skills/tdd'),
  })
})

test('takes skill states from the loadout.json of the level the skill lives on', async (t) => {
  const base = tree({
    'agents/skills/tdd/SKILL.md': skill('tdd'),
    'dsh/skills/omarchy.md': skill('omarchy'),
    'agents/skills/grilling/SKILL.md': skill('grilling'),
    'agents/loadout.json': JSON.stringify({ skills: { tdd: 'manual', omarchy: 'off', local: 'off' } }),
    'repo/.agents/skills/local/SKILL.md': skill('local'),
    'repo/.agents/loadout.json': JSON.stringify({ skills: { grilling: 'off' } }),
  })
  t.after(() => rmSync(base, { recursive: true }))
  const inventory = await scanInventory({ ...homes(base), projectRoot: join(base, 'repo') })
  assert.deepEqual(states(inventory), { local: 'on', omarchy: 'off', tdd: 'manual', grilling: 'on' })
})

test('shadows registry winners only where the loadout.json of their level narrows the policy', () => {
  const on = { modelInvocable: true, userInvocable: true }
  const winner = (name: string, source: string, invocation = on): ShadowSource & { provider: string } => ({ name, description: `${name} d`, invocation, source, provider: 'filesystem', path: `/x/${name}/SKILL.md` })
  const winners = [
    winner('tdd', 'user-agents'),
    winner('off-one', 'custom'),
    winner('on-one', 'user-dsh'),
    winner('file-manual', 'user-agents', { modelInvocable: false, userInvocable: true }),
    winner('local', 'project-agents'),
    winner('global-says-off', 'project-dsh'),
  ]
  const shadows = shadowsFor(winners, {
    global: { skills: { tdd: 'manual', 'off-one': 'off', 'file-manual': 'manual', 'global-says-off': 'off' } },
    project: { skills: { local: 'off' } },
  })
  assert.deepEqual(shadows.map(s => [s.name, s.source, s.invocation]), [
    ['local', 'project-agents', { modelInvocable: false, userInvocable: false }],
    ['off-one', 'custom', { modelInvocable: false, userInvocable: false }],
    ['tdd', 'user-agents', { modelInvocable: false, userInvocable: true }],
  ])
  assert.deepEqual(shadows[2], { name: 'tdd', description: 'tdd d', invocation: { modelInvocable: false, userInvocable: true }, source: 'user-agents', path: '/x/tdd/SKILL.md' })
})

test('project skills are never shadowed without a project loadout', () => {
  const winners = [{ name: 'local', description: 'd', invocation: { modelInvocable: true, userInvocable: true }, source: 'project-agents' }]
  assert.deepEqual(shadowsFor(winners, { global: { skills: { local: 'off' } } }), [])
})

test('a skill marked disable-model-invocation in its file is manual and cannot be raised to on', async (t) => {
  const base = tree({
    'agents/skills/manual-one/SKILL.md': skill('manual-one', 'm', 'disable-model-invocation: "yes"\n'),
  })
  t.after(() => rmSync(base, { recursive: true }))
  const item = (await scanInventory(homes(base))).skills[0]!
  assert.equal(item.state, 'manual')
  assert.equal(item.fileManual, true)
})

test('a same-named skill with a lower rank wins; the loser is marked overridden and casts no shadow', async (t) => {
  const base = tree({
    'agents/skills/tdd/SKILL.md': skill('tdd', 'global'),
    'agents/loadout.json': JSON.stringify({ skills: { tdd: 'off' } }),
    'repo/.agents/skills/tdd/SKILL.md': skill('tdd', 'project'),
    'repo/.agents/skills/zz-tdd/SKILL.md': skill('tdd', 'same root, later entry'),
  })
  t.after(() => rmSync(base, { recursive: true }))
  const inventory = await scanInventory({ ...homes(base), projectRoot: join(base, 'repo') })
  const byDescription: Record<string, SkillItem> = Object.fromEntries(inventory.skills.map(s => [s.description, s]))
  assert.equal(byDescription['same root, later entry']?.overriddenBy, join(base, 'repo/.agents/skills/tdd/SKILL.md'))
  assert.equal(byDescription.project?.overriddenBy, undefined)
  assert.equal(byDescription.global?.overriddenBy, join(base, 'repo/.agents/skills/tdd/SKILL.md'))
  assert.equal(byDescription.global?.state, 'off')
  assert.equal(byDescription.project?.state, 'on')
})

test('lists flat rule files from all rule roots with ids by file name and switches from their level', async (t) => {
  const base = tree({
    'dsh/rules/russian-docs.md': '---\nname: Russian docs\ndescription: Write docs in Russian.\n---\nUse Russian.\n',
    'agents/rules/russian-docs.md': 'Same file name, other root.\n',
    'agents/rules/notes.txt': 'not a rule',
    'agents/rules/nested/deep.md': 'not flat',
    'agents/loadout.json': JSON.stringify({ rules: { 'dsh/russian-docs': false, 'project/style': false } }),
    'repo/.agents/rules/style.md': 'Short functions.\n',
  })
  t.after(() => rmSync(base, { recursive: true }))
  const inventory = await scanInventory({ ...homes(base), projectRoot: join(base, 'repo') })
  assert.deepEqual(inventory.rules.map(({ id, name, description, level, source, enabled, file, body }) => ({ id, name, description, level, source, enabled, file, body })), [
    { id: 'dsh/russian-docs', name: 'Russian docs', description: 'Write docs in Russian.', level: 'global', source: 'dsh', enabled: false, file: join(base, 'dsh/rules/russian-docs.md'), body: 'Use Russian.' },
    { id: 'agents/russian-docs', name: 'russian-docs', description: undefined, level: 'global', source: 'agents', enabled: true, file: join(base, 'agents/rules/russian-docs.md'), body: 'Same file name, other root.' },
    { id: 'project/style', name: 'style', description: undefined, level: 'project', source: 'project', enabled: true, file: join(base, 'repo/.agents/rules/style.md'), body: 'Short functions.' },
  ])
})

test('reports a malformed loadout.json on its level and treats that level as all on', async (t) => {
  const base = tree({
    'agents/skills/tdd/SKILL.md': skill('tdd'),
    'agents/loadout.json': '{ broken',
  })
  t.after(() => rmSync(base, { recursive: true }))
  const inventory = await scanInventory(homes(base))
  assert.match(inventory.levels.global.error ?? '', /loadout\.json/)
  assert.equal(inventory.levels.global.loadoutPath, join(base, 'agents/loadout.json'))
  assert.equal(inventory.skills[0]?.state, 'on')
})

test('scans custom roots as global, flat skill files, and skips $DSH_HOME/skills/.system and invalid files', async (t) => {
  const base = tree({
    'custom/flat.md': skill('flat'),
    'dsh/skills/.system/hidden/SKILL.md': skill('hidden'),
    'dsh/skills/no-frontmatter/SKILL.md': '# nothing\n',
    'dsh/skills/Bad_Name/SKILL.md': skill('Bad_Name'),
    'dsh/skills/bad-bool/SKILL.md': skill('bad-bool', 'd', 'disable-model-invocation: maybe\n'),
  })
  t.after(() => rmSync(base, { recursive: true }))
  const inventory = await scanInventory({ ...homes(base), customSkillDirs: [join(base, 'custom')] })
  assert.deepEqual(inventory.skills.map(s => [s.name, s.level, s.source, s.entry]), [
    ['flat', 'global', 'custom', join(base, 'custom/flat.md')],
  ])
})

test('marks skills inside an .asar archive as read-only', async (t) => {
  const base = tree({
    'app.asar/skills/dsh-doc/SKILL.md': skill('dsh-doc'),
    'agents/skills/tdd/SKILL.md': skill('tdd'),
  })
  t.after(() => rmSync(base, { recursive: true }))
  const inventory = await scanInventory({ ...homes(base), customSkillDirs: [join(base, 'app.asar/skills')] })
  assert.deepEqual(inventory.skills.map(s => [s.name, s.readOnly]), [['dsh-doc', true], ['tdd', false]])
})

test('lists the instruction files DSH loads: global AGENTS.md, then project candidates from the root down to the workspace', async (t) => {
  const base = tree({
    'dsh/AGENTS.md': 'dsh home',
    'dsh/CLAUDE.md': 'not a global candidate',
    'agents/AGENTS.md': 'agents home',
    'repo/.git/HEAD': 'ref',
    'repo/AGENTS.md': 'root',
    'repo/CLAUDE.local.md': 'root local',
    'repo/pkg/CLAUDE.md': 'pkg',
    'repo/pkg/app/AGENTS.local.md': 'app local',
    'repo/other/AGENTS.md': 'not on the chain',
  })
  t.after(() => rmSync(base, { recursive: true }))
  const inventory = await scanInventory({ ...homes(base), projectRoot: join(base, 'repo'), workspacePath: join(base, 'repo/pkg/app') })
  assert.deepEqual(inventory.instructions.map(({ name, level, location, file, loading }) => [name, level, location, file, loading]), [
    ['AGENTS.md', 'global', 'dsh', join(base, 'dsh/AGENTS.md'), 'always'],
    ['AGENTS.md', 'global', 'agents', join(base, 'agents/AGENTS.md'), 'always'],
    ['AGENTS.md', 'project', '.', join(base, 'repo/AGENTS.md'), 'always'],
    ['CLAUDE.local.md', 'project', '.', join(base, 'repo/CLAUDE.local.md'), 'always'],
    ['CLAUDE.md', 'project', 'pkg', join(base, 'repo/pkg/CLAUDE.md'), 'always'],
    ['AGENTS.local.md', 'project', 'pkg/app', join(base, 'repo/pkg/app/AGENTS.local.md'), 'always'],
  ])
})

test('without a workspace path the chain is the project root alone, and its subfolders load on demand', async (t) => {
  const base = tree({ 'repo/AGENTS.md': 'root', 'repo/sub/AGENTS.md': 'nested' })
  t.after(() => rmSync(base, { recursive: true }))
  const inventory = await scanInventory({ ...homes(base), projectRoot: join(base, 'repo') })
  assert.deepEqual(projectFiles(inventory.instructions), [
    ['.', 'AGENTS.md', 'always'],
    ['sub', 'AGENTS.md', 'on-demand'],
  ])
})

function git(dir: string, ...args: string[]): void {
  execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@example.com', '-c', 'advice.addEmbeddedRepo=false', ...args], { cwd: dir, stdio: 'ignore' })
}

function projectFiles(instructions: Inventory['instructions']): Array<[string, string, string]> {
  return instructions.filter(item => item.level === 'project').map(item => [item.location, item.name, item.loading])
}

test('lists instruction files below the workspace folder on demand, grouped by folder after the chain', async (t) => {
  const base = tree({
    'repo/AGENTS.md': 'root',
    'repo/.gitignore': 'dist/\n*.local.md\n',
    'repo/pkg/AGENTS.md': 'workspace',
    'repo/pkg/zeta/AGENTS.md': 'zeta',
    'repo/pkg/api/CLAUDE.md': 'api',
    'repo/pkg/api/AGENTS.local.md': 'ignored file, shown',
    'repo/pkg/api/src/deep/AGENTS.md': 'deep',
    'repo/pkg/api-v2/AGENTS.md': 'sibling of api',
    'repo/pkg/dist/AGENTS.md': 'ignored folder',
    'repo/pkg/node_modules/dep/AGENTS.md': 'never scanned',
    'repo/other/AGENTS.md': 'outside the workspace',
  })
  t.after(() => rmSync(base, { recursive: true }))
  const repo = join(base, 'repo')
  git(repo, 'init', '-q')
  git(repo, 'add', 'AGENTS.md', 'pkg/AGENTS.md', 'pkg/api/CLAUDE.md')
  const instructions = await scanInstructions({ ...homes(base), projectRoot: repo, workspacePath: join(repo, 'pkg') })
  assert.deepEqual(projectFiles(instructions), [
    ['.', 'AGENTS.md', 'always'],
    ['pkg', 'AGENTS.md', 'always'],
    ['pkg/api', 'CLAUDE.md', 'on-demand'],
    ['pkg/api', 'AGENTS.local.md', 'on-demand'],
    ['pkg/api/src/deep', 'AGENTS.md', 'on-demand'],
    ['pkg/api-v2', 'AGENTS.md', 'on-demand'],
    ['pkg/zeta', 'AGENTS.md', 'on-demand'],
  ])
  assert.equal(instructions.find(item => item.location === 'pkg/api/src/deep')?.file, join(repo, 'pkg/api/src/deep/AGENTS.md'))
})

test('skips a tracked node_modules folder', async (t) => {
  const base = tree({ 'repo/node_modules/dep/AGENTS.md': 'vendored', 'repo/lib/AGENTS.md': 'lib' })
  t.after(() => rmSync(base, { recursive: true }))
  const repo = join(base, 'repo')
  git(repo, 'init', '-q')
  git(repo, 'add', '.')
  assert.deepEqual(projectFiles(await scanInstructions({ ...homes(base), projectRoot: repo })), [['lib', 'AGENTS.md', 'on-demand']])
})

test('scans nested repositories with their own ignore rules and keeps locations relative to the project root', async (t) => {
  const base = tree({
    'repo/a.txt': 'a',
    'repo/emb/AGENTS.md': 'embedded root',
    'repo/emb/.gitignore': 'out/\n',
    'repo/emb/in/AGENTS.md': 'embedded nested',
    'repo/emb/out/AGENTS.md': 'ignored by the embedded repository',
    'repo/sub/CLAUDE.md': 'submodule root',
    'repo/sub/deep/inner/AGENTS.md': 'submodule nested',
  })
  t.after(() => rmSync(base, { recursive: true }))
  const repo = join(base, 'repo')
  git(join(repo, 'emb'), 'init', '-q')
  git(join(repo, 'sub'), 'init', '-q')
  git(join(repo, 'sub'), 'add', '.')
  git(join(repo, 'sub'), 'commit', '-qm', 'init')
  git(repo, 'init', '-q')
  git(repo, 'add', 'a.txt', 'sub')
  assert.deepEqual(projectFiles(await scanInstructions({ ...homes(base), projectRoot: repo })), [
    ['emb', 'AGENTS.md', 'on-demand'],
    ['emb/in', 'AGENTS.md', 'on-demand'],
    ['sub', 'CLAUDE.md', 'on-demand'],
    ['sub/deep/inner', 'AGENTS.md', 'on-demand'],
  ])
})

test('outside a Git repository walks every folder except .git and node_modules', async (t) => {
  const base = tree({
    'repo/build/AGENTS.md': 'no .gitignore applies',
    'repo/.git/AGENTS.md': 'never scanned',
    'repo/node_modules/dep/AGENTS.md': 'never scanned',
    'repo/b/c/CLAUDE.md': 'nested',
  })
  t.after(() => rmSync(base, { recursive: true }))
  assert.deepEqual(projectFiles(await scanInstructions({ ...homes(base), projectRoot: join(base, 'repo') })), [
    ['b/c', 'CLAUDE.md', 'on-demand'],
    ['build', 'AGENTS.md', 'on-demand'],
  ])
})

test('a repository met by the walk is listed through Git with its own ignore rules', async (t) => {
  const base = tree({
    'repo/inner/AGENTS.md': 'inner root',
    'repo/inner/.gitignore': 'out/\n',
    'repo/inner/out/AGENTS.md': 'ignored by the inner repository',
    'repo/inner/src/CLAUDE.md': 'inner nested',
  })
  t.after(() => rmSync(base, { recursive: true }))
  git(join(base, 'repo/inner'), 'init', '-q')
  assert.deepEqual(projectFiles(await scanInstructions({ ...homes(base), projectRoot: join(base, 'repo') })), [
    ['inner', 'AGENTS.md', 'on-demand'],
    ['inner/src', 'CLAUDE.md', 'on-demand'],
  ])
})

test('reads the skill version from metadata.version, else from a top-level version', async (t) => {
  const base = tree({
    'agents/skills/spec/SKILL.md': skill('spec', 'd', 'metadata:\n  version: "3.0.0"\n'),
    'agents/skills/flat/SKILL.md': skill('flat', 'd', 'version: 1.2\n'),
    'agents/skills/both/SKILL.md': skill('both', 'd', 'version: 9\nmetadata:\n  version: 2.0.0\n'),
    'agents/skills/none/SKILL.md': skill('none'),
    'agents/skills/blank/SKILL.md': skill('blank', 'd', 'metadata:\n  version: ""\n'),
  })
  t.after(() => rmSync(base, { recursive: true }))
  const inventory = await scanInventory(homes(base))
  assert.deepEqual(Object.fromEntries(inventory.skills.map(s => [s.name, s.version])), {
    blank: undefined, both: '2.0.0', flat: '1.2', none: undefined, spec: '3.0.0',
  })
})

function states(inventory: Inventory) {
  return Object.fromEntries(inventory.skills.map(s => [s.name, s.state]))
}

function pick(item: SkillItem | undefined) {
  if (item === undefined) return undefined
  const { name, description, level, source, state, file, entry } = item
  return { name, description, level, source, state, file, entry }
}
