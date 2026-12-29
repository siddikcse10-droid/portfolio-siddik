import { useCallback, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Hero({ onResumeClick }) {
  const [photoFailed, setPhotoFailed] = useState(false);
  const [spot, setSpot] = useState({ x: '68%', y: '34%' });

  const handlePointerMove = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpot({ x: `${x.toFixed(1)}%`, y: `${y.toFixed(1)}%` });
  }, []);

  return (
    <section
      id="home"
      className="hero"
      aria-labelledby="hero-heading"
      onPointerMove={handlePointerMove}
      style={{ '--spot-x': spot.x, '--spot-y': spot.y }}
    >
      {/* Subtle architectural background */}
      <div className="hero-backdrop" aria-hidden="true">
        <div className="hero-grid-bg" />
        <div className="hero-spotlight" />
        <div className="hero-bottom-fade" />
      </div>

      <div className="container hero-inner">
        <div>
          <div className="hero-meta-row hero-enter hero-delay-1">
            <span className="status-badge">
              <span className="status-dot" aria-hidden="true" />
              {PROFILE.availability}
            </span>
            <span className="hero-location">
              <MapPin size={14} aria-hidden="true" />
              {PROFILE.shortLocation}
            </span>
          </div>

          <p className="hero-role hero-enter hero-delay-1">
            {PROFILE.title}
          </p>

          <h1 id="hero-heading" className="hero-title hero-enter hero-delay-2">
            {PROFILE.heroHeading.replace('Siddik.', '')}
            <span className="text-gradient">Siddik.</span>
          </h1>

          <h2 className="hero-subtitle hero-enter hero-delay-3">
            {PROFILE.heroSupporting}
          </h2>

          <p className="hero-description hero-enter hero-delay-3">
            {PROFILE.heroDescription}
          </p>

          <div className="hero-cta-group hero-enter hero-delay-4">
            <a href="#projects" className="btn btn-primary btn-lg">
              View My Projects
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>

            <button
              type="button"
              className="btn btn-secondary btn-lg"
              onClick={onResumeClick}
            >
              <Download size={16} aria-hidden="true" />
              Download Resume
            </button>

            <a href="#contact" className="btn btn-ghost btn-lg">
              Contact Me
            </a>
          </div>

          <div className="hero-socials hero-enter hero-delay-5">
            <span className="hero-social-label">Connect</span>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn"
              aria-label="Visit Siddik M. on GitHub"
              title="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn"
              aria-label="Visit Siddik M. on LinkedIn"
              title="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="icon-btn"
              aria-label="Send email to Siddik M."
              title={PROFILE.email}
            >
              <Mail size={18} />
            </a>
          </div>
        </div>

        {/* Profile Photograph Slot (graceful monogram placeholder when photo is not yet added) */}
        <div className="hero-visual hero-enter hero-delay-3">
          <div className="portrait-shell">
            <span className="portrait-corner portrait-corner--tl" aria-hidden="true" />
            <span className="portrait-corner portrait-corner--tr" aria-hidden="true" />
            <span className="portrait-corner portrait-corner--bl" aria-hidden="true" />
            <span className="portrait-corner portrait-corner--br" aria-hidden="true" />

            <div className="portrait-frame">
              {!photoFailed ? (
                <img
                  src={PROFILE.profilePhoto}
                  alt={`Portrait of ${PROFILE.name}, Software Developer`}
                  className="portrait-img"
                  onError={() => setPhotoFailed(true)}
                />
              ) : (
                <div className="portrait-placeholder">
                  <div className="portrait-placeholder-grid" aria-hidden="true" />
                  <div className="portrait-monogram" aria-hidden="true">
                    <span>{PROFILE.initials}</span>
                  </div>
                  <p className="portrait-caption-title">{PROFILE.name}</p>
                  <p className="portrait-caption-sub">Profile Photo Placeholder</p>
                </div>
              )}
            </div>

            <div className="portrait-footer">
              <span>B.Tech CSE · {PROFILE.graduationYear}</span>
              <span className="portrait-footer-tag">First Class</span>
            </div>
          </div>
        </div>
      </div>

      <a href="#about" className="scroll-hint" aria-label="Scroll to About section">
        <span>Scroll</span>
        <ArrowDown size={14} aria-hidden="true" />
      </a>
    </section>
  );
}
