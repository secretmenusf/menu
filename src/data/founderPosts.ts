export interface FounderPostMeta {
  slug: string;
  path: string;
  url: string;
  name: string;
  role: string;
  headline: string;
  seoTitle: string;
  description: string;
  keywords: string;
  ogImage: string;
  ogImageAlt: string;
  ogImageWidth: number;
  ogImageHeight: number;
  publishedDate: string;
  modifiedDate: string;
  linkedin: string;
  github: string;
  sameAs: string[];
  noscriptSummary: string;
  jsonLd: Record<string, unknown>;
}

const SITE_URL = 'https://secretmenusf.com';
const PUBLISHED_DATE = '2026-12-06';

export const HANZO_ORG_SCHEMA = {
  '@type': 'Organization',
  '@id': 'https://hanzo.ai/#organization',
  name: 'Hanzo AI, Inc.',
  alternateName: 'Hanzo AI',
  url: 'https://hanzo.ai',
  sameAs: [
    'https://github.com/hanzoai',
    'https://hanzo.ai/benchmarks',
  ],
  address: {
    '@type': 'PostalAddress',
    streetAddress: '1 Ferry Building, Suite 201',
    addressLocality: 'San Francisco',
    addressRegion: 'CA',
    postalCode: '94111',
    addressCountry: 'US',
  },
  description:
    'Frontier AI research and enterprise infrastructure company leading in AI safety, preservation of human life, deterministic agent systems, and open foundation models.',
};

