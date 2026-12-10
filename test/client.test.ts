/**
 * The built client bundle, loaded the way the DSH module loader loads it:
 * a classic script calling `window.__ModuleLoader__.load({ id, factory })`,
 * whose factory gets `require` for the shell's module table. The page then
 * renders with real React into jsdom against a fake Host. Run `npm run
 * build` first (`npm test` does).
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { JSDOM } from 'jsdom'
import type { ComponentType } from 'react'
import type { IndexView, Requests, StateView } from '../src/shared/api.ts'
import { en } from '../src/client/locale.ts'

const require = createRequire(import.meta.url)
const BUNDLE = new URL('../lib/client.js', import.meta.url)

interface Registration {
  id: string
  factory(require: (name: string) => unknown): { inject: string[], apply(ctx: unknown): void }
}

function loadBundle() {
  const dom = new JSDOM('<!doctype html><html><head></head><body><div id="root"></div></body></html>', { url: 'http://127.0.0.1/app/' })
  const window = dom.window as unknown as Window & typeof globalThis & { __ModuleLoader__: { load(r: Registration): void } }
  Object.assign(globalThis, { window, document: window.document, IS_REACT_ACT_ENVIRONMENT: true })
  let registration: Registration | undefined
  window.__ModuleLoader__ = { load: (r) => { registration = r } }
  window.eval(readFileSync(BUNDLE, 'utf8'))
  assert.ok(registration, 'the bundle registers itself through __ModuleLoader__.load')
  const shellModules: Record<string, unknown> = { 'react': require('react'), 'react/jsx-runtime': require('react/jsx-runtime') }
  const plugin = registration.factory((name) => {
    if (!(name in shellModules)) throw new Error(`module "${name}" is not in the shell module table`)
    return shellModules[name]
  })
  return { window, registration, plugin }
}

const indexView: IndexView = {
  sourcesPath: '/home/me/.agents/loadout-indexes.json',
  sources: [{ source: 'owner/repo', kind: 'git', title: 'Team skills', fetchedAt: 1, itemCount: 2 }],
  entries: [
    { source: 'owner/repo', kind: 'skill', name: 'tdd', description: 'Test first', version: '1.0.0', tags: ['testing'], installs: [] },
    { source: 'owner/repo', kind: 'rule', name: 'style', description: 'Short functions', tags: [], installs: [] },
  ],
}

function fakeHost(window: Window, state: (body: Requests['state']) => StateView, index: IndexView = indexView, values: Record<string, unknown> = {}) {
  const calls: Array<[string, unknown]> = []
  // In a browser `window` is `globalThis`; here the bundle reads the global, so replace both.
  globalThis.fetch = window.fetch = async (url: RequestInfo | URL, init?: RequestInit) => {
    const op = String(url).split('/').pop() ?? ''
    const body = JSON.parse(String(init?.body ?? '{}')) as Requests['state']
    calls.push([op, body])
    const given = values[op]
    // A function value answers per request and may return a promise to hold the answer back.
    const value = op in values ? await (typeof given === 'function' ? (given as (body: unknown) => unknown)(body) : given)
      : op === 'state' ? state(body)
      : op === 'index-refresh' || op === 'index-state' ? index
      : op === 'index-remove-source' ? { ...index, sources: [], entries: [] }
      : op === 'index-install' ? { source: 'owner/repo', kind: 'skill', name: 'tdd', level: 'global', path: '/home/me/.agents/skills/tdd', action: 'installed' }
      : op === 'mcp-probe' ? { ok: true, serverName: 'mcp-servers/everything', serverVersion: '1.0.0', tools: ['echo', 'add'], truncated: false, durationMs: 120 }
      : { ok: true }
    const envelope = value instanceof Error ? { ok: false, error: { code: value.name, message: value.message } } : { ok: true, value }
    return new Response(JSON.stringify(envelope), { headers: { 'content-type': 'application/json' } })
  }
  return calls
}

const level = (root: string) => ({
  loadoutPath: `${root}/loadout.json`,
  skills: [{ name: 'tdd', description: 'Test first', version: '3.0.0', source: 'user-agents' as const, state: 'manual' as const, fileManual: false, readOnly: false, file: `${root}/skills/tdd/SKILL.md`, entry: `${root}/skills/tdd` }],
  rules: [{ id: 'agents/style', name: 'style', source: 'agents' as const, enabled: true, file: `${root}/rules/style.md` }],
  instructions: [{ name: 'AGENTS.md', location: 'agents', file: `${root}/AGENTS.md` }],
  mcp: [
    {
      name: 'everything', source: 'profile' as const, transport: 'stdio' as const, endpoint: 'npx -y @modelcontextprotocol/server-everything', enabled: true,
      status: { state: 'connected' as const, toolCount: 2 },
      tools: [{ name: 'mcp__everything__echo', title: 'echo', description: 'Echo back' }, { name: 'mcp__everything__add', title: 'add', description: 'Add numbers' }],
    },
    { name: 'docs', source: 'plugin' as const, enabled: true, status: { state: 'failed' as const, reason: 'gave-up', error: 'ECONNREFUSED' }, tools: [] },
  ],
})

test('the bundle registers as dsh-loadout-manager and needs only React from the shell', () => {
  const { registration, plugin } = loadBundle()
  assert.equal(registration.id, 'dsh-loadout-manager')
  assert.deepEqual(plugin.inject, ['slots', 'locale'])
  const style = document.querySelector('style[data-plugin="dsh-loadout-manager"]')
  assert.ok(style?.textContent?.includes('--dsw-alias-'), 'styles are injected as one tagged <style> and use theme tokens')
})

test('apply registers the locale, the main panel, and the sidebar entry', () => {
  const { plugin } = loadBundle()
  const locales: string[] = []
  const slots: Array<{ name: string, id?: string, key?: string, order?: number, label?: string }> = []
  plugin.apply({
    effect: (f: () => unknown) => f(),
    inject: () => {},
    locale: { register: (ns: string, locale: string) => { locales.push(`${ns}:${locale}`); return () => {} }, bind: () => (key: string) => key },
    slots: {
      inject: (_name: string, f: () => unknown) => f(),
      register: (options: { name: string, id?: string, key?: string, order?: number, label?: () => string }) => {
        slots.push({ name: options.name, id: options.id, key: options.key, order: options.order, label: options.label?.() })
      },
    },
  })
  assert.deepEqual(locales, ['loadout:en', 'loadout:ru', 'loadout:zh'])
  assert.deepEqual(slots, [
    { name: 'main', id: undefined, key: 'loadout', order: undefined, label: undefined },
    { name: 'sidebar.panellist', id: 'loadout', key: undefined, order: 20, label: 'nav' },
    { name: 'plugins.row.config', id: undefined, key: 'dsh-loadout-manager#loadout', order: undefined, label: undefined },
  ])
})

test('the header gear opens the plugin on the Plugins page while the navigation service is up', async () => {
  const { plugin } = loadBundle()
  let main: { inject?: () => Record<string, unknown> } | undefined
  let Page: ComponentType<Record<string, unknown>> | undefined
  let withNavigation: ((inner: unknown) => void) | undefined
  plugin.apply({
    effect: (f: () => unknown) => f(),
    inject: (deps: string[], callback: (inner: unknown) => void) => { if (deps.includes('pluginNavigation')) withNavigation = callback },
    locale: { register: () => () => {}, bind: () => (key: string) => key },
    slots: {
      inject: (_n: string, f: () => unknown) => f(),
      register: (o: { name: string, inject?: () => Record<string, unknown> }, c: ComponentType<Record<string, unknown>>) => { if (o.name === 'main') { main = o; Page = c } },
    },
  })
  assert.ok(Page && main?.inject && withNavigation, 'the page gets an inject face and the plugin waits for pluginNavigation')

  const React = require('react') as typeof import('react')
  const { createRoot } = require('react-dom/client') as typeof import('react-dom/client')
  const { act } = require('react-dom/test-utils') as { act(callback: () => Promise<void>): Promise<void> }
  const t = (key: keyof typeof en, params?: Record<string, unknown>) => en[key].replace(/\{(\w+)\}/g, (_m, name: string) => String(params?.[name] ?? ''))
  const root = createRoot(document.getElementById('root')!)
  const gear = () => document.getElementById('dshlo-plugin-settings') as HTMLButtonElement | null
  await act(async () => { root.render(React.createElement(Page!, { t, ...main!.inject!() })) })
  assert.equal(gear(), null, 'without pluginNavigation there is no settings button')

  const opened: string[] = []
  const disposers: Array<() => void> = []
  await act(async () => {
    withNavigation!({
      effect: (f: () => () => void) => { disposers.push(f()) },
      pluginNavigation: { openBundle: (name: string) => { opened.push(name) }, openList: () => {} },
    })
  })
  assert.equal(gear()?.getAttribute('aria-label'), 'Plugin settings')
  await act(async () => { gear()!.click() })
  assert.deepEqual(opened, ['dsh-loadout-manager'])

  await act(async () => { (document.getElementById('dshlo-open-catalog') as HTMLButtonElement).click() })
  assert.ok(gear(), 'the button stays on the Catalog subpage')

  await act(async () => { for (const dispose of disposers) dispose() })
  assert.equal(gear(), null, 'the button goes away with the service')
  await act(async () => { root.unmount() })
})

test('the plugin configuration page switches autoUpdate through the Host form', async () => {
  const { plugin } = loadBundle()
  let Config: ComponentType<Record<string, unknown>> | undefined
  plugin.apply({
    effect: (f: () => unknown) => f(),
    inject: () => {},
    locale: { register: () => () => {}, bind: () => (key: string) => key },
    slots: {
      inject: (_n: string, f: () => unknown) => f(),
      register: (o: { name: string }, c: ComponentType<Record<string, unknown>>) => { if (o.name === 'plugins.row.config') Config = c },
    },
  })
  assert.ok(Config)

  const React = require('react') as typeof import('react')
  const { createRoot } = require('react-dom/client') as typeof import('react-dom/client')
  const { act } = require('react-dom/test-utils') as { act(callback: () => Promise<void>): Promise<void> }
  const t = (key: keyof typeof en) => en[key]
  const writes: Array<[unknown, unknown]> = []
  const form = {
    state: { status: 'ready' as const, value: { autoUpdate: false }, revision: 7, writable: true },
    mutate: async (ops: unknown, revision?: number) => { writes.push([ops, revision]); return true },
  }
  const root = createRoot(document.getElementById('root')!)
  const settle = (): Promise<void> => act(async () => { await new Promise(resolve => setTimeout(resolve, 0)) })

  // The summary view is a one-liner for a row without its own description.
  await act(async () => { root.render(React.createElement(Config!, { view: 'summary', form, t })) })
  assert.ok(document.querySelector('[role=switch]') === null, 'the summary view has no switch')
  assert.ok(document.body.textContent?.includes(en['config.autoUpdate.title']))

  await act(async () => { root.render(React.createElement(Config!, { view: 'page', form, t })) })
  const toggle = document.querySelector('[role=switch]') as HTMLButtonElement
  assert.equal(toggle.getAttribute('aria-checked'), 'false')
  await act(async () => { toggle.click() })
  await settle()
  assert.deepEqual(writes, [[[{ op: 'set', path: ['autoUpdate'], value: true }], 7]])
  await act(async () => { root.unmount() })
})

test('the page switches tabs and scope and asks the Host for the chosen workspace', async () => {
  const { window, plugin } = loadBundle()
  window.localStorage.clear()
  const calls = fakeHost(window, body => body.workspacePath === undefined
    ? { global: level('/home/me/.agents') }
    : { global: level('/home/me/.agents'), workspace: { path: body.workspacePath, projectRoot: body.workspacePath, ...level(`${body.workspacePath}/.agents`) } })
  let Page: ComponentType<Record<string, unknown>> | undefined
  plugin.apply({
    effect: (f: () => unknown) => f(),
    inject: () => {},
    locale: { register: () => () => {}, bind: () => (key: string) => key },
    slots: { inject: (_n: string, f: () => unknown) => f(), register: (o: { name: string }, c: ComponentType<Record<string, unknown>>) => { if (o.name === 'main') Page = c } },
  })
  assert.ok(Page)
  const React = require('react') as typeof import('react')
  const { createRoot } = require('react-dom/client') as typeof import('react-dom/client')
  // React 18, as in the DSH shell: act lives in react-dom/test-utils.
  const { act } = require('react-dom/test-utils') as { act(callback: () => Promise<void>): Promise<void> }
  const t = (key: keyof typeof en, params?: Record<string, unknown>) => en[key].replace(/\{(\w+)\}/g, (_m, name: string) => String(params?.[name] ?? ''))
  const workspaces = [{ workspaceId: 'w1', path: '/work/repo', title: 'repo' }]
  const root = createRoot(document.getElementById('root')!)
  const settle = () => act(async () => { await new Promise(resolve => setTimeout(resolve, 0)) })
  const tabs = () => [...document.querySelectorAll('[role=tab]')].map(tab => `${tab.textContent}${tab.getAttribute('aria-selected') === 'true' ? '*' : ''}`)
  const names = () => [...document.querySelectorAll('h3')].map(h => h.textContent)

  await act(async () => { root.render(React.createElement(Page!, { t, useWorkspaces: (select: (s: { items: typeof workspaces }) => unknown) => select({ items: workspaces }) })) })
  await settle()
  assert.deepEqual(tabs(), ['Skills1*', 'Instructions2', 'MCP2'])
  assert.deepEqual(names(), ['~/.agents/skills'])
  const version = document.querySelector('[title="Version 3.0.0"]')
  assert.equal(version?.textContent, 'v3.0.0', 'the skill row shows its frontmatter version')

  await act(async () => { (document.getElementById('dshlo-tab-rules') as HTMLButtonElement).click() })
  assert.deepEqual(tabs(), ['Skills1', 'Instructions2*', 'MCP2'])
  assert.deepEqual([...document.querySelectorAll('h2')].map(h => h.textContent), ['Instruction files', 'Rules'])
  assert.ok(document.body.textContent?.includes('Always loaded'))

  const select = document.querySelector('select')!
  await act(async () => {
    select.value = '/work/repo'
    select.dispatchEvent(new window.Event('change', { bubbles: true }))
  })
  await settle()
  assert.deepEqual(calls.map(([op, body]) => [op, body]), [['state', {}], ['state', { workspacePath: '/work/repo' }]])
  assert.equal(window.localStorage.getItem('dsh-loadout-manager.scope'), '/work/repo')
  assert.ok(document.body.textContent?.includes('/work/repo/.agents/loadout.json'))

  await act(async () => { (document.getElementById('dshlo-tab-mcp') as HTMLButtonElement).click() })
  const text = () => document.body.textContent ?? ''
  assert.deepEqual(names(), ['Profile servers', 'From plugins'])
  assert.ok(text().includes('Connected, tools: 2') && text().includes('ECONNREFUSED'))
  assert.ok(text().includes('hides or shows a server\'s tools for agents in this workspace'), 'the workspace note explains hiding')
  const button = (label: string) => [...document.querySelectorAll('button')].find(b => b.textContent === label)!
  await act(async () => { button('Tools (2)').click() })
  assert.ok(text().includes('echo') && text().includes('Add numbers'))
  await act(async () => { button('Check').click() })
  await settle()
  assert.ok(text().includes('mcp-servers/everything 1.0.0 answered in 120 ms, tools: 2'))
  const switches = [...document.querySelectorAll('[role=switch]')] as HTMLButtonElement[]
  assert.equal(switches.length, 2)
  await act(async () => { switches[0]!.click() })
  await settle()
  assert.deepEqual(calls.filter(([op]) => op.startsWith('mcp-')), [
    ['mcp-probe', { name: 'everything' }],
    ['mcp-set', { workspacePath: '/work/repo', name: 'everything', enabled: false }],
  ])
  await act(async () => { root.unmount() })
})

test('the catalog subpage lists indexed skills and installs one into the current scope', async () => {
  const { window, plugin } = loadBundle()
  window.localStorage.clear()
  const calls = fakeHost(window, () => ({ global: level('/home/me/.agents') }))
  let Page: ComponentType<Record<string, unknown>> | undefined
  plugin.apply({
    effect: (f: () => unknown) => f(),
    inject: () => {},
    locale: { register: () => () => {}, bind: () => (key: string) => key },
    slots: { inject: (_n: string, f: () => unknown) => f(), register: (o: { name: string }, c: ComponentType<Record<string, unknown>>) => { if (o.name === 'main') Page = c } },
  })
  const React = require('react') as typeof import('react')
  const { createRoot } = require('react-dom/client') as typeof import('react-dom/client')
  const { act } = require('react-dom/test-utils') as { act(callback: () => Promise<void>): Promise<void> }
  const t = (key: keyof typeof en, params?: Record<string, unknown>) => en[key].replace(/\{(\w+)\}/g, (_m, name: string) => String(params?.[name] ?? ''))
  const root = createRoot(document.getElementById('root')!)
  const settle = () => act(async () => { await new Promise(resolve => setTimeout(resolve, 0)) })
  const text = () => document.body.textContent ?? ''
  await act(async () => { root.render(React.createElement(Page!, { t, useWorkspaces: () => [] })) })
  await settle()

  await act(async () => { (document.getElementById('dshlo-open-catalog') as HTMLButtonElement).click() })
  await settle()
  assert.deepEqual(calls.filter(([op]) => op.startsWith('index-')).map(([op]) => op), ['index-refresh'])
  assert.ok(text().includes('Team skills') && text().includes('tdd') && text().includes('Test first'))
  assert.ok(text().includes('Install'))

  const button = (label: string) => [...document.querySelectorAll('button')].find(item => item.textContent === label)!
  await act(async () => { button('Install').click() })
  await settle()
  assert.deepEqual(calls.filter(([op]) => op === 'index-install'), [
    ['index-install', { source: 'owner/repo', kind: 'skill', name: 'tdd', force: false }],
  ])
  assert.deepEqual(calls.filter(([op]) => op === 'index-state').length, 1)
  assert.ok(document.querySelector('nav[aria-label="Breadcrumbs"]'), 'the catalog page has breadcrumbs')
  assert.equal(document.querySelectorAll('[role=tab]').length, 0, 'the catalog subpage has no kind tabs')
  await act(async () => { (document.getElementById('dshlo-back') as HTMLButtonElement).click() })
  await settle()
  assert.equal(document.querySelectorAll('[role=tab]').length, 3, 'Back returns to the loadout tabs')
  await act(async () => { root.unmount() })
})

test('the catalog subpage removes an installed copy after confirmation', async () => {
  const { window, plugin } = loadBundle()
  window.localStorage.clear()
  const installed: IndexView = {
    ...indexView,
    entries: [{
      ...indexView.entries[0]!,
      installs: [{ level: 'global', version: '1.0.0', installedAt: 1, updateAvailable: false, modified: false, foreign: false, unmanaged: false, installedFrom: 'owner/repo', path: '/home/me/.agents/skills/tdd' }],
    }],
  }
  const movedTo = '/home/me/.dsh/.trash/2026-11-27T10-15-00/tdd'
  const calls = fakeHost(window, () => ({ global: level('/home/me/.agents') }), installed, { remove: { path: '/home/me/.agents/skills/tdd', trashed: true, movedTo } })
  let Page: ComponentType<Record<string, unknown>> | undefined
  plugin.apply({
    effect: (f: () => unknown) => f(),
    inject: () => {},
    locale: { register: () => () => {}, bind: () => (key: string) => key },
    slots: { inject: (_n: string, f: () => unknown) => f(), register: (o: { name: string }, c: ComponentType<Record<string, unknown>>) => { if (o.name === 'main') Page = c } },
  })
  const React = require('react') as typeof import('react')
  const { createRoot } = require('react-dom/client') as typeof import('react-dom/client')
  const { act } = require('react-dom/test-utils') as { act(callback: () => Promise<void>): Promise<void> }
  const t = (key: keyof typeof en, params?: Record<string, unknown>) => en[key].replace(/\{(\w+)\}/g, (_m, name: string) => String(params?.[name] ?? ''))
  const root = createRoot(document.getElementById('root')!)
  const settle = () => act(async () => { await new Promise(resolve => setTimeout(resolve, 0)) })
  const text = () => document.body.textContent ?? ''
  const button = (label: string) => [...document.querySelectorAll('button')].find(item => item.textContent === label)!
  await act(async () => { root.render(React.createElement(Page!, { t, useWorkspaces: () => [] })) })
  await settle()
  await act(async () => { (document.getElementById('dshlo-open-catalog') as HTMLButtonElement).click() })
  await settle()

  const remove = document.querySelector('button[aria-label="Delete"]') as HTMLButtonElement
  assert.ok(remove, 'an installed entry has a delete button')
  await act(async () => { remove.click() })
  assert.ok(text().includes('Move to the trash?'))
  assert.equal(calls.filter(([op]) => op === 'remove').length, 0, 'removal waits for confirmation')

  await act(async () => { button('Move to trash').click() })
  await settle()
  assert.deepEqual(calls.filter(([op]) => op === 'remove'), [['remove', { path: '/home/me/.agents/skills/tdd' }]])
  assert.deepEqual(calls.filter(([op]) => op === 'index-state').length, 1)
  assert.ok(text().includes(`The system trash is unavailable, so tdd was moved to ${movedTo}.`), 'the row says where the copy went')
  await act(async () => { root.unmount() })
})

test('a skill deleted without the system trash leaves a notice with its new path', async () => {
  const { window, plugin } = loadBundle()
  window.localStorage.clear()
  const movedTo = '/home/me/.dsh/.trash/2026-11-27T10-15-00/tdd'
  const calls = fakeHost(window, () => ({ global: level('/home/me/.agents') }), indexView, { remove: { path: '/home/me/.agents/skills/tdd', trashed: true, movedTo } })
  let Page: ComponentType<Record<string, unknown>> | undefined
  plugin.apply({
    effect: (f: () => unknown) => f(),
    inject: () => {},
    locale: { register: () => () => {}, bind: () => (key: string) => key },
    slots: { inject: (_n: string, f: () => unknown) => f(), register: (o: { name: string }, c: ComponentType<Record<string, unknown>>) => { if (o.name === 'main') Page = c } },
  })
  const React = require('react') as typeof import('react')
  const { createRoot } = require('react-dom/client') as typeof import('react-dom/client')
  const { act } = require('react-dom/test-utils') as { act(callback: () => Promise<void>): Promise<void> }
  const t = (key: keyof typeof en, params?: Record<string, unknown>) => en[key].replace(/\{(\w+)\}/g, (_m, name: string) => String(params?.[name] ?? ''))
  const root = createRoot(document.getElementById('root')!)
  const settle = () => act(async () => { await new Promise(resolve => setTimeout(resolve, 0)) })
  const text = () => document.body.textContent ?? ''
  const button = (label: string) => [...document.querySelectorAll('button')].find(item => item.textContent === label)!
  await act(async () => { root.render(React.createElement(Page!, { t, useWorkspaces: () => [] })) })
  await settle()

  await act(async () => { (document.querySelector('button[aria-label="Delete"]') as HTMLButtonElement).click() })
  await act(async () => { button('Move to trash').click() })
  await settle()
  assert.deepEqual(calls.filter(([op]) => op === 'remove'), [['remove', { path: '/home/me/.agents/skills/tdd' }]])
  const notice = `The system trash is unavailable, so tdd was moved to ${movedTo}.`
  assert.equal(document.querySelector('[role="status"]')?.textContent?.includes(notice), true, 'the notice outlives the deleted row')

  await act(async () => { (document.getElementById('dshlo-tab-mcp') as HTMLButtonElement).click() })
  assert.equal(text().includes(notice), false, 'another tab does not show it')
  await act(async () => { (document.getElementById('dshlo-tab-skills') as HTMLButtonElement).click() })
  assert.equal(text().includes(notice), true)

  await act(async () => { button('Dismiss').click() })
  assert.equal(text().includes(movedTo), false)
  await act(async () => { root.unmount() })
})

test('a locally changed update asks for confirmation before replacing the copy', async () => {
  const { window, plugin } = loadBundle()
  window.localStorage.clear()
  const changed: IndexView = {
    ...indexView,
    entries: [{
      ...indexView.entries[0]!,
      installs: [{ level: 'global', version: '0.9.0', installedAt: 1, updateAvailable: true, modified: true, foreign: false, unmanaged: false, installedFrom: 'owner/repo', path: '/home/me/.agents/skills/tdd' }],
    }],
  }
  const calls = fakeHost(window, () => ({ global: level('/home/me/.agents') }), changed)
  let Page: ComponentType<Record<string, unknown>> | undefined
  plugin.apply({
    effect: (f: () => unknown) => f(),
    inject: () => {},
    locale: { register: () => () => {}, bind: () => (key: string) => key },
    slots: { inject: (_n: string, f: () => unknown) => f(), register: (o: { name: string }, c: ComponentType<Record<string, unknown>>) => { if (o.name === 'main') Page = c } },
  })
  const React = require('react') as typeof import('react')
  const { createRoot } = require('react-dom/client') as typeof import('react-dom/client')
  const { act } = require('react-dom/test-utils') as { act(callback: () => Promise<void>): Promise<void> }
  const t = (key: keyof typeof en, params?: Record<string, unknown>) => en[key].replace(/\{(\w+)\}/g, (_m, name: string) => String(params?.[name] ?? ''))
  const root = createRoot(document.getElementById('root')!)
  const settle = () => act(async () => { await new Promise(resolve => setTimeout(resolve, 0)) })
  const text = () => document.body.textContent ?? ''
  const button = (label: string) => [...document.querySelectorAll('button')].find(item => item.textContent === label)!
  await act(async () => { root.render(React.createElement(Page!, { t, useWorkspaces: () => [] })) })
  await settle()
  await act(async () => { (document.getElementById('dshlo-open-catalog') as HTMLButtonElement).click() })
  await settle()
  await act(async () => { button('Update').click() })
  assert.ok(text().includes('This copy has local changes. Updating replaces them.'))
  assert.equal(calls.filter(([op]) => op === 'index-install').length, 0)
  await act(async () => { button('Replace and update').click() })
  await settle()
  assert.deepEqual(calls.filter(([op]) => op === 'index-install'), [
    ['index-install', { source: 'owner/repo', kind: 'skill', name: 'tdd', force: true }],
  ])
  await act(async () => { root.unmount() })
})

/** Render the Loadout Manager page with `index` for the Catalog and return helpers to drive it. */
async function openPage(index: IndexView = indexView, values: Record<string, unknown> = {}, state: (body: Requests['state']) => StateView = () => ({ global: level('/home/me/.agents') }), { strict = false } = {}) {
  const { window, plugin } = loadBundle()
  window.localStorage.clear()
  const calls = fakeHost(window, state, index, values)
  let Page: ComponentType<Record<string, unknown>> | undefined
  plugin.apply({
    effect: (f: () => unknown) => f(),
    inject: () => {},
    locale: { register: () => () => {}, bind: () => (key: string) => key },
    slots: { inject: (_n: string, f: () => unknown) => f(), register: (o: { name: string }, c: ComponentType<Record<string, unknown>>) => { if (o.name === 'main') Page = c } },
  })
  const React = require('react') as typeof import('react')
  const { createRoot } = require('react-dom/client') as typeof import('react-dom/client')
  const { act } = require('react-dom/test-utils') as { act(callback: () => Promise<void>): Promise<void> }
  const t = (key: keyof typeof en, params?: Record<string, unknown>) => en[key].replace(/\{(\w+)\}/g, (_m, name: string) => String(params?.[name] ?? ''))
  const root = createRoot(document.getElementById('root')!)
  const settle = () => act(async () => { await new Promise(resolve => setTimeout(resolve, 0)) })
  const page = React.createElement(Page!, { t, useWorkspaces: () => [] })
  await act(async () => { root.render(strict ? React.createElement(React.StrictMode, null, page) : page) })
  await settle()
  return {
    calls,
    act,
    settle,
    text: () => document.body.textContent ?? '',
    button: (label: string) => [...document.querySelectorAll('button')].find(item => item.textContent === label)!,
    confirmButton: () => document.querySelector('button[data-tone="dangerText"]') as HTMLButtonElement,
    unmount: () => act(async () => { root.unmount() }),
  }
}

