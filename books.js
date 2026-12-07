// Edit this file to add a book or update a purchase destination.
// Only set status: 'published' and add links once the book is actually available.
window.BOOKS = [
  {
    id: 'prototype-is-not-product',
    title: 'Prototype Is Not Product',
    subtitle: 'The New Role of Product Development in the Age of AI',
    cover: 'assets/prototype-is-not-product.webp',
    status: 'published',
    theme: 'Product development · Technology leadership',
    description: 'AI has made building a prototype easier than ever. But production-ready software demands more than a convincing demo. Discover practical ways for product, engineering, UX and leadership teams to rebuild trust, align expectations and deliver dependable products.',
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
    status: 'coming-soon',
    theme: 'Engineering careers · Professional development',
    description: 'When everyone can generate code, what makes a great software engineer? Explore judgement, systems thinking, verification and the skills that matter in an AI-native world.',
    kindleAsin: '', paperbackAsin: '', pothiUrl: '', overrides: {}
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
