import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const templatesDir = path.join(rootDir, 'templates')

test('templates directory exposes all canonical governance templates', () => {
  const expectedFiles = [
    'README.md',
    'README.template.md',
    'CHANGELOG.template.md',
    'LICENSE-MIT.template',
    'LICENSE-PROPRIETARY.template',
  ]

  for (const filename of expectedFiles) {
    const filePath = path.join(templatesDir, filename)
    assert.ok(fs.existsSync(filePath), `Missing template file: ${filename}`)
    assert.ok(
      fs.readFileSync(filePath, 'utf8').trim().length > 0,
      `Empty template file: ${filename}`,
    )
  }
})

test('README template contains expected placeholders and no broken LICENSE.txt links', () => {
  const content = fs.readFileSync(path.join(templatesDir, 'README.template.md'), 'utf8')
  const requiredPlaceholders = [
    '{{SHIELDS_BLOCK}}',
    '{{SHIELDS_LINKS}}',
    '{{PROJECT_NAME}}',
    '{{PROJECT_URL}}',
    '{{SCREENSHOT_PATH}}',
    '{{SCREENSHOT_ALT}}',
    '{{SHORT_DESCRIPTION}}',
    '{{CONTRIBUTING_SECTION}}',
    '{{LICENSE_SECTION}}',
  ]

  for (const placeholder of requiredPlaceholders) {
    assert.ok(content.includes(placeholder), `Missing placeholder ${placeholder}`)
  }
  assert.ok(
    content.includes('[LinkedIn][linkedin-url]'),
    'README template must include LinkedIn contact',
  )
  assert.ok(!content.includes('LICENSE.txt'), 'README template must not reference LICENSE.txt')
})

test('CHANGELOG template follows Keep a Changelog format', () => {
  const content = fs.readFileSync(path.join(templatesDir, 'CHANGELOG.template.md'), 'utf8')
  assert.ok(content.startsWith('# Changelog'))
  assert.ok(content.includes('Keep a Changelog'))
  assert.ok(content.includes('## [Unreleased]'))
  assert.ok(content.includes('{{PROJECT_NAME}}'))
})

test('LICENSE templates include copyright placeholders', () => {
  const mit = fs.readFileSync(path.join(templatesDir, 'LICENSE-MIT.template'), 'utf8')
  const prop = fs.readFileSync(path.join(templatesDir, 'LICENSE-PROPRIETARY.template'), 'utf8')

  assert.ok(mit.includes('MIT License'))
  assert.ok(mit.includes('Copyright (c) {{YEAR}} {{COPYRIGHT_HOLDER}}'))

  assert.ok(prop.includes('{{PROJECT_NAME}} — Proprietary License'))
  assert.ok(prop.includes('Copyright (c) {{YEAR}} {{COPYRIGHT_HOLDER}}. All rights reserved.'))
  assert.ok(prop.includes('Third-party components remain subject to their respective licenses.'))
})
