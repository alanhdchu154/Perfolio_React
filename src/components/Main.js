import React from 'react';
import Projects from './main/Projects';
import WorkExperience from './main/WorkExperience/WorkExperience';
import AboutMe from './main/AboutMe';

import EducationExperience from './main/EducationExperience/EducationExperience';
import TechSkills from './main/WorkExperience/TechSkills';
import ContactForm from './main/ContactForm';
import ResearchInterests from './main/ResearchInterests';

export default function Main() {
    return (
        <main id="portfolio-content" tabIndex={-1}>
            <Projects />
            <WorkExperience />
            <AboutMe />
            <TechSkills />
            <ResearchInterests />
            <EducationExperience />
            <ContactForm />
        </main>
    );
}
