import React from "react";
import Project from "./Project";
import projectDetails from "./projectDetails";

export default function Projects() {
    return (
        <section className="section portfolio-projects" id="projects">
            <div className="portfolio-wrap">
                <div className="section__intro">
                    <span className="section__eyebrow">Selected Case Studies & Projects</span>
                    <h2>From the workbench.</h2>
                    <p>Enterprise systems, education software, and research prototypes. Each case draws a line between what I built and what the evidence supports.</p>
                </div>
                <div className="portfolio-dossiers">
                    {projectDetails.map((project, index) => (
                        <Project project={project} index={index} key={project.title} />
                    ))}
                </div>
            </div>
        </section>
    );
}
