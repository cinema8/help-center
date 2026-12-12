'use client'
// The interactive part of McpAddressBuilder (see there). The address rules mirror cinema8-mcp src/server/shapes.ts.
import { useMemo, useState } from 'react'

/** Toolsets that stand alone on a read-only connection of their own (cinema8-mcp STANDALONE_TOOLSETS). */
const STANDALONE = ['search']

const PRESETS = [
  { id: 'default', label: 'Default', sets: null },
  { id: 'read', label: 'Read only', sets: null, readOnly: true },
  { id: 'all', label: 'All tools', all: true },
  { id: 'analytics', label: 'Analytics, read only', sets: ['analytics'], readOnly: true },
  { id: 'ai', label: 'AI generation', sets: ['ai'] },
  { id: 'leads', label: 'Lead capture', sets: ['sharing', 'studio'] },
  { id: 'widgets', label: 'Write widgets', sets: ['studio', 'widget-authoring'] },
]

function claudeLink(base, name, url) {
  return `${base}?modal=add-custom-connector&connectorName=${encodeURIComponent(name)}&connectorUrl=${encodeURIComponent(url)}`
}

export default function McpAddressBuilderClient({ toolsets, origin }) {
  const core = toolsets.filter((s) => s.mode === 'core')
  const defaults = toolsets.filter((s) => s.mode === 'default').map((s) => s.key)
  const pickable = toolsets.filter((s) => s.mode !== 'core' && !STANDALONE.includes(s.key))
  const byKey = Object.fromEntries(toolsets.map((s) => [s.key, s]))

  const [picked, setPicked] = useState(() => new Set(defaults))
  const [all, setAll] = useState(false)
  const [readOnly, setReadOnly] = useState(false)
  const [copied, setCopied] = useState('')

  const result = useMemo(() => {
    const keys = all ? pickable.map((s) => s.key) : [...picked].sort()
    const isDefault = !all && keys.length === defaults.length && defaults.every((k) => picked.has(k))
    const params = []
    if (readOnly) params.push('read_only=true')
    if (all) params.push('toolsets=all')
    else if (!isDefault) params.push(`toolsets=${keys.length ? keys.join(',') : 'core'}`)
    const url = `${origin}/mcp${params.length ? `?${params.join('&')}` : ''}`
    const on = [...core, ...keys.map((k) => byKey[k])]
    const tools = on.reduce((n, s) => n + (readOnly ? s.reads : s.count), 0)
    const missing = pickable.filter((s) => !keys.includes(s.key))
    // the connector's name in Claude: what the address adds to the default, or what it narrows to
    const withDefaults = defaults.every((k) => keys.includes(k))
    const named = (withDefaults ? keys.filter((k) => !defaults.includes(k)) : keys).map((k) => byKey[k].title).join(', ')
    let name = isDefault ? 'Cinema8' : all ? 'Cinema8 all tools' : !named ? 'Cinema8 core' : withDefaults ? `Cinema8 + ${named}` : `Cinema8 ${named}`
    if (name.length > 60) name = 'Cinema8 (custom)'
    if (readOnly) name += ' (read only)'
    return { url, tools, missing, name, isDefault }
  }, [all, picked, readOnly, origin]) // eslint-disable-line react-hooks/exhaustive-deps

  const applyPreset = (p) => {
    setAll(!!p.all)
    setReadOnly(!!p.readOnly)
    setPicked(new Set(p.all ? [] : p.sets ?? defaults))
  }
  const toggle = (key) => {
    const next = new Set(all ? pickable.map((s) => s.key) : picked)
    next.has(key) ? next.delete(key) : next.add(key)
    setAll(false)
    setPicked(next)
  }
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(result.url)
      setCopied('Copied')
    } catch {
      setCopied('Select the address and copy it')
    }
    setTimeout(() => setCopied(''), 2000)
  }

  const chip = 'rounded-full border px-3 py-1.5 text-sm font-medium transition-colors border-gray-300 hover:bg-gray-100 dark:border-neutral-700 dark:hover:bg-neutral-800'
  const btn = 'inline-flex items-center rounded-lg px-4 py-2 text-sm font-semibold'

  return (
    <div className="not-prose my-6 rounded-xl border border-gray-200 p-4 sm:p-6 dark:border-neutral-800">
      <div className="mb-3 text-sm font-semibold text-gray-600 dark:text-neutral-400">Start from</div>
      <div className="mb-5 flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button key={p.id} type="button" className={chip} onClick={() => applyPreset(p)}>{p.label}</button>
        ))}
      </div>

      <fieldset>
        <legend className="mb-2 text-sm font-semibold text-gray-600 dark:text-neutral-400">
          Toolsets on this connection ({core.map((s) => s.title).join(', ')} tools are always included)
        </legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {pickable.map((s) => {
            const on = all || picked.has(s.key)
            return (
              <label key={s.key} className={`flex cursor-pointer gap-3 rounded-lg border p-3 ${on ? 'border-blue-500 bg-blue-50 dark:border-blue-400 dark:bg-blue-950/40' : 'border-gray-200 dark:border-neutral-800'}`}>
                <input type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-blue-600" checked={on} onChange={() => toggle(s.key)} />
                <span className="min-w-0">
                  <span className="block font-medium">
                    {s.title} <span className="font-normal text-gray-500 dark:text-neutral-400">· {s.count} tools{s.mode === 'default' ? ' · default' : ''}</span>
                  </span>
                  <span className="block text-sm text-gray-600 dark:text-neutral-400">{s.about}</span>
                </span>
              </label>
            )
          })}
        </div>
        <label className="mt-3 flex cursor-pointer items-center gap-3">
          <input type="checkbox" className="h-4 w-4 accent-blue-600" checked={readOnly} onChange={(e) => setReadOnly(e.target.checked)} />
          <span><span className="font-medium">Read only</span> <span className="text-sm text-gray-600 dark:text-neutral-400">· only the tools that read; nothing can be changed</span></span>
        </label>
      </fieldset>

      <div className="mt-5 rounded-lg bg-gray-100 p-4 dark:bg-neutral-900">
        <div className="text-sm text-gray-600 dark:text-neutral-400">Connection address · {result.tools} tools</div>
        <code className="mt-1 block break-all text-base font-semibold" aria-live="polite">{result.url}</code>
        {result.missing.length > 0 && (
          <div className="mt-2 text-sm text-gray-600 dark:text-neutral-400">
            Not on this address: {result.missing.map((s) => s.title).join(', ')}.
          </div>
        )}
        {all && <div className="mt-2 text-sm text-gray-600 dark:text-neutral-400">Every toolset, and any toolset Cinema8 adds later.</div>}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button type="button" className={`${btn} bg-gray-900 text-white hover:bg-gray-700 dark:bg-white dark:text-gray-900 dark:hover:bg-neutral-200`} onClick={copy}>
            {copied || 'Copy address'}
          </button>
          <a className={`${btn} bg-blue-600 text-white hover:bg-blue-700`} target="_blank" rel="noopener noreferrer"
            href={claudeLink('https://claude.ai/customize/connectors', result.name, result.url)}>
            Add to Claude
          </a>
          <a className={`${btn} border border-gray-300 hover:bg-gray-200 dark:border-neutral-700 dark:hover:bg-neutral-800`} target="_blank" rel="noopener noreferrer"
            href={claudeLink('https://claude.ai/admin-settings/connectors', result.name, result.url)}>
            Add for your Claude organization (Owners)
          </a>
        </div>
        <div className="mt-3 text-sm text-gray-600 dark:text-neutral-400">
          ChatGPT, VS Code and other assistants: copy the address and paste it where the steps say.
        </div>
      </div>
    </div>
  )
}
