import {
  Atom,
  Braces,
  Code2,
  Coffee,
  Cpu,
  Database,
  FileCode2,
  FileText,
  GitBranch,
  Github,
  Hexagon,
  Laptop,
  Layers,
  LayoutGrid,
  Palette,
  SearchCode,
  Server,
  Sheet,
  Table2,
  Terminal,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolio';
import { Reveal } from './Reveal';

const CATEGORY_ICONS = {
  terminal: Terminal,
  layers: Layers,
  server: Server,
  database: Database,
  wrench: Wrench,
};

const SKILL_ICONS = {
  coffee: Coffee,
  'file-code': FileCode2,
  braces: Braces,
  cpu: Cpu,
  'code-2': Code2,
  palette: Palette,
  atom: Atom,
  'layout-grid': LayoutGrid,
  hexagon: Hexagon,
  'table-2': Table2,
  'search-code': SearchCode,
  'laptop-minimal': Laptop,
  'git-branch': GitBranch,
  github: Github,
  'file-text': FileText,
  sheet: Sheet,
};

export function Skills() {
  return (
    <section id="skills" className="section section-divider" aria-labelledby="skills-heading">
      <div className="container">
        <Reveal className="section-header">
          <p className="section-kicker">02 / Technical Skills</p>
          <h2 id="skills-heading" className="section-title">
            Tools and technologies I work with.
          </h2>
          <p className="section-subtitle">
            Organized across core programming languages, web technologies, relational databases, and everyday development tools.
          </p>
        </Reveal>

        <div className="skills-grid">
          {SKILL_CATEGORIES.map((category, index) => {
            const CategoryIcon = CATEGORY_ICONS[category.icon] || Code2;
            return (
              <Reveal
                key={category.id}
                delay={index * 70}
                className={`surface-card skill-card ${category.wide ? 'skill-card--wide' : ''}`}
              >
                <div className="skill-card-head">
                  <div className="skill-card-icon" aria-hidden="true">
                    <CategoryIcon size={19} />
                  </div>
                  <div>
                    <h3 className="skill-card-title">{category.title}</h3>
                    <p className="skill-card-desc">{category.description}</p>
                  </div>
                </div>

                <ul className="skill-chips" aria-label={category.title}>
                  {category.skills.map((skill) => {
                    const SkillIcon = SKILL_ICONS[skill.icon] || Code2;
                    return (
                      <li key={`${category.id}-${skill.name}`} className="skill-chip">
                        <SkillIcon size={14} aria-hidden="true" />
                        <span>{skill.name}</span>
                      </li>
                    );
                  })}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
