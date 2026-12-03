import { writeFile } from 'node:fs/promises'
const urls = [
 'https://github.com/costandre01',
 'https://www.linkedin.com/in/andre-costa-/',
 'https://github.com/costandre01/Deskentra',
 'https://deskentra.runasp.net/login',
 'https://github.com/costandre01/eldritch-horror',
 'https://vekstoria.vercel.app/',
 'https://github.com/costandre01/3d-product-experience',
 'https://3d-product-experience.vercel.app',
 'https://github.com/costandre01/Iot-smart-home-platform',
 'https://costandre01.github.io/Iot-smart-home-platform/',
]
const results = await Promise.all(urls.map(async url => {
 try {
  const response = await fetch(url, { signal: AbortSignal.timeout(15000), headers: { 'User-Agent': 'Portfolio-Link-Check' } })
  await response.body?.cancel()
  return { url, status: response.status, destination: response.url }
 } catch(error) { return { url, error: error.message } }
}))
console.log(JSON.stringify(results, null, 2))
await writeFile('output/link-check.json', JSON.stringify(results, null, 2))
