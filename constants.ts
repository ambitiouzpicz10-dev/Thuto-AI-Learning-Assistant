import { ResourceItem, Subject } from './types';

// Helper function to create a targeted Google search link that is highly likely
// to have the official DBE PDF as the first result. This bypasses referrer blocking.
const createSearchLink = (title: string, year: number): string => {
  const query = `site:education.gov.za Grade 12 ${title} ${year} NSC exam paper`;
  const encodedQuery = encodeURIComponent(query);
  return `https://www.google.com/search?q=${encodedQuery}`;
};


export const examPapers: ResourceItem[] = [
  { id: 'p1', title: 'Mathematics Paper 1', subject: Subject.Mathematics, year: 2023, url: createSearchLink('Mathematics Paper 1', 2023) },
  { id: 'p2', title: 'Mathematics Paper 2', subject: Subject.Mathematics, year: 2023, url: createSearchLink('Mathematics Paper 2', 2023) },
  { id: 'p3', title: 'Physical Sciences Paper 1', subject: Subject.Physics, year: 2023, url: createSearchLink('Physical Sciences Paper 1', 2023) },
  { id: 'p4', title: 'Physical Sciences Paper 2', subject: Subject.Physics, year: 2022, url: createSearchLink('Physical Sciences Paper 2', 2022) },
  { id: 'p5', title: 'Life Sciences Paper 1', subject: Subject.LifeSciences, year: 2023, url: createSearchLink('Life Sciences Paper 1', 2023) },
  { id: 'p9', title: 'Accounting Paper 1', subject: Subject.Accounting, year: 2023, url: createSearchLink('Accounting Paper 1', 2023) },
  { id: 'p10', title: 'Business Studies Paper 1', subject: Subject.BusinessStudies, year: 2022, url: createSearchLink('Business Studies Paper 1', 2022) },
  { id: 'p6', title: 'History Paper 1', subject: Subject.History, year: 2022, url: createSearchLink('History Paper 1', 2022) },
  { id: 'p7', title: 'Geography Paper 1', subject: Subject.Geography, year: 2023, url: createSearchLink('Geography Paper 1', 2023) },
  { id: 'p8', title: 'English HL Paper 1', subject: Subject.English, year: 2023, url: createSearchLink('English HL Paper 1', 2023) },
];

export const textbooks: ResourceItem[] = [
    { id: 't1', title: 'Siyavula Mathematics Grade 12', subject: Subject.Mathematics, year: 2023, url: 'https://www.siyavula.com/read/maths/grade-12', description: 'A comprehensive, curriculum-aligned online textbook.' },
    { id: 't2', title: 'Siyavula Physical Sciences Grade 12', subject: Subject.Physics, year: 2023, url: 'https://www.siyavula.com/read/science/grade-12', description: 'Everything you need for Physics and Chemistry.' },
    { id: 't3', title: 'The Answer Series: Life Sciences', subject: Subject.LifeSciences, year: 2023, url: createSearchLink('Answer Series Life Sciences Grade 12', 2023), description: 'Study notes and guides for Life Sciences.' },
];

export const learningTools: ResourceItem[] = [
    {
        id: 'lt1',
        title: 'Khan Academy: Mathematics',
        subject: Subject.Mathematics,
        url: 'https://www.khanacademy.org/math',
        description: 'World-class practice problems, articles, and videos from pre-algebra to calculus.'
    },
    {
        id: 'lt2',
        title: 'Khan Academy: Physics',
        subject: Subject.Physics,
        url: 'https://www.khanacademy.org/science/physics',
        description: 'Learn about motion, forces, energy, and more with interactive simulations.'
    },
     {
        id: 'lt3',
        title: 'Khan Academy: Financial Accounting',
        subject: Subject.Accounting,
        url: 'https://www.khanacademy.org/economics-finance-domain/core-finance/accounting-and-financial-statements',
        description: 'Understand the core concepts of financial statements and accounting principles.'
    },
    {
        id: 'lt4',
        title: 'Siyavula: Maths Practice',
        subject: Subject.Mathematics,
        url: 'https://www.siyavula.com/read/maths/grade-12',
        description: 'Curriculum-aligned practice that adapts to your skill level. (SA Focus)'
    },
    {
        id: 'lt5',
        title: 'Siyavula: Physical Sciences Practice',
        subject: Subject.Physics,
        url: 'https://www.siyavula.com/read/science/grade-12',
        description: 'Master Physics and Chemistry with targeted exercises. (SA Focus)'
    },
];
