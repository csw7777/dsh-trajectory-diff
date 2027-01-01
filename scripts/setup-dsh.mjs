#!/usr/bin/env node

import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const worktrees = resolve(root, '../worktrees')
const dsh = resolve(worktrees, 'deepseek-harness')

function run(command, args, directory) {
  execFileSync(command, args, { cwd: directory, stdio: 'inherit' })
}

// Pin the DSH development runtime to a commit whose pre-stable APIs this
// plugin's Loader-composition test targets. Upstream master moves faster than
// the plugin can track, so an unpinned clone breaks CI on unrelated upstream
// changes. Bump DSH_PIN deliberately after adapting the tests.
const DSH_PIN = 'e2e0af815966038607f7a2eb04cbfd38ee57c354'

if (!existsSync(dsh)) {
  mkdirSync(worktrees, { recursive: true })
  run('git', ['clone', '--depth', '1', 'https://github.com/deepseek-ai/deepseek-harness.git', dsh], root)
}
// Fetch the pinned commit by full SHA; short SHAs are not valid remote refs.
run('git', ['-C', dsh, 'fetch', '--depth', '1', 'origin', DSH_PIN], root)
// Idempotent: only check out when the worktree is not already at the pin, so
// repeated CI runs do not re-checkout an up-to-date tree.
const head = execFileSync('git', ['-C', dsh, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim()
if (!head.startsWith(DSH_PIN)) {
  run('git', ['-C', dsh, 'checkout', '--detach', DSH_PIN], root)
}

run('pnpm', ['--dir', dsh, 'install', '--frozen-lockfile'], root)
run('pnpm', ['--dir', dsh, 'run', 'build:artifacts'], root)
console.log(`DSH development runtime is ready at ${dsh}`)
