// Edit this file to add a book or update a purchase destination.
// Only set status: 'published' and add links once the book is actually available.
window.BOOKS = [
  {
    id: 'prototype-is-not-product',
    title: 'Prototype Is Not Product',
    subtitle: 'The New Role of Product Development in the Age of AI',
    cover: 'assets/prototype-is-not-product.webp',
    status: 'published',
    audience: 'For Organization Leaders',
    theme: 'Product development · Technology leadership',
    description: 'AI has made building a convincing demo effortless—creating a dangerous gap between fast prototypes and production-ready software. When stakeholders mistake a demo for a shippable product, timelines slip, quality erodes and trust breaks down across teams.',
    whyRead: 'Read this to bridge the prototype-to-production gap across product, engineering, UX and leadership. Gain practical ways to align expectations early, evaluate AI-assisted builds honestly and establish the engineering discipline needed to ship dependable products.',
    kindleAsin: 'B0HSJGBS5B',
    paperbackAsin: 'B0HSK3D1QT',
    // Paste the exact public Pothi product URL after approval. Leave empty until then.
    pothiUrl: '',
    // Optional marketplace overrides, e.g. { UK: { kindle: 'https://...' } }
    overrides: {}
  },
  {
    id: 'code-is-no-longer-the-skill',
    title: 'Code Is No Longer the Skill',
    subtitle: 'The Future of Software Engineers in the Age of AI',
    cover: 'assets/code-is-no-longer-the-skill.webp',
    status: 'published',
    audience: 'For Developers',
    theme: 'Engineering careers · Professional development',
    description: 'When anyone—or any coding agent—can generate syntax in seconds, writing code is no longer what makes a great software engineer. Relying on generated output without deep understanding creates an illusion of expertise that fails when requirements shift or systems break.',
    whyRead: 'Read this to stay relevant, credible and accountable in an AI-native engineering team. Built around realistic workplace scenarios, the SHIFT framework, a Verification Contract, eight toolkit templates and a 90-day development programme to sharpen systems thinking, judgement and independent verification.',
    kindleAsin: 'B0HTY368LS',
    paperbackAsin: 'B0HVBV2G6F',
    pothiUrl: '',
    overrides: {}
  },
  {
    id: 'a-degree-is-not-a-career',
    title: 'A Degree Is Not a Career',
    subtitle: 'Becoming an Industry-Ready Software Engineer in the Age of AI',
    cover: 'assets/a-degree-is-not-a-career.jpg',
    status: 'published',
    audience: 'For Computer Science Students',
    theme: 'Engineering students · Career readiness',
    description: 'Entry-level software roles are evolving rapidly, and a computer science degree or generic AI-generated college project is no longer enough to stand out. Employers increasingly look for evidence of practical capability and engineering judgement rather than memorised syntax.',
    whyRead: 'Read this to turn your degree into a lasting software career. Packed with fifteen practical frameworks, project exercises and a year-by-year roadmap, it helps students and fresh graduates strengthen fundamentals, use AI without losing ownership, turn college projects into engineering case studies and prepare for interviews that test real understanding.',
    kindleAsin: 'B0HTWH64BH',
    paperbackAsin: 'B0HVBRKCVJ',
    pothiUrl: '',
    overrides: {}
  }
];
// Standard Amazon detail URLs are constructed from ASINs, not verified listings.
// A null domain means this format is not offered in the marketplace selector.
window.MARKETS = [
  { id:'IN', name:'India', kindle:'amazon.in', print:null },
  { id:'US', name:'United States', kindle:'amazon.com', print:'amazon.com' },
  { id:'UK', name:'United Kingdom', kindle:'amazon.co.uk', print:'amazon.co.uk' },
  { id:'DE', name:'Germany', kindle:'amazon.de', print:'amazon.de' },
  { id:'FR', name:'France', kindle:'amazon.fr', print:'amazon.fr' },
  { id:'ES', name:'Spain', kindle:'amazon.es', print:'amazon.es' },
  { id:'IT', name:'Italy', kindle:'amazon.it', print:'amazon.it' },
  { id:'NL', name:'Netherlands', kindle:'amazon.nl', print:'amazon.nl' },
  { id:'CA', name:'Canada', kindle:'amazon.ca', print:'amazon.ca' },
  { id:'AU', name:'Australia', kindle:'amazon.com.au', print:'amazon.com.au' },
  { id:'JP', name:'Japan', kindle:'amazon.co.jp', print:'amazon.co.jp' },
  { id:'BR', name:'Brazil', kindle:'amazon.com.br', print:null },
  { id:'MX', name:'Mexico', kindle:'amazon.com.mx', print:null },
  { id:'PL', name:'Poland', kindle:null, print:'amazon.pl' },
  { id:'SE', name:'Sweden', kindle:null, print:'amazon.se' },
  { id:'BE', name:'Belgium', kindle:null, print:'amazon.com.be' },
  { id:'IE', name:'Ireland', kindle:null, print:'amazon.ie' }
];
