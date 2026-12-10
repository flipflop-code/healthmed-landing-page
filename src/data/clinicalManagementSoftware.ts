/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FAQItem } from './faq';

export const CLINICAL_MANAGEMENT_ROUTE = '/clinical-management-software';
export const CLINICAL_MANAGEMENT_CANONICAL_URL =
  'https://healthmedtechnologies.com/clinical-management-software';
export const WHATSAPP_CHAT_URL = 'https://wa.me/917550002160';

export type CMSCapabilityIconName =
  | 'user-check'
  | 'calendar-clock'
  | 'file-heart'
  | 'file-pen'
  | 'clipboard-list'
  | 'flask-conical'
  | 'heart-pulse'
  | 'stethoscope'
  | 'bar-chart-3';

export interface CMSCapabilityItem {
  id: string;
  number: string;
  title: string;
  description: string;
  iconName: CMSCapabilityIconName;
}

export type CMSBenefitIconName =
  | 'folder-check'
  | 'clock-arrow-down'
  | 'workflow'
  | 'history'
  | 'sliders-horizontal'
  | 'shield-check';

export interface CMSBenefitItem {
  id: string;
  title: string;
  description: string;
  iconName: CMSBenefitIconName;
}

export type CMSFacilityIconName =
  | 'user-round'
  | 'building-2'
  | 'stethoscope'
  | 'heart-handshake'
  | 'briefcase-medical'
  | 'clinic'
  | 'microscope';

export interface CMSFacilityItem {
  id: string;
  name: string;
  iconName: CMSFacilityIconName;
}

export const clinicalManagementSEO = {
  title: 'Clinical Management Software for Clinics | HealthMed',
  description:
    'Manage patient records, consultations, digital prescriptions and clinical workflows with Clinical Management Software. Explore our EMR-enabled solution.',
  canonicalUrl: CLINICAL_MANAGEMENT_CANONICAL_URL,
  keywords:
    'Clinical Management Software, Clinic Management Software, EMR Software for Clinics',
};

export const clinicalManagementHero = {
  badge: 'Clinical Management Software',
  headingPrefix: 'Clinical Management Software',
  headingAccent: 'to Simplify Patient Care and Clinical Workflows',
  tagline:
    'Smarter Clinical Workflows. Better Patient Records. More Efficient Care Delivery.',
  paragraphs: [
    'Simplify your clinical operations with our comprehensive Clinical Management Software, designed to help healthcare professionals manage patient information, consultations, medical records and clinical workflows efficiently.',
    'Our integrated Clinic Management Software helps doctors and healthcare providers manage appointments, patient registration, electronic medical records, prescriptions, diagnosis, treatment plans and follow-up consultations through a centralised platform.',
    'With our EMR Software for Clinics, healthcare professionals can reduce paperwork, improve access to patient information and streamline everyday clinical activities.',
  ],
  ctas: {
    demoLabel: 'Request a Free Demo',
    demoHref: '/contact?inquiry=demo&product=cms',
    chatLabel: 'Chat with Us',
    chatHref: WHATSAPP_CHAT_URL,
    contactLabel: 'Contact us',
    contactHref: '/contact',
  },
};

export const clinicalCapabilitiesSection = {
  badge: 'Integrated Platform',
  heading: 'Manage Your Clinical Operations with One Integrated Platform',
  subtitle:
    'Connect patient registration, consultations, electronic medical records, digital prescriptions and follow-up care in one unified workspace.',
  items: [
    {
      id: 'patient-registration-ehr',
      number: '01',
      title: 'Patient Registration and Electronic Health Records',
      description:
        'Maintain digital patient profiles containing personal information, medical history, allergies, diagnoses, prescriptions and consultation records.',
      iconName: 'user-check',
    },
    {
      id: 'appointment-consultation',
      number: '02',
      title: 'Appointment and Consultation Management',
      description:
        'Manage doctor appointments, consultation schedules and patient visits. Improve coordination between reception teams and medical professionals.',
      iconName: 'calendar-clock',
    },
    {
      id: 'electronic-medical-records',
      number: '03',
      title: 'Electronic Medical Records (EMR)',
      description:
        'Replace paper-based patient records with digital medical documentation. Record clinical observations, diagnoses, treatment details and consultation notes.',
      iconName: 'file-heart',
    },
    {
      id: 'digital-prescription',
      number: '04',
      title: 'Digital Prescription Management',
      description:
        'Create, manage and maintain digital prescriptions. Access previous prescriptions and medication history to support continuity of care.',
      iconName: 'file-pen',
    },
    {
      id: 'clinical-documentation',
      number: '05',
      title: 'Clinical Documentation',
      description:
        'Maintain structured clinical notes, patient assessments, diagnosis details and treatment plans. Use customisable templates to support different medical specialities.',
      iconName: 'clipboard-list',
    },
    {
      id: 'diagnostic-lab-integration',
      number: '06',
      title: 'Diagnostic and Laboratory Integration',
      description:
        'Manage diagnostic test requests and access relevant laboratory reports alongside patient clinical records, where integrations are available.',
      iconName: 'flask-conical',
    },
    {
      id: 'treatment-followup',
      number: '07',
      title: 'Treatment and Follow-up Management',
      description:
        'Document treatment plans and organise follow-up consultations. Help healthcare teams maintain continuity throughout the patient journey.',
      iconName: 'heart-pulse',
    },
    {
      id: 'doctor-staff-management',
      number: '08',
      title: 'Doctor and Staff Management',
      description:
        'Manage doctor profiles, schedules, consultation availability and clinical responsibilities.',
      iconName: 'stethoscope',
    },
    {
      id: 'clinical-reports-analytics',
      number: '09',
      title: 'Clinical Reports and Analytics',
      description:
        'Access patient-related reports and operational information to monitor consultations, patient visits and clinical activities.',
      iconName: 'bar-chart-3',
    },
  ] as CMSCapabilityItem[],
};

