import React from 'react';
import ResumeLink from '../shared/ResumeLink';
import resumePaths from '../../data/publicResumePaths.json';

const stages = [
    { label: 'Signals', detail: 'Collect and validate operational data' },
    { label: 'Model', detail: 'Connect the records people work with' },
    { label: 'Action', detail: 'Give operators a clear next step' }
];

export default function Hero() {
    return (
        <section className="portfolio-hero" id="home">
            <div className="portfolio-wrap">
                <div className="portfolio-hero__grid">
                    <div className="portfolio-hero__copy">
                        <p className="portfolio-label">Alan Hwader Chu / Engineering Portfolio</p>
                        <h1>Operational data. <em>Clear decisions.</em></h1>
                        <p className="portfolio-hero__lede">
                            I build backend, data, and applied AI systems for teams that need more than a dashboard.
                            My work spans nationwide operations at Walmart Global Tech and workflow apps built on Palantir Foundry.
                        </p>
                        <div className="portfolio-actions">
                            <a className="button button--primary" href="#projects">Explore selected work <span aria-hidden="true">↘</span></a>
                            <ResumeLink path={resumePaths.engineering} label="Download résumé (PDF)" />
                            <a className="portfolio-text-link" href="#experience">Experience <span aria-hidden="true">↓</span></a>
                        </div>
                    </div>
                    <figure className="portfolio-figure">
                        <figcaption>
                            <span>How I build</span>
                            <span aria-hidden="true">FIG. 01</span>
                        </figcaption>
                        <ol>
                            {stages.map((stage, index) => (
                                <li key={stage.label}>
                                    <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                                    <div><strong>{stage.label}</strong><p>{stage.detail}</p></div>
                                </li>
                            ))}
                        </ol>
                    </figure>
                </div>
                <ul className="portfolio-proof" aria-label="Selected experience">
                    <li><span>Enterprise delivery</span><strong>Palantir Foundry workflows</strong></li>
                    <li><span>Operational scale</span><strong>Nationwide retail operations</strong></li>
                    <li><span>Applied AI research</span><strong>Privacy and agent evaluation</strong></li>
                </ul>
            </div>
        </section>
    );
}
