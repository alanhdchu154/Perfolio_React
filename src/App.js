import './Portfolio.css';

import Footer from './components/shared/Footer';
import Main from './components/Main';
import Header from './components/shared/Header';
import ThreePartyFindingsArticle from './components/main/ThreePartyFindingsArticle';
import ThreePartyCaseStudy from './components/main/ThreePartyCaseStudy';
import UnderworldFindingsArticle from './components/main/UnderworldFindingsArticle';
import UnderworldCaseStudy from './components/main/UnderworldCaseStudy';
import WalmartDemandSupplyCaseStudy from './components/main/WalmartDemandSupplyCaseStudy';

const workPages = new Map([
  ['/case-studies/walmart-demand-supply', WalmartDemandSupplyCaseStudy],
  ['/case-studies/three-party-ai', ThreePartyCaseStudy],
  ['/case-studies/giis-underworld', UnderworldCaseStudy],
  ['/articles/three-party-ai-findings', ThreePartyFindingsArticle],
  ['/articles/underworld-free-souls', UnderworldFindingsArticle],
]);

export default function App() {
  // Static Pages directories can append a trailing slash before serving index.html.
  const WorkPage = workPages.get(window.location.pathname.replace(/\/+$/, ''));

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
