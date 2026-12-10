export interface ServiceItem {
  id: string;
  index: string;
  tag: string;
  title: string;
  shortTitle: string;
  selectValue: string;
  icon: string;
  shortDescription: string;
  fullDescription: string;
  keyFeatures: string[];
  suitableFor: string[];
  image: string;
  imageAlt: string;
}

export interface ExpandingCapability {
  id: string;
  title: string;
  icon: string;
  summary: string;
  items: string[];
}

export const services: ServiceItem[] = [
  {
    id: 'business-website',
    index: '01',
    tag: '01 / BUSINESS WEBSITE',
    title: 'Business Website Design',
    shortTitle: 'Business Website',
    selectValue: 'Business Website',
    icon: 'corporate_fare',
    shortDescription:
      'Complete company websites built to showcase what you do, build instant trust, and bring direct client calls.',
    fullDescription:
      'A multi-page website built to make your company look credible online, explain your services clearly, and help new clients reach you effortlessly.',
    keyFeatures: [
      'Custom multi-page website layout',
      'Clear services & company profile pages',
      'Mobile-ready design with instant contact buttons',
    ],
    suitableFor: [
      'Small & medium businesses',
      'Consulting & advisory firms',
      'Local companies & B2B services',
    ],
    image: '/images/service-business.webp',
    imageAlt: 'Business website design preview on desktop studio monitor',
  },
  {
    id: 'landing-page',
    index: '02',
    tag: '02 / LANDING PAGE',
    title: 'Landing Page Design',
    shortTitle: 'Landing Page',
    selectValue: 'Landing Page',
    icon: 'web',
    shortDescription:
      'Single-page websites focused on one clear offer or product — turning visitors straight into WhatsApp or call leads.',
    fullDescription:
      'A sharp, high-focus single-page site designed around one product, service offer, or campaign so visitors take action fast without distractions.',
    keyFeatures: [
      'Attention-grabbing top headline & offer',
      'Clean feature, process & FAQ flow',
      'Direct CTA buttons built for quick leads',
    ],
    suitableFor: [
      'Startups & new product launches',
      'Focused single-service promotions',
      'Events, workshops & campaign pages',
    ],
    image: '/images/service-landing.webp',
    imageAlt: 'Landing page design preview on desktop studio monitor',
  },
  {
    id: 'portfolio-website',
    index: '03',
    tag: '03 / PORTFOLIO WEBSITE',
    title: 'Portfolio Website Design',
    shortTitle: 'Portfolio Website',
    selectValue: 'Portfolio Website',
    icon: 'work_outline',
    shortDescription:
      'Clean portfolio websites that put your best work front and center — ideal for consultants, creators, and studios.',
    fullDescription:
      'Visual-first portfolio websites crafted for interior designers, architects, consultants, and independent creators so your projects speak for themselves.',
    keyFeatures: [
      'Filterable project gallery grid',
      'Clean project showcase & detail pages',
      'About bio & quick consultation booking',
    ],
    suitableFor: [
      'Interior & architecture studios',
      'Independent consultants & freelancers',
      'Photographers & creative studios',
    ],
    image: '/images/service-portfolio.webp',
    imageAlt: 'Portfolio website design preview on desktop studio monitor',
  },
  {
    id: 'gym-fitness',
    index: '04',
    tag: '04 / GYM & FITNESS',
    title: 'Gym & Fitness Website',
    shortTitle: 'Gym & Fitness Website',
    selectValue: 'Gym & Fitness Website',
    icon: 'fitness_center',
    shortDescription:
      'Bold, energetic websites for gyms and trainers showcasing programs, class timings, and free trial bookings.',
    fullDescription:
      'Action-focused websites built for gyms, fitness clubs, and personal trainers to highlight workout programs, schedules, facilities, and membership sign-ups.',
    keyFeatures: [
      'Program cards & weekly class timetable',
      'Clear membership plans & trainer highlights',
      'Gym location map & quick trial enquiry',
    ],
    suitableFor: [
      'Gyms & strength training clubs',
      'Yoga, pilates & functional studios',
      'Personal trainers & fitness coaches',
    ],
    image: '/images/service-fitness.webp',
    imageAlt: 'Gym and fitness website design preview on desktop studio monitor',
  },
  {
    id: 'restaurant-cafe',
    index: '05',
    tag: '05 / RESTAURANT & CAFE',
    title: 'Restaurant & Cafe Website',
    shortTitle: 'Restaurant & Cafe Website',
    selectValue: 'Restaurant & Cafe Website',
    icon: 'restaurant',
    shortDescription:
      'Appetizing websites for cafes and restaurants with easy phone menus, opening hours, and table booking links.',
    fullDescription:
      'Warm, inviting websites for restaurants, cafes, and bakeries that let guests browse your menu cleanly on their phone and find timings or directions in one tap.',
    keyFeatures: [
      'Clean, easy-to-read mobile food menu',
      'Ambiance photos & signature dish highlights',
      'Timings, directions & WhatsApp table enquiry',
    ],
    suitableFor: [
      'Restaurants & casual dining spots',
      'Specialty cafes & bakeries',
      'Catering & hospitality kitchens',
    ],
    image: '/images/service-restaurant.webp',
    imageAlt: 'Restaurant and cafe website design preview on desktop studio monitor',
  },
  {
    id: 'industry-specific',
    index: '06',
    tag: '06 / INDUSTRY-SPECIFIC',
    title: 'Industry-Specific Informational Websites',
    shortTitle: 'Industry-Specific Website',
    selectValue: 'Industry-Specific Informational Website',
    icon: 'domain',
    shortDescription:
      'Tailored websites built specifically for clinics, coaching institutes, real estate firms, and local services.',
    fullDescription:
      'Purpose-built websites structured around how your specific industry works — ideal for clinics, academies, real estate consultants, and local service providers.',
    keyFeatures: [
      'Layout tailored to your exact industry',
      'Course, clinic, or property directories',
      'Easy FAQ & direct appointment links',
    ],
    suitableFor: [
      'Coaching institutes & academies',
      'Clinics, dental & healthcare centers',
      'Legal, finance & real estate firms',
    ],
    image: '/images/service-industry.webp',
    imageAlt: 'Industry-specific informational website design preview on desktop studio monitor',
  },
];

export const expandingCapabilities: ExpandingCapability[] = [
  {
    id: 'social-media-management',
    title: 'Social Media Management',
    icon: 'campaign',
    summary: 'Consistent brand presence and planned posts across your social channels.',
    items: [
      'Content planning',
      'Social media presence',
      'Account management',
      'Audience engagement',
    ],
  },
  {
    id: 'google-business-profile',
    title: 'Google Business Profile',
    icon: 'storefront',
    summary: 'Accurate business listings so nearby customers find you easily on Google.',
    items: [
      'Business profile setup',
      'Profile optimization',
      'Local search visibility',
    ],
  },
  {
    id: 'seo-search-visibility',
    title: 'SEO & Search Visibility',
    icon: 'manage_search',
    summary: 'Ongoing search optimization beyond your initial website build.',
    items: [
      'On-page SEO',
      'Technical SEO',
      'Search visibility',
      'Organic growth',
    ],
  },
  {
    id: 'digital-advertising',
    title: 'Digital Advertising',
    icon: 'ads_click',
    summary: 'Focused paid ad campaigns designed for targeted reach and enquiries.',
    items: [
      'Google Ads',
      'Meta Ads',
      'Campaign planning',
      'Paid advertising',
    ],
  },
];
