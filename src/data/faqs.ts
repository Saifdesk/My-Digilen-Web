export interface FaqItem {
  question: string;
  answer: string;
  featuredOnHome?: boolean;
}

export const faqs: FaqItem[] = [
  {
    question: 'What types of websites do you design?',
    answer:
      'We build 6 core website types tailored to your business: Business Websites, Landing Pages, Portfolio Websites, Gym & Fitness Sites, Restaurants & Cafes, and Custom Industry Websites.',
    featuredOnHome: true,
  },
  {
    question: 'What do you need from us to start a project?',
    answer:
      'Just share a short overview of your business, what you want the website to do, and any logo, text, or photos you already have. If your content is not ready yet, we help you organize what to prepare.',
  },
  {
    question: 'How is the project cost decided?',
    answer:
      'Pricing depends on the number of pages, layout scope, and content needed. Once we understand your goals, we share a clear written quotation before any work begins.',
  },
  {
    question: 'How long does it take to build a website?',
    answer:
      'Timelines depend on your page count and how fast content and feedback are finalized. After our initial scope discussion, we share a clear milestone schedule.',
  },
  {
    question: 'Will my website look good and work properly on mobile phones?',
    answer:
      'Yes. Every website is built and tested across mobile, tablet, and desktop screens with clear readable text, easy tap targets, and clean mobile layouts.',
    featuredOnHome: true,
  },
  {
    question: 'Do you help with domain names and web hosting?',
    answer:
      'Yes. We guide you on picking a domain name and standard hosting (like shared hosting or static hosting) so your site launches smoothly under your own ownership.',
  },
  {
    question: 'Can you help if we do not have final text or photos yet?',
    answer:
      'Yes. We help structure your page sections, suggest clear customer-friendly headlines and copy outlines, and advise on preparing clean visuals.',
  },
  {
    question: 'Can I request changes or revisions during the build?',
    answer:
      'Yes. We include a dedicated review step so you can check the pages and request refinements to wording, layout, or visual details before final launch.',
  },
  {
    question: 'Do you offer updates or support after launch?',
    answer:
      'Yes. After launch, we stay available for agreed content updates, new section additions, and ongoing technical guidance whenever your business grows.',
  },
  {
    question: 'Does my website include basic on-page SEO?',
    answer:
      'Yes. Every build includes clean HTML headings, unique page titles, meta descriptions, image alt text, sitemaps, and mobile-friendly structure. Ongoing SEO campaigns are separate from the initial build.',
  },
  {
    question: 'How do we stay in touch during the project?',
    answer:
      'We work smoothly with clients across India and worldwide over WhatsApp, phone calls, or email — keeping you updated clearly at every milestone.',
    featuredOnHome: true,
  },
  {
    question: 'How do I start a website project with DIGILENZERA?',
    answer:
      'Head to our Contact page, pick the website category you need, and tap WhatsApp, Call, or Email to send your details. We will review your goals and share the next steps.',
    featuredOnHome: true,
  },
];