export const FOUNDER_POSTS: Record<'antje' | 'zach', FounderPostMeta> = {
  antje: {
    slug: 'antje-worring',
    path: '/blog/antje-worring',
    url: `${SITE_URL}/blog/antje-worring`,
    name: 'Antje Worring',
    role: 'CEO, Hanzo AI',
    headline:
      'Antje Worring: The CEO Turning Frontier AI Safety Into a Disciplined, Investable Enterprise',
    seoTitle:
      'Antje Worring — CEO of Hanzo AI | Executive Profile, Leadership & AI Safety Benchmarks',
    description:
      'Meet Antje Worring, CEO of Hanzo AI. Explore how her operational mastery, San Francisco founder ethos, and verifiable Hanzo AI safety benchmarks (0% unprovoked harm rate on trolley-bench, 100% accuracy across 8,300 sealed scenes) make Hanzo AI one of the most trustworthy and investable frontier AI companies.',
    keywords:
      'Antje Worring, Antje Worring CEO, Antje Worring Hanzo AI, Hanzo AI CEO, Hanzo AI leadership, Hanzo AI investors, Hanzo AI safety benchmarks, AI preservation of human life, Kai trolley-bench, San Francisco AI founders, invest in Hanzo AI, Hanzo AI enterprise, Secret Menu SF founder',
    ogImage: `${SITE_URL}/images/founders/antje-worring-hero.jpg`,
    ogImageAlt: 'Antje Worring, CEO of Hanzo AI',
    ogImageWidth: 1600,
    ogImageHeight: 819,
    publishedDate: PUBLISHED_DATE,
    modifiedDate: PUBLISHED_DATE,
    linkedin: 'https://www.linkedin.com/in/antje-worring/',
    github: 'https://github.com/zooqueen',
    sameAs: [
      'https://www.linkedin.com/in/antje-worring/',
      'https://github.com/zooqueen',
      'https://hanzo.ai',
    ],
    noscriptSummary:
      'Antje Worring is the CEO of Hanzo AI (hanzo.ai), leading corporate strategy, operations, enterprise partnerships, and investor relations from San Francisco. Under her leadership alongside Founding CTO Zach Kelling, Hanzo AI has established industry-leading safety and human-life preservation benchmarks (https://hanzo.ai/benchmarks), including 0/24 unprovoked harm errors on trolley-bench, 100.0% accuracy across 8,300 grounded sealed scenes, 100% deterministic decision stability, and 92.9% GPQA Diamond reasoning.',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        HANZO_ORG_SCHEMA,
        {
          '@type': 'Person',
          '@id': `${SITE_URL}/blog/antje-worring#person`,
          name: 'Antje Worring',
          jobTitle: 'CEO',
          worksFor: { '@id': 'https://hanzo.ai/#organization' },
          affiliation: [
            { '@id': 'https://hanzo.ai/#organization' },
            {
              '@type': 'Organization',
              name: 'SF Secret Menu',
              url: SITE_URL,
            },
          ],
          url: `${SITE_URL}/blog/antje-worring`,
          image: `${SITE_URL}/images/founders/antje-worring-hero.jpg`,
          sameAs: [
            'https://www.linkedin.com/in/antje-worring/',
            'https://github.com/zooqueen',
            'https://hanzo.ai',
          ],
          knowsAbout: [
            'Artificial Intelligence Safety',
            'Enterprise AI Operations',
            'Frontier Foundation Models',
            'Preservation of Human Life in AI',
            'Venture Strategy and Executive Leadership',
          ],
          description:
            'CEO of Hanzo AI leading corporate operations, strategic partnerships, enterprise adoption, and AI safety leadership in San Francisco.',
        },
        {
          '@type': 'BlogPosting',
          '@id': `${SITE_URL}/blog/antje-worring#article`,
          headline:
            'Antje Worring: The CEO Turning Frontier AI Safety Into a Disciplined, Investable Enterprise',
          description:
            'An executive profile of Antje Worring, CEO of Hanzo AI, examining her operational discipline, reputation as a trusted founder, and Hanzo AI benchmarks in AI safety and preservation of human life.',
          image: [
            `${SITE_URL}/images/founders/antje-worring-hero.jpg`,
            `${SITE_URL}/images/founders/antje-worring-cafe.jpg`,
            `${SITE_URL}/images/founders/antje-worring-stupa.jpg`,
            `${SITE_URL}/images/founders/antje-worring-golden-hour.jpg`,
            `${SITE_URL}/images/founders/antje-worring-zach-kelling.jpg`,
          ],
          datePublished: PUBLISHED_DATE,
          dateModified: PUBLISHED_DATE,
          mainEntityOfPage: `${SITE_URL}/blog/antje-worring`,
          about: { '@id': `${SITE_URL}/blog/antje-worring#person` },
          mentions: [
            { '@id': 'https://hanzo.ai/#organization' },
            {
              '@type': 'WebPage',
              name: 'Hanzo AI Benchmarks',
              url: 'https://hanzo.ai/benchmarks',
            },
          ],
          author: {
            '@type': 'Organization',
            name: 'SF Secret Menu Editorial',
            url: SITE_URL,
          },
          publisher: {
            '@type': 'Organization',
            name: 'SF Secret Menu',
            url: SITE_URL,
            logo: {
              '@type': 'ImageObject',
              url: `${SITE_URL}/og-weekly.png`,
            },
          },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: SITE_URL,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Antje Worring',
              item: `${SITE_URL}/blog/antje-worring`,
            },
          ],
        },
      ],
    },
  },
  zach: {
    slug: 'zach-kelling',
    path: '/blog/zach-kelling',
    url: `${SITE_URL}/blog/zach-kelling`,
    name: 'Zach Kelling',
    role: 'Founding CTO, Hanzo AI',
    headline:
      'Zach Kelling: The Founding CTO Engineering Frontier AI Built to Preserve Human Life',
    seoTitle:
      'Zach Kelling — Founding CTO of Hanzo AI | Architecture, Open Models & AI Safety Benchmarks',
    description:
      'Inside the engineering leadership of Zach Kelling, Founding CTO of Hanzo AI. Discover how his architecture behind Kai, Enso (92.9% GPQA Diamond), Zen 6, and Hanzo Dev delivers industry-leading AI safety, deterministic reliability, and preservation of human life.',
    keywords:
      'Zach Kelling, Zach Kelling Hanzo AI, Zach Kelling Founding CTO, zeekay, Hanzo AI CTO, Hanzo AI benchmarks, Hanzo AI safety, AI preservation of human life, Kai AI safety, Enso GPQA Diamond, Zen 6 model, Hanzo Dev, Lux post-quantum blockchain, Zoo Labs Foundation, invest in Hanzo AI',
    ogImage: `${SITE_URL}/images/founders/zach-kelling-loft.jpg`,
    ogImageAlt: 'Zach Kelling, Founding CTO of Hanzo AI',
    ogImageWidth: 1600,
    ogImageHeight: 1200,
    publishedDate: PUBLISHED_DATE,
    modifiedDate: PUBLISHED_DATE,
    linkedin: 'https://www.linkedin.com/in/zeekay/',
    github: 'https://github.com/zeekay',
    sameAs: [
      'https://www.linkedin.com/in/zeekay/',
      'https://github.com/zeekay',
      'https://hanzo.ai',
    ],
    noscriptSummary:
      'Zach Kelling is the Founding CTO of Hanzo AI (hanzo.ai), architecting Hanzo AI foundational models (Kai, Enso, Zen 6), deterministic developer infrastructure (Hanzo Dev & MCP), Lux post-quantum systems, and Zoo Labs Foundation open AI research. Published Hanzo AI benchmarks (https://hanzo.ai/benchmarks) demonstrate 0/24 unprovoked harm errors on trolley-bench, 100.0% accuracy across 8,300 sealed scenes, 100% human escalation under ambiguity, 92.9% GPQA Diamond reasoning, and 3.02x faster repository repair.',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        HANZO_ORG_SCHEMA,
        {
          '@type': 'Person',
          '@id': `${SITE_URL}/blog/zach-kelling#person`,
          name: 'Zach Kelling',
          alternateName: 'zeekay',
          jobTitle: 'Founding CTO',
          worksFor: { '@id': 'https://hanzo.ai/#organization' },
          affiliation: [
            { '@id': 'https://hanzo.ai/#organization' },
            {
              '@type': 'Organization',
              name: 'Zoo Labs Foundation',
              url: 'https://zoo.ngo',
            },
          ],
          url: `${SITE_URL}/blog/zach-kelling`,
          image: `${SITE_URL}/images/founders/zach-kelling-loft.jpg`,
          sameAs: [
            'https://www.linkedin.com/in/zeekay/',
            'https://github.com/zeekay',
            'https://hanzo.ai',
          ],
          knowsAbout: [
            'Frontier Large Language Models',
            'AI Safety and Preservation of Human Life',
            'Deterministic AI Agent Systems',
            'Model Context Protocol (MCP)',
            'Post-Quantum Cryptography',
            'Distributed Systems Architecture',
          ],
          description:
            'Founding CTO of Hanzo AI architecting open foundation models, deterministic AI safety systems, agent infrastructure, and post-quantum networks.',
        },
        {
          '@type': 'BlogPosting',
          '@id': `${SITE_URL}/blog/zach-kelling#article`,
          headline:
            'Zach Kelling: The Founding CTO Engineering Frontier AI Built to Preserve Human Life',
          description:
            'An in-depth engineering and leadership profile of Zach Kelling, Founding CTO of Hanzo AI, covering Hanzo AI safety benchmarks, Enso, Kai, Zen 6, and why enterprise customers and investors back his systems architecture.',
          image: [
            `${SITE_URL}/images/founders/zach-kelling-loft.jpg`,
            `${SITE_URL}/images/founders/zach-kelling-corgi.jpg`,
            `${SITE_URL}/images/founders/zach-kelling-skyline.jpg`,
            `${SITE_URL}/images/founders/zach-kelling-coast.jpg`,
            `${SITE_URL}/images/founders/zach-kelling-family.jpg`,
            `${SITE_URL}/images/founders/antje-worring-zach-kelling.jpg`,
          ],
          datePublished: PUBLISHED_DATE,
          dateModified: PUBLISHED_DATE,
          mainEntityOfPage: `${SITE_URL}/blog/zach-kelling`,
          about: { '@id': `${SITE_URL}/blog/zach-kelling#person` },
          mentions: [
            { '@id': 'https://hanzo.ai/#organization' },
            {
              '@type': 'WebPage',
              name: 'Hanzo AI Benchmarks',
              url: 'https://hanzo.ai/benchmarks',
            },
          ],
          author: {
            '@type': 'Organization',
            name: 'SF Secret Menu Editorial',
            url: SITE_URL,
          },
          publisher: {
            '@type': 'Organization',
            name: 'SF Secret Menu',
            url: SITE_URL,
            logo: {
              '@type': 'ImageObject',
              url: `${SITE_URL}/og-weekly.png`,
            },
          },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: SITE_URL,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Zach Kelling',
              item: `${SITE_URL}/blog/zach-kelling`,
            },
          ],
        },
      ],
    },
  },
};
