import React from "react";

export default function Project({ project, index }) {
    const serial = String(index + 1).padStart(2, '0');
    return (
        <article className="portfolio-dossier">
            <div className="portfolio-dossier__diagram">
                <p className="portfolio-label"><span aria-hidden="true">{serial} / </span>{project.diagram.caption}</p>
                <ol aria-label={project.diagram.caption}>
                    {project.diagram.steps.map((step) => <li key={step}>{step}</li>)}
                </ol>
            </div>
            <div className="portfolio-dossier__body">
                <p className="portfolio-label">{project.status}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul className="portfolio-dossier__highlights">
                    {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
                <p className="portfolio-dossier__stack">{project.technologies.join(' · ')}</p>
                <div className="portfolio-actions">
                    {project.caseStudy && (
                        <a className="portfolio-text-link" href={project.caseStudy} aria-label={`Read case study: ${project.title}`}>
                            Read case study <span aria-hidden="true">↗</span>
                        </a>
                    )}
                    {project.github && (
                        <a className="portfolio-text-link" href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} on GitHub`}>
                            GitHub <span aria-hidden="true">↗</span>
                        </a>
                    )}
                </div>
            </div>
        </article>
    );
}
