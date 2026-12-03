import { SectionHeading } from './SectionHeading'
import { sitePath } from '../lib/urls'
import { profile } from '../data/profile'
export function About() {
  const current = profile.experience[0]
  return <section id="about" className="section container about-layout"><SectionHeading number="02" label="Professional experience" title="Software meets industrial problem solving." />
    <div className="about-copy" data-reveal><p className="eyebrow">{current.company} · {current.fullPeriod}</p><h3>C# post-processors &amp; CAM support</h3><p>{current.summary}</p><p>Earlier roles in precision manufacturing and team leadership bring practical technical responsibility to my software work.</p><a className="text-link" href={sitePath('/about#experience')}>View experience &amp; CV</a></div>
  </section>
}
