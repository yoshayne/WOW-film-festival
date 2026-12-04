// Tiny helpers that build the rich-text format the editor stores, so default pages can be written as plain code.
const text = (value: string) => ({ type: 'text', version: 1, text: value, format: 0, detail: 0, mode: 'normal', style: '' })
const base = { version: 1, direction: 'ltr' as const, format: '' as const, indent: 0 }

export const p = (value: string) => ({ type: 'paragraph', ...base, textFormat: 0, children: [text(value)] })
export const h2 = (value: string) => ({ type: 'heading', tag: 'h2', ...base, children: [text(value)] })
export const h3 = (value: string) => ({ type: 'heading', tag: 'h3', ...base, children: [text(value)] })
export const ul = (items: string[]) => ({
  type: 'list',
  listType: 'bullet',
  start: 1,
  tag: 'ul',
  ...base,
  children: items.map((item, i) => ({ type: 'listitem', value: i + 1, ...base, children: [text(item)] })),
})
export const doc = (...children: any[]) => ({ root: { type: 'root', ...base, children } })
