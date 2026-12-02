const fs = require('fs');
const path = require('path');
const educationLocales = require('../src/data/educationLocales.json');
const resumePaths = require('../src/data/publicResumePaths.json');

const buildDirectory = path.resolve(__dirname, '..', 'build');
const indexPath = path.join(buildDirectory, 'index.html');
const approvedResumes = new Set([resumePaths.engineering, ...Object.values(resumePaths.education)]);

const routes = [
    'case-studies/walmart-demand-supply',
    'case-studies/three-party-ai',
    'case-studies/giis-underworld',
    'articles/three-party-ai-findings',
    'articles/underworld-free-souls',
];

const siteOrigin = 'https://alanhdchu154.github.io';
const escapeHtml = (value) => value.replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));

function writeDirectoryPage(route, html) {
    const routeDirectory = path.join(buildDirectory, route.replace(/^\/+/, ''));
    fs.mkdirSync(routeDirectory, { recursive: true });
    fs.writeFileSync(path.join(routeDirectory, 'index.html'), html);
}

function educationHtml(template, locale, profile) {
    const url = siteOrigin + profile.path;
    const replacements = [
        ['name="description"', profile.description],
        ['name="keywords"', profile.keywords],
        ['property="og:title"', profile.title],
        ['property="og:description"', profile.description],
        ['property="og:url"', url],
        ['name="twitter:title"', profile.title],
        ['name="twitter:description"', profile.description]
    ];
    let html = template
        .replace(/<html lang="[^"]*">/, `<html lang="${locale}">`)
        .replace(/<title>[^<]*<\/title>/, () => `<title>${escapeHtml(profile.title)}</title>`)
        // The app ships its own styles. Education routes require no CDN CSS or fonts.
        .replace(/<link\b[^>]*\bhref="https:\/\/[^"]+"[^>]*>/g, '')
        .replace(/<noscript>[^<]*<\/noscript>/, locale === 'zh-CN'
            ? '<noscript>请启用 JavaScript 查看教育作品集。</noscript>'
            : '<noscript>Please enable JavaScript to view the education portfolio.</noscript>');

    for (const [attribute, value] of replacements) {
        const tag = new RegExp(`<meta\\s+${attribute}\\s+content="[^"]*"\\s*\\/?>`);
        if (!tag.test(html)) throw new Error(`Missing ${attribute} in the Pages template.`);
        html = html.replace(tag, () => `<meta ${attribute} content="${escapeHtml(value)}">`);
    }

    const languageLinks = Object.entries(educationLocales).map(([language, page]) =>
        `<link rel="alternate" hreflang="${language}" href="${siteOrigin + page.path}">`
    ).join('');
    const ogLocale = locale === 'zh-CN' ? 'zh_CN' : 'en_US';
    const alternateOgLocale = locale === 'zh-CN' ? 'en_US' : 'zh_CN';
    return html.replace('</head>', [
        `<link rel="canonical" href="${url}">`,
        languageLinks,
        `<meta property="og:locale" content="${ogLocale}">`,
        `<meta property="og:locale:alternate" content="${alternateOgLocale}">`,
        '</head>',
    ].join(''));
}

function onlyPublishApprovedPdfs() {
    function filter(directory) {
        for (const file of fs.readdirSync(directory, { withFileTypes: true })) {
            const absolutePath = path.join(directory, file.name);
            if (file.isDirectory()) {
                filter(absolutePath);
            } else if (/\.pdf$/i.test(file.name)) {
                const sitePath = '/' + path.relative(buildDirectory, absolutePath).split(path.sep).join('/');
                if (!approvedResumes.has(sitePath) || !file.isFile()) fs.rmSync(absolutePath);
            }
        }
    }

    filter(buildDirectory);
    for (const resume of approvedResumes) {
        const absolutePath = path.join(buildDirectory, resume.slice(1));
        if (!fs.existsSync(absolutePath) || fs.readFileSync(absolutePath).subarray(0, 5).toString() !== '%PDF-') {
            throw new Error(`Missing or invalid approved public résumé: ${resume}`);
        }
    }
}

if (!fs.existsSync(indexPath)) {
    throw new Error('Run the production build before preparing GitHub Pages.');
}

onlyPublishApprovedPdfs();
fs.copyFileSync(indexPath, path.join(buildDirectory, '404.html'));

const template = fs.readFileSync(indexPath, 'utf8');
for (const route of routes) writeDirectoryPage(route, template);
for (const [locale, profile] of Object.entries(educationLocales)) {
    writeDirectoryPage(profile.path, educationHtml(template, locale, profile));
}

console.log(`Prepared GitHub Pages build with ${routes.length} work routes and ${Object.keys(educationLocales).length} education locales.`);
