import * as Sentry from '@sentry/react'

// Error tracking, performance tracing and session replay (sentry.io)
Sentry.init({
  dsn: 'https://341fb02036979c38edd77fb779c50dde@o4512480156123136.ingest.us.sentry.io/4512480167591936',
  integrations: [Sentry.browserTracingIntegration(), Sentry.replayIntegration()],
  // Tracing: capture 100% of transactions
  tracesSampleRate: 1.0,
  // URLs that get distributed-tracing headers
  tracePropagationTargets: ['localhost'],
  // Session Replay: 10% of sessions, 100% of sessions with an error
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1.0,
})

export { Sentry }
