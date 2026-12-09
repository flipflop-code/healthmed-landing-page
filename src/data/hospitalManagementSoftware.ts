/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FAQItem } from './faq';

export type HMISFacilityIconName =
  | 'hospital'
  | 'building-2'
  | 'heart-pulse'
  | 'bed'
  | 'clock'
  | 'network';

export interface HMISSolutionItem {
  id: string;
  number: string;
  title: string;
  description: string;
  iconName:
    | 'user-plus'
    | 'stethoscope'
    | 'bed-double'
    | 'receipt'
    | 'pill'
    | 'flask'
    | 'package'
    | 'users'
    | 'bar-chart';
}

export type HMISBenefitIconName =
  | 'layers'
  | 'zap'
  | 'heart-handshake'
  | 'eye'
  | 'trending-up'
  | 'workflow';

export interface HMISBenefitItem {
  id: string;
  title: string;
  description: string;
  iconName: HMISBenefitIconName;
}

export interface HMISFacilityItem {
  id: string;
  name: string;
  iconName: HMISFacilityIconName;
}

export const HOSPITAL_MANAGEMENT_ROUTE = '/hospital-management-software';
export const HOSPITAL_MANAGEMENT_CANONICAL_URL =
  'https://healthmedtechnologies.com/hospital-management-software';
export const WHATSAPP_CHAT_URL = 'https://wa.me/917550002160';

export const hospitalManagementSEO = {
  title: 'Hospital Management Software in India | HealthMed',
  description:
    'Simplify hospital operations with cloud-based Hospital Management Software. Manage OPD, IPD, billing, pharmacy, laboratory and more. Request a demo.',
  canonicalUrl: HOSPITAL_MANAGEMENT_CANONICAL_URL,
  keywords:
    'Hospital Management Software, Hospital Management System, Cloud Based Hospital Management Software',
};

export const hospitalManagementHero = {
  badge: 'Hospital Management Software',
  headingPrefix: 'Hospital Management Software',
  headingAccent: 'to Streamline Hospital Operations',
  tagline:
    'Simplify Hospital Operations. Improve Patient Care. Manage Everything in One Place.',
  paragraphs: [
    'Transform the way your hospital operates with our comprehensive Hospital Management Software, designed to streamline administrative, clinical and operational workflows.',
    'Our integrated Hospital Management System (HMIS) helps hospitals manage patient registration, appointments, OPD, IPD, billing, pharmacy, laboratory, inventory and other essential hospital operations through a centralised platform.',
    'Whether you operate a multi-speciality hospital, a single-speciality hospital or a growing healthcare facility in India, our cloud-based Hospital Management Software helps improve operational efficiency, reduce manual work and provide better visibility across departments.',
  ],
  ctas: {
    demoLabel: 'Request a Free Demo',
    demoHref: '/contact?inquiry=demo&product=hmis',
    chatLabel: 'Chat with Us',
    chatHref: WHATSAPP_CHAT_URL,
    contactLabel: 'Contact us',
    contactHref: '/contact',
  },
};

export const hospitalSolutionsSection = {
  badge: 'Platform Modules',
  heading: 'Complete Hospital Management Solutions Under One Platform',
  subtitle:
    "Manage your hospital's daily operations through an integrated digital platform.",
  items: [
    {
      id: 'patient-registration',
      number: '01',
      title: 'Patient Registration and Management',
      description:
        'Simplify patient registration and maintain comprehensive patient profiles, demographic details, medical histories and visit records. Enable authorised staff to access relevant patient information when required.',
      iconName: 'user-plus',
    },
    {
      id: 'opd-management',
      number: '02',
      title: 'OPD Management',
      description:
        'Streamline outpatient department operations with appointment scheduling, doctor allocation, patient queues, consultation records and billing.',
      iconName: 'stethoscope',
    },
    {
      id: 'ipd-admission',
      number: '03',
      title: 'IPD and Admission Management',
      description:
        'Manage inpatient admissions, bed allocation, ward management, transfers, discharge summaries and patient billing through a structured workflow.',
      iconName: 'bed-double',
    },
    {
      id: 'hospital-billing',
      number: '04',
      title: 'Hospital Billing and Financial Management',
      description:
        'Simplify billing processes for consultations, procedures, diagnostics, pharmacy and inpatient services. Improve billing visibility and manage payments efficiently.',
      iconName: 'receipt',
    },
    {
      id: 'pharmacy-management',
      number: '05',
      title: 'Pharmacy Management',
      description:
        'Manage medicine inventory, purchase orders, stock movements, dispensing and expiry tracking. Maintain better control over pharmacy operations.',
      iconName: 'pill',
    },
    {
      id: 'laboratory-management',
      number: '06',
      title: 'Laboratory Management',
      description:
        'Connect laboratory workflows with hospital operations, from diagnostic test requests and sample coordination to report availability and inpatient or outpatient billing.',
      iconName: 'flask',
    },
    {
      id: 'inventory-store',
      number: '07',
      title: 'Inventory and Store Management',
      description:
        'Monitor medical supplies, consumables, equipment and stock levels. Improve inventory visibility and streamline procurement.',
      iconName: 'package',
    },
    {
      id: 'doctor-staff',
      number: '08',
      title: 'Doctor and Staff Management',
      description:
        'Manage doctor schedules, consultation availability, staff information, department assignments and operational responsibilities across clinical and administrative teams.',
      iconName: 'users',
    },
    {
      id: 'reports-analytics',
      number: '09',
      title: 'Reports and Analytics',
      description:
        'Access operational reports and dashboards to monitor patient volumes, revenue, departmental performance and other important hospital metrics.',
      iconName: 'bar-chart',
    },
  ] as HMISSolutionItem[],
};

