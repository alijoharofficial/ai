#!/usr/bin/env node
/**
 * check-translations.js
 * Fails the build if any translation file is missing keys from en.json.
 * Run via: npm run check:translations
 */
'use strict'

const fs   = require('fs')
const path = require('path')

const MESSAGES_DIR = path.join(__dirname, '..', 'src', 'i18n', 'messages')
const LOCALES      = ['ms', 'zh', 'es', 'ar', 'fr', 'ta']

function flattenKeys(obj, prefix = '') {
  const keys = []
  for (const [k, v] of Object.entries(obj)) {
    const full = prefix ? `${prefix}.${k}` : k
    if (v !== null && typeof v === 'object' && !Array.isArray(v)) {
      keys.push(...flattenKeys(v, full))
    } else {
      keys.push(full)
    }
  }
  return keys
}

const en     = JSON.parse(fs.readFileSync(path.join(MESSAGES_DIR, 'en.json'), 'utf8'))
const enKeys = new Set(flattenKeys(en))

let failed = false

for (const locale of LOCALES) {
  const file = path.join(MESSAGES_DIR, `${locale}.json`)
  if (!fs.existsSync(file)) {
    console.error(`\n❌  ${locale}.json is missing entirely`)
    failed = true
    continue
  }

  const trans     = JSON.parse(fs.readFileSync(file, 'utf8'))
  const transKeys = new Set(flattenKeys(trans))
  const missing   = [...enKeys].filter(k => !transKeys.has(k))

  if (missing.length > 0) {
    console.error(`\n❌  ${locale}.json is missing ${missing.length} key(s):`)
    missing.forEach(k => console.error(`    - ${k}`))
    failed = true
  } else {
    console.log(`✅  ${locale}.json — all ${enKeys.size} keys present`)
  }
}

if (failed) {
  console.error('\nTranslation check FAILED. Add the missing keys before building.')
  process.exit(1)
} else {
  console.log('\nAll translation files are complete.')
}