/** Render the page with `index`, open the Catalog subpage, and return helpers to drive it. */
async function openCatalog(index: IndexView, values: Record<string, unknown> = {}) {
  const page = await openPage(index, values)
  await page.act(async () => { (document.getElementById('dshlo-open-catalog') as HTMLButtonElement).click() })
  await page.settle()
  return page
}

test('a same-named skill that no index installed is replaced only after confirmation', async () => {
  const page = await openCatalog({
    ...indexView,
    entries: [{
      ...indexView.entries[0]!,
      installs: [{ level: 'global', updateAvailable: false, modified: false, foreign: false, unmanaged: true, path: '/home/me/.agents/skills/tdd' }],
    }],
  })
  assert.ok(page.text().includes('Same name, not from an index'))
  assert.ok(document.querySelector('button[aria-label="Delete"]') === null, 'the page does not offer to delete a copy it did not install')
  await page.act(async () => { page.button('Replace').click() })
  assert.ok(page.text().includes('/home/me/.agents/skills/tdd already exists and was not installed from an index. Installing replaces it, and the old copy goes to the trash.'))
  assert.equal(page.calls.filter(([op]) => op === 'index-install').length, 0, 'nothing is replaced before the confirmation')
  await page.act(async () => { page.confirmButton().click() })
  await page.settle()
  assert.deepEqual(page.calls.filter(([op]) => op === 'index-install'), [
    ['index-install', { source: 'owner/repo', kind: 'skill', name: 'tdd', force: true }],
  ])
  await page.unmount()
})

