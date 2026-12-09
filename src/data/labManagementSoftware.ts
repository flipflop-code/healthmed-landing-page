/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FAQItem } from './faq';

export const LAB_MANAGEMENT_ROUTE = '/lab-management-software';
export const LAB_MANAGEMENT_CANONICAL_URL =
  'https://healthmedtechnologies.com/lab-management-software';
export const WHATSAPP_CHAT_URL = 'https://wa.me/917550002160';

export type LabSolutionIconName =
  | 'user-plus'
  | 'qr-code'
  | 'flask-conical'
  | 'file-text'
  | 'file-check'
  | 'receipt'
  | 'package'
  | 'shield-check'
  | 'hospital'
  | 'bar-chart-3';

export interface LabSolutionItem {
  id: string;
  number: string;
  title: string;
  description: string;
  iconName: LabSolutionIconName;
}

export type LabBenefitIconName =
  | 'workflow'
  | 'qr-code'
  | 'zap'
  | 'layers'
  | 'package'
  | 'trending-up';

export interface LabBenefitItem {
  id: string;
  title: string;
  description: string;
  iconName: LabBenefitIconName;
}

export type LabFacilityIconName =
  | 'microscope'
  | 'test-tubes'
  | 'stethoscope'
  | 'building-2'
  | 'hospital'
  | 'network';

export interface LabFacilityItem {
  id: string;
  name: string;
  iconName: LabFacilityIconName;
}

export const labManagementSEO = {
  title: 'Lab Management Software for Diagnostic Labs | HealthMed',
  description:
    'Simplify laboratory operations with Lab Management Software. Manage sample tracking, diagnostic tests, reports, billing and inventory. Book a demo.',
  canonicalUrl: LAB_MANAGEMENT_CANONICAL_URL,
  keywords:
    'Lab Management Software, Laboratory Management System, Laboratory Information Management System (LIMS)',
};

export const labManagementHero = {
  badge: 'Lab Management Software',
  headingPrefix: 'Lab Management Software',
  headingAccent: 'to Streamline Laboratory Operations',
  tagline:
    'Simplify Lab Operations. Improve Workflow Efficiency. Deliver Reports Faster.',
  paragraphs: [
    'Manage your diagnostic laboratory operations efficiently with our comprehensive Lab Management Software, designed to simplify sample management, test processing, laboratory reporting and billing.',
    'Our integrated Laboratory Management System helps diagnostic centres and pathology laboratories digitise their daily operations, improve workflow coordination and manage laboratory information through a centralised platform.',
    'From patient registration and test booking to sample collection, processing and report generation, our Laboratory Information Management System (LIMS) capabilities help laboratories manage their diagnostic workflows more efficiently.',
  ],
  ctas: {
    demoLabel: 'Request a Free Demo',
    demoHref: '/contact?inquiry=demo&product=lab',
    chatLabel: 'Chat with Us',
    chatHref: WHATSAPP_CHAT_URL,
    contactLabel: 'Contact us',
    contactHref: '/contact',
  },
};

export const labSolutionsSection = {
  badge: 'Platform Capabilities',
  heading: 'Complete Laboratory Management Solutions',
  subtitle:
    'Manage patient registration, sample tracking, testing, reporting, billing and inventory through one centralised laboratory platform.',
  items: [
    {
      id: 'patient-registration-booking',
      number: '01',
      title: 'Patient Registration and Test Booking',
      description:
        'Register patients, maintain patient profiles and manage diagnostic test bookings. Access relevant patient information throughout the testing process.',
      iconName: 'user-plus',
    },
    {
      id: 'sample-collection-tracking',
      number: '02',
      title: 'Sample Collection and Tracking',
      description:
        'Record sample collection details and monitor sample status across different stages of laboratory processing. Improve traceability and workflow visibility.',
      iconName: 'qr-code',
    },
    {
      id: 'test-investigation-management',
      number: '03',
      title: 'Test and Investigation Management',
      description:
        'Manage diagnostic tests, test profiles, investigation parameters and laboratory workflows through a centralised system.',
      iconName: 'flask-conical',
    },
    {
      id: 'laboratory-report-management',
      number: '04',
      title: 'Laboratory Report Management',
      description:
        'Generate, maintain and manage diagnostic reports. Provide access to authorised users and streamline the report delivery process.',
      iconName: 'file-text',
    },
    {
      id: 'automated-report-generation',
      number: '05',
      title: 'Automated Report Generation',
      description:
        'Use configured report formats and test parameters to simplify report preparation and reduce repetitive manual work.',
      iconName: 'file-check',
    },
    {
      id: 'billing-payment-management',
      number: '06',
      title: 'Billing and Payment Management',
      description:
        'Manage test charges, invoices, payments and billing records for individual patients and corporate customers.',
      iconName: 'receipt',
    },
    {
      id: 'laboratory-inventory-management',
      number: '07',
      title: 'Laboratory Inventory Management',
      description:
        'Track reagents, consumables and other laboratory supplies. Monitor stock levels and support timely replenishment.',
      iconName: 'package',
    },
    {
      id: 'quality-control-management',
      number: '08',
      title: 'Quality Control Management',
      description:
        'Support laboratory quality workflows through appropriate documentation, quality control records and monitoring capabilities, where available.',
      iconName: 'shield-check',
    },
    {
      id: 'doctor-hospital-integration',
      number: '09',
      title: 'Doctor and Hospital Integration',
      description:
        'Connect laboratory workflows with hospitals, clinics and healthcare professionals to streamline diagnostic requests and report sharing, subject to supported integrations.',
      iconName: 'hospital',
    },
    {
      id: 'laboratory-reports-analytics',
      number: '10',
      title: 'Laboratory Reports and Analytics',
      description:
        'Monitor test volumes, revenue, sample processing status and other laboratory performance indicators through operational reports.',
      iconName: 'bar-chart-3',
    },
  ] as LabSolutionItem[],
};

