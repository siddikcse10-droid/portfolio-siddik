import { useEffect, useRef } from 'react';
import { ArrowRight, CheckCircle2, Github, X } from 'lucide-react';
import { ProjectArtwork } from './ProjectArtwork';

export function ProjectModal({ project, onClose }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    const prevFocused = document.activeElement;
    document.body.style.overflow = 'hidden';

    // Move focus into dialog for keyboard users
    requestAnimationFrame(() => closeBtnRef.current?.focus());

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      if (prevFocused && typeof prevFocused.focus === 'function') {
        prevFocused.focus();
      }
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-overlay"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
      >
        <div className="modal-close-bar">
          <button
            ref={closeBtnRef}
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close project details"
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-visual">
          <ProjectArtwork type={project.artwork} />
        </div>

        <div className="modal-content">
          <div>
            <div className="modal-header-meta">
              <span className="tag tag-accent">PROJECT {project.number}</span>
              <span className="tag">{project.status}</span>
              <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                {project.category}
              </span>
            </div>
            <h3 id="project-modal-title" className="modal-title">
              {project.title}
            </h3>
          </div>

          <p className="modal-summary">{project.overview}</p>

          <div>
            <h4 className="modal-section-heading">Workflow Overview</h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.45rem' }}>
              {project.workflow.map((step, idx) => (
                <div key={step} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                  <span
                    className="tag"
                    style={{
                      color: '#e2e8f0',
                      background: 'rgba(14, 21, 38, 0.9)',
                      borderColor: 'rgba(56, 189, 248, 0.24)',
                    }}
                  >
                    {step}
                  </span>
                  {idx < project.workflow.length - 1 && (
                    <ArrowRight size={13} aria-hidden="true" style={{ color: 'var(--text-muted)' }} />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="modal-section-heading">Key Capabilities</h4>
            <ul className="modal-highlights">
              {project.highlights.map((item) => (
                <li key={item} className="modal-highlight-item">
                  <CheckCircle2 size={15} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="modal-section-heading">Technologies &amp; Focus</h4>
            <ul className="project-tags" style={{ marginBottom: 0 }}>
              {project.tags.map((tag) => (
                <li key={tag} className={`tag ${project.statusType === 'repo' ? 'tag-accent' : ''}`}>
                  {tag}
                </li>
              ))}
            </ul>
          </div>

          <div className="modal-footer">
            <p className="modal-note">{project.note}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  <Github size={14} aria-hidden="true" />
                  View on GitHub
                </a>
              )}
              <button type="button" className="btn btn-secondary btn-sm" onClick={onClose}>
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
