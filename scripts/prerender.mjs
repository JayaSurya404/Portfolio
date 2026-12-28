import { readFile, writeFile } from 'node:fs/promises'
import { render } from '../.render/pre.js'
const shell = await readFile('dist/index.html', 'utf8')
const markup = render()
if (!markup.includes('VoiceNexus') || !shell.includes('<div id="root"></div>'))
  throw Error('Incomplete prerender')
await writeFile(
  'dist/index.html',
  shell.replace('<div id="root"></div>', () => '<div id="root">' + markup + '</div>'),
)
