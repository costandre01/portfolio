import { site } from '../data/site'
import { Icon } from './Icon'
import { sitePath } from '../lib/urls'
export function Footer() {
  return <footer className="container footer"><p>© {new Date().getFullYear()} André Costa<span className="footer-caption">Built with React &amp; TypeScript.</span></p><a href={site.githubUrl} target="_blank" rel="noreferrer">GitHub<Icon name="github" /></a><a href={site.linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn</a>{site.cv.available && <a href={sitePath(site.cv.url)} target="_blank" rel="noopener noreferrer">View CV</a>}<a href="#main">Back to top</a></footer>
}
