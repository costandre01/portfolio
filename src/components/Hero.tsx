import { site } from '../data/site'
import { profile } from '../data/profile'
import { Icon } from './Icon'
import { HeroProjectsShowcase } from './HeroProjectsShowcase'
import { sitePath } from '../lib/urls'
import { CvButton } from './CvButton'

export function Hero() {
  return <section id="home" className="hero container">
    <div className="hero-topline"><p className="eyebrow"><span className="status-dot" />Open to software development roles</p><span className="mono muted hidden sm:block">BASED IN PORTUGAL</span></div>
    <div className="hero-layout">
      <div className="hero-copy">
        <h1>André Costa</h1>
        <p className="hero-role">{profile.role}<br /><span>{profile.primaryStack}</span></p>
        <p className="hero-description">{profile.introduction}</p>
        <div className="hero-actions"><a className="button button-primary" href="#projects">View projects</a><CvButton /></div>
        <div className="hero-socials"><a href={`mailto:${site.email}`}><Icon name="mail" />Email me</a><a href={site.githubUrl} target="_blank" rel="noopener noreferrer"><Icon name="github" />GitHub</a>{site.linkedinUrl && <a href={site.linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn</a>}</div>
      </div>
      <HeroProjectsShowcase />
    </div>
    <div className="hero-bottom"><span>Computer Engineering student <span aria-hidden="true">/</span> CNC/CAM &amp; C# post-processors</span><a href={sitePath('/about')}>Profile &amp; experience</a></div>
  </section>
}
