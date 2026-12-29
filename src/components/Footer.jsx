import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <p className="footer-brand-name">{PROFILE.name}</p>
            <p className="footer-brand-role">{PROFILE.shortTitle}</p>
            <div className="footer-socials">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn"
                aria-label="GitHub profile"
              >
                <Github size={17} />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn"
                aria-label="LinkedIn profile"
              >
                <Linkedin size={17} />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="icon-btn"
                aria-label={`Email ${PROFILE.email}`}
              >
                <Mail size={17} />
              </a>
            </div>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="footer-nav">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="footer-nav-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="footer-bottom">
          <p>
            © {currentYear} {PROFILE.name} All rights reserved.
          </p>
          <a href="#home" className="footer-back-top">
            Back to top
            <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
