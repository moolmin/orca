// @vitest-environment happy-dom
import { afterEach, expect, it } from 'vitest'
import {
  applyMarkdownPreviewSearchHighlights,
  clearMarkdownPreviewSearchHighlights,
  type MarkdownPreviewSearchInstance
} from './markdown-preview-search'

const instance: MarkdownPreviewSearchInstance = {}

afterEach(() => {
  clearMarkdownPreviewSearchHighlights(instance)
})

it('finds matches across inline nodes without crossing block boundaries', () => {
  const root = document.createElement('div')
  root.innerHTML =
    '<p>Run the <strong>setup</strong> command now.</p><p>Run the <a href="./setup.md">setup</a> command now.</p><p><strong>setup</strong> <em>command</em></p><ul><li>setup<ul><li>command</li></ul></li></ul><p>setup</p><p>command</p><p>setup<br>command</p><p>x <em>setup<br>command</em></p>'

  const ranges = applyMarkdownPreviewSearchHighlights(instance, root, 'setup command')

  expect(ranges.map((range) => range.toString())).toEqual([
    'setup command',
    'setup command',
    'setup command'
  ])
  expect(applyMarkdownPreviewSearchHighlights(instance, root, 'setupcommand')).toEqual([])
})