export const hospitalBenefitsSection = {
  badge: 'Benefits',
  heading: 'Why Choose Our Hospital Management Software?',
  subtitle:
    'Running a hospital involves coordinating multiple departments, people and processes. Our hospital software helps bring these operations together.',
  items: [
    {
      id: 'centralised-operations',
      title: 'Centralised operations',
      description:
        'Manage OPD, IPD, billing, pharmacy, laboratory and store departments through one integrated hospital management system.',
      iconName: 'layers',
    },
    {
      id: 'improved-efficiency',
      title: 'Improved efficiency',
      description:
        'Reduce repetitive paperwork and manual administrative activities across registration desks, wards and billing counters.',
      iconName: 'zap',
    },
    {
      id: 'better-patient-experience',
      title: 'Better patient experience',
      description:
        'Improve patient registration, appointment scheduling, queue management and billing workflows.',
      iconName: 'heart-handshake',
    },
    {
      id: 'operational-visibility',
      title: 'Operational visibility',
      description:
        'Access relevant departmental information and operational reports to support hospital management decisions.',
      iconName: 'eye',
    },
    {
      id: 'scalable-platform',
      title: 'Scalable platform',
      description:
        "Support your hospital's changing operational requirements across single-speciality and multi-speciality healthcare facilities.",
      iconName: 'trending-up',
    },
    {
      id: 'improved-coordination',
      title: 'Improved coordination',
      description:
        'Enable structured information flow between clinical, administrative, pharmacy and laboratory departments.',
      iconName: 'workflow',
    },
  ] as HMISBenefitItem[],
};

export const hospitalFacilitiesSection = {
  badge: 'Healthcare Facilities',
  heading: 'Designed for Different Healthcare Facilities',
  subtitle: 'Our Hospital Management System can support the operational needs of:',
  items: [
    {
      id: 'multi-speciality',
      name: 'Multi-speciality hospitals',
      iconName: 'hospital',
    },
    {
      id: 'general-hospitals',
      name: 'General hospitals',
      iconName: 'building-2',
    },
    {
      id: 'speciality-hospitals',
      name: 'Speciality hospitals',
      iconName: 'heart-pulse',
    },
    {
      id: 'nursing-homes',
      name: 'Nursing homes',
      iconName: 'bed',
    },
    {
      id: 'day-care-hospitals',
      name: 'Day-care hospitals',
      iconName: 'clock',
    },
    {
      id: 'hospital-chains',
      name: 'Healthcare groups and hospital chains',
      iconName: 'network',
    },
  ] as HMISFacilityItem[],
};

export const hospitalManagementFAQs: FAQItem[] = [
  {
    question: 'What is Hospital Management Software?',
    answer:
      'Hospital Management Software is a digital platform that helps hospitals manage administrative, clinical and operational activities, including patient registration, appointments, admissions, billing, pharmacy, laboratory and inventory.',
  },
  {
    question: 'What are the key features of a Hospital Management System?',
    answer:
      'Important features include patient registration, OPD management, IPD management, appointment scheduling, billing, pharmacy management, laboratory integration, inventory management and reporting.',
  },
  {
    question: 'Is cloud-based hospital software suitable for multi-speciality hospitals?',
    answer:
      "Yes. A cloud-based solution can support multiple departments and users, subject to the software's architecture, configuration and access controls.",
  },
  {
    question: 'Can hospital software integrate with laboratory and pharmacy operations?',
    answer:
      'An integrated hospital management platform can connect relevant laboratory and pharmacy workflows, reducing manual coordination between departments.',
  },
  {
    question: 'How can I get a demo of your Hospital Management Software?',
    answer:
      "Contact our team to schedule a product demonstration and understand how the solution can support your hospital's operational requirements.",
  },
];

export const hospitalBottomCTA = {
  heading: 'Digitise Your Hospital Operations Today',
  paragraphs: [
    'Take the next step towards efficient hospital management with an integrated software platform.',
    'Request a personalised demo today and explore how our Hospital Management Software can support your hospital.',
  ],
  relatedLinks: [
    {
      label: 'Explore our Clinical Management Software',
      href: '/clinical-management-software',
    },
    {
      label: 'Discover our Lab Management Software',
      href: '/lab-management-software',
    },
  ],
};

export const hospitalManagementSchema = [
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://healthmedtechnologies.com/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Hospital Management Software',
        item: HOSPITAL_MANAGEMENT_CANONICAL_URL,
      },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'HealthMed Hospital Management Software',
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'Hospital Management Software',
    operatingSystem: 'Web, Cloud',
    url: HOSPITAL_MANAGEMENT_CANONICAL_URL,
    description: hospitalManagementSEO.description,
    provider: {
      '@type': 'Organization',
      name: 'HealthMed Technologies India Pvt Ltd',
      url: 'https://healthmedtechnologies.com/',
    },
    featureList: hospitalSolutionsSection.items.map((item) => item.title),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: hospitalManagementFAQs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  },
];
