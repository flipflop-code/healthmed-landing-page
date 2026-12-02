/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Import generated dashboard mockup images
// @ts-expect-error - image asset type declaration may be missing
import patientCareImg from '../assets/images/tab/clinic-patient-registration.webp';
// @ts-expect-error - image asset type declaration may be missing
import patientCareImg360 from '../assets/images/tab/clinic-patient-registration-360.webp';
// @ts-expect-error - image asset type declaration may be missing
import hospitalOpsImg from '../assets/images/tab/hospital-bed-management.webp';
// @ts-expect-error - image asset type declaration may be missing
import hospitalOpsImg360 from '../assets/images/tab/hospital-bed-management-360.webp';
// @ts-expect-error - image asset type declaration may be missing
import financialMgmtImg from '../assets/images/tab/healthcare-billing-system.webp';
// @ts-expect-error - image asset type declaration may be missing
import financialMgmtImg360 from '../assets/images/tab/healthcare-billing-system-360.webp';
// @ts-expect-error - image asset type declaration may be missing
import platformInsightsImg from '../assets/images/tab/clinical-analytics-dashboard.webp';
// @ts-expect-error - image asset type declaration may be missing
import platformInsightsImg360 from '../assets/images/tab/clinical-analytics-dashboard-360.webp';

export interface ModuleAction {
  label: string;
  href: string;
}

export interface ModuleData {
  id: string;
  tabTitle: string;
  badge: string;
  headingPrefix: string;
  headingItalic: string;
  description: string;
  actions: ModuleAction[];
  image: string;
  imageSmall: string;
  imageAlt: string;
}

export const modulesData: ModuleData[] = [
  {
    id: 'hospital-management',
    tabTitle: 'Hospital Management',
    badge: 'Hospital Management Software (HMIS)',
    headingPrefix: 'Streamline Hospital ',
    headingItalic: 'Operations',
    description:
      'Connect essential hospital departments including patient registration, appointments, electronic medical records, billing, pharmacy, laboratory services and reporting in one unified system.',
    actions: [
      { label: 'Explore Hospital Management Software', href: '/hospital-management-software' },
      { label: 'Book a Free Demo', href: '/contact?inquiry=demo&product=hmis' },
    ],
    image: hospitalOpsImg,
    imageSmall: hospitalOpsImg360,
    imageAlt: 'Hospital management software dashboard',
  },
  {
    id: 'clinic-management',
    tabTitle: 'Clinic Management',
    badge: 'Clinic Management Software',
    headingPrefix: 'Simplify Daily ',
    headingItalic: 'Clinic Workflows',
    description:
      'Manage patient registrations, appointments, consultation records, prescriptions, billing and medical histories so doctors and clinic teams can focus more time on patient care.',
    actions: [
      { label: 'Explore Clinic Management Software', href: '#product-cms' },
      { label: 'Request a Clinic Software Demo', href: '/contact?inquiry=demo&product=cms' },
    ],
    image: patientCareImg,
    imageSmall: patientCareImg360,
    imageAlt: 'Clinic management software dashboard',
  },
  {
    id: 'laboratory-management',
    tabTitle: 'Laboratory Management',
    badge: 'Laboratory Management Software',
    headingPrefix: 'Improve Diagnostic ',
    headingItalic: 'Laboratory Workflows',
    description:
      'Manage laboratory workflows, test requests, sample tracking, test processing, report generation and diagnostic operations through a centralised system.',
    actions: [
      { label: 'Explore Laboratory Management Software', href: '#product-lab' },
      { label: 'Request a Lab Software Demo', href: '/contact?inquiry=demo&product=lab' },
    ],
    image: platformInsightsImg,
    imageSmall: platformInsightsImg360,
    imageAlt: 'Laboratory management software dashboard',
  },
  {
    id: 'emr-records',
    tabTitle: 'EMR & Billing',
    badge: 'EMR/EHR & Billing Software',
    headingPrefix: 'Organised Digital ',
    headingItalic: 'Patient Records & Billing',
    description:
      'Maintain structured patient medical histories, clinical documentation, diagnoses and prescriptions while streamlining invoicing, payment tracking and financial administration.',
    actions: [
      { label: 'Explore EMR/EHR Software', href: '#product-emr' },
      { label: 'Book a Free Demo', href: '/contact?inquiry=demo&product=emr' },
    ],
    image: financialMgmtImg,
    imageSmall: financialMgmtImg360,
    imageAlt: 'Electronic medical records software dashboard',
  },
];
