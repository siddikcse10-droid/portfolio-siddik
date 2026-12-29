import { Briefcase, Building2, Calendar } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolio';
import { Reveal } from './Reveal';

export function Experience() {
  return (
    <section id="experience" className="section section-divider" aria-labelledby="experience-heading">
      <div className="container">
        <Reveal className="section-header">
          <p className="section-kicker">04 / Experience</p>
          <h2 id="experience-heading" className="section-title">
            Internship &amp; practical exposure.
          </h2>
          <p className="section-subtitle">
            Hands-on internship experience applying Python, web technologies, and AI voice workflows to an assistive care solution.
          </p>
        </Reveal>

        <div className="timeline" role="list">
          {EXPERIENCE.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 90} className="timeline-item" as="article">
              <span className="timeline-marker" aria-hidden="true" />
              <div className="surface-card timeline-card">
                <div className="timeline-top">
                  <div>
                    <h3 className="timeline-role">{item.role}</h3>
                    <p className="timeline-org">
                      <Building2 size={15} aria-hidden="true" style={{ color: 'var(--accent-sky)' }} />
                      {item.organization}
                    </p>
                  </div>

                  <div className="timeline-meta">
                    <span className="timeline-type-badge">
                      <Briefcase size={12} aria-hidden="true" />
                      {item.type}
                    </span>
                    <span className="timeline-date">
                      <Calendar size={12} aria-hidden="true" />
                      {item.duration}
                    </span>
                  </div>
                </div>

                <div className="timeline-project-highlight">
                  <span className="timeline-project-label">Internship Project</span>
                  <p className="timeline-project-name">{item.projectTitle}</p>
                </div>

                <p className="timeline-desc">{item.description}</p>

                <ul className="timeline-tags" aria-label="Technologies used during internship">
                  {item.tags.map((tag) => (
                    <li key={tag} className="tag tag-accent">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
