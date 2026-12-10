// A page's Markdown twin (app/md): its own source as Nextra compiles it (`sourceCode`), cleaned for readers that are not
// MDX (cinema8-mcp PLAN decision 33).

/** The page's source as Markdown: no frontmatter, no imports, no MDX comments, no custom heading ids. */
export function toMarkdown(source, title) {
  let md = source.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '')
  md = md.replace(/^import\s.+$/gm, '')
  md = md.replace(/\{\/\*[\s\S]*?\*\/\}/g, '')
  md = md.replace(/^(#{1,6} .*?)[ \t]*\[#[\w-]+\][ \t]*$/gm, '$1')
  md = md.replace(/\r\n/g, '\n').replace(/[ \t]+$/gm, '').replace(/\n{3,}/g, '\n\n').trim()
  if (!/^# /m.test(md) && title) md = `# ${title}\n\n${md}`
  return `${md}\n`
}