test('a copy from another index names that index and is replaced only after confirmation', async () => {
  const page = await openCatalog({
    ...indexView,
    sources: [...indexView.sources, { source: 'other/repo', kind: 'git', title: 'Other skills', fetchedAt: 1, itemCount: 1 }],
    entries: [{
      ...indexView.entries[0]!,
      installs: [{
        level: 'global', version: '2.0.0', installedAt: 1, updateAvailable: false, modified: false, foreign: true, unmanaged: false,
        installedFrom: 'other/repo', path: '/home/me/.agents/skills/tdd',
      }],
    }],
  })
  assert.ok(page.text().includes('Installed from Other skills'))
  assert.ok(!page.text().includes('Installed globally'), 'the copy is not shown as installed from this index')
  await page.act(async () => { page.button('Replace').click() })
  assert.ok(page.text().includes('This copy was installed from Other skills.'))
  assert.equal(page.calls.filter(([op]) => op === 'index-install').length, 0)
  await page.act(async () => { page.confirmButton().click() })
  await page.settle()
  assert.deepEqual(page.calls.filter(([op]) => op === 'index-install'), [
    ['index-install', { source: 'owner/repo', kind: 'skill', name: 'tdd', force: true }],
  ])
  await page.unmount()
})

test('a skill row moves the skill to the trash after a confirmation styled like the others', async () => {
  const page = await openPage()
  await page.act(async () => { (document.querySelector('button[aria-label="Delete"]') as HTMLButtonElement).click() })
  assert.ok(page.text().includes('Move to the trash?'))
  assert.equal(page.confirmButton()?.textContent, 'Move to trash', 'the confirm button has the dangerText tone')
  assert.equal(page.calls.filter(([op]) => op === 'remove').length, 0, 'removal waits for confirmation')
  await page.act(async () => { page.confirmButton().click() })
  await page.settle()
  assert.deepEqual(page.calls.filter(([op]) => op === 'remove'), [['remove', { path: '/home/me/.agents/skills/tdd' }]])
  await page.unmount()
})

