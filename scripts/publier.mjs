// Construit le site et le place dans docs/, le dossier que GitHub Pages publie depuis main.
import { spawnSync } from 'node:child_process'
import { cp, rm, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const video = 'dalanda.mp4'

// Un fichier ignoré par git ne doit pas se retrouver en ligne par le biais de docs/.
const videoIgnored = spawnSync('git', ['check-ignore', '-q', `public/${video}`], { cwd: root }).status === 0

const build = spawnSync('npm run build', {
  cwd: root,
  shell: true,
  stdio: 'inherit',
  env: { ...process.env, ...(videoIgnored && { SANS_VIDEO: '1' }) },
})
if (build.status !== 0) process.exit(build.status ?? 1)

const docs = join(root, 'docs')
await rm(docs, { recursive: true, force: true })
await cp(join(root, 'dist'), docs, { recursive: true })
if (videoIgnored) await rm(join(docs, video), { force: true })
// Empêche GitHub de traiter le site avec Jekyll.
await writeFile(join(docs, '.nojekyll'), '')
console.log('\nSite prêt dans docs/. Pour le mettre en ligne : git add -A, git commit, git push.')
