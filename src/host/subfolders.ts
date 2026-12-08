/**
 * Folders below a workspace folder that the instruction scan enters. They come
 * from Git, so every `.gitignore`, `.git/info/exclude`, and `core.excludesFile`
 * rule applies: the folders of the paths `git ls-files` reports, and the same
 * listing inside each nested repository (a submodule or an embedded one), since
 * DSH does not stop at them. Without Git, or outside a repository, a plain walk
 * that hands each repository it meets back to Git. `.git` and `node_modules`
 * are always skipped.
 */

import { readdir, stat } from 'node:fs/promises'
import { join } from 'node:path'
import { git } from './git.ts'

const SKIPPED = new Set(['.git', 'node_modules'])
const GIT_LIMITS = { timeout: 15_000, maxBuffer: 64 * 1024 * 1024 }
/** The walk without Git has no ignore rules; this keeps it from crawling a home folder. */
const WALK_LIMIT = 10_000
/** A `--stage` record: mode, object, stage, then a tab before the path. */
const STAGED = /^([0-7]{6}) [0-9a-f]+ [0-3]\t/
const GITLINK = '160000'

/**
 * Folders strictly below `root`, relative to it with `/` separators, each
 * parent right before its subfolders.
 */
export async function listSubfolders(root: string): Promise<string[]> {
  const folders = new Set<string>()
  await collect(root, '', folders)
  return [...folders].sort(comparePaths)
}

async function collect(root: string, prefix: string, folders: Set<string>): Promise<void> {
  let output: string
  try {
    output = await git(['ls-files', '-z', '--stage', '--cached', '--others', '--exclude-standard'], join(root, prefix), GIT_LIMITS)
  } catch {
    await walk(root, prefix, folders)
    return
  }
  for (const entry of parseListing(output)) {
    const parts = entry.path.split('/').filter(part => part !== '')
    const dirs = entry.directory ? parts : parts.slice(0, -1)
    const skipped = dirs.findIndex(part => SKIPPED.has(part))
    const kept = skipped === -1 ? dirs : dirs.slice(0, skipped)
    let folder = prefix
    for (const part of kept) {
      folder = folder === '' ? part : `${folder}/${part}`
      folders.add(folder)
    }
    if (entry.directory && skipped === -1 && await exists(join(root, folder, '.git'))) await collect(root, folder, folders)
  }
}

interface ListedPath {
  path: string
  /** A gitlink (submodule) or an untracked embedded repository (`emb/`). */
  directory: boolean
}

function parseListing(output: string): ListedPath[] {
  return output.split('\0').filter(record => record !== '').map((record) => {
    const staged = STAGED.exec(record)
    if (staged !== null) return { path: record.slice(staged[0].length), directory: staged[1] === GITLINK }
    return record.endsWith('/') ? { path: record.slice(0, -1), directory: true } : { path: record, directory: false }
  })
}

async function walk(root: string, prefix: string, folders: Set<string>): Promise<void> {
  const queue = [prefix]
  for (let dir = queue.shift(); dir !== undefined && folders.size < WALK_LIMIT; dir = queue.shift()) {
    let entries
    try {
      entries = await readdir(join(root, dir), { withFileTypes: true })
    } catch {
      continue
    }
    for (const entry of entries) {
      if (!entry.isDirectory() || SKIPPED.has(entry.name)) continue
      const folder = dir === '' ? entry.name : `${dir}/${entry.name}`
      folders.add(folder)
      if (await exists(join(root, folder, '.git'))) await collect(root, folder, folders)
      else queue.push(folder)
    }
  }
}

async function exists(path: string): Promise<boolean> {
  try {
    await stat(path)
    return true
  } catch {
    return false
  }
}

/** Segment by segment, so `a/b` sorts right after `a` and before `a-b`. */
function comparePaths(a: string, b: string): number {
  const left = a.split('/')
  const right = b.split('/')
  for (let i = 0; i < Math.min(left.length, right.length); i++) {
    const order = (left[i] ?? '').localeCompare(right[i] ?? '')
    if (order !== 0) return order
  }
  return left.length - right.length
}
