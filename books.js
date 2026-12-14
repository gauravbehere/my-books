// Edit this file to add a book or update a purchase destination.
// Only set status: 'published' and add links once the book is actually available.
window.BOOKS = [
  {
    id: 'prototype-is-not-product',
    title: 'Prototype Is Not Product',
    subtitle: 'The New Role of Product Development in the Age of AI',
    cover: 'assets/prototype-is-not-product.webp',
    coverWidth: 800,
    status: 'published',
    audience: 'For Organization Leaders',
    theme: 'Product development · Technology leadership',
    editions: {
      language: 'English',
      kindlePages: 405,
      paperbackPages: 296,
      chapters: '17 chapters'
    },
    description: 'AI has made building software easier than ever—such as a Product Owner building a working application in two days using Lovable, or tools like Claude, Codex and Cursor writing code in seconds. Delivering dependable products is an entirely different challenge when stakeholders mistake a polished demo for production-ready software.',
    highlights: [
      'Draws on 16+ years of software engineering, architecture, innovation and technical leadership',
      'Examines how AI reshapes relationships across Product Management, UX, Engineering, Architecture, Leadership and enterprise customers',
      'Connects organisational challenges to an illustrative enterprise case study across 17 chapters',
      'Covers practical strategies for production readiness, architecture, security, data governance, AI productivity and a new operating model'
    ],
    readers: 'Product professionals, engineers, architects, technology leaders and decision-makers',
    whyRead: 'Read this to bridge the prototype-to-production gap across product, engineering, UX and leadership. Gain practical ways to align expectations early, evaluate AI-assisted builds honestly and establish the engineering discipline needed to ship dependable products.',
    quote: 'A working prototype is an achievement. A dependable product is a responsibility.',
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
    editions: {
      language: 'English',
      kindlePages: 126,
      paperbackPages: 126,
      chapters: '15 chapters'
    },
    description: 'When anyone—or an autonomous coding agent—can generate, test and review code in seconds, writing syntax is no longer what makes a great software engineer. Generating an answer is not the same as understanding it, and relying on AI output without deep comprehension creates an illusion of expertise.',
    highlights: [
      'Explores the changing meaning of software engineering competence, the illusion of expertise from AI-generated code, and the disappearing apprenticeship of junior developers',
      'Addresses the future of technical interviews, career ladders, architecture, judgement, verification and engineering practices for an agent-first world',
      'Offers practical strategies for becoming an AI-native software engineer through real-world scenarios and the SHIFT framework',
      'Includes 15 chapters, 8 practical templates, a professional self-assessment framework and a 90-day career development roadmap'
    ],
    readers: 'Students, developers, architects and engineering leaders seeking a balanced alternative to both AI hype and fear',
    whyRead: 'Read this to stay relevant, credible and accountable in an AI-native engineering team. Gain actionable guidance—including a Verification Contract and structured self-assessment—to sharpen systems thinking, engineering judgement and independent verification.',
    quote: 'The future of engineering is not merely about writing more code. It is about knowing what to build, why it matters, how to verify it and what we are prepared to take responsibility for.',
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
    editions: {
      language: 'English',
      kindlePages: 90,
      paperbackPages: 90,
      frameworks: '15 frameworks'
    },
    description: 'The path from an engineering degree to a software career is changing as AI transforms entry-level responsibilities and employers increasingly look for practical capability rather than qualifications alone. This realistic, encouraging guide focuses on developing the skills to learn, contribute and adapt.',
    highlights: [
      'Explains why programming fundamentals still matter, how to develop engineering judgement, and how to build AI-powered applications without losing ownership of the work',
      'Guides you to explore emerging career directions and build practical experience before employment',
      'Shows how to transform college projects into engineering case studies, build a credible portfolio and prepare for interviews that test understanding rather than memorisation',
      'Includes 15 practical frameworks, project exercises and a year-by-year roadmap'
    ],
    readers: 'Engineering students and fresh graduates preparing to enter a changing software industry',
    whyRead: 'Read this to turn your degree into a lasting software career. Rather than predicting which jobs will survive or promising guaranteed employment, it helps students and fresh graduates build the practical capabilities to learn, contribute and adapt as the industry changes.',
    quote: 'Your degree is the beginning. Your career is something you will continue to engineer.',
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
