import {
  mdiAngular, mdiAws, mdiBookOpenVariant, mdiBrain, mdiCheckboxMarkedCircleOutline, mdiClipboardTextOutline,
  mdiCodeTags, mdiDatabase, mdiDocker, mdiGit, mdiLanguageCss3, mdiLanguageJava, mdiLanguageJavascript,
  mdiLanguagePython, mdiLanguageTypescript, mdiLeaf, mdiLightningBolt, mdiNoteTextOutline, mdiReact, mdiRobotOutline,
} from '@mdi/js'
import { noteTopics } from './noteTopics.js'

// Color (a Tailwind color name) and icon of every topic, by the path of its question page.
// The mobile app reads the colors from here too.
const LOOKS = {
  '/notes': { color: 'teal', icon: mdiNoteTextOutline },
  '/mcq': { color: 'indigo', icon: mdiCheckboxMarkedCircleOutline },
  '/css-questions': { color: 'pink', icon: mdiLanguageCss3 },
  '/javascript': { color: 'yellow', icon: mdiLanguageJavascript },
  '/typescript-questions': { color: 'blue', icon: mdiLanguageTypescript },
  '/react-questions': { color: 'sky', icon: mdiReact },
  '/angular-questions': { color: 'rose', icon: mdiAngular },
  '/java-questions': { color: 'orange', icon: mdiLanguageJava },
  '/spring-boot-questions': { color: 'green', icon: mdiLeaf },
  '/python-questions': { color: 'blue', icon: mdiLanguagePython },
  '/fastapi-questions': { color: 'emerald', icon: mdiLightningBolt },
  '/database-questions': { color: 'orange', icon: mdiDatabase },
  '/genai-rag-questions': { color: 'fuchsia', icon: mdiRobotOutline },
  '/ai-ml-questions': { color: 'violet', icon: mdiBrain },
  '/aws-questions': { color: 'amber', icon: mdiAws },
  '/aws-study': { color: 'amber', icon: mdiBookOpenVariant },
  '/aws-exam': { color: 'amber', icon: mdiClipboardTextOutline },
  '/git-questions': { color: 'red', icon: mdiGit },
  '/docker-questions': { color: 'cyan', icon: mdiDocker },
}
const PROGRAM = { color: 'indigo', icon: mdiCodeTags }

// A notes page looks like its question page
export const lookOf = (path) => LOOKS[path] || LOOKS[noteTopics.find((topic) => topic.path === path)?.questions] || PROGRAM

// Style for an element. Inside it, text-(--accent), bg-(--accent-fill) (icons only: too light
// for text), bg-(--accent-soft) and border-(--accent-line) use the topic's color.
export const accentOf = (path) => {
  const { color } = lookOf(path)
  return {
    '--accent': `var(--color-${color}-700)`,
    '--accent-fill': `var(--color-${color}-600)`,
    '--accent-soft': `var(--color-${color}-50)`,
    '--accent-line': `var(--color-${color}-200)`,
  }
}
