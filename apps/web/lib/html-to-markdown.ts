// Turns a rendered docs page into Markdown, so every page gets a Markdown
// version without a second hand-written copy to keep in sync. It runs in the
// browser against the live DOM (the copy button) and on the server against a
// parsed copy of the page's HTML (the /llms/<section>.md endpoints), so it
// uses only DOM APIs both environments have.
//
// Hooks a component can use to steer the output:
// - data-md-skip      leave the element (and everything in it) out
// - data-md-code      a code block; data-language sets the fence language
// - data-md-steps     an <ol> of <Step>s; each becomes a numbered heading
// - aria-hidden=true  decorative, left out

const ELEMENT_NODE = 1
const TEXT_NODE = 3

const BLOCK_TAGS = new Set([
  "ADDRESS",
  "ARTICLE",
  "ASIDE",
  "BLOCKQUOTE",
  "DETAILS",
  "DIV",
  "DL",
  "DD",
  "DT",
  "FIGCAPTION",
  "FIGURE",
  "FOOTER",
  "FORM",
  "H1",
  "H2",
  "H3",
  "H4",
  "H5",
  "H6",
  "HEADER",
  "HR",
  "LI",
  "MAIN",
  "OL",
  "P",
  "PRE",
  "SECTION",
  "SUMMARY",
  "TABLE",
  "UL",
])

const SKIP_TAGS = new Set([
  "BUTTON",
  "IMG",
  "INPUT",
  "NAV",
  "NOSCRIPT",
  "SCRIPT",
  "SELECT",
  "STYLE",
  "SVG",
  "TEMPLATE",
  "TEXTAREA",
])

function isSkipped(el: Element): boolean {
  // An accordion's title lives in its trigger button.
  if (el.getAttribute("data-slot") === "accordion-trigger") return false
  return (
    SKIP_TAGS.has(el.tagName.toUpperCase()) ||
    el.getAttribute("aria-hidden") === "true" ||
    el.hasAttribute("data-md-skip") ||
    el.getAttribute("role") === "tablist"
  )
}

function isBlock(node: Node): node is Element {
  return (
    node.nodeType === ELEMENT_NODE &&
    BLOCK_TAGS.has((node as Element).tagName.toUpperCase())
  )
}

function hasBlockChild(el: Element): boolean {
  return Array.from(el.children).some(
    (child) => !isSkipped(child) && (isBlock(child) || hasBlockChild(child))
  )
}

// Children of a flex or grid box are laid out apart even with no whitespace
// between them in the markup, so their text needs a separator.
function separatesChildren(el: Element): boolean {
  return Array.from(el.classList).some((name) =>
    /^(?:[a-z0-9-]+:)*(?:inline-)?(?:flex|grid)$/.test(name)
  )
}

const TITLE_SLOTS = new Set(["alert-title", "card-title"])

// ---------------------------------------------------------------- inline

function inline(node: Node): string {
  if (node.nodeType === TEXT_NODE) {
    return (node.textContent ?? "").replace(/\s+/g, " ")
  }
  if (node.nodeType !== ELEMENT_NODE) return ""
  const el = node as Element
  if (isSkipped(el)) return ""

  const tag = el.tagName.toUpperCase()
  const inner = () =>
    Array.from(el.childNodes)
      .map(inline)
      .join(separatesChildren(el) ? " " : "")

  switch (tag) {
    case "BR":
      return "\n"
    case "STRONG":
    case "B":
      return wrap(inner(), "**")
    case "EM":
    case "I":
      return wrap(inner(), "_")
    case "CODE":
    case "KBD": {
      const text = (el.textContent ?? "").replace(/\s+/g, " ")
      return text.trim() ? `\`${text}\`` : ""
    }
    case "A": {
      const text = inner().trim()
      const href = el.getAttribute("href")
      if (!text) return ""
      if (!href || href.startsWith("#")) return text
      return `[${text}](${new URL(href, baseUrl).href})`
    }
    default:
      return inner()
  }
}

function wrap(text: string, mark: string): string {
  const trimmed = text.trim()
  if (!trimmed) return text
  const lead = text.startsWith(" ") ? " " : ""
  const trail = text.endsWith(" ") ? " " : ""
  return `${lead}${mark}${trimmed}${mark}${trail}`
}

function cleanInline(text: string): string {
  return text
    .split("\n")
    .map((line) => line.replace(/\s+/g, " ").trim())
    .join("\n")
    .trim()
}

// ---------------------------------------------------------------- blocks

function blocks(el: Element): string[] {
  const out: string[] = []
  let pending = ""

  const flush = () => {
    const text = cleanInline(pending)
    if (text) out.push(text)
    pending = ""
  }

  const separator = separatesChildren(el) ? " " : ""

  for (const child of Array.from(el.childNodes)) {
    if (child.nodeType === ELEMENT_NODE) {
      const childEl = child as Element
      if (isSkipped(childEl)) continue
      if (isBlock(childEl) || hasBlockChild(childEl)) {
        flush()
        out.push(...block(childEl))
        continue
      }
    }
    pending += (pending ? separator : "") + inline(child)
  }
  flush()
  return out
}

