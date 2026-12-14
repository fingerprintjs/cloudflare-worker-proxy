import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { afterEach, describe, expect, it } from 'vitest'

const scriptPath = resolve(process.cwd(), 'scripts/generate-release-metadata.mjs')

describe('generate-release-metadata', () => {
  const tempDirs: string[] = []

  function createTempDir(): string {
    const dir = mkdtempSync(join(tmpdir(), 'cf-worker-metadata-'))
    tempDirs.push(dir)
    return dir
  }

  afterEach(() => {
    while (tempDirs.length > 0) {
      const dir = tempDirs.pop()
      if (dir) {
        rmSync(dir, { recursive: true, force: true })
      }
    }
  })

  it('writes compatibility_date from wrangler.json into metadata.json', () => {
    const dir = createTempDir()
    const inputPath = join(dir, 'wrangler.json')
    const outputPath = join(dir, 'metadata.json')
    writeFileSync(inputPath, JSON.stringify({ name: 'test-worker', compatibility_date: '2026-03-10' }))

    execFileSync(process.execPath, [scriptPath, inputPath, outputPath], { stdio: 'pipe' })

    expect(JSON.parse(readFileSync(outputPath, 'utf-8'))).toEqual({
      compatibility_date: '2026-03-10',
    })
  })

  it.each([
    ['missing compatibility_date', JSON.stringify({ name: 'test-worker' }), /Invalid or missing compatibility_date/],
    [
      'non-string compatibility_date',
      JSON.stringify({ compatibility_date: 20260310 }),
      /Invalid or missing compatibility_date/,
    ],
    ['wrong format', JSON.stringify({ compatibility_date: '2026/03/10' }), /Invalid or missing compatibility_date/],
    [
      'timestamp instead of date',
      JSON.stringify({ compatibility_date: '2026-03-10T00:00:00Z' }),
      /Invalid or missing compatibility_date/,
    ],
    [
      'non-existent calendar date',
      JSON.stringify({ compatibility_date: '2026-02-30' }),
      /Invalid or missing compatibility_date/,
    ],
    ['invalid JSON', '{ not json', /Failed to read or parse/],
  ])('fails when wrangler.json has %s', (_, content, expectedError) => {
    const dir = createTempDir()
    const inputPath = join(dir, 'wrangler.json')
    const outputPath = join(dir, 'metadata.json')
    writeFileSync(inputPath, content)

    expect(() => execFileSync(process.execPath, [scriptPath, inputPath, outputPath], { stdio: 'pipe' })).toThrow(
      expectedError
    )
  })

  it('fails when wrangler.json does not exist', () => {
    const dir = createTempDir()
    const inputPath = join(dir, 'missing.json')
    const outputPath = join(dir, 'metadata.json')

    expect(() => execFileSync(process.execPath, [scriptPath, inputPath, outputPath], { stdio: 'pipe' })).toThrow(
      /Failed to read or parse/
    )
  })
})
