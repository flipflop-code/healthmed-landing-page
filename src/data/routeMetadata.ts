/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Blog } from './blogs';
import { faqData } from './faq';

export const SITE_URL = 'https://healthmedtechnologies.com';
export const DEFAULT_SOCIAL_IMAGE = `${SITE_URL}/logo.png`;

export interface RouteSEOData {
  title: string;
  description: string;
  canonicalUrl?: string;
  robots: string;
  ogType: string;
  ogUrl?: string;
  ogImage: string;
  ogSiteName: string;
  twitterCard: string;
  schema?: unknown;
}

export const homepageSEO = {
  title: 'Hospital Management Software | HealthMed Technologies',
  description:
    'HealthMed offers hospital management software, clinic management software and laboratory management solutions to streamline patient care, billing and healthcare operations. Book a demo.',
  canonicalUrl: `${SITE_URL}/`,
};

export const homepageSchema = [
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': 'https://healthmedtechnologies.com/#organization',
    name: 'HealthMed Technologies India Pvt Ltd',
    url: 'https://healthmedtechnologies.com/',
    logo: 'https://healthmedtechnologies.com/logo.png',
    description:
      'Healthcare software solutions for hospitals, clinics and diagnostic laboratories.',
    sameAs: [
      'https://twitter.com/healthmed_hq',
      'https://facebook.com/healthmed_hq',
      'https://linkedin.com/company/healthmed_hq',
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': 'https://healthmedtechnologies.com/#website',
    name: 'HealthMed Technologies',
    url: 'https://healthmedtechnologies.com/',
    publisher: {
      '@id': 'https://healthmedtechnologies.com/#organization',
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': 'https://healthmedtechnologies.com/#webpage',
    url: 'https://healthmedtechnologies.com/',
    name: 'Hospital Management Software | HealthMed Technologies',
    description:
      'HealthMed offers hospital management software, clinic management software and laboratory management solutions to streamline patient care, billing and healthcare operations. Book a demo.',
    isPartOf: {
      '@id': 'https://healthmedtechnologies.com/#website',
    },
    about: {
      '@id': 'https://healthmedtechnologies.com/#organization',
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': 'https://healthmedtechnologies.com/#software',
    name: 'HealthMed Healthcare Management Software',
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'Hospital Management Software',
    operatingSystem: 'Web-based',
    url: 'https://healthmedtechnologies.com/',
    description:
      'HealthMed offers hospital management software, clinic management software and laboratory management solutions to streamline patient care, billing and healthcare operations.',
    provider: {
      '@id': 'https://healthmedtechnologies.com/#organization',
    },
    featureList: [
      'Patient Management',
      'Appointment Management',
      'Hospital Billing Management',
      'Pharmacy Management',
      'Laboratory Management',
      'Electronic Medical Records',
      'Hospital Reporting and Analytics',
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': 'https://healthmedtechnologies.com/#localbusiness',
    name: 'Healthmed Technologies India Pvt Ltd',
    image: 'https://healthmedtechnologies.com/logo.png',
    telephone: '+91-7550002160',
    priceRange: '$$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '2/741B, Kazura Garden 6th Cross Street',
      addressLocality: 'Neelankarai, Chennai',
      addressRegion: 'Tamil Nadu',
      postalCode: '600115',
      addressCountry: 'IN',
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': 'https://healthmedtechnologies.com/#breadcrumb',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://healthmedtechnologies.com/',
      },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': 'https://healthmedtechnologies.com/#faq',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What is hospital management software?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Hospital management software is a digital platform that helps hospitals manage administrative, clinical and operational activities, including patient registration, appointments, medical records, billing, pharmacy and reporting.',
        },
      },
      {
        '@type': 'Question',
        name: 'Who can use HealthMed healthcare software?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: "HealthMed provides healthcare software solutions for hospitals, clinics, doctors and diagnostic laboratories. The appropriate solution depends on the organisation's operational requirements.",
        },
      },
      {
        '@type': 'Question',
        name: 'Does HealthMed offer cloud-based hospital management software?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'HealthMed offers healthcare management software with the deployment capabilities described in its product documentation. Contact our team to understand the available deployment options.',
        },
      },
      {
        '@type': 'Question',
        name: 'Does HealthMed provide clinic management software?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. HealthMed offers clinic management capabilities to support patient registration, appointments, consultation records, prescriptions and billing.',
        },
      },
      {
        '@type': 'Question',
        name: 'Does HealthMed provide laboratory management software?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. HealthMed provides laboratory management capabilities to help diagnostic centres manage laboratory workflows, test requests and reporting.',
        },
      },
      {
        '@type': 'Question',
        name: 'Does HealthMed support electronic medical records?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. HealthMed provides EMR capabilities to help healthcare professionals maintain and manage digital patient records.',
        },
      },
      {
        '@type': 'Question',
        name: 'Can HealthMed support multiple hospital locations?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'HealthMed supports multi-location management capabilities. Contact our team to discuss the configuration and requirements for your organisation.',
        },
      },
      {
        '@type': 'Question',
        name: 'How can I request a HealthMed software demonstration?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: "You can contact HealthMed through the website's enquiry form or demo request option to schedule a product demonstration.",
        },
      },
    ],
  },
];

