import { readFileSync, writeFileSync } from 'node:fs'

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/

function isValidCalendarDate(value) {
  if (typeof value !== 'string' || !DATE_PATTERN.test(value)) {
    return false
  }
  const date = new Date(value)
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
}

const inputPath = process.argv[2] ?? './dist/fingerprint_proxy_local_development/wrangler.json'
const outputPath = process.argv[3] ?? './dist/metadata.json'

let parsed
try {
  parsed = JSON.parse(readFileSync(inputPath, 'utf-8'))
} catch (error) {
  const message = error instanceof Error ? error.message : String(error)
  console.error(`Failed to read or parse ${inputPath}: ${message}`)
  process.exit(1)
}

const compatibilityDate = parsed && typeof parsed === 'object' ? parsed.compatibility_date : undefined
if (!isValidCalendarDate(compatibilityDate)) {
  console.error(
    `Invalid or missing compatibility_date in ${inputPath}: expected YYYY-MM-DD calendar date, got ${JSON.stringify(compatibilityDate)}`
  )
  process.exit(1)
}

writeFileSync(outputPath, `${JSON.stringify({ compatibility_date: compatibilityDate }, null, 2)}\n`, 'utf-8')
