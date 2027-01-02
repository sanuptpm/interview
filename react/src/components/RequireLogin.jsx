import { useCloud } from '../lib/cloudSync.js'
import LoginPage from './LoginPage.jsx'

// Build with VITE_REQUIRE_LOGIN=false to skip the login, e.g. for scripts/topics/pagecheck.mjs.
const loginRequired = import.meta.env.VITE_REQUIRE_LOGIN !== 'false'

// Shows the login page until the user signs in with Google. The URL does not change,
// so after login the user sees the page they asked for.
// This only hides the pages in the browser: the content is still in the public JS files.
function RequireLogin({ children }) {
  const { status, error } = useCloud()
  if (!loginRequired || status === 'signed-in') return children
  return <LoginPage loading={status === 'loading'} error={error} />
}

export default RequireLogin
