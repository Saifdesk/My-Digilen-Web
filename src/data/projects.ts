export type ProjectCategory =
  | 'business'
  | 'fitness'
  | 'restaurant'
  | 'interior'
  | 'education';

export interface ProjectFeature {
  title: string;
  description: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  category: ProjectCategory;
  categoryLabel: string;
  badge: string;
  serviceMatch: string;
  shortDescription: string;
  overviewDescription: string;
  desktopImage: string;
  desktopImageAlt: string;
  mobileImage: string;
  mobileImageAlt: string;
  featuredOnHome: boolean;
  features: ProjectFeature[];
  structureHighlights: string[];
}

export const projects: ProjectItem[] = [
  {
    slug: 'corporate-business-website',
    title: 'Corporate Business Website',
    category: 'business',
    categoryLabel: 'Business',
    badge: 'Concept / Demo Project',
    serviceMatch: 'Business Website',
    shortDescription:
      'A structured corporate advisory layout featuring clear service pillars, executive overview, and an accessible consultation enquiry flow.',
    overviewDescription:
      'A concept showcase designed to demonstrate how an advisory or corporate services firm can present its capabilities, process, and enquiry channels with clarity and executive polish.',
    desktopImage: '/images/service-business.webp',
    desktopImageAlt: 'Desktop preview of Corporate Business Website concept project',
    mobileImage: '/images/hero-showcase.webp',
    mobileImageAlt: 'Responsive layout preview of Corporate Business Website concept project',
    featuredOnHome: true,
    features: [
      {
        title: 'Clear Service Architecture',
        description:
          'Structured service cards and dedicated sections so visitors quickly understand core offerings.',
      },
      {
        title: 'Responsive Grid System',
        description:
          'Intentional column collapse from desktop 12-column grids to clean single-column mobile views.',
      },
      {
        title: 'Accessible Typography',
        description:
          'High-contrast navy and slate text pairings with comfortable line lengths and spacing.',
      },
      {
        title: 'Direct Enquiry Pathways',
        description:
          'Consistent header and section CTAs guiding prospective clients to clear contact and consultation pathways.',
      },
    ],
    structureHighlights: [
      'Executive hero with clear positioning statement',
      'Core capabilities overview and industry focus',
      'Structured consultation enquiry workflow',
    ],
  },
  {
    slug: 'gym-fitness-website',
    title: 'Gym & Fitness Website',
    category: 'fitness',
    categoryLabel: 'Fitness',
    badge: 'Concept / Demo Project',
    serviceMatch: 'Gym & Fitness Website',
    shortDescription:
      'An athletic studio showcase presenting training programs, weekly class schedules, and membership enquiry options.',
    overviewDescription:
      'A concept showcase illustrating how a modern gym or personal training studio can organize training programs, weekly schedules, and trial membership enquiries clearly across desktop and mobile.',
    desktopImage: '/images/service-fitness.webp',
    desktopImageAlt: 'Desktop preview of Gym and Fitness Website concept project',
    mobileImage: '/images/hero-showcase.webp',
    mobileImageAlt: 'Responsive preview of Gym and Fitness Website concept project',
    featuredOnHome: true,
    features: [
      {
        title: 'Program & Schedule Clarity',
        description:
          'Dedicated sections for strength, conditioning, and group class timetables that are easy to scan on mobile.',
      },
      {
        title: 'Membership Overview',
        description:
          'Clean comparison cards outlining plan inclusions without visual clutter or hidden terms.',
      },
      {
        title: 'Facility Highlights',
        description:
          'Balanced visual blocks presenting equipment zones, coaching standards, and studio hours.',
      },
      {
        title: 'Trial Session Enquiry',
        description:
          'Straightforward trial pass request flow designed to convert local visitors into studio visits.',
      },
    ],
    structureHighlights: [
      'Training tracks and coach introduction layout',
      'Mobile-friendly weekly timetable overview',
      'Location details and trial pass enquiry section',
    ],
  },
  {
    slug: 'restaurant-cafe-website',
    title: 'Restaurant & Cafe Website',
    category: 'restaurant',
    categoryLabel: 'Restaurant',
    badge: 'Concept / Demo Project',
    serviceMatch: 'Restaurant & Cafe Website',
    shortDescription:
      'A hospitality concept featuring categorized menu sections, dining atmosphere photography, and quick table reservation enquiries.',
    overviewDescription:
      'A concept showcase crafted for independent restaurants, cafes, and bakeries—focusing on effortless mobile menu browsing, opening hours visibility, and table enquiry pathways.',
    desktopImage: '/images/service-restaurant.webp',
    desktopImageAlt: 'Desktop preview of Restaurant and Cafe Website concept project',
    mobileImage: '/images/hero-showcase.webp',
    mobileImageAlt: 'Responsive preview of Restaurant and Cafe Website concept project',
    featuredOnHome: true,
    features: [
      {
        title: 'Categorized Digital Menu',
        description:
          'Readable dish listings organized by course and dietary preference instead of slow PDF downloads.',
      },
      {
        title: 'Hours & Location Prominence',
        description:
          'Immediate access to opening times, address, and map directions for guests on the go.',
      },
      {
        title: 'Atmosphere Presentation',
        description:
          'Warm, restrained photography framing that highlights the dining experience cleanly.',
      },
      {
        title: 'Table & Event Enquiries',
        description:
          'Simple enquiry path for group bookings, private dining, or catering requests.',
      },
    ],
    structureHighlights: [
      'Categorized menu layout optimized for phones',
      'Dining atmosphere gallery and chef story',
      'Opening hours, directions, and booking enquiry',
    ],
  },
  {
    slug: 'interior-design-studio-website',
    title: 'Interior Design Studio Website',
    category: 'interior',
    categoryLabel: 'Interior Design',
    badge: 'Concept / Demo Project',
    serviceMatch: 'Portfolio Website',
    shortDescription:
      'A minimal architectural portfolio emphasizing spatial photography, project categories, and studio consultation requests.',
    overviewDescription:
      'A concept portfolio designed for interior architects and design studios to present residential and commercial spaces with generous whitespace, clear project narratives, and consultation booking.',
    desktopImage: '/images/service-portfolio.webp',
    desktopImageAlt: 'Desktop preview of Interior Design Studio Website concept project',
    mobileImage: '/images/hero-showcase.webp',
    mobileImageAlt: 'Responsive preview of Interior Design Studio Website concept project',
    featuredOnHome: true,
    features: [
      {
        title: 'Gallery-First Visual Rhythm',
        description:
          'Generous margins and restrained borders that let spatial photography take center stage.',
      },
      {
        title: 'Category Filtering',
        description:
          'Clean separation between residential, workspace, and hospitality interior concepts.',
      },
      {
        title: 'Design Process Clarity',
        description:
          'Step-by-step overview explaining consultation, concept boards, and execution.',
      },
      {
        title: 'Consultation Request Form',
        description:
          'Structured project brief intake for prospective homeowners and commercial clients.',
      },
    ],
    structureHighlights: [
      'Editorial portfolio grid with category tags',
      'Project narrative and materials summary template',
      'Studio philosophy and consultation enquiry flow',
    ],
  },
  {
    slug: 'educational-academy-website',
    title: 'Educational Academy Website',
    category: 'education',
    categoryLabel: 'Education',
    badge: 'Concept / Demo Project',
    serviceMatch: 'Industry-Specific Informational Website',
    shortDescription:
      'An informational academic portal organizing course tracks, admissions details, and student enquiry pathways clearly.',
    overviewDescription:
      'A concept website demonstrating how coaching institutes, skill academies, and training centers can structure program directories, faculty information, and admissions enquiries without overwhelming visitors.',
    desktopImage: '/images/service-industry.webp',
    desktopImageAlt: 'Desktop preview of Educational Academy Website concept project',
    mobileImage: '/images/hero-showcase.webp',
    mobileImageAlt: 'Responsive preview of Educational Academy Website concept project',
    featuredOnHome: false,
    features: [
      {
        title: 'Structured Course Directory',
        description:
          'Clear categorization by program level, duration, and learning format for prospective students.',
      },
      {
        title: 'Admissions Information',
        description:
          'Dedicated overview of intake dates, eligibility criteria, and campus or online details.',
      },
      {
        title: 'Accessible FAQ Support',
        description:
          'Built-in answers to common parent and student questions to reduce repetitive phone queries.',
      },
      {
        title: 'Counselling Enquiry Form',
        description:
          'Simple enquiry pathway enabling prospective students to request course details.',
      },
    ],
    structureHighlights: [
      'Program track overview and curriculum summary',
      'Admissions timeline and key guidance blocks',
      'Student and parent enquiry workflow',
    ],
  },
];

export const projectCategories: { id: 'all' | ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'business', label: 'Business' },
  { id: 'fitness', label: 'Fitness' },
  { id: 'restaurant', label: 'Restaurant' },
  { id: 'interior', label: 'Interior Design' },
  { id: 'education', label: 'Education' },
];
