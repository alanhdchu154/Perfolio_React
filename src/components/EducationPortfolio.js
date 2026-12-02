import React, { useEffect } from 'react';
import locales from '../data/educationLocales.json';
import resumePaths from '../data/publicResumePaths.json';
import ResumeLink from './shared/ResumeLink';
import './EducationPortfolio.css';

const profileEmail = 'mailto:alanhdchu.dev@gmail.com';

export default function EducationPortfolio({ locale }) {
    const text = locales[locale];
    const alternate = locale === 'en' ? 'zh-CN' : 'en';

    useEffect(() => {
        const priorLang = document.documentElement.lang;
        const priorTitle = document.title;
        document.documentElement.lang = locale;
        document.title = text.title;
        return () => {
            document.documentElement.lang = priorLang;
            document.title = priorTitle;
        };
    }, [locale, text.title]);

    return (
        <div className="portfolio-shell education-portfolio" lang={locale}>
            <a className="portfolio-skip" href="#education-content">{text.skip}</a>
            <header className="education-mast">
                <div className="portfolio-wrap education-mast__inner">
                    <a className="education-name" href={text.path}>{text.name}</a>
                    <div className="education-mast__controls">
                        <nav aria-label={text.navLabel}>
                            <a className="portfolio-text-link" href="#education-work">{text.workLabel}</a>
                        </nav>
                        <nav className="education-languages" aria-label={text.languageLabel}>
                            {['zh-CN', 'en'].map((language) => (
                                <a key={language} href={locales[language].path} hrefLang={language} lang={language}
                                    aria-current={language === locale ? 'page' : undefined}>
                                    {locales[language].languageName}
                                </a>
                            ))}
                        </nav>
                    </div>
                </div>
            </header>
            <main id="education-content" tabIndex={-1}>
                <section className="education-intro">
                    <div className="portfolio-wrap">
                        <div className="education-intro__body">
                            <p className="portfolio-label">{text.eyebrow}</p>
                            <h1>{text.heading}</h1>
                            <p className="education-intro__identity">
                                {text.name} <span lang={alternate}>{text.byline}</span>
                            </p>
                            <p className="education-intro__lede">{text.intro}</p>
                            <div className="portfolio-actions">
                                <a className="button button--primary" href="#education-work">{text.firstAction} <span aria-hidden="true">↘</span></a>
                                <ResumeLink path={resumePaths.education[locale]} label={text.resumeAction} />
                                <a className="portfolio-text-link" href="#education-contact">{text.contactAction}</a>
                            </div>
                        </div>
                        <ul className="portfolio-proof" aria-label={text.proofLabel}>
                            {text.proof.map(([label, title]) => <li key={label}><span>{label}</span><strong>{title}</strong></li>)}
                        </ul>
                    </div>
                </section>
                <section className="section education-work" id="education-work">
                    <div className="portfolio-wrap">
                        <div className="section__intro">
                            <p className="section__eyebrow">{text.workLabel}</p>
                            <h2>{text.workTitle}</h2>
                        </div>
                        <div className="portfolio-dossiers">
                            {text.work.map(({ label, title, context, body, steps }, index) => (
                                <article className="portfolio-dossier" key={label}>
                                    <div className="portfolio-dossier__diagram">
                                        <p className="portfolio-label"><span aria-hidden="true">{String(index + 1).padStart(2, '0')} / </span>{label}</p>
                                        <ol aria-label={label}>{steps.map((step) => <li key={step}>{step}</li>)}</ol>
                                    </div>
                                    <div className="portfolio-dossier__body">
                                        <p className="portfolio-label education-dossier__context">{context}</p>
                                        <h3>{title}</h3>
                                        <p>{body}</p>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>
                <section className="section education-support">
                    <div className="portfolio-wrap">
                        <div className="section__intro">
                            <p className="section__eyebrow">{text.systemsLabel}</p>
                            <h2>{text.systemsTitle}</h2>
                        </div>
                        <div className="education-support__grid">
                            {text.systems.map(([label, detail]) => (
                                <article key={label}>
                                    <h3>{label}</h3>
                                    <p>{detail}</p>
                                </article>
                            ))}
                        </div>
                        <a className="portfolio-text-link" href="/case-studies/three-party-ai/" hrefLang="en">
                            {text.researchLink} <span aria-hidden="true">↗</span>
                        </a>
                    </div>
                </section>
                <section className="section education-training">
                    <div className="portfolio-wrap">
                        <div className="section__intro">
                            <p className="section__eyebrow">{text.trainingLabel}</p>
                            <h2>{text.trainingTitle}</h2>
                        </div>
                        <dl className="education-training__list">
                            {text.training.map(([school, credential]) => (
                                <div key={school}><dt>{school}</dt><dd>{credential}</dd></div>
                            ))}
                        </dl>
                    </div>
                </section>
                <section className="section education-contact" id="education-contact">
                    <div className="portfolio-wrap">
                        <div className="section__intro">
                            <p className="section__eyebrow">{text.contactLabel}</p>
                            <h2>{text.contactTitle}</h2>
                            <p>{text.contactBody}</p>
                        </div>
                        <a className="button button--primary" href={profileEmail}>{text.email} <span aria-hidden="true">↗</span></a>
                    </div>
                </section>
            </main>
            <footer className="page-footer">
                &copy; {new Date().getFullYear()} {text.name} · {text.rights}
            </footer>
        </div>
    );
}
