// Groups of similar topics, in the order they show on the home page and the Index.
// A new question page goes in one of these lists by its path.
const GROUPS = [
  { title: 'Practice & Revision', paths: ['/notes', '/mcq'] },
  {
    title: 'Frontend',
    paths: ['/css-questions', '/javascript', '/typescript-questions', '/react-questions', '/angular-questions'],
  },
  {
    title: 'Backend & Database',
    paths: ['/java-questions', '/spring-boot-questions', '/python-questions', '/fastapi-questions', '/database-questions'],
  },
  { title: 'AI & Machine Learning', paths: ['/genai-rag-questions', '/ai-ml-questions'] },
  { title: 'AWS Cloud', paths: ['/aws-questions', '/aws-study', '/aws-exam'] },
  { title: 'Git & Docker', paths: ['/git-questions', '/docker-questions'] },
]

// Splits pages (objects with a `path`) into [{ title, pages }].
// A page that is in no list goes under "More", so it is never lost.
export function groupPages(pages) {
  const grouped = GROUPS.map(({ title, paths }) => ({
    title,
    pages: paths.map((path) => pages.find((page) => page.path === path)).filter(Boolean),
  }))
  const known = GROUPS.flatMap((group) => group.paths)
  const more = { title: 'More', pages: pages.filter((page) => !known.includes(page.path)) }
  return [...grouped, more].filter((group) => group.pages.length > 0)
}
