import './Portfolio.css';

import Footer from './components/shared/Footer';
import Main from './components/Main';
import Header from './components/shared/Header';
import EducationPortfolio from './components/EducationPortfolio';
import educationLocales from './data/educationLocales.json';
import ThreePartyFindingsArticle from './components/main/ThreePartyFindingsArticle';
import ThreePartyCaseStudy from './components/main/ThreePartyCaseStudy';
import UnderworldFindingsArticle from './components/main/UnderworldFindingsArticle';
import UnderworldCaseStudy from './components/main/UnderworldCaseStudy';
import WalmartDemandSupplyCaseStudy from './components/main/WalmartDemandSupplyCaseStudy';

const normalizePath = (path) => path.replace(/\/+$/, '');
const educationPages = new Map(Object.entries(educationLocales).map(([locale, profile]) => [normalizePath(profile.path), locale]));

const workPages = new Map([
  ['/case-studies/walmart-demand-supply', WalmartDemandSupplyCaseStudy],
  ['/case-studies/three-party-ai', ThreePartyCaseStudy],
  ['/case-studies/giis-underworld', UnderworldCaseStudy],
  ['/articles/three-party-ai-findings', ThreePartyFindingsArticle],
  ['/articles/underworld-free-souls', UnderworldFindingsArticle],
]);

export default function App() {
  // Static Pages directories can append a trailing slash before serving index.html.
  const pathname = normalizePath(window.location.pathname);
  const educationLocale = educationPages.get(pathname);
  if (educationLocale) return <EducationPortfolio locale={educationLocale} />;

  const WorkPage = workPages.get(pathname);

  if (WorkPage) {
    return (
      <div className="container">
        <WorkPage />
        <Footer />
      </div>
    );
  }

  return (
    <div className="portfolio-shell">
      <Header />
      <Main />
      <Footer />
    </div>
  );
}
