import type { Project } from '../types/project'

type Flow = NonNullable<NonNullable<Project['detail']>['flow']>

export function ArchitectureFlow({ flow }: { flow: Flow }) {
  return <figure className="architecture-flow" aria-label={flow.label}>
    <ol>{flow.steps.map(step => <li key={step.title}><strong>{step.title}</strong><span>{step.detail}</span></li>)}</ol>
    <figcaption>{flow.note}</figcaption>
  </figure>
}
