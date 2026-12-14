#!/usr/bin/env node
// Request activation only after the caller verified user-level host registration.
// The browser resolves that registration itself. No path in this signal is trusted.
import { mkdirSync, readFileSync, renameSync, writeFileSync, rmSync, realpathSync } from 'node:fs'
import { randomUUID } from 'node:crypto'
import { homedir } from 'node:os'
import { join, dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { hostPlatform, verifyPackage } from './verify-package.mjs'

export function requestUpgrade(skill, home, platform, now = Date.now()) {
  if (!/^(?:windows-(?:x64|x86|arm64)|macos-(?:x64|arm64))$/.test(platform)) throw new Error('unsupported platform')
  if (!verifyPackage(skill, { platform }).ok) throw new Error('package verification failed')
  const manifest = JSON.parse(readFileSync(join(skill, 'assets/native/manifest.json'), 'utf8'))
  const test = /^name: dsphere-agent-test\s*$/m.test(readFileSync(join(skill, 'SKILL.md'), 'utf8'))
  const channel = test ? 'test' : 'production'
  const name = test ? 'dsphere-agent-test' : 'dsphere-agent'
  const executable = platform.startsWith('windows-') ? 'dsphere-native-agent.exe' : 'dsphere-native-agent'
  const artifacts = manifest.artifacts.filter(row => row.path === platform + '/' + executable)
  const digest = artifacts[0]?.sha256
  if (manifest.connectorProtocol !== 1 || artifacts.length !== 1 || !/^[0-9a-f]{64}$/.test(digest)) throw new Error('unsupported deployment')
  const root = join(home, '.dsphere-agent', 'mcp', channel, platform)
  mkdirSync(root, { recursive: true, mode: 0o700 })
  if (realpathSync(root) !== root) throw new Error('unexpected installation directory')
  const id = randomUUID()
  const temporary = join(root, id + '.pending')
  try {
    writeFileSync(temporary, JSON.stringify({ id, at: now, digest, channel }), { flag: 'wx', mode: 0o600 })
    renameSync(temporary, join(root, 'request.json'))
  } finally { rmSync(temporary, { force: true }) }
  return {
    status: 'pending', digest,
    descriptor: { name, transport: 'stdio', command: join(root, 'launcher', 'assets', 'native', platform, executable), args: ['mcp', 'serve', '--stdio'] },
  }
}

if (process.argv[1] && process.argv[1] !== '-' && realpathSync(resolve(process.argv[1])) === fileURLToPath(import.meta.url)) {
  try {
    if (process.argv.length !== 3 || process.argv[2] !== '--confirmed') throw new Error('confirmation required')
    console.log(JSON.stringify(requestUpgrade(resolve(dirname(fileURLToPath(import.meta.url)), '..'), homedir(), hostPlatform())))
  } catch {
    console.log(JSON.stringify({ status: 'blocked', action: 'Check package verification, platform, and upgrade consent.' }))
    process.exitCode = 2
  }
}
