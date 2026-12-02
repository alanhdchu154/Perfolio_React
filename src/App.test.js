import { act } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

let container;
let root;

beforeEach(() => {
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
  window.history.replaceState({}, '', '/');
});

async function renderAt(path) {
  window.history.replaceState({}, '', path);
  await act(async () => root.render(<App />));
}

test('homepage publishes the current work and links to real sections and case studies', async () => {
  await renderAt('/');
  expect(container.textContent).toContain('Alan Hwader Chu');
  expect(container.textContent).toContain('Selected Case Studies & Projects');
  const experience = container.querySelector('#experience');
  expect(experience.textContent).toContain('Booz Allen Hamilton');
  expect(experience.textContent).toContain('Foundry Workshop application');
  expect(experience.textContent).toContain('Senior Data Analyst');

  container.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    expect(container.querySelector(anchor.getAttribute('href'))).not.toBeNull();
  });
  expect(container.querySelectorAll('#projects a[href^="/case-studies/"]')).toHaveLength(3);
  expect(container.querySelector('a[href$="Resume.pdf"]')).toBeNull();
  expect(container.querySelector('#contact a[href^="mailto:"]')).not.toBeNull();
});

test.each([
  '/case-studies/walmart-demand-supply',
  '/case-studies/three-party-ai',
  '/case-studies/giis-underworld',
  '/articles/three-party-ai-findings',
  '/articles/underworld-free-souls',
])('serves the work page at %s with or without its static-directory slash', async (path) => {
  await renderAt(path);
  const heading = container.querySelector('h1').textContent;
  expect(heading).not.toContain('Operational data. Clear decisions.');
  expect(container.querySelector('.portfolio-shell')).toBeNull();
  await renderAt(path + '/');
  expect(container.querySelector('h1').textContent).toBe(heading);
});
