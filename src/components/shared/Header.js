import Nav from './Nav';
import Hero from '../main/Hero';

export default function Header() {
    return (
        <header>
            <a className="portfolio-skip" href="#portfolio-content">Skip to content</a>
            <Nav />
            <Hero />
        </header>
    );
}
