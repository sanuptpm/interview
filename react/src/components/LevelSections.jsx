import { useEffect, useState } from 'react'
import { filterGroups, groupByLevel, keepItems } from '../lib/levels.js'
import { clearPageHighlights, highlightId, useAllHighlights, useHighlightsLocked } from '../lib/highlights.js'
import HighlightLock from './HighlightLock.jsx'
import { Link } from 'react-router-dom'
import SearchBox from './SearchBox.jsx'
import AccountButton from './AccountButton.jsx'
import PdfButton from './PdfButton.jsx'
import { usePrintMode } from '../lib/printPdf.js'

// Contents list: levels -> sub-topics -> questions, as jump links.
function Contents({ groups, idPrefix, showLevels }) {
  return (
    <nav className="space-y-4 text-sm">
      {groups.map((group) => (
        <div key={group.id}>
          {showLevels && (
            <a
              href={'#' + idPrefix + group.id}
              className="block font-semibold text-slate-900 hover:text-indigo-600"
            >
              {group.level} <span className="font-normal text-slate-400">({group.count})</span>
            </a>
          )}
          <ul className="mt-1 space-y-0.5">
            {group.subGroups.map((sub) => (
              <li key={sub.id}>
                <details>
                  <summary className="cursor-pointer rounded px-1 py-0.5 text-slate-600 hover:bg-slate-100 hover:text-indigo-600">
                    {sub.topic || 'Questions'}{' '}
                    <span className="text-slate-400">({sub.items.length})</span>
                  </summary>
                  <ul className="mb-1 ml-3 border-l border-slate-200 pl-2">
                    <li>
                      <a
                        href={'#' + idPrefix + sub.id}
                        className="block py-0.5 text-xs font-medium text-indigo-600 hover:underline"
                      >
                        Go to section
                      </a>
                    </li>
                    {sub.items.map(({ title, number }) => (
                      <li key={title}>
                        <a
                          href={'#' + idPrefix + 'q' + number}
                          className="block py-0.5 text-xs text-slate-500 hover:text-indigo-600"
                        >
                          Q{number}. {title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </details>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  )
}

// Level sections with related questions grouped under sub-topic headings, plus a
// contents sidebar (a dropdown on small screens). renderItem(item, number) draws a card.
// showLevels=false hides the level headings (for lists that are all one level).
// inOrder: keep the order of `topics` instead of splitting by level (implies no level headings).
// A search box filters the questions; pass `query` to control it from the page instead
// (e.g. one search box for several sections), which hides the built-in box.
// renderTopicInfo(topic): optional extra line under each sub-topic heading.
function LevelSections({ questions, renderItem, renderTopicInfo, idPrefix = '', topics = [], showLevels: levelHeadings = true, inOrder = false, query }) {
  const showLevels = levelHeadings && !inOrder
  const [ownQuery, setOwnQuery] = useState('')
  const [onlyMarked, setOnlyMarked] = useState(false)
  const highlights = useAllHighlights()
  const locked = useHighlightsLocked()
  const search = query ?? ownQuery
  const isMarked = ({ title }) => Boolean(highlights[highlightId(title)])
  const markedCount = questions.filter((item) => isMarked({ title: item.q ?? item.title })).length
  const showMarkedOnly = onlyMarked && markedCount > 0
  // While saving a PDF: every question ('all') or only highlighted ones ('marked'),
  // whatever the search box or the "Highlighted only" filter shows right now
  const printMode = usePrintMode()

  let groups = groupByLevel(questions, topics, { inOrder })
  if (!printMode) groups = filterGroups(groups, search)
  if (printMode === 'marked' || (!printMode && showMarkedOnly)) groups = keepItems(groups, isMarked)
  const matches = groups.reduce((sum, group) => sum + group.count, 0)

  // Jump to #section when the page is opened from a link (e.g. the Index page)
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (id) document.getElementById(id)?.scrollIntoView()
  }, [])

  return (
    <div className="mt-4 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-8">
      {/* Sidebar on large screens */}
      <aside data-print-hide className="hidden lg:block">
        <div className="sticky top-4 max-h-[calc(100vh-6rem)] overflow-y-auto rounded-xl border border-slate-200 bg-slate-50/60 p-4">
          <p className="mb-3 text-xs font-semibold tracking-wider text-slate-400 uppercase">
            Contents
          </p>
          <Contents groups={groups} idPrefix={idPrefix} showLevels={showLevels} />
        </div>
      </aside>

      <div className="min-w-0">
        {query === undefined && (
          <div data-print-hide>
            <SearchBox value={ownQuery} onChange={setOwnQuery} matches={matches} total={questions.length} />
          </div>
        )}
        <div data-print-hide className="mt-2 flex flex-wrap items-center gap-2 text-sm">
          <HighlightLock />
          <PdfButton />
          {markedCount > 0 && (
            <>
            <button
              type="button"
              onClick={() => setOnlyMarked(!onlyMarked)}
              className={
                'rounded-full border px-3 py-1 ' +
                (showMarkedOnly
                  ? 'border-yellow-400 bg-yellow-100 text-yellow-900'
                  : 'border-slate-300 text-slate-600 hover:bg-slate-100')
              }
            >
              <span className="mr-1.5 inline-block h-2.5 w-2.5 rounded-sm bg-yellow-300" />
              Highlighted only ({markedCount})
            </button>
            {!locked && (
              <button
                type="button"
                onClick={() => {
                  if (window.confirm('Remove all highlights on this page?')) {
                    clearPageHighlights()
                    setOnlyMarked(false)
                  }
                }}
                className="rounded-full px-2 py-1 text-xs text-slate-400 hover:text-rose-600"
              >
                Clear highlights
              </button>
            )}
            <Link to="/index#my-highlights" className="px-2 py-1 text-xs text-slate-400 hover:text-indigo-600">
              Backup
            </Link>
            <AccountButton compact />
            </>
          )}
        </div>
        {printMode === 'marked' && groups.length > 0 && (
          <p className="hidden text-sm text-slate-500 print:block">
            Only my highlighted questions ({matches}). Highlighted text is marked in yellow, important text in red.
          </p>
        )}
        {!printMode && search && matches === 0 && (
          <p data-print-hide className="mt-4 rounded-lg bg-slate-50 p-4 text-sm text-slate-500">
            No questions match “{search}”.
          </p>
        )}

        {/* Dropdown on small screens */}
        <details data-print-hide className="mb-4 rounded-xl border border-slate-200 bg-slate-50/60 p-3 lg:hidden">
          <summary className="cursor-pointer text-sm font-semibold text-slate-700">Contents</summary>
          <div className="mt-3">
            <Contents groups={groups} idPrefix={idPrefix} showLevels={showLevels} />
          </div>
        </details>

        {showLevels && (
          <div data-print-hide className="mt-4 flex flex-wrap gap-2 text-sm">
            {groups.map((group) => (
              <a
                key={group.id}
                href={'#' + idPrefix + group.id}
                className="rounded-full bg-indigo-50 px-3 py-1 text-indigo-700 hover:bg-indigo-100"
              >
                {group.level} ({group.count})
              </a>
            ))}
          </div>
        )}

        {groups.map((group) => (
          <section
            key={group.id}
            id={idPrefix + group.id}
            className={showLevels ? 'mt-8 scroll-mt-4' : 'mt-2'}
          >
            {showLevels && <h2 data-print-heading className="text-lg font-bold text-slate-900">{group.level}</h2>}
            {group.subGroups.map((sub) => (
              <div key={sub.id} id={idPrefix + sub.id} className="mt-3 scroll-mt-4">
                {sub.anchor && <span id={idPrefix + sub.anchor} className="block scroll-mt-4" />}
                {sub.topic && (
                  <h3 data-print-heading className="mt-5 mb-2 text-xs font-semibold tracking-wider text-indigo-500 uppercase">
                    {sub.topic}
                  </h3>
                )}
                {sub.topic && renderTopicInfo?.(sub.topic)}
                <div className="space-y-4">
                  {sub.items.map(({ item, title, number }) => (
                    <div key={title} id={idPrefix + 'q' + number} data-print-card className="scroll-mt-4">
                      {renderItem(item, number)}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </section>
        ))}
      </div>
    </div>
  )
}

export default LevelSections
