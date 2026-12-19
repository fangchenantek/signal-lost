import fs from 'node:fs'
import { tokenizer } from 'acorn'

// Localize string tokens once at build time. Gameplay still executes one module.
// The original value is retained in the Chinese branch of every expression.
const json = file => JSON.parse(fs.readFileSync('src/' + file, 'utf8'))
const labels = json('locale/ui.en.json')
for (const [zh,en] of Object.values(json('messages52.json'))) labels[zh] = en
const spoken = json('locale/dialogue.en.json')
const original = { ...json('recordings.opus.json'), ...json('clips31.opus.json') }
for (const [key, [, line]] of Object.entries(original)) {
  if (!spoken[key]) throw new Error('Missing English dialogue: ' + key)
  if (/[一-龥]/.test(line)) labels[line] = spoken[key]
}

const phrase = /[一-龥](?:[一-龥，。！？：、…“”‘’（）《》；—～]|[ A-Za-z0-9.+-]{1,22}(?=[一-龥，。！？：、…“”‘’（）《》；—～]))*/gu
const missing = new Set()
function translate(text) {
  if (Object.hasOwn(labels, text)) return labels[text]
  return text.replace(phrase, word => {
    if (Object.hasOwn(labels, word)) return labels[word]
    missing.add(word)
    return word
  })
}

export function localizeBundle(code) {
  let result = 'const isEN49=document.documentElement.lang==="en";\n'
  let cursor = 0
  for (const token of tokenizer(code, { ecmaVersion: 'latest', sourceType: 'module' })) {
    const kind = token.type.label
    if (!['string', 'template', 'regexp'].includes(kind)) continue
    const source = code.slice(token.start, token.end)
    if (!/[一-龥]/.test(source)) continue
    const value = kind === 'regexp' ? source : token.value
    const en = translate(value)
    if (value === en) continue
    const pair = kind === 'regexp'
      ? '(isEN49?' + en + ':' + source + ')'
      : '(isEN49?' + JSON.stringify(en) + ':' + JSON.stringify(value) + ')'
    result += code.slice(cursor, token.start)
    result += kind === 'template' ? '${' + pair + '}' : pair
    cursor = token.end
  }
  return result + code.slice(cursor)
}

export function localizeShell(html) {
  const dictionary = {}
  for (const [word] of html.matchAll(phrase)) dictionary[word] = translate(word)
  if (missing.size) throw new Error('Missing phrases: ' + Array.from(missing).join(' | '))
  const script = fs.readFileSync('src/locale/menu.js', 'utf8')
    .replace('/* LABELS */ {}', () => JSON.stringify(dictionary))
    .replace('/* PHRASE */ /$^/', () => phrase.toString())
  return html.replace('<!--LANGUAGE-->', () => '<script>' + script + '</script>')
}
