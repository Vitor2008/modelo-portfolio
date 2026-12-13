import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'
import { buildHead } from './seo'
import { site } from './site'

// Usado só no build, por scripts/prerender.mjs, para gerar o HTML estático que o Google lê.
export function render() {
  const html = renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
  return { html, head: buildHead(), url: site.url }
}
