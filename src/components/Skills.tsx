import { SectionHeading } from './SectionHeading'
import { Icon } from './Icon'
const groups = [
  { title: 'Core technologies', label: 'Used across my main projects and C# work', items: ['React', 'TypeScript', 'JavaScript', 'C#', '.NET', 'SQL', 'PostgreSQL'] },
  { title: 'Software engineering', label: 'Demonstrated in the project case studies', items: ['REST APIs', 'Application architecture', 'State management', 'Testing (Vitest)', 'Git'] },
  { title: 'Additional experience', label: 'Academic projects and interface tooling', items: ['Three.js', 'Blender', 'IoT', 'Python', 'PHP', 'HTML / CSS', 'Tailwind CSS', 'Vite'] },
]
export function Skills() {
  return <section id="skills" className="section container"><SectionHeading number="04" label="Technology stack" title="Technical skills" />
    <div className="skills-grid">{groups.map((group, index) => <article className="skill-group" data-reveal key={group.title}><div className="skill-header"><span className="skill-number mono">0{index + 1} /</span><Icon name="code" /></div><h3>{group.title}</h3><p>{group.label}</p><ul className="tags">{group.items.map(item => <li key={item}>{item}</li>)}</ul></article>)}</div>
  </section>
}
