export interface ProcessStep {
  number: string;
  stageLabel: string;
  title: string;
  description: string;
}

export interface HomeProcessStep {
  number: string;
  title: string;
  description: string;
}

export const fullProcessSteps: ProcessStep[] = [
  {
    number: '01',
    stageLabel: 'Stage 1',
    title: 'Initial Enquiry',
    description:
      'Message us on WhatsApp, call, or email with a quick note about your business and the website type you need.',
  },
  {
    number: '02',
    stageLabel: 'Stage 2',
    title: 'Requirement Discussion',
    description:
      'We discuss your audience, required pages, and content readiness so we both agree on the exact project scope.',
  },
  {
    number: '03',
    stageLabel: 'Stage 3',
    title: 'Project Planning',
    description:
      'We map out the page structure, visual flow, and milestone schedule so design and content come together smoothly.',
  },
  {
    number: '04',
    stageLabel: 'Stage 4',
    title: 'Design & Development',
    description:
      'We design crisp, modern layouts and build responsive pages tested across phone, tablet, and desktop screens.',
  },
  {
    number: '05',
    stageLabel: 'Stage 5',
    title: 'Review & Feedback',
    description:
      'You preview the website, test every button and flow, and share feedback so we polish every detail.',
  },
  {
    number: '06',
    stageLabel: 'Stage 6',
    title: 'Testing & Launch',
    description:
      'We check speed, mobile layouts, contact links, and on-page SEO basics before launching your website live.',
  },
  {
    number: '07',
    stageLabel: 'Stage 7',
    title: 'Post-Launch Support',
    description:
      'Once your website is live, we stay available for agreed updates, new pages, and ongoing support as you grow.',
  },
];

export const homeProcessPreviewSteps: HomeProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    description: 'Understand your business, customers, and website goals.',
  },
  {
    number: '02',
    title: 'Plan',
    description: 'Map out clean page structure and user flow.',
  },
  {
    number: '03',
    title: 'Design',
    description: 'Craft a fresh, modern look that earns instant trust.',
  },
  {
    number: '04',
    title: 'Build',
    description: 'Code fast, responsive pages ready for every screen.',
  },
  {
    number: '05',
    title: 'Launch',
    description: 'Test every link and launch your site smoothly.',
  },
];
