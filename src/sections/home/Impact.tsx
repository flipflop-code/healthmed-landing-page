/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  UserPlus,
  FileCheck2,
  Workflow,
  FolderSearch,
  ClipboardCheck,
  Receipt,
} from 'lucide-react';
import { Badge } from '../../components/ui/Badge';
import { Heading } from '../../components/ui/Heading';

export default function Impact() {
  const cards = [
    {
      title: 'Centralised Patient Registration',
      description: 'Maintain structured patient profiles, visit histories and demographics in one place.',
      icon: <UserPlus className="h-6 w-6 text-[var(--color-primary)]" strokeWidth={2} />,
    },
    {
      title: 'Reduced Manual Documentation',
      description: 'Replace fragmented paper workflows with organised digital clinical and administrative records.',
      icon: <FileCheck2 className="h-6 w-6 text-[var(--color-primary)]" strokeWidth={2} />,
    },
    {
      title: 'Departmental Coordination',
      description: 'Connect OPD, IPD, pharmacy, laboratory and billing teams on a shared platform.',
      icon: <Workflow className="h-6 w-6 text-[var(--color-primary)]" strokeWidth={2} />,
    },
    {
      title: 'Structured Medical Record Access',
      description: 'Help authorised clinicians access consultations, prescriptions and histories consistently.',
      icon: <FolderSearch className="h-6 w-6 text-[var(--color-primary)]" strokeWidth={2} />,
    },
    {
      title: 'Streamlined Administrative Work',
      description: 'Simplify appointment scheduling, queue coordination and daily staff operations.',
      icon: <ClipboardCheck className="h-6 w-6 text-[var(--color-primary)]" strokeWidth={2} />,
    },
    {
      title: 'Simplified Billing Workflows',
      description: 'Manage invoicing, payment tracking and financial records with clear visibility.',
      icon: <Receipt className="h-6 w-6 text-[var(--color-primary)]" strokeWidth={2} />,
    },
  ];

  return (
    <section className="bg-white py-12 sm:py-16 md:py-32 border-b border-brand-gray-200" id="impact">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        
        {/* Headings */}
        <div className="text-center max-w-5xl mx-auto mb-10 sm:mb-14 md:mb-20">
          <div className="flex justify-center">
            <Badge variant="dark" id="impact-badge">
              Operational Value
            </Badge>
          </div>
          <Heading level={2} className="text-brand-black mt-4 sm:mt-6" id="impact-heading">
            <span className="italic">Delivering</span> Connected Healthcare Operations
          </Heading>
          <p className="mt-4 sm:mt-6 text-brand-gray-800 brand-text-3xl max-w-4xl mx-auto" id="impact-description">
            HealthMed helps healthcare organisations coordinate clinical, diagnostic, pharmacy and billing workflows through one integrated system.
          </p>
        </div>

        {/* Modular Outcome Panels */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6" id="impact-grid">
          {cards.map((card, i) => (
            <div
              key={i}
              className="bg-brand-gray-50 p-5 sm:p-8 flex flex-col justify-start min-h-[160px] border border-[var(--color-border-subtle)] rounded-[var(--radius-xl)]"
              id={`impact-card-${i}`}
            >
              <div className="w-11 h-11 rounded-[var(--radius-lg)] bg-[var(--color-brand-blue-100)] flex items-center justify-center mb-4">
                {card.icon}
              </div>
              <h3 className="brand-text-3xl-medium text-brand-black mb-2" id={`impact-stat-value-${i}`}>
                {card.title}
              </h3>
              <p className="brand-text-xl text-brand-gray-700">
                {card.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