test('removing an index source asks for confirmation under the whole row', async () => {
  const page = await openCatalog(indexView)
  await page.act(async () => { (document.querySelector('button[aria-label="Remove"]') as HTMLButtonElement).click() })
  const confirm = page.confirmButton().parentElement!
  assert.ok(confirm.textContent?.startsWith('Remove this index?'))
  assert.ok(confirm.previousElementSibling === page.button('Refresh').parentElement?.parentElement, 'the confirmation follows the row line, so it aligns to the right edge of the row')
  assert.equal(page.calls.filter(([op]) => op === 'index-remove-source').length, 0, 'removal waits for confirmation')
  await page.act(async () => { page.confirmButton().click() })
  await page.settle()
  assert.deepEqual(page.calls.filter(([op]) => op === 'index-remove-source'), [['index-remove-source', { source: 'owner/repo' }]])
  assert.ok(!page.text().includes('Remove this index?'), 'the confirmation closes once the source is removed')
  await page.unmount()
})

/**
 * Open a confirmation from `opener` the way a keyboard user does, then check
 * that it is announced, takes focus, and returns it to `opener` on Cancel and
 * on Escape.
 */
async function checkConfirmation(page: Awaited<ReturnType<typeof openPage>>, opener: HTMLButtonElement, message: string) {
  const open = async () => {
    opener.focus()
    await page.act(async () => { opener.click() })
    const dialog = document.querySelector('[role="alertdialog"]')
    assert.ok(dialog, 'the confirmation is announced as an alert dialog')
    assert.equal(document.getElementById(dialog.getAttribute('aria-labelledby') ?? '')?.textContent, message, 'the question names the dialog')
    assert.equal(opener.disabled, false, 'the opener stays enabled while the confirmation is open')
    assert.equal(document.activeElement?.textContent, 'Cancel', 'focus moves to Cancel')
    assert.ok(dialog.contains(document.activeElement))
    return dialog
  }

  await open()
  await page.act(async () => { page.button('Cancel').click() })
  assert.ok(document.querySelector('[role="alertdialog"]') === null, 'Cancel closes the confirmation')
  assert.ok(document.activeElement === opener, 'Cancel returns focus to the opener')

  await open()
  let reachedWindow = 0
  const onWindowKey = () => { reachedWindow += 1 }
  window.addEventListener('keydown', onWindowKey)
  await page.act(async () => {
    document.activeElement!.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
  })
  window.removeEventListener('keydown', onWindowKey)
  assert.ok(document.querySelector('[role="alertdialog"]') === null, 'Escape closes the confirmation')
  assert.equal(reachedWindow, 0, 'Escape stops at the confirmation, so the shell does not see it')
  assert.ok(document.activeElement === opener, 'Escape returns focus to the opener')
}

