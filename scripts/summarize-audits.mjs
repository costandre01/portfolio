import { readFile, writeFile } from 'node:fs/promises'

const results = []
for (const name of ['mobile', 'desktop', 'deskentra', 'vekstoria']) {
  const report = JSON.parse(await readFile(`output/lighthouse-${name}.report.json`, 'utf8'))
  results.push({
    name, version: report.lighthouseVersion, time: report.fetchTime, url: report.finalDisplayedUrl,
    scores: Object.fromEntries(Object.entries(report.categories).map(([key, value]) => [key, value.score * 100])),
    metrics: Object.fromEntries(['first-contentful-paint', 'largest-contentful-paint', 'total-blocking-time', 'cumulative-layout-shift'].map(key => [key, report.audits[key].displayValue])),
    failedChecks: Object.entries(report.audits).filter(([, value]) => value.score === 0 && value.scoreDisplayMode === 'binary').map(([id, value]) => ({ id, title: value.title, details: value.details?.items })),
  })
}
console.log(JSON.stringify(results, null, 2))
await writeFile('output/audit-summary.json', JSON.stringify(results, null, 2))
