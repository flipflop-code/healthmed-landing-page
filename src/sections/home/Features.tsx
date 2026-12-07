/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Badge } from '../../components/ui/Badge';
import { Heading } from '../../components/ui/Heading';
import { 
  Users, 
  Calendar, 
  Monitor, 
  FileText, 
  FlaskConical, 
  Store,
  BarChart3
} from 'lucide-react';

export default function Features() {
  const items = [
    {
      title: 'Patient Management',
      text: 'Use integrated Patient Management Software to manage patient registration, demographics, medical history and patient information digitally.',
      icon: <Users className="h-6 w-6 text-white" strokeWidth={2.2} />,
      hasBg: true,
    },
    {
      title: 'Appointment Management',
      text: 'Organise appointments, consultation schedules and patient visits.',
      icon: <Calendar className="h-6 w-6 text-white" strokeWidth={2.2} />,
      hasBg: false,
    },
    {
      title: 'Hospital Billing Management',
      text: 'Built-in Hospital Billing Software helps simplify billing workflows, invoicing, payment tracking and financial administration.',
      icon: <FileText className="h-6 w-6 text-white" strokeWidth={2.2} />,
      hasBg: true,
    },
    {
      title: 'Pharmacy Management',
      text: 'Manage medicine inventory, prescriptions, stock and pharmacy operations.',
      icon: <Store className="h-6 w-6 text-white" strokeWidth={2.2} />,
      hasBg: false,
    },
    {
      title: 'Laboratory Management',
      text: 'Coordinate test requests, sample processing and diagnostic reports.',
      icon: <FlaskConical className="h-6 w-6 text-white" strokeWidth={2.2} />,
      hasBg: true,
    },
    {
      title: 'Electronic Medical Records',
      text: 'Maintain structured digital patient records and clinical documentation.',
      icon: <Monitor className="h-6 w-6 text-white" strokeWidth={2.2} />,
      hasBg: false,
    },
    {
      title: 'Hospital Reporting and Analytics',
      text: 'Access operational reports and management insights to support informed decisions.',
      icon: <BarChart3 className="h-6 w-6 text-white" strokeWidth={2.2} />,
      hasBg: true,
      fullSpan: true,
    },
  ];

  return (
    <section className="bg-[var(--color-primary-hover)] text-[var(--color-brand-white)] border-b border-[var(--color-brand-blue-700)] py-12 sm:py-16 md:py-28 overflow-hidden" id="features">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header content and Badges */}
        <div className="text-center max-w-4xl mx-auto mb-10 sm:mb-14 md:mb-20">
          <div className="flex justify-center mb-4 sm:mb-5">
            <Badge variant="glass">
              Key Features
            </Badge>
          </div>
          <Heading level={2} id="features-heading" className="text-white">
            Key Features of HealthMed Healthcare Management Software
          </Heading>
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mx-auto" id="features-grid">
          {items.map((item, idx) => (
            <div
              key={idx}
              className={`p-5 sm:p-[var(--space-lg)] md:p-[var(--space-xl)] min-h-0 sm:min-h-[220px] md:min-h-[240px] backdrop-blur-[12px] flex flex-col justify-start text-left ${
                item.hasBg ? 'bg-white/8' : 'bg-transparent border border-transparent'
              } ${item.fullSpan ? 'md:col-span-2 lg:col-span-3 md:min-h-0' : ''}`}
              id={`feature-card-${idx}`}
            >
              {/* Feature Icon container alignment */}
              <div className="w-10 h-10 sm:w-12 sm:h-12 mb-4 sm:mb-[var(--space-lg)] flex items-center justify-start">
                {item.icon}
              </div>

              {/* Title heading formatted neatly */}
              <h3 className="brand-text-3xl-medium text-[var(--color-brand-white)] mb-[var(--space-sm)]">
                {item.title}
              </h3>

              {/* Description Paragraph with WCAG AA compliant contrast */}
              <p className="brand-text-2xl text-brand-blue-50">
                {item.text}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
