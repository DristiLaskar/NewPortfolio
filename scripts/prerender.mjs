// Ship a complete, searchable page even when a script is delayed.
import { createServer } from 'vite'
import { readFile, writeFile } from 'node:fs/promises'
import { renderToString } from 'react-dom/server'
import { createElement } from 'react'
const server = await createServer({
  mode: 'production',
  optimizeDeps: { noDiscovery: true, include: [] },
  server: { middlewareMode: true, hmr: false },
  appType: 'custom',
})
try {
  const { default: App } = await server.ssrLoadModule('/src/App.jsx')
  const html = await readFile('dist/index.html', 'utf8')
  if (!html.includes('<!--app-->')) throw Error('Missing prerender target')
  await writeFile(
    'dist/index.html',
    html.replace('<!--app-->', () => renderToString(createElement(App))),
  )
} finally {
  await server.close()
}
