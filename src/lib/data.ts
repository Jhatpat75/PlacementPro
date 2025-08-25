import type { Job, Candidate, CompanyHR } from './types';

export const jobs: Job[] = [
  {
    id: 'job-1',
    title: 'Graduate Trainee - Technology (GTP)',
    company: 'UBS',
    sector: 'Technology',
    location: 'San Francisco, CA',
    salary: '$120,000 - $150,000',
    skills: ['React', 'TypeScript', 'Next.js', 'GraphQL'],
    description: 'Join our innovative team to build next-generation web applications. You will be responsible for developing and maintaining our user-facing features.',
    requirements: ['5+ years of experience with React', 'Strong proficiency in TypeScript', 'Experience with state management libraries like Redux or Zustand', 'Familiarity with modern frontend build pipelines and tools'],
  },
  {
    id: 'job-2',
    title: 'Software Development Engineer (Intern + FTE)',
    company: 'Trilogy Innovations',
    sector: 'Business',
    location: 'New York, NY',
    salary: '$110,000 - $140,000',
    skills: ['Agile', 'Roadmap Planning', 'User Research', 'JIRA'],
    description: 'We are looking for an experienced Product Manager to own the product lifecycle from strategy to execution. You will work closely with engineering, design, and marketing teams.',
    requirements: ['3+ years of product management experience', 'Proven track record of managing all aspects of a successful product throughout its lifecycle', 'Excellent written and verbal communication skills'],
  },
  {
    id: 'job-3',
    title: 'Business Technology Solutions Associate (BTSA)',
    company: 'ZS Associates',
    sector: 'Data Science',
    location: 'Remote',
    salary: '$130,000 - $160,000',
    skills: ['Python', 'R', 'SQL', 'Machine Learning', 'TensorFlow'],
    description: 'As a Data Scientist, you will analyze large amounts of raw information to find patterns that will help improve our company. We rely on your insights to make better, data-driven decisions.',
    requirements: ['Strong background in statistics and machine learning', 'Proficiency in Python or R', 'Experience with data visualization tools', 'PhD or Masters in a quantitative field'],
  },
  {
    id: 'job-4',
    title: 'Engineer Trainee - Technology',
    company: 'American Express',
    sector: 'Design',
    location: 'Austin, TX',
    salary: '$90,000 - $115,000',
    skills: ['Figma', 'Sketch', 'Adobe XD', 'Prototyping'],
    description: 'We are seeking a talented UX/UI Designer to create amazing user experiences. The ideal candidate should have an eye for clean and artful design, possess superior UI skills and be able to translate high-level requirements into interaction flows and artifacts.',
    requirements: ['A strong portfolio of design projects', 'Proficiency in Figma, Sketch, or Adobe XD', 'Experience in creating wireframes, storyboards, user flows, process flows and site maps', 'Excellent visual design skills with sensitivity to user-system interaction'],
  }
];

export const candidates: Candidate[] = [
  {
    id: 'cand-1',
    name: 'Alice Johnson',
    email: 'alice.j@example.com',
    phone: '123-456-7890',
    skills: ['React', 'TypeScript', 'Node.js', 'GraphQL'],
    experience: '7 years',
    location: 'San Francisco, CA',
    avatar: 'https://i.pravatar.cc/150?u=alice',
  },
  {
    id: 'cand-2',
    name: 'Bob Williams',
    email: 'bob.w@example.com',
    phone: '234-567-8901',
    skills: ['Python', 'Machine Learning', 'SQL', 'Pandas'],
    experience: '5 years',
    location: 'Remote',
    avatar: 'https://i.pravatar.cc/150?u=bob',
  },
  {
    id: 'cand-3',
    name: 'Charlie Brown',
    email: 'charlie.b@example.com',
    phone: '345-678-9012',
    skills: ['Agile', 'Scrum', 'JIRA', 'Roadmap Planning'],
    experience: '4 years',
    location: 'New York, NY',
    avatar: 'https://i.pravatar.cc/150?u=charlie',
  },
  {
    id: 'cand-4',
    name: 'Diana Prince',
    email: 'diana.p@example.com',
    phone: '456-789-0123',
    skills: ['Figma', 'User Research', 'Prototyping'],
    experience: '6 years',
    location: 'Austin, TX',
    avatar: 'https://i.pravatar.cc/150?u=diana',
  },
   {
    id: 'cand-5',
    name: 'Ethan Hunt',
    email: 'ethan.h@example.com',
    phone: '567-890-1234',
    skills: ['React', 'Next.js', 'Tailwind CSS', 'Vercel'],
    experience: '3 years',
    location: 'Remote',
    avatar: 'https://i.pravatar.cc/150?u=ethan',
  }
];

export const companiesHR: CompanyHR[] = [
    {
        id: 'hr-1',
        name: 'Innovatech',
        contactPerson: 'Sarah Chen',
        email: 'sarah.chen@innovatech.com',
        phone: '555-0101',
        sector: 'Technology'
    },
    {
        id: 'hr-2',
        name: 'Solutions Co',
        contactPerson: 'David Lee',
        email: 'david.lee@solutionsco.com',
        phone: '555-0102',
        sector: 'Business'
    },
    {
        id: 'hr-3',
        name: 'Data Insights',
        contactPerson: 'Maria Garcia',
        email: 'maria.garcia@datainsights.com',
        phone: '555-0103',
        sector: 'Data Science'
    },
    {
        id: 'hr-4',
        name: 'Creative Minds',
        contactPerson: 'John Smith',
        email: 'john.smith@creativeminds.com',
        phone: '555-0104',
        sector: 'Design'
    }
];