const installedIndex: IndexView = {
  ...indexView,
  entries: [{
    ...indexView.entries[0]!,
    installs: [{ level: 'global', version: '1.0.0', installedAt: 1, updateAvailable: false, modified: false, foreign: false, unmanaged: false, installedFrom: 'owner/repo', path: '/home/me/.agents/skills/tdd' }],
  }],
}

test('deleting a skill asks in a confirmation that takes and returns focus', async () => {
  const page = await openPage(indexView)
  await checkConfirmation(page, document.querySelector('button[aria-label="Delete"]') as HTMLButtonElement, 'Move to the trash?')
  assert.equal(page.calls.filter(([op]) => op === 'remove').length, 0)
  await page.unmount()
})

test('removing a Catalog source asks in a confirmation that takes and returns focus', async () => {
  const page = await openCatalog(indexView)
  await checkConfirmation(page, document.querySelector('button[aria-label="Remove"]') as HTMLButtonElement, 'Remove this index? Already installed items stay.')
  assert.equal(page.calls.filter(([op]) => op === 'index-remove-source').length, 0)
  await page.unmount()
})

test('deleting a Catalog copy asks in a confirmation that takes and returns focus', async () => {
  const page = await openCatalog(installedIndex)
  await checkConfirmation(page, document.querySelector('button[aria-label="Delete"]') as HTMLButtonElement, 'Move to the trash?')
  assert.equal(page.calls.filter(([op]) => op === 'remove').length, 0)
  await page.unmount()
})

