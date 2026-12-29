import { Award, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/portfolio';
import { Reveal } from './Reveal';

export function Education() {
  return (
    <section id="education" className="section section-divider" aria-labelledby="education-heading">
      <div className="container">
        <Reveal className="section-header">
          <p className="section-kicker">05 / Education</p>
          <h2 id="education-heading" className="section-title">
            Academic foundation.
          </h2>
          <p className="section-subtitle">
            Undergraduate degree in Computer Science and Engineering with First Class academic standing.
          </p>
        </Reveal>

        <div className="timeline" role="list">
          {EDUCATION.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 90} className="timeline-item" as="article">
              <span className="timeline-marker" aria-hidden="true" />
              <div className="surface-card timeline-card">
                <div className="timeline-top">
                  <div>
                    <h3 className="timeline-role">{item.degree}</h3>
                    <p className="timeline-org">
                      <GraduationCap size={16} aria-hidden="true" style={{ color: 'var(--accent-sky)' }} />
                      {item.institution}
                    </p>
                  </div>

                  <div className="timeline-meta">
                    <span className="timeline-date">
                      <Calendar size={12} aria-hidden="true" />
                      Graduation: {item.graduation}
                    </span>
                  </div>
                </div>

                <p className="timeline-desc" style={{ marginBottom: '0.6rem' }}>
                  {item.focus}
                </p>

                <div className="education-stats">
                  <span className="edu-pill">
                    <Award size={15} aria-hidden="true" />
                    Result: {item.result}
                  </span>
                  <span className="edu-pill">
                    <MapPin size={15} aria-hidden="true" />
                    Chennai, Tamil Nadu, India
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
