import LandingV1 from './components/LandingV1/LandingV1'
import { normalizePath } from './components/common/utils/normalizePath'

// Landing-page versions, opened by URL. V2 and V3 get added here.
const PAGES = {
  '/': LandingV1,
  '/v1': LandingV1,
}

function App({ path }) {
  const Page = PAGES[normalizePath(path)] ?? LandingV1
  return <Page />
}

export default App