test('replacing a Catalog copy asks in a confirmation that takes and returns focus', async () => {
  const page = await openCatalog({
    ...indexView,
    entries: [{
      ...indexView.entries[0]!,
      installs: [{ level: 'global', updateAvailable: false, modified: false, foreign: false, unmanaged: true, path: '/home/me/.agents/skills/tdd' }],
    }],
  })
  await checkConfirmation(page, page.button('Replace'), '/home/me/.agents/skills/tdd already exists and was not installed from an index. Installing replaces it, and the old copy goes to the trash.')
  assert.equal(page.calls.filter(([op]) => op === 'index-install').length, 0)
  await page.unmount()
})

/** A Host failure with `code` for `fakeHost` values. */
function failure(code: string, message: string): Error {
  return Object.assign(new Error(message), { name: code })
}

test('after a skill is deleted, focus moves to the next row', async () => {
  const root = '/home/me/.agents'
  const base = level(root)
  const lint = { ...base.skills[0]!, name: 'lint', file: `${root}/skills/lint/SKILL.md`, entry: `${root}/skills/lint` }
  let removed = false
  const page = await openPage(indexView, { remove: () => { removed = true; return { path: `${root}/skills/tdd`, trashed: true } } }, () => ({
    global: { ...base, skills: removed ? [lint] : [base.skills[0]!, lint] },
  }))
  const trash = document.querySelector('button[aria-label="Delete"]') as HTMLButtonElement
  trash.focus()
  await page.act(async () => { trash.click() })
  const confirm = page.button('Move to trash')
  confirm.focus()
  await page.act(async () => { confirm.click() })
  await page.settle()
  assert.equal(document.querySelectorAll('button[aria-label="Delete"]').length, 1, 'the deleted row is gone')
  assert.ok(document.querySelector('[role="alertdialog"]') === null, 'the confirmation closed with the row')
  const row = document.activeElement?.closest('[data-state]')
  assert.ok(row?.textContent?.includes('lint'), 'focus is in the remaining row')
  await page.unmount()
})

test('a failed delete keeps the confirmation open with focus inside', async () => {
  let answer = (): void => {}
  const held = new Promise<void>((resolve) => { answer = resolve })
  const page = await openPage(indexView, { remove: () => held.then(() => failure('dsh-loadout-manager/trash', 'Cannot move to the trash')) })
  const trash = document.querySelector('button[aria-label="Delete"]') as HTMLButtonElement
  trash.focus()
  await page.act(async () => { trash.click() })
  const confirm = page.button('Move to trash')
  confirm.focus()
  await page.act(async () => { confirm.click() })
  assert.equal(confirm.getAttribute('aria-disabled'), 'true', 'the confirm button is marked busy')
  assert.equal(confirm.disabled, false, 'and stays focusable')
  assert.ok(document.activeElement === confirm, 'the busy confirm button keeps focus')
  await page.act(async () => { confirm.click() })
  assert.equal(page.calls.filter(([op]) => op === 'remove').length, 1, 'a second press while busy sends nothing')
  const cancel = page.button('Cancel')
  assert.equal(cancel.getAttribute('aria-disabled'), 'true', 'Cancel waits for the operation too')
  await page.act(async () => { cancel.click() })
  await page.act(async () => { confirm.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true })) })
  assert.ok(document.querySelector('[role="alertdialog"]'), 'neither Cancel nor Escape closes a busy confirmation')

  answer()
  await page.settle()
  assert.ok(page.text().includes('Cannot move to the trash'))
  assert.ok(document.querySelector('[role="alertdialog"]'), 'the confirmation stays open')
  assert.ok(document.activeElement === confirm, 'focus stays on the confirm button')
  await page.unmount()
})

/** The Catalog row holding `element`. */
function rowOf(element: Element | null): Element | null {
  return element?.closest('[class*="_row_"]') ?? null
}

/** A `state` answer that can be held back, so a test sees the page while the reload after an operation is pending. */
function heldState() {
  let hold: Promise<StateView> | undefined
  let release = (): void => {}
  return {
    state: () => hold ?? { global: level('/home/me/.agents') },
    hold: () => { hold = new Promise((resolve) => { release = () => { hold = undefined; resolve({ global: level('/home/me/.agents') }) } }) },
    release: () => { release() },
  }
}

test('after a Catalog copy is deleted, focus moves to the row\'s Install button', async () => {
  const reload = heldState()
  const page = await openCatalog(installedIndex, { 'index-state': indexView, 'remove': { path: '/home/me/.agents/skills/tdd', trashed: true }, 'state': reload.state })
  const trash = document.querySelector('button[aria-label="Delete"]') as HTMLButtonElement
  trash.focus()
  await page.act(async () => { trash.click() })
  const confirm = page.confirmButton()
  confirm.focus()
  reload.hold()
  await page.act(async () => { confirm.click() })
  await page.settle()
  assert.ok(document.querySelector('[role="alertdialog"]') === null, 'the confirmation closed')
  assert.equal(document.activeElement?.textContent, 'Install')
  assert.ok(rowOf(document.activeElement)?.textContent?.includes('tdd'), 'focus stays in the same row while the page reloads')
  reload.release()
  await page.settle()
  await page.unmount()
})

test('after a Catalog copy is replaced, focus moves to the row\'s trash button', async () => {
  const reload = heldState()
  const page = await openCatalog({
    ...indexView,
    entries: [{
      ...indexView.entries[0]!,
      installs: [{ level: 'global', updateAvailable: false, modified: false, foreign: false, unmanaged: true, path: '/home/me/.agents/skills/tdd' }],
    }, indexView.entries[1]!],
  }, { 'index-state': installedIndex, 'state': reload.state })
  const replace = page.button('Replace')
  replace.focus()
  await page.act(async () => { replace.click() })
  const confirm = page.confirmButton()
  confirm.focus()
  reload.hold()
  await page.act(async () => { confirm.click() })
  await page.settle()
  assert.ok(document.querySelector('[role="alertdialog"]') === null, 'the confirmation closed')
  assert.equal(document.activeElement?.getAttribute('aria-label'), 'Delete')
  assert.ok(rowOf(document.activeElement)?.textContent?.includes('tdd'), 'focus stays in the same row while the page reloads')
  reload.release()
  await page.settle()
  await page.unmount()
})

test('a confirmation shown again by the search filter leaves focus in the search field', async () => {
  const page = await openCatalog(installedIndex)
  const trash = document.querySelector('button[aria-label="Delete"]') as HTMLButtonElement
  trash.focus()
  await page.act(async () => { trash.click() })
  const search = document.querySelector('input[type="search"]') as HTMLInputElement
  const type = (value: string) => page.act(async () => {
    Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')!.set!.call(search, value)
    search.dispatchEvent(new window.Event('input', { bubbles: true }))
  })
  search.focus()
  await type('z')
  assert.ok(document.querySelector('[role="alertdialog"]') === null, 'the filter hides the row and its confirmation')
  await type('')
  assert.ok(document.querySelector('[role="alertdialog"]'), 'the confirmation comes back with the row')
  assert.ok(document.activeElement === search, 'it does not take focus from the search field')
  const cancel = page.button('Cancel')
  cancel.focus()
  await page.act(async () => { cancel.click() })
  assert.equal(document.activeElement?.getAttribute('aria-label'), 'Delete', 'Cancel moves focus into the row, not back to the search field')
  assert.ok(rowOf(document.activeElement)?.textContent?.includes('tdd'))
  await page.unmount()
})