export const clinicalBenefitsSection = {
  badge: 'Benefits',
  heading: 'Benefits of Our Clinical Management Software',
  subtitle:
    'Built to support doctors, reception teams and clinics with structured records and smoother everyday coordination.',
  items: [
    {
      id: 'better-patient-info',
      title: 'Better Patient Information Management',
      description:
        'Maintain organised digital patient records and access relevant clinical information when required.',
      iconName: 'folder-check',
    },
    {
      id: 'reduced-admin-work',
      title: 'Reduced Administrative Work',
      description:
        'Minimise manual documentation and repetitive administrative activities, allowing healthcare professionals to focus more on patient care.',
      iconName: 'clock-arrow-down',
    },
    {
      id: 'improved-coordination',
      title: 'Improved Clinical Coordination',
      description:
        'Enable better information flow between doctors, reception teams and other authorised healthcare professionals.',
      iconName: 'workflow',
    },
    {
      id: 'continuity-of-care',
      title: 'Continuity of Care',
      description:
        'Maintain consultation histories, prescriptions and treatment information to support future patient visits.',
      iconName: 'history',
    },
    {
      id: 'speciality-workflows',
      title: 'Speciality-Based Clinical Workflows',
      description:
        'Configure clinical documentation and templates according to the requirements of different medical specialities, where supported.',
      iconName: 'sliders-horizontal',
    },
    {
      id: 'secure-patient-data',
      title: 'Secure Patient Data Management',
      description:
        'Support controlled access to sensitive patient information through appropriate user permissions and security measures.',
      iconName: 'shield-check',
    },
  ] as CMSBenefitItem[],
};

export const clinicalFacilitiesSection = {
  badge: 'Who It Is Built For',
  heading: 'Who Can Benefit from Our Clinical Management Software?',
  subtitle: 'Our solution is designed for:',
  items: [
    {
      id: 'individual-doctors',
      name: 'Individual doctors and practitioners',
      iconName: 'user-round',
    },
    {
      id: 'multi-speciality-clinics',
      name: 'Multi-speciality clinics',
      iconName: 'building-2',
    },
    {
      id: 'general-physician-clinics',
      name: 'General physician clinics',
      iconName: 'stethoscope',
    },
    {
      id: 'speciality-healthcare-centres',
      name: 'Speciality healthcare centres',
      iconName: 'heart-handshake',
    },
    {
      id: 'medical-practices',
      name: 'Medical practices',
      iconName: 'briefcase-medical',
    },
    {
      id: 'polyclinics',
      name: 'Polyclinics',
      iconName: 'clinic',
    },
    {
      id: 'diagnostic-consultation-centres',
      name: 'Diagnostic and consultation centres',
      iconName: 'microscope',
    },
  ] as CMSFacilityItem[],
};

export const clinicalManagementFAQs: FAQItem[] = [
  {
    question: 'What is Clinical Management Software?',
    answer:
      'Clinical Management Software is a digital solution that helps healthcare providers manage patient records, consultations, diagnoses, prescriptions, treatment plans and other clinical workflows.',
  },
  {
    question:
      'What is the difference between Clinical Management Software and Hospital Management Software?',
    answer:
      'Clinical Management Software primarily focuses on patient care, clinical documentation and consultation workflows. Hospital Management Software covers broader hospital operations, including administration, admissions, billing, pharmacy, inventory and other departments.',
  },
  {
    question: 'Does Clinical Management Software support EMR?',
    answer:
      'Yes. Clinical management solutions can include Electronic Medical Records functionality to digitally record and maintain patient medical histories, consultations, diagnoses and prescriptions.',
  },
  {
    question: 'Can doctors manage prescriptions digitally?',
    answer:
      "Digital prescription functionality enables doctors to create, store and access patient prescriptions electronically, depending on the software's capabilities.",
  },
  {
    question: 'Is Clinical Management Software suitable for speciality clinics?',
    answer:
      'Yes. It can support speciality-specific documentation and workflows when the platform provides the required templates and configuration options.',
  },
];

export const clinicalBottomCTA = {
  heading: 'Make Clinical Workflows Simpler and More Efficient',
  paragraphs: [
    'Give your healthcare professionals the tools they need to manage patient information and clinical activities efficiently.',
    'Schedule a personalised demonstration of our Clinical Management Software today.',
  ],
  relatedLinks: [
    {
      label: 'Explore our Hospital Management Software',
      href: '/hospital-management-software',
    },
    {
      label: 'Discover our Lab Management Software',
      href: '/lab-management-software',
    },
  ],
};

export const clinicalManagementSchema = [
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
        name: 'Clinical Management Software',
        item: CLINICAL_MANAGEMENT_CANONICAL_URL,
      },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'HealthMed Clinical Management Software',
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'Clinical Management Software',
    operatingSystem: 'Web, Cloud',
    url: CLINICAL_MANAGEMENT_CANONICAL_URL,
    description: clinicalManagementSEO.description,
    provider: {
      '@type': 'Organization',
      name: 'HealthMed Technologies India Pvt Ltd',
      url: 'https://healthmedtechnologies.com/',
    },
    featureList: clinicalCapabilitiesSection.items.map((item) => item.title),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: clinicalManagementFAQs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  },
];
