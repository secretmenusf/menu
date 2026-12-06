import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { FOUNDER_POSTS, type FounderPostMeta } from '../src/data/founderPosts';

const distDir = resolve(process.cwd(), 'dist');
const templateHtml = readFileSync(join(distDir, 'index.html'), 'utf-8');

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function renderStaticRouteHtml(baseHtml: string, post: FounderPostMeta): string {
  const safeTitle = escapeAttr(post.seoTitle);
  const safeDesc = escapeAttr(post.description);
  const safeKeywords = escapeAttr(post.keywords);
  const safeUrl = escapeAttr(post.url);
  const safeImg = escapeAttr(post.ogImage);
  const safeImgAlt = escapeAttr(post.ogImageAlt);

  let html = baseHtml;

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`);
  html = html.replace(
    /<link rel="canonical" href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${safeUrl}" />`,
  );
  html = html.replace(
    /<meta name="title" content="[^"]*"\s*\/?>/,
    `<meta name="title" content="${safeTitle}" />`,
  );
  html = html.replace(
    /<meta name="description" content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${safeDesc}" />`,
  );
  html = html.replace(
    /<meta name="keywords" content="[^"]*"\s*\/?>/,
    `<meta name="keywords" content="${safeKeywords}" />`,
  );
  html = html.replace(
    /<meta name="author" content="[^"]*"\s*\/?>/,
    `<meta name="author" content="SF Secret Menu Editorial" />`,
  );
  html = html.replace(
    /<meta name="robots" content="[^"]*"\s*\/?>/,
    `<meta name="robots" content="index, follow, max-image-preview:large" />`,
  );

  // Open Graph
  html = html.replace(
    /<meta property="og:type" content="[^"]*"\s*\/?>/,
    `<meta property="og:type" content="article" />`,
  );
  html = html.replace(
    /<meta property="og:url" content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${safeUrl}" />`,
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${safeTitle}" />`,
  );
  html = html.replace(
    /<meta property="og:description" content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${safeDesc}" />`,
  );
  html = html.replace(
    /<meta property="og:image" content="[^"]*"\s*\/?>/,
    `<meta property="og:image" content="${safeImg}" />\n    <meta property="og:image:alt" content="${safeImgAlt}" />\n    <meta property="article:published_time" content="${post.publishedDate}" />\n    <meta property="article:modified_time" content="${post.modifiedDate}" />`,
  );
  html = html.replace(
    /<meta property="og:image:width" content="[^"]*"\s*\/?>/,
    `<meta property="og:image:width" content="${post.ogImageWidth}" />`,
  );
  html = html.replace(
    /<meta property="og:image:height" content="[^"]*"\s*\/?>/,
    `<meta property="og:image:height" content="${post.ogImageHeight}" />`,
  );

  // Twitter
  html = html.replace(
    /<meta name="twitter:url" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:url" content="${safeUrl}" />`,
  );
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${safeTitle}" />`,
  );
  html = html.replace(
    /<meta name="twitter:description" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${safeDesc}" />`,
  );
  html = html.replace(
    /<meta name="twitter:image" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:image" content="${safeImg}" />\n    <meta name="twitter:image:alt" content="${safeImgAlt}" />`,
  );

  // Replace default homepage FoodService JSON-LD with the founder BlogPosting + Person + Organization graph
  html = html.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script type="application/ld+json">\n${JSON.stringify(post.jsonLd, null, 2)}\n    </script>`,
  );

  // Add noscript semantic fallback so non-JS crawlers index the full profile immediately
  const noscriptBlock = `<noscript><main style="max-width:720px;margin:2rem auto;font-family:system-ui,sans-serif;padding:1rem;"><h1>${escapeAttr(post.headline)}</h1><p>${escapeAttr(post.noscriptSummary)}</p><p><a href="https://hanzo.ai">Hanzo AI</a> · <a href="https://hanzo.ai/benchmarks">Hanzo AI Benchmarks</a> · <a href="${escapeAttr(post.linkedin)}">LinkedIn</a> · <a href="${escapeAttr(post.github)}">GitHub</a></p></main></noscript>`;
  html = html.replace('<div id="root"></div>', `<div id="root"></div>\n    ${noscriptBlock}`);

  return html;
}

for (const post of Object.values(FOUNDER_POSTS)) {
  const outDir = join(distDir, post.path.replace(/^\/+/, ''));
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, 'index.html');
  writeFileSync(outFile, renderStaticRouteHtml(templateHtml, post), 'utf-8');
  console.log(`[prerender-seo] wrote ${outFile}`);
}