/** The Catalog row whose text includes `text`, and its first button: the row's action. */
function catalogRow(text: string) {
  const row = [...document.querySelectorAll('[class*="_row_"]')].find(item => item.textContent?.includes(text))
  return { row, action: row?.querySelector('button') as HTMLButtonElement | null | undefined }
}

const installed = (name: string) => ({ source: 'owner/repo', kind: 'skill', name, level: 'global', path: `/home/me/.agents/skills/${name}`, action: 'installed' })

test('a second install in the same row keeps it busy while the first one finishes the reload', async () => {
  const reload = heldState()
  let installs = 0
  let answer = (): void => {}
  const page = await openCatalog(indexView, {
    'state': reload.state,
    'index-install': () => {
      installs += 1
      return installs === 1 ? installed('tdd') : new Promise((resolve) => { answer = () => { resolve(installed('tdd')) } })
    },
  })
  reload.hold()
  await page.act(async () => { catalogRow('Test first').action!.click() })
  await page.settle()
  assert.equal(catalogRow('Test first').action?.disabled, false, 'the row is free while the page reloads')
  await page.act(async () => { catalogRow('Test first').action!.click() })
  assert.equal(installs, 2)
  reload.release()
  await page.settle()
  assert.equal(catalogRow('Test first').action?.disabled, true, 'the first install does not free the row under the second one')
  answer()
  await page.settle()
  assert.equal(catalogRow('Test first').action?.disabled, false)
  await page.unmount()
})

test('an action that finishes in one row does not free another row that is still busy', async () => {
  let answer = (): void => {}
  const page = await openCatalog(indexView, {
    'index-install': (body: { name: string }) => body.name === 'tdd'
      ? new Promise((resolve) => { answer = () => { resolve(installed('tdd')) } })
      : installed(body.name),
  })
  await page.act(async () => { catalogRow('Test first').action!.click() })
  await page.act(async () => { catalogRow('Short functions').action!.click() })
  await page.settle()
  assert.equal(catalogRow('Test first').action?.disabled, true, 'tdd is still installing')
  assert.equal(catalogRow('Short functions').action?.disabled, false)
  answer()
  await page.settle()
  assert.equal(catalogRow('Test first').action?.disabled, false)
  await page.unmount()
})

test('a replace confirmation opened by the Host returns focus to the row on Cancel', async () => {
  const unmanaged: IndexView = {
    ...indexView,
    entries: [{
      ...indexView.entries[0]!,
      installs: [{ level: 'global', updateAvailable: false, modified: false, foreign: false, unmanaged: true, path: '/home/me/.agents/skills/tdd' }],
    }],
  }
  const page = await openCatalog(indexView, {
    'index-install': failure('dsh-loadout-manager/unmanaged', 'Not installed from an index'),
    'index-state': unmanaged,
  })
  const install = page.button('Install')
  install.focus()
  await page.act(async () => { install.click() })
  await page.settle()
  assert.ok(document.querySelector('[role="alertdialog"]'), 'the Host asks to confirm the replacement')
  assert.equal(document.activeElement?.textContent, 'Cancel')
  await page.act(async () => { page.button('Cancel').click() })
  await page.settle()
  assert.equal(document.activeElement?.textContent, 'Replace', 'focus returns to the row\'s action, now reading Replace')
  await page.unmount()
})

test('after a Catalog source is removed, focus moves to the next source', async () => {
  const other = { source: 'other/repo', kind: 'git' as const, title: 'Other skills', fetchedAt: 1, itemCount: 0 }
  const index: IndexView = { ...indexView, sources: [...indexView.sources, other] }
  const page = await openCatalog(index, { 'index-remove-source': { ...index, sources: [other], entries: [] } })
  const remove = document.querySelector('button[aria-label="Remove"]') as HTMLButtonElement
  remove.focus()
  await page.act(async () => { remove.click() })
  const confirm = page.confirmButton()
  confirm.focus()
  await page.act(async () => { confirm.click() })
  await page.settle()
  assert.ok(document.querySelector('[role="alertdialog"]') === null, 'the confirmation closed with the source')
  assert.equal(document.activeElement?.textContent, 'Refresh')
  assert.ok(rowOf(document.activeElement)?.textContent?.includes('Other skills'), 'focus is in the remaining source row')
  await page.unmount()
})

test('under StrictMode Cancel still returns focus to the trash button', async () => {
  const page = await openPage(indexView, {}, undefined, { strict: true })
  await checkConfirmation(page, document.querySelector('button[aria-label="Delete"]') as HTMLButtonElement, 'Move to the trash?')
  await page.unmount()
})

test('with the chat present, apply registers the turn skills Definitions and the Turn skills line, which the configuration page hides', async () => {
  const { window, plugin } = loadBundle()
  window.localStorage.clear()
  const kinds: string[] = []
  const tails: Array<{ id?: string, order?: number }> = []
  let Tail: ComponentType<Record<string, unknown>> | undefined
  let Config: ComponentType<Record<string, unknown>> | undefined
  const slots = {
    inject: (_n: string, f: () => unknown) => f(),
    register: (o: { name: string, id?: string, order?: number }, c: ComponentType<Record<string, unknown>>) => {
      if (o.name === 'conversation.chat.turnTail') {
        tails.push({ id: o.id, order: o.order })
        Tail = c
      }
      if (o.name === 'plugins.row.config') Config = c
    },
  }
  plugin.apply({
    effect: (f: () => unknown) => f(),
    inject: (deps: string[], callback: (scoped: unknown) => void) => {
      if (!deps.includes('uiConversation')) return
      assert.deepEqual(deps, ['uiConversation'])
      callback({ effect: (f: () => unknown) => f(), slots, uiConversation: { events: { register: (d: { kind: string }) => { kinds.push(d.kind); return () => {} } } } })
    },
    locale: { register: () => () => {}, bind: () => (key: string) => key },
    slots,
  })
  assert.deepEqual(kinds, ['dsh-loadout-manager.model-skills', 'dsh-loadout-manager.skill-invocations', 'dsh-loadout-manager.user-skills'])
  assert.deepEqual(tails, [{ id: 'dsh-loadout-manager/turn-skills', order: 100 }])
  assert.ok(Tail && Config)

  const React = require('react') as typeof import('react')
  const { createRoot } = require('react-dom/client') as typeof import('react-dom/client')
  const { act } = require('react-dom/test-utils') as { act(callback: () => Promise<void>): Promise<void> }
  const t = (key: keyof typeof en) => en[key]
  const turnWith = (values: Record<string, readonly string[]>) => ({
    turn: 1, status: 'closed', steps: [],
    data: { source: (key: string) => ({ getSnapshot: () => values[key], subscribe: () => () => {} }) },
  })
  const root = createRoot(document.getElementById('root')!)
  const items = () => [...document.querySelectorAll('[title]')].map(item => `${item.textContent}: ${item.getAttribute('title')}`)

  await act(async () => {
    root.render(React.createElement(Tail!, {
      turn: turnWith({ 'dsh-loadout-manager.user-skills': ['create-issue'], 'dsh-loadout-manager.model-skills': ['humanizer', 'create-issue'] }),
      seq: 10, openFile: () => {}, t,
    }))
  })
  assert.ok(document.body.textContent?.startsWith(en['turnSkills.label']))
  assert.deepEqual(items(), [`create-issue: ${en['turnSkills.by.user']}`, `humanizer: ${en['turnSkills.by.model']}`])

  const config = document.createElement('div')
  document.body.append(config)
  const configRoot = createRoot(config)
  const form = { state: { status: 'ready' as const, value: { autoUpdate: false }, revision: 1, writable: true }, mutate: async () => true }
  await act(async () => { configRoot.render(React.createElement(Config!, { view: 'page', form, t })) })
  const toggle = config.querySelector(`[role=switch][aria-label="${en['config.turnSkills.title']}"]`) as HTMLButtonElement
  assert.equal(toggle.getAttribute('aria-checked'), 'true', 'the line is on by default')
  await act(async () => { toggle.click() })
  assert.equal(toggle.getAttribute('aria-checked'), 'false')
  assert.equal(document.getElementById('root')!.textContent, '', 'switching it off hides the line at once')
  assert.equal(window.localStorage.getItem('dsh-loadout-manager.turnSkills'), 'off')
  await act(async () => { toggle.click() })
  assert.ok(document.getElementById('root')!.textContent?.includes('humanizer'))

  await act(async () => { root.render(React.createElement(Tail!, { turn: turnWith({}), seq: 11, openFile: () => {}, t })) })
  assert.equal(document.getElementById('root')!.textContent, '', 'a turn that used no skill has no line')
  await act(async () => { root.unmount(); configRoot.unmount() })
})

