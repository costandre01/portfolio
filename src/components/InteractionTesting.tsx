export function InteractionTesting() {
  return <section id="testing" tabIndex={-1} className="section container interaction-testing">
    <p className="eyebrow">QUALITY / THIS PORTFOLIO</p>
    <h2>Interaction testing</h2>
    <p className="section-description">Vitest, React Testing Library and user-event check keyboard and pointer interactions in jsdom.</p>
    <ul className="content-list"><li>Theme switching, persisted preferences and blocked storage</li><li>Gallery navigation, dragging and reduced motion</li><li>Image failures and recovery feedback</li></ul>
    <p className="testing-scope">Component tests cover behavior in a simulated DOM; browser layout and accessibility need separate checks.</p>
  </section>
}
