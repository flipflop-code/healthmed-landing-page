/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import FAQComponent from '../../components/common/FAQ';

export default function FAQ() {
  const faqs = [
    {
      question: 'What is hospital management software?',
      answer:
        'Hospital management software is a digital platform that helps hospitals manage administrative, clinical and operational activities, including patient registration, appointments, medical records, billing, pharmacy and reporting.',
    },
    {
      question: 'Who can use HealthMed healthcare software?',
      answer:
        "HealthMed provides healthcare software solutions for hospitals, clinics, doctors and diagnostic laboratories. The appropriate solution depends on the organisation's operational requirements.",
    },
    {
      question: 'Does HealthMed offer cloud-based hospital management software?',
      answer:
        'HealthMed offers healthcare management software with the deployment capabilities described in its product documentation. Contact our team to understand the available deployment options.',
    },
    {
      question: 'Does HealthMed provide clinic management software?',
      answer:
        'Yes. HealthMed offers clinic management capabilities to support patient registration, appointments, consultation records, prescriptions and billing.',
    },
    {
      question: 'Does HealthMed provide laboratory management software?',
      answer:
        'Yes. HealthMed provides laboratory management capabilities to help diagnostic centres manage laboratory workflows, test requests and reporting.',
    },
    {
      question: 'Does HealthMed support electronic medical records?',
      answer:
        'Yes. HealthMed provides EMR capabilities to help healthcare professionals maintain and manage digital patient records.',
    },
    {
      question: 'Can HealthMed support multiple hospital locations?',
      answer:
        'HealthMed supports multi-location management capabilities. Contact our team to discuss the configuration and requirements for your organisation.',
    },
    {
      question: 'How can I request a HealthMed software demonstration?',
      answer:
        "You can contact HealthMed through the website's enquiry form or demo request option to schedule a product demonstration.",
    },
  ];

  return (
    <FAQComponent
      badge="FAQ"
      title="Frequently Asked Questions About HealthMed Software"
      items={faqs}
      questionAs="h3"
      alwaysRenderAnswers
    />
  );
}

