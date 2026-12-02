import React from 'react';

const sections = [
    ['projects', 'Work'],
    ['experience', 'Experience'],
    ['about', 'About'],
    ['research', 'Research'],
    ['contact', 'Contact'],
];

export default function Nav() {
    return (
        <nav className="portfolio-nav" aria-label="Main navigation">
            <div className="portfolio-wrap portfolio-nav__inner">
                <a className="portfolio-brand" href="#home" aria-label="Alan Chu home">
                    <span aria-hidden="true">AC</span> <strong>Alan Chu</strong>
                </a>
                <ul>
                    {sections.map(([id, title]) => (
                        <li key={id}><a href={'#' + id}>{title}</a></li>
                    ))}
                </ul>
            </div>
        </nav>
    );
}
