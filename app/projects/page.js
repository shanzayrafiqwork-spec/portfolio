
import Link from "next/link";

import {
  ArrowUpRight,
  Code2,
  ExternalLink,
  Wrench,
  CalendarCheck,
  ShieldCheck,
  Zap,
} from "lucide-react";

import { projects } from "@/lib/data";

const projectIcons = [Wrench, CalendarCheck];

export default function ProjectsPage() {
  return (
    <section className="projects-section">
      <div className="page-heading">
        <span className="section-eyebrow">MY RECENT WORK</span>
        <h1>
          Featured <span>Projects.</span>
        </h1>
        <p>
          A selection of projects where I turn ideas into functional
          digital experiences.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => {
          const ProjectIcon = projectIcons[index] || Zap;

          return (
            <article className="project-card" key={project.id}>
              <div className={`project-preview-area preview-${project.id}`}>
                <div className="preview-topbar">
                  <div className="preview-dots">
                    <i></i>
                    <i></i>
                    <i></i>
                  </div>
                  <span>{project.title}.app</span>
                  <span>● LIVE</span>
                </div>

                <div className="preview-content">
                  <div className="preview-brand">
                    <ProjectIcon size={25} />
                    <strong>{project.title}</strong>
                  </div>

                  <h3>{project.subtitle}</h3>

                  <div className="preview-features">
                    <span><ShieldCheck size={15} /> Secure Platform</span>
                    <span><Zap size={15} /> Easy Experience</span>
                  </div>

                  <div className="preview-button">
                    Explore Platform <ArrowUpRight size={15} />
                  </div>
                </div>

                <span className="project-category">
                  {project.category}
                </span>
              </div>

              <div className="project-content">
                <span className="project-subtitle">
                  {project.subtitle}
                </span>

                <h2>{project.title}</h2>

                <p>{project.description}</p>

                <div className="project-tech">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-actions">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    <Code2 size={17} />
                    GitHub
                    <ArrowUpRight size={15} />
                  </a>

                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link live-link"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="projects-bottom">
        <h2>Have an idea for a project?</h2>
        <p>Let's collaborate and build something meaningful.</p>
        <Link href="/contact" className="primary-btn">
          Let's Work Together <ArrowUpRight size={18} />
        </Link>
      </div>
    </section>
  );
}
