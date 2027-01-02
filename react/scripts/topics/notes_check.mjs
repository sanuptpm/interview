// Usage: node scripts/topics/notes_check.mjs
// Checks the short notes: the same sub-topics as the interview page, unique titles, tables with the same number of cells in each row, no empty text.
import { existsSync } from 'node:fs'
import { listsOf, noteTopics } from '../../src/lib/noteTopics.js'
let problems = 0
const bad = (...text) => { problems++; console.log('  ', ...text) }
for (const item of noteTopics.filter((topic) => topic.name)) {
  const { name, title } = item
  const file = new URL(`../../src/pages/notes/${name}Notes.js`, import.meta.url)
  if (!existsSync(file)) { bad('no file for', title); continue }
  const { sections } = await import(file)
  const wanted = new Set()
  for (const { file } of listsOf(item)) for (const { topic } of (await import(`../../src/pages/topics/${file}Topics.js`)).default) wanted.add(topic)
  const have = new Set(sections.map((section) => section.topic))
  for (const topic of wanted) if (!have.has(topic)) bad(name, 'no notes for sub-topic:', topic)
  for (const topic of have) if (!wanted.has(topic)) bad(name, 'sub-topic is not on the interview page:', topic)
  const notes = sections.flatMap((section) => section.notes)
  const titles = new Set()
  for (const note of notes) {
    if (titles.has(note.title)) bad(name, 'same title twice:', note.title)
    titles.add(note.title)
    if (!note.a && !note.table && !note.code) bad(name, 'no text:', note.title)
    if ((note.code && !note.lang) || (note.code2 && !note.lang2)) bad(name, 'code without lang:', note.title)
    for (const table of [note.table, note.table2].filter(Boolean)) {
      const rows = table.split('\n').map((row) => row.split(' | '))
      if (rows.length < 2 || rows.some((row) => row.length !== rows[0].length)) bad(name, 'bad table:', note.title)
      if (new Set(rows.map((row) => row[0])).size !== rows.length || new Set(rows[0]).size !== rows[0].length) bad(name, 'repeated row or heading:', note.title)
    }
  }
  console.log(`${name}: ${notes.length} notes, ${sections.length} sections`)
}
console.log(problems, 'problems')
process.exit(problems ? 1 : 0)
