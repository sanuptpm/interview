// AWS Cloud Practitioner practice tests, used by AwsExam.jsx and the Index page.
// Each question: { q, domain, right: [[option, why]], wrong: [[option, why]], note? }
// Two or three items in `right` make it a "choose two" or "choose three" question.
// Every option has its own reason. Question texts must be unique across all tests: answers are saved by them.
// To add a test, write a file in awsExam/ and add it to `tests` below.
import { BILLING, CONCEPTS, SECURITY, TECH } from './awsExam/domains.js'
import test1 from './awsExam/test1.js'
import test2 from './awsExam/test2.js'
import test3 from './awsExam/test3.js'
import test4 from './awsExam/test4.js'
import test5 from './awsExam/test5.js'
import test6 from './awsExam/test6.js'

// The options are mixed here, always in the same way, so the right one is not always first.
const hash = (text) => [...text].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261)

const prepare = (list) =>
  list.map(({ right, wrong, ...item }) => ({
    ...item,
    pick: right.length,
    options: [
      ...right.map(([text, why]) => ({ text, why, correct: true })),
      ...wrong.map(([text, why]) => ({ text, why, correct: false })),
    ].sort((a, b) => hash(item.q + a.text) - hash(item.q + b.text)),
  }))

export const DOMAINS = [CONCEPTS, SECURITY, TECH, BILLING]

export const tests = [test1, test2, test3, test4, test5, test6].map((list, index) => ({
  id: `test-${index + 1}`,
  title: `Practice Test ${index + 1}`,
  questions: prepare(list),
}))

export const questions = tests.flatMap((test) => test.questions)
