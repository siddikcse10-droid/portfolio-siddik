import {
  Award,
  Code2,
  Database,
  GraduationCap,
  Layout,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { ABOUT_FOCUS_AREAS, ABOUT_PARAGRAPHS, PROFILE } from '../data/portfolio';
import { Reveal } from './Reveal';

const FOCUS_ICONS = {
  code: Code2,
  layout: Layout,
  database: Database,
  sparkles: Sparkles,
};

export function About() {
  return (
    <section id="about" className="section section-divider" aria-labelledby="about-heading">
      <div className="container">
        <Reveal className="section-header">
          <p className="section-kicker">01 / About</p>
          <h2 id="about-heading" className="section-title">
            Focused on reliable software and practical problem-solving.
          </h2>
          <p className="section-subtitle">{PROFILE.summary}</p>
        </Reveal>

        <div className="about-grid">
          <Reveal delay={80} className="about-copy">
            {ABOUT_PARAGRAPHS.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="about-paragraph">
                {paragraph}
              </p>
            ))}

            <div className="about-focus-list">
              {ABOUT_FOCUS_AREAS.map((item) => {
                const Icon = FOCUS_ICONS[item.icon] || Code2;
                return (
                  <div key={item.title} className="focus-item">
                    <div className="focus-icon" aria-hidden="true">
                      <Icon size={17} />
                    </div>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={160}>
            <aside className="surface-card profile-card" aria-label="Developer profile summary">
              <div className="profile-card-head">
                <div className="profile-card-avatar" aria-hidden="true">
                  {PROFILE.initials}
                </div>
                <div>
                  <h3 className="profile-card-name">{PROFILE.name}</h3>
                  <p className="profile-card-role">{PROFILE.shortTitle}</p>
                </div>
              </div>

              <div className="profile-meta-list">
                <div className="profile-meta-row">
                  <span className="profile-meta-label">
                    <GraduationCap size={15} aria-hidden="true" />
                    Degree
                  </span>
                  <span className="profile-meta-value">B.Tech – CSE ({PROFILE.graduationYear})</span>
                </div>
                <div className="profile-meta-row">
                  <span className="profile-meta-label">
                    <Award size={15} aria-hidden="true" />
                    Result
                  </span>
                  <span className="profile-meta-value">{PROFILE.academicResult}</span>
                </div>
                <div className="profile-meta-row">
                  <span className="profile-meta-label">
                    <MapPin size={15} aria-hidden="true" />
                    Location
                  </span>
                  <span className="profile-meta-value">{PROFILE.location}</span>
                </div>
              </div>

              <pre className="profile-code-snippet" aria-hidden="true">
                <code>
                  <span className="code-punc">{'{'}</span>
                  {'\n'}
                  {'  '}
                  <span className="code-key">&quot;role&quot;</span>
                  <span className="code-punc">: </span>
                  <span className="code-str">&quot;Software Developer&quot;</span>
                  <span className="code-punc">,</span>
                  {'\n'}
                  {'  '}
                  <span className="code-key">&quot;stack&quot;</span>
                  <span className="code-punc">: [</span>
                  <span className="code-str">&quot;Java&quot;</span>
                  <span className="code-punc">, </span>
                  <span className="code-str">&quot;Python&quot;</span>
                  <span className="code-punc">, </span>
                  <span className="code-str">&quot;React&quot;</span>
                  <span className="code-punc">],</span>
                  {'\n'}
                  {'  '}
                  <span className="code-key">&quot;database&quot;</span>
                  <span className="code-punc">: </span>
                  <span className="code-str">&quot;MySQL&quot;</span>
                  <span className="code-punc">,</span>
                  {'\n'}
                  {'  '}
                  <span className="code-key">&quot;openToWork&quot;</span>
                  <span className="code-punc">: </span>
                  <span className="code-bool">true</span>
                  {'\n'}
                  <span className="code-punc">{'}'}</span>
                </code>
              </pre>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
