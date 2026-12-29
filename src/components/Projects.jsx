import { ArrowUpRight, Github } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { ProjectArtwork } from './ProjectArtwork';
import { Reveal } from './Reveal';

export function Projects({ onSelectProject }) {
  return (
    <section id="projects" className="section section-divider" aria-labelledby="projects-heading">
      <div className="container">
        <Reveal className="section-header">
          <p className="section-kicker">03 / Featured Projects</p>
          <h2 id="projects-heading" className="section-title">
            Selected work and application concepts.
          </h2>
          <p className="section-subtitle">
            A combination of an implemented AI-based project with public source code and structured software application concepts across healthcare, elder care, and banking domains.
          </p>
        </Reveal>

        <div className="projects-grid">
          {PROJECTS.map((project, index) => (
            <Reveal key={project.id} delay={index * 75} as="article" className="surface-card project-card">
              <div className="project-thumb">
                <ProjectArtwork type={project.artwork} />
                <span className="project-index-badge">PROJECT {project.number}</span>
                <span
                  className={`project-status-badge ${
                    project.statusType === 'repo'
                      ? 'project-status-badge--repo'
                      : 'project-status-badge--concept'
                  }`}
                >
                  {project.status}
                </span>
              </div>

              <div className="project-body">
                <p className="project-category">{project.category}</p>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <ul className="project-tags" aria-label={`Technologies and focus for ${project.title}`}>
                  {project.tags.map((tag) => (
                    <li key={tag} className={`tag ${project.statusType === 'repo' ? 'tag-accent' : ''}`}>
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="project-actions">
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => onSelectProject(project)}
                  >
                    View Project
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </button>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm"
                    >
                      <Github size={14} aria-hidden="true" />
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
