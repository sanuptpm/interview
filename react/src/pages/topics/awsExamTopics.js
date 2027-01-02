// Practice tests and their exam domains, for the Index page. Made from the exam data.
import { DOMAINS, tests } from '../awsExamData.js'

export default tests.flatMap((test) =>
  DOMAINS.map((domain) => ({
    topic: `${test.title}: ${domain}`,
    questions: test.questions.filter((item) => item.domain === domain).map((item) => item.q),
  }))
)
