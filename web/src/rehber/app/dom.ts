export function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  attrs: Record<string, string | boolean | undefined> = {},
  children: Array<Node | string> = [],
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag)
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined) continue
    if (typeof v === 'boolean') {
      if (v) node.setAttribute(k, '')
      continue
    }
    node.setAttribute(k, v)
  }
  for (const child of children) node.append(child instanceof Node ? child : document.createTextNode(child))
  return node
}

export function clear(node: Element) {
  node.replaceChildren()
}

export function textLines(lines: string[]) {
  return lines.map((line) => el('p', { class: 'muted' }, [line]))
}

