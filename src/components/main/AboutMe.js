import React from 'react';

export default function AboutMe() {
    return (
        <section className="section portfolio-about" id="about">
            <div className="portfolio-wrap portfolio-about__inner">
                <div className="section__intro">
                    <span className="section__eyebrow">About</span>
                    <h2>I build the tools behind the decision.</h2>
                </div>
                <div className="portfolio-about__body">
                    <p>
                        At Booz Allen, I build with Palantir Foundry, from Ontology modeling to Workshop
                        applications. Before that, I worked across backend engineering and operational analytics
                        at Walmart Global Tech.
                    </p>
                    <p>
                        Outside enterprise work, I build education systems and study how AI can help people
                        coordinate without exposing information they meant to keep private.
                    </p>
                    <a className="portfolio-text-link" href="#contact">Get in touch <span aria-hidden="true">↘</span></a>
                </div>
            </div>
        </section>
    );
}
