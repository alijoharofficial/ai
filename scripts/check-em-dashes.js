#!/usr/bin/env node
/**
 * CI check: fails if any em dash (— U+2014 or &mdash;) appears in content files.
 */
const fs   = require('fs')
const path = require('path')
const glob = require('node:fs')

const EM_DASH   = /—/g
const MDASH_ENT = /&mdash;/gi

function findFiles(dir, pattern) {
  const results = []
  if (!fs.existsSync(dir)) return results
  const entries = fs.readdirSync(dir, { withFileTypes: true })
  for (const e of entries) {
    const full = path.join(dir, e.name)
    if (e.isDirectory()) {
      results.push(...findFiles(full, pattern))
    } else if (pattern.test(e.name)) {
      results.push(full)
    }
  }
  return results
}

const root = path.resolve(__dirname, '..')
const files = [
  ...findFiles(path.join(root, 'src/i18n/messages'), /\.json$/),
  path.join(root, 'data/posts.json'),
  ...findFiles(path.join(root, 'content'), /\.json$/),
]

let totalFound = 0

for (const file of files) {
  if (!fs.existsSync(file)) continue
  const content = fs.readFileSync(file, 'utf-8')
  const lines   = content.split('\n')
  let fileFound = false
  lines.forEach((line, i) => {
    if (EM_DASH.test(line) || MDASH_ENT.test(line)) {
      // Reset lastIndex after global regex
      EM_DASH.lastIndex   = 0
      MDASH_ENT.lastIndex = 0
      if (!fileFound) {
        console.error(`\nEm dash found in: ${path.relative(root, file)}`)
        fileFound = true
      }
      console.error(`  Line ${i + 1}: ${line.trim().slice(0, 120)}`)
      totalFound++
    }
    // Reset lastIndex
    EM_DASH.lastIndex   = 0
    MDASH_ENT.lastIndex = 0
  })
}

if (totalFound > 0) {
  console.error(`\nFAIL: ${totalFound} em dash occurrence(s) found. Replace with comma, colon or pipe.`)
  process.exit(1)
} else {
  console.log('OK: no em dashes found in content files.')
}
