/**
 * Runs the system `git` with repository hooks, fsmonitor, and inherited
 * `GIT_*` overrides turned off, so reading a repository the user opened
 * never runs code from it.
 */

import { execFile } from 'node:child_process'

export interface GitLimits {
  timeout: number
  maxBuffer: number
}

const DEFAULT_LIMITS: GitLimits = { timeout: 60_000, maxBuffer: 16 * 1024 * 1024 }

/** Stdout of `git <args>`; rejects with `git is not installed` or the command's stderr. */
export function git(args: readonly string[], cwd?: string, { timeout, maxBuffer }: GitLimits = DEFAULT_LIMITS): Promise<string> {
  return new Promise((resolve, reject) => {
    execFile('git', [
      '-c', 'core.hooksPath=/dev/null',
      '-c', 'core.fsmonitor=false',
      '-c', 'submodule.recurse=false',
      '-c', 'gc.auto=0',
      '-c', 'protocol.allow=never',
      '-c', 'protocol.https.allow=always',
      '-c', 'protocol.http.allow=always',
      '-c', 'protocol.ssh.allow=always',
      ...args,
    ], {
      cwd,
      timeout,
      maxBuffer,
      env: gitEnv(),
    }, (error, stdout, stderr) => {
      if (error !== null) {
        const code = (error as NodeJS.ErrnoException).code
        reject(new Error(code === 'ENOENT' ? 'git is not installed' : `git ${args[0] ?? ''} failed: ${stderr.trim() || error.message}`))
        return
      }
      resolve(stdout)
    })
  })
}

/** Git without inherited repository overrides, prompts, or LFS downloads. */
function gitEnv(): NodeJS.ProcessEnv {
  const env = Object.fromEntries(Object.entries(process.env)
    .filter(([name]) => !name.startsWith('GIT_') || name === 'GIT_SSH' || name === 'GIT_SSH_COMMAND'))
  return {
    ...env,
    GIT_TERMINAL_PROMPT: '0',
    GIT_ASKPASS: '',
    SSH_ASKPASS: '',
    GIT_SSH_COMMAND: env.GIT_SSH_COMMAND ?? 'ssh -o BatchMode=yes',
    GIT_LFS_SKIP_SMUDGE: '1',
    GIT_LITERAL_PATHSPECS: '1',
    LC_ALL: 'C',
  }
}