export const labBenefitsSection = {
  badge: 'Benefits',
  heading: 'Why Choose Our Lab Management Software?',
  subtitle:
    'Structured digital workflows for diagnostic centres and pathology laboratories to coordinate samples, inventory and reporting.',
  items: [
    {
      id: 'streamlined-lab-workflows',
      title: 'Streamlined Laboratory Workflows',
      description:
        'Digitise laboratory activities and reduce dependency on manual registers and disconnected processes.',
      iconName: 'workflow',
    },
    {
      id: 'improved-sample-tracking',
      title: 'Improved Sample Tracking',
      description:
        'Maintain visibility into sample status and processing stages to improve operational coordination.',
      iconName: 'qr-code',
    },
    {
      id: 'faster-report-management',
      title: 'Faster Report Management',
      description:
        'Simplify report preparation, verification and delivery through structured digital workflows.',
      iconName: 'zap',
    },
    {
      id: 'centralised-lab-information',
      title: 'Centralised Laboratory Information',
      description:
        'Manage patient, test, sample and report information through a unified platform.',
      iconName: 'layers',
    },
    {
      id: 'better-inventory-visibility',
      title: 'Better Inventory Visibility',
      description:
        'Monitor laboratory consumables and reagent stocks to support efficient resource planning.',
      iconName: 'package',
    },
    {
      id: 'improved-operational-reporting',
      title: 'Improved Operational Reporting',
      description:
        'Access useful operational data to understand laboratory performance and identify opportunities for improvement.',
      iconName: 'trending-up',
    },
  ] as LabBenefitItem[],
};

export const labFacilitiesSection = {
  badge: 'Laboratory Types',
  heading: 'Designed for Different Laboratory Requirements',
  subtitle: 'Our Laboratory Management System can support:',
  items: [
    {
      id: 'diagnostic-laboratories',
      name: 'Diagnostic laboratories',
      iconName: 'microscope',
    },
    {
      id: 'pathology-laboratories',
      name: 'Pathology laboratories',
      iconName: 'test-tubes',
    },
    {
      id: 'clinical-laboratories',
      name: 'Clinical laboratories',
      iconName: 'stethoscope',
    },
    {
      id: 'independent-diagnostic-centres',
      name: 'Independent diagnostic centres',
      iconName: 'building-2',
    },
    {
      id: 'hospital-based-laboratories',
      name: 'Hospital-based laboratories',
      iconName: 'hospital',
    },
    {
      id: 'multi-location-lab-networks',
      name: 'Multi-location diagnostic laboratory networks',
      iconName: 'network',
    },
  ] as LabFacilityItem[],
};

export const labManagementFAQs: FAQItem[] = [
  {
    question: 'What is Lab Management Software?',
    answer:
      'Lab Management Software is a digital solution that helps laboratories manage patient registration, test booking, sample tracking, test processing, report generation, billing and other laboratory operations.',
  },
  {
    question: 'What is a Laboratory Management System?',
    answer:
      'A Laboratory Management System is a platform that centralises laboratory processes and information, helping laboratories coordinate testing activities and manage diagnostic workflows.',
  },
  {
    question: 'What is the difference between LIS and LIMS?',
    answer:
      'A Laboratory Information System (LIS) typically focuses on clinical laboratory workflows, including patient samples, diagnostic tests and results. A Laboratory Information Management System (LIMS) is commonly associated with sample-centric workflows, specimen tracking and laboratory process management. Their functionality can overlap.',
  },
  {
    question: 'Can Lab Management Software track samples?',
    answer:
      "Yes. Sample tracking functionality can record sample collection, identification, processing stages and status updates, depending on the software's capabilities.",
  },
  {
    question: 'Can laboratory software integrate with hospital management software?',
    answer:
      'Yes. Supported integrations can connect laboratory systems with hospital platforms, allowing diagnostic orders and reports to flow between authorised systems.',
  },
  {
    question: 'Can the system manage laboratory billing and reports?',
    answer:
      'Laboratory management platforms can include billing, invoice management and diagnostic report generation to simplify laboratory administration.',
  },
];

export const labBottomCTA = {
  heading: 'Digitise Your Laboratory Operations Today',
  paragraphs: [
    'Improve operational visibility, streamline diagnostic workflows and simplify laboratory management with our integrated software solution.',
    'Book a personalised demonstration and discover how our Lab Management Software can support your laboratory.',
  ],
  relatedLinks: [
    {
      label: 'Explore our Hospital Management Software',
      href: '/hospital-management-software',
    },
    {
      label: 'Discover our Clinical Management Software',
      href: '/clinical-management-software',
    },
  ],
};

export const labManagementSchema = [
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
        name: 'Lab Management Software',
        item: LAB_MANAGEMENT_CANONICAL_URL,
      },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'HealthMed Lab Management Software',
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'Lab Management Software',
    operatingSystem: 'Web, Cloud',
    url: LAB_MANAGEMENT_CANONICAL_URL,
    description: labManagementSEO.description,
    provider: {
      '@type': 'Organization',
      name: 'HealthMed Technologies India Pvt Ltd',
      url: 'https://healthmedtechnologies.com/',
    },
    featureList: labSolutionsSection.items.map((item) => item.title),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: labManagementFAQs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  },
];