function block(el: Element): string[] {
  const tag = el.tagName.toUpperCase()

  if (el.hasAttribute("data-md-code")) return [codeBlock(el)]

  if (TITLE_SLOTS.has(el.getAttribute("data-slot") ?? "")) {
    const text = cleanInline(inline(el)).replace(/\n/g, " ")
    return text ? [`**${text}**`] : []
  }

  if (el.getAttribute("data-slot") === "tabs-content") {
    return [...tabLabel(el), ...blocks(el)]
  }

  switch (tag) {
    case "H1":
    case "H2":
    case "H3":
    case "H4":
    case "H5":
    case "H6": {
      const text = cleanInline(inline(el)).replace(/\n/g, " ")
      return text ? [`${"#".repeat(Number(tag[1]))} ${text}`] : []
    }
    case "P": {
      const text = cleanInline(inline(el))
      return text ? [text] : []
    }
    case "HR":
      return ["---"]
    case "PRE":
      return [fence(preText(el), "")]
    case "BLOCKQUOTE":
      return [
        blocks(el)
          .join("\n\n")
          .split("\n")
          .map((line) => (line ? `> ${line}` : ">"))
          .join("\n"),
      ]
    case "UL":
    case "OL":
      return el.hasAttribute("data-md-steps") ? steps(el) : [list(el)]
    case "TABLE":
      return [table(el)]
    default:
      return blocks(el)
  }
}

function tabLabel(panel: Element): string[] {
  const id = panel.getAttribute("aria-labelledby")
  let tab: Element | null = id ? panel.ownerDocument.getElementById(id) : null
  if (!tab) {
    // Server-rendered panels are linked to their tabs only after hydration,
    // so pair them by position instead.
    const root = panel.closest('[data-slot="tabs"]')
    const panels = root
      ? Array.from(root.querySelectorAll('[data-slot="tabs-content"]'))
      : []
    const tabs = root
      ? Array.from(root.querySelectorAll('[data-slot="tabs-trigger"]'))
      : []
    tab = tabs[panels.indexOf(panel)] ?? null
  }
  const label = tab?.textContent?.replace(/\s+/g, " ").trim()
  return label ? [`**${label}**`] : []
}

function preText(pre: Element): string {
  // Shell blocks render one table-row per line with a "$" gutter.
  const rows = pre.querySelectorAll(".table-row")
  if (rows.length > 0) {
    return Array.from(rows)
      .map((row) =>
        Array.from(row.children)
          .filter((cell) => !cell.classList.contains("select-none"))
          .map((cell) => cell.textContent ?? "")
          .join("")
      )
      .join("\n")
  }
  return pre.textContent ?? ""
}

function codeBlock(el: Element): string {
  const pre = el.querySelector("pre")
  return fence(pre ? preText(pre) : "", el.getAttribute("data-language") ?? "")
}

function fence(code: string, language: string): string {
  const longest = Math.max(
    2,
    ...Array.from(code.matchAll(/`+/g), (m) => m[0].length)
  )
  const ticks = "`".repeat(longest + 1)
  return `${ticks}${language}\n${code.replace(/\n+$/, "")}\n${ticks}`
}

function list(el: Element): string {
  const ordered = el.tagName.toUpperCase() === "OL"
  const items = Array.from(el.children).filter(
    (child) => child.tagName.toUpperCase() === "LI" && !isSkipped(child)
  )
  return items
    .map((li, i) => {
      const marker = ordered ? `${i + 1}. ` : "- "
      const body = blocks(li).join("\n\n")
      const indent = " ".repeat(marker.length)
      return (
        marker +
        body
          .split("\n")
          .map((line, j) => (j === 0 || !line ? line : indent + line))
          .join("\n")
      )
    })
    .join("\n")
}

function steps(el: Element): string[] {
  const out: string[] = []
  Array.from(el.children)
    .filter((child) => child.tagName.toUpperCase() === "LI")
    .forEach((li, i) => {
      const parts = blocks(li)
      const first = parts[0]
      if (first?.startsWith("#")) {
        parts[0] = first.replace(/^(#+) /, `$1 Step ${i + 1}: `)
      } else {
        parts.unshift(`### Step ${i + 1}`)
      }
      out.push(...parts)
    })
  return out
}

function table(el: Element): string {
  const rows = Array.from(el.querySelectorAll("tr")).map((tr) =>
    Array.from(tr.children)
      .filter((cell) => !isSkipped(cell))
      .map((cell) =>
        cleanInline(inline(cell)).replace(/\n/g, " ").replace(/\|/g, "\\|")
      )
  )
  if (rows.length === 0) return ""
  const width = Math.max(...rows.map((row) => row.length))
  const pad = (row: string[]) =>
    `| ${[...row, ...Array(width - row.length).fill("")].join(" | ")} |`
  const [head, ...body] = rows
  return [
    pad(head ?? []),
    `|${Array(width).fill("---").join("|")}|`,
    ...body.map(pad),
  ].join("\n")
}

// Links are made absolute against the page's own URL. Set for the length of
// one synchronous htmlToMarkdown call.
let baseUrl = "http://localhost/"

/**
 * Converts a rendered element's content to Markdown.
 * @param root the element whose content to convert, a live DOM node in the
 *   browser or a linkedom node on the server; the element itself is not
 *   emitted, only its children
 * @param pageUrl the URL the page was served from, for absolute links
 * @returns the Markdown, with blocks separated by one blank line and ending in
 *   a single newline
 */
export function htmlToMarkdown(root: Element, pageUrl: string): string {
  baseUrl = pageUrl
  return (
    blocks(root)
      .filter(Boolean)
      .join("\n\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim() + "\n"
  )
}