/** An answer for `fakeHost` values that waits until `release()`. */
function heldAnswer(value: unknown) {
  let release = (): void => {}
  const held = new Promise<unknown>((resolve) => { release = () => { resolve(value) } })
  return { answer: () => held, release: () => { release() } }
}

test('the first Catalog load shows a spinner in a busy block, not an empty-list note', async () => {
  const refresh = heldAnswer(indexView)
  const page = await openCatalog(indexView, { 'index-refresh': refresh.answer })
  const blocks = [...document.querySelectorAll('[class*="_busy_"]')]
  assert.equal(blocks.length, 2, 'both the index list and the entry list show the busy block')
  for (const block of blocks) {
    assert.equal(block.textContent, 'Loading catalog…')
    assert.ok(block.querySelector('[class*="_spinner_"][aria-hidden="true"]'), 'the block has a spinner hidden from assistive technology')
    assert.ok(!block.matches('[class*="_empty_"]'), 'the block is not styled as an empty-list note')
    assert.equal(block.closest('[aria-busy]')?.getAttribute('aria-busy'), 'true', 'its list is marked busy')
  }
  assert.equal(document.querySelectorAll('[role="status"]').length, 1, 'the loading is announced once')
  assert.equal(page.button('Refreshing…').disabled, true, 'Refresh all shows the refresh and waits for it')

  refresh.release()
  await page.settle()
  assert.equal(document.querySelectorAll('[class*="_busy_"]').length, 0, 'the busy blocks go once the catalog is read')
  assert.equal(document.querySelectorAll('[aria-busy="true"]').length, 0, 'no list stays busy')
  assert.ok(page.text().includes('Team skills'))
  await page.unmount()
})

test('Refresh all marks the button, every index row, and the lists busy until the refresh ends', async () => {
  const twoSources: IndexView = {
    ...indexView,
    sources: [...indexView.sources, { source: 'other/repo', kind: 'git', title: 'Other skills', fetchedAt: 1, itemCount: 0 }],
  }
  let refreshes = 0
  const refresh = heldAnswer(twoSources)
  const page = await openCatalog(twoSources, { 'index-refresh': () => { refreshes += 1; return refreshes === 1 ? twoSources : refresh.answer() } })
  await page.act(async () => { page.button('Refresh all').click() })

  const all = page.button('Refreshing…')
  assert.ok(all, 'the button says it is refreshing')
  assert.equal(all.disabled, true)
  assert.ok(all.querySelector('[class*="_spinner_"]'), 'the button has a spinner')
  for (const title of ['Team skills', 'Other skills']) {
    const { row } = catalogRow(title)
    assert.equal(row?.getAttribute('aria-busy'), 'true', `the ${title} row is busy`)
    assert.ok(row?.querySelector('button [class*="_spinner_"]'), `the ${title} row's Refresh button has a spinner`)
  }
  const lists = [...document.querySelectorAll('[class*="_list_"]')]
  assert.ok(lists.length >= 2 && lists.every(list => list.getAttribute('aria-busy') === 'true'), 'every list is marked busy')

  refresh.release()
  await page.settle()
  assert.equal(page.button('Refresh all').disabled, false)
  assert.equal(document.querySelectorAll('[aria-busy="true"]').length, 0, 'nothing stays busy')
  assert.equal(document.querySelectorAll('[class*="_spinner_"]').length, 0, 'no spinner stays')
  await page.unmount()
})

test('a single-source Refresh marks only its own row and entries busy', async () => {
  const twoSources: IndexView = {
    ...indexView,
    sources: [...indexView.sources, { source: 'other/repo', kind: 'git', title: 'Other skills', fetchedAt: 1, itemCount: 1 }],
    entries: [...indexView.entries, { source: 'other/repo', kind: 'skill', name: 'lint', description: 'Lint it', tags: [], installs: [] }],
  }
  let refreshes = 0
  const refresh = heldAnswer(twoSources)
  const page = await openCatalog(twoSources, { 'index-refresh': () => { refreshes += 1; return refreshes === 1 ? twoSources : refresh.answer() } })
  await page.act(async () => { catalogRow('Other skills').action!.click() })

  assert.equal(catalogRow('Other skills').row?.getAttribute('aria-busy'), 'true')
  assert.equal(catalogRow('Other skills').action?.textContent, 'Refreshing…')
  assert.equal(catalogRow('Team skills').row?.getAttribute('aria-busy'), null, 'the other row is not busy')
  assert.equal(page.button('Refresh all').disabled, true, 'Refresh all waits, but does not claim a refresh of everything')
  assert.equal(catalogRow('Lint it').row?.closest('[class*="_list_"]')?.getAttribute('aria-busy'), 'true', 'the refreshed index\'s entries are busy')
  assert.equal(catalogRow('Test first').row?.closest('[class*="_list_"]')?.getAttribute('aria-busy'), null, 'the other index\'s entries are not')

  refresh.release()
  await page.settle()
  assert.equal(document.querySelectorAll('[aria-busy="true"]').length, 0)
  await page.unmount()
})

test('Retry after a failed first load shows the busy block again', async () => {
  let refreshes = 0
  const refresh = heldAnswer(indexView)
  const page = await openCatalog(indexView, { 'index-refresh': () => { refreshes += 1; return refreshes === 1 ? failure('dsh-loadout-manager/fetch', 'Network is down') : refresh.answer() } })
  assert.ok(page.text().includes('Network is down'))
  assert.equal(document.querySelectorAll('[class*="_busy_"]').length, 0, 'a failed load is not shown as loading')
  await page.act(async () => { page.button('Retry').click() })
  assert.equal(document.querySelector('[role="status"]')?.textContent, 'Loading catalog…', 'the retry is announced as a load')
  refresh.release()
  await page.settle()
  assert.ok(page.text().includes('Team skills'))
  await page.unmount()
})
