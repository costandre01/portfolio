import assert from 'node:assert/strict'
import { readFile, access } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const { pagePaths: routes, projects, site, publicUrl } = await import(pathToFileURL(resolve('node_modules/.cache/portfolio-prerender/entry-server.js')).href)
const base = (process.env.VITE_BASE_PATH || '/').replace(/\/$/, '')
const documents = new Map()
const canonicalUrls = new Set()
for (const route of routes) documents.set(route, await readFile(resolve('dist', route.slice(1), 'index.html'), 'utf8'))
for (const [route, html] of documents) {
  const head = html.match(/<head>([\s\S]*?)<\/head>/)[1]
  const structured = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]
  assert(!/localhost|127\.0\.0\.1|0\.0\.0\.0|example\.(com|org|net)|portfolio\.test/i.test(head + structured), `${route}: production metadata has no local or example domains`)
  assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, `${route}: exactly one h1`)
  assert.equal((html.match(/<meta name="description"/g) || []).length, 1, `${route}: one description`)
  for (const key of ['og:title', 'og:description', 'og:type']) assert.match(html, new RegExp(`<meta property="${key}" content="[^"]+"`))
  for (const key of ['twitter:card', 'twitter:title', 'twitter:description']) assert.match(html, new RegExp(`<meta name="${key}" content="[^"]+"`))
  assert.match(html, /<meta name="author" content="André Costa"/)
  assert(!html.includes('/src/main.tsx'), `${route}: production assets`)
  assert(!/coming soon|photo soon/i.test(html), `${route}: no unfinished public placeholders`)
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(match => match[1])
  assert.equal(new Set(ids).size, ids.length, `${route}: unique element IDs`)
  for (const [, candidates] of html.matchAll(/src[Ss]et="([^"]+)"/g)) {
    for (const candidate of candidates.split(',')) {
      const [url] = candidate.trim().split(/\s+/)
      assert(url.startsWith(`${base}/`), `${route}: responsive image base`)
      await access(resolve('dist', url.slice(base.length + 1)))
    }
  }
  for (const [, href] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (href.startsWith('#')) { assert(ids.includes(href.slice(1)), `${route}: existing anchor ${href}`); continue }
    if (!href.startsWith('/')) continue
    assert(href.startsWith(`${base}/`), `${route}: deployment base for ${href}`)
    const [path, fragment] = decodeURIComponent(href).split('#')
    const pathname = path.split('?')[0].slice(base.length).replace(/\/$/, '') || '/'
    const target = routes.includes(pathname) ? resolve('dist', pathname.slice(1), 'index.html') : resolve('dist', pathname.slice(1))
    await access(target)
    if (fragment && routes.includes(pathname)) assert(documents.get(pathname).includes(`id="${fragment}"`), `${route}: destination anchor ${href}`)
  }
  assert.equal(html.includes('aria-label="On this page"'), route === '/about' || route.startsWith('/projects/'), `${route}: contextual navigation scope`)
  assert(html.includes(site.linkedinUrl), `${route}: LinkedIn destination preserved`)
  const navigation = html.match(/<nav id="navigation"[\s\S]*?<\/nav>/)[0]
  for (const label of ['Home', 'Projects', 'About', 'Contact', 'Download CV']) assert(navigation.includes(label), `${route}: navigation includes ${label}`)
  assert(navigation.includes(`${base}/cv/andre-costa-cv.pdf`), `${route}: real PDF access`)
  assert(!navigation.includes('>Skills<') && !navigation.includes('>CV<'), `${route}: no redundant navigation items`)
  for (const project of projects.filter(item => !item.published)) assert(!html.includes(project.title) && !html.includes(project.id), `${route}: unpublished projects excluded`)
  const data = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])
  assert.equal(data['@context'], 'https://schema.org')
  assert(data['@type'])
  if (site.url) {
    const canonicals = [...head.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map(match => match[1])
    assert.deepEqual(canonicals, [publicUrl(route)], `${route}: one exact canonical`)
    canonicalUrls.add(canonicals[0])
    assert(head.includes(`property="og:url" content="${publicUrl(route)}"`), `${route}: Open Graph URL matches canonical`)
    for (const [, value] of head.matchAll(/(?:rel="canonical" href|property="og:(?:url|image)" content|name="twitter:image" content)="([^"]+)"/g)) {
      const url = new URL(value)
      assert.equal(url.protocol, 'https:', `${route}: absolute HTTPS metadata URL`)
      assert.equal(url.origin, new URL(site.url).origin, `${route}: production metadata origin`)
      assert(!/\s/.test(value), `${route}: URL-encoded metadata image paths`)
    }
    const project = projects.find(item => route === `/projects/${item.id}`)
    if (project?.image) assert(html.includes(`content="${publicUrl(project.image)}"`), `${route}: social image`)
  } else assert(!html.includes('rel="canonical"') && !html.includes('property="og:url"') && !html.includes('property="og:image"'), `${route}: no invented domain`)
}
assert.equal(canonicalUrls.size, routes.length, 'Every public page has a distinct canonical URL')
assert.equal(new Set([...documents.values()].map(html => html.match(/<title>([^<]+)<\/title>/)[1])).size, routes.length)
const home = documents.get('/')
for (const text of ['Software Developer', 'Computer Engineering', 'React', 'TypeScript', 'PostgreSQL', 'CadSolid', 'C# post-processors', 'Feb 2026 – Present']) assert(home.includes(text), `Home: ${text} visible without JavaScript`)
const homeBlocks = ['id="home"', 'id="projects"', 'id="about"', 'id="skills"', 'id="contact"']
assert(homeBlocks.every((block, index) => home.includes(block) && (!index || home.indexOf(block) > home.indexOf(homeBlocks[index - 1]))), 'Home follows recruitment priority')
for (const id of ['experience', 'cv']) assert(!home.includes(`id="${id}"`), 'Full CV sections remain on About')
assert(home.includes(`href="${base}/cv/andre-costa-cv.pdf"`), 'Hero opens the PDF directly')
assert(home.includes('mailto:costandre01@gmail.com'), 'Direct email contact')
assert(home.includes('fetchPriority="high"') || home.includes('fetchpriority="high"'), 'Priority hero screenshot')
for (const image of projects.find(project => project.id === 'vekstoria').gallery.slice(1)) assert(!home.includes(image), 'Home loads the main preview without the Vekstoria gallery')
assert(!home.includes('images/andre-costa.webp'), 'Portrait stays on About')
const person = JSON.parse(home.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])
assert.equal(person['@type'], 'ProfilePage')
assert.equal(person.mainEntity.name, 'André Costa')
assert.equal(person.mainEntity.jobTitle, 'Software Developer')
assert(person.mainEntity.knowsAbout.includes('React') && person.mainEntity.knowsAbout.includes('Full-Stack development'))
assert(!person.mainEntity.knowsAbout.includes('RAG'), 'Unsupported AI expertise is not promoted in schema')
for (const key of ['og:title', 'twitter:title']) assert(home.includes(`${key}" content="André Costa | Software Developer · React · TypeScript · C# / .NET"`), 'Social title matches positioning')
assert(home.includes('I build interactive web applications and full-stack software, combining software engineering with a professional background in industrial technology.'), 'Concise recruitment positioning')
for (const html of [home, documents.get('/about')]) {
  assert(html.includes(`<h3>LinkedIn</h3><p>${site.linkedinLabel}</p>`), 'Existing contact label retained')
  assert(html.includes('mailto:costandre01@gmail.com') && html.includes('https://github.com/costandre01'), 'Contact destinations preserved')
}
const about = documents.get('/about')
assert(about.includes('images/andre-costa.webp') && about.includes('width="308" height="410"'), 'Original portrait ratio')
for (const id of ['experience', 'skills', 'cv', 'testing']) assert(about.includes(`id="${id}"`), `About retains ${id}`)
for (const text of ['Feb 2026 – Present', '2016 – Jan 2026', 'CAM Support / CNC Programming / C# Post-Processors', 'React/TypeScript frontends and C#/.NET backends', 'solve problems methodically', 'BSc in Computer Engineering', 'Instituto Politécnico de Leiria', 'Externato Cooperativo da Benedita', 'Portuguese', 'English', 'B2', 'Teamwork', 'Tecnijusta']) assert(about.includes(text), `Accurate CV: ${text}`)
assert(!about.includes('RAG') && !about.includes('Vision/OCR'), 'Unsubstantiated AI claims removed')
const aboutSchema = JSON.parse(about.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])
assert(aboutSchema.about.some(program => program.name === 'BSc in Computer Engineering'))
const skills = about.slice(about.indexOf('id="skills"'), about.indexOf('id="testing"'))
const labels = [...skills.matchAll(/<li>([^<]+)<\/li>/g)].map(match => match[1])
assert.equal(new Set(labels).size, labels.length, 'Skills have no duplicate badges')
for (const label of ['Core technologies', 'Software engineering', 'Additional experience', 'Three.js', 'Blender', 'Testing (Vitest)', 'Python']) assert(skills.includes(label), `Skills: ${label}`)
assert.deepEqual(projects.filter(project => project.published).map(project => project.id), ['deskentra', 'vekstoria', '3d-product-experience', 'iot-smart-home'])
const index = documents.get('/projects')
const titles = ['Deskentra', 'Vekstoria', '3D Product Experience', 'IoT Smart Home Platform'].map(title => index.indexOf(`<h3>${title}</h3>`))
assert(titles.every((position, i) => position >= 0 && (!i || position > titles[i - 1])), 'Main projects precede supporting projects')
for (const project of projects.filter(item => item.published)) {
  const html = documents.get(`/projects/${project.id}`)
  assert.equal(html.includes('href="#gallery"'), Boolean(project.gallery?.length), 'Navigation follows real gallery')
  for (const src of project.gallery ?? []) assert(html.includes(`src="${base}${src}"`), `${project.id}: original gallery asset ${src}`)
}
for (const id of ['deskentra', 'vekstoria']) {
  const html = documents.get(`/projects/${id}`)
  for (const section of ['overview', 'features', 'engineering', 'frontend-decisions', 'quality', 'gallery']) assert(html.includes(`id="${section}"`), `${id}: evidence section ${section}`)
  for (const label of ['System architecture', 'Engineering decisions', 'Quality and validation', 'Project demonstration']) assert(html.includes(label), `${id}: skimmable ${label}`)
  assert(html.includes('class="architecture-flow"') && html.includes('<ol>'), `${id}: semantic flow diagram`)
}
const deskentra = documents.get('/projects/deskentra')
for (const text of ['Full-Stack Developer', '<dt>Status</dt><dd>Live</dd>', 'Designed, built and deployed', 'project-demo-primary', 'PostgreSQL', 'EF Core', 'JWT', 'REST API', 'Zod', 'ApiException', 'aria-describedby']) assert(deskentra.includes(text), `Deskentra evidence: ${text}`)
assert(!deskentra.includes('role-based') && !deskentra.includes('ASP.NET Core'), 'No newly assumed authorization or framework details')
const vekstoria = documents.get('/projects/vekstoria')
for (const text of ['Solo Developer', 'In development', 'Pending decisions and resume flows', 'Automated rule testing with Vitest', 'Player action', 'Rule resolution', 'Next state', 'UI rendering', 'no decision is pending', 'public availability is not confirmed', 'Socket.IO', 'Capacitor', 'Browser auto-save']) assert(vekstoria.includes(text), `Vekstoria engineering: ${text}`)
const vekstoriaProject = projects.find(project => project.id === 'vekstoria')
assert.equal(vekstoriaProject.image, '/images/projects/vekstoria-current-board.webp', 'Current map is the main preview and social image')
assert.equal(vekstoriaProject.gallery.length, 11, 'Vekstoria includes the supplied screenshots and complementary gameplay views')
assert(vekstoriaProject.gallery.every(image => image.startsWith('/images/projects/vekstoria-') && image.endsWith('.webp')), 'Gallery uses only Vekstoria WebP screenshots')
const product = projects.find(item => item.id === '3d-product-experience')
assert.equal(product.gallery.length, 3)
assert.equal(product.image, '/images/projects/3D Product Experience_1.png')
assert(product.technologies.includes('Blender') && product.technologies.includes('Three.js'))
const iotProject = projects.find(item => item.id === 'iot-smart-home')
const iot = documents.get('/projects/iot-smart-home')
assert(iotProject.published && !iotProject.featured && iotProject.gallery.length === 2)
for (const text of ['Academic Project', 'IoT · Web Dashboard · REST APIs', 'Completed', 'Public demo', 'simulates device telemetry in the browser', 'https://costandre01.github.io/Iot-smart-home-platform/', 'https://github.com/costandre01/Iot-smart-home-platform']) assert(iot.includes(text), `IoT scope: ${text}`)
assert(!iot.includes('Solo Developer'), 'No unconfirmed IoT individual authorship')
const iotSchema = JSON.parse(iot.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])
assert.equal(iotSchema['@type'], 'SoftwareSourceCode')
for (const language of ['JavaScript', 'PHP', 'Python']) assert(iotSchema.programmingLanguage.includes(language))
assert.equal((await readFile('dist/cv/andre-costa-cv.pdf')).compare(await readFile('public/cv/andre-costa-cv.pdf')), 0, 'PDF unchanged')
const sitemap = await readFile('dist/sitemap.xml', 'utf8')
const robots = await readFile('dist/robots.txt', 'utf8')
assert.deepEqual([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]), site.url ? routes.map(publicUrl) : [])
assert(!/localhost|127\.0\.0\.1|example\.(com|org|net)|portfolio\.test/i.test(sitemap + robots), 'Production sitemap and robots have no local or example domains')
assert(robots.includes('User-agent: *'))
assert.equal(robots.includes('Sitemap:'), Boolean(site.url))
assert(robots.includes(`Sitemap: ${publicUrl('/sitemap.xml')}`), 'Robots declares the production sitemap')
assert((await readFile('dist/404.html', 'utf8')).includes('content="noindex"'))
console.log(`Validated ${routes.length} public pages: recruitment hierarchy, evidence, navigation, anchors, metadata, structured data, assets, publication, sitemap, robots and unchanged PDF.`)