export const contactSEO: RouteSEOData = {
  title: 'Contact Us | Healthmed',
  description:
    'Contact Healthmed for healthcare software solutions, support, and healthcare technology consultations.',
  canonicalUrl: `${SITE_URL}/contact`,
  robots: 'index, follow',
  ogType: 'website',
  ogUrl: `${SITE_URL}/contact`,
  ogImage: DEFAULT_SOCIAL_IMAGE,
  ogSiteName: 'HealthMed Technologies',
  twitterCard: 'summary_large_image',
  schema: {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact Us - Healthmed',
    description:
      'Contact Healthmed for healthcare software solutions, support, and healthcare technology consultations.',
    url: `${SITE_URL}/contact`,
    mainEntity: {
      '@type': 'Organization',
      name: 'Healthmed Technologies India Pvt Ltd',
      telephone: '+91 7550002160',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '2/741B, Kazura Garden 6th Cross Street',
        addressLocality: 'Neelankarai, Chennai',
        addressRegion: 'Tamil Nadu',
        postalCode: '600115',
        addressCountry: 'IN',
      },
    },
  },
};

export const insightsSEO: RouteSEOData = {
  title: 'Healthcare Insights & Industry Updates | Healthmed',
  description:
    'Explore healthcare technology insights, operational excellence strategies, industry updates, and best practices from Healthmed.',
  canonicalUrl: `${SITE_URL}/insights`,
  robots: 'index, follow',
  ogType: 'website',
  ogUrl: `${SITE_URL}/insights`,
  ogImage: DEFAULT_SOCIAL_IMAGE,
  ogSiteName: 'HealthMed Technologies',
  twitterCard: 'summary_large_image',
  schema: [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${SITE_URL}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Insights',
          item: `${SITE_URL}/insights`,
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: 'Healthcare Insights & Industry Updates | Healthmed',
      description:
        'Explore healthcare technology insights, operational excellence strategies, industry updates, and best practices from Healthmed.',
      url: `${SITE_URL}/insights`,
      publisher: {
        '@type': 'Organization',
        name: 'Healthmed Technologies India Pvt Ltd',
        logo: {
          '@type': 'ImageObject',
          url: DEFAULT_SOCIAL_IMAGE,
        },
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqData.slice(0, 5).map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    },
  ],
};

export const notFoundSEO: RouteSEOData = {
  title: 'Page Not Found (404) | HealthMed',
  description:
    'The page you requested could not be found. Return to the HealthMed homepage or browse our healthcare platform pages.',
  robots: 'noindex, follow',
  ogType: 'website',
  ogImage: DEFAULT_SOCIAL_IMAGE,
  ogSiteName: 'HealthMed Technologies',
  twitterCard: 'summary_large_image',
};

const MONTHS: Record<string, string> = {
  jan: '01',
  january: '01',
  feb: '02',
  february: '02',
  mar: '03',
  march: '03',
  apr: '04',
  april: '04',
  may: '05',
  jun: '06',
  june: '06',
  jul: '07',
  july: '07',
  aug: '08',
  august: '08',
  sep: '09',
  september: '09',
  oct: '10',
  october: '10',
  nov: '11',
  november: '11',
  dec: '12',
  december: '12',
};

/**
 * Formats display dates from src/data/blogs.ts (e.g., "June 12, 2026" or "Jun 9, 2026")
 * into ISO-8601 calendar dates without inventing times of day.
 */
export function formatBlogDateToISO(displayDate: string): string | undefined {
  const match = displayDate
    .trim()
    .match(/^([A-Za-z]+)\s+(\d{1,2}),\s*(\d{4})$/);
  if (!match) return undefined;
  const month = MONTHS[match[1].toLowerCase()];
  if (!month) return undefined;
  const day = match[2].padStart(2, '0');
  const year = match[3];
  return `${year}-${month}-${day}`;
}

export function getBlogArticleSEO(post: Blog): RouteSEOData {
  const canonicalUrl = `${SITE_URL}/insights/${post.slug}`;
  const publishedDate = formatBlogDateToISO(post.date);

  return {
    title: `${post.title} | Healthmed`,
    description: post.description,
    canonicalUrl,
    robots: 'index, follow',
    ogType: 'article',
    ogUrl: canonicalUrl,
    ogImage: post.imageUrl,
    ogSiteName: 'HealthMed Technologies',
    twitterCard: 'summary_large_image',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${SITE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Insights',
            item: `${SITE_URL}/insights`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: post.title,
            item: canonicalUrl,
          },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': canonicalUrl,
        },
        headline: post.title,
        description: post.description,
        image: [post.imageUrl],
        ...(publishedDate ? { datePublished: publishedDate } : {}),
        author: {
          '@type': 'Person',
          name: post.author,
          jobTitle: post.authorRole,
        },
        publisher: {
          '@type': 'Organization',
          name: 'Healthmed Technologies India Pvt Ltd',
          logo: {
            '@type': 'ImageObject',
            url: DEFAULT_SOCIAL_IMAGE,
          },
        },
      },
    ],
  };
}
