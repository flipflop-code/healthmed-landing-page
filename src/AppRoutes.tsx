/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import WhatsAppFloat from './components/common/WhatsAppFloat';
import ScrollToTop from './components/common/ScrollToTop';

const LazyHome = lazy(() => import('./pages/Home'));
const LazyContact = lazy(() => import('./pages/Contact'));
const LazyInsights = lazy(() => import('./pages/Insights'));
const LazyBlogDetails = lazy(() => import('./pages/BlogDetails'));
const LazyHospitalManagementSoftware = lazy(
  () => import('./pages/HospitalManagementSoftware')
);
const LazyClinicalManagementSoftware = lazy(
  () => import('./pages/ClinicalManagementSoftware')
);
const LazyLabManagementSoftware = lazy(
  () => import('./pages/LabManagementSoftware')
);
const LazyNotFound = lazy(() => import('./pages/NotFound'));

export interface RoutePageMap {
  Home: React.ComponentType;
  Contact: React.ComponentType;
  Insights: React.ComponentType;
  BlogDetails: React.ComponentType;
  HospitalManagementSoftware: React.ComponentType;
  ClinicalManagementSoftware: React.ComponentType;
  LabManagementSoftware: React.ComponentType;
  NotFound: React.ComponentType;
}

interface AppRoutesProps {
  initialPages?: Partial<RoutePageMap>;
}

function RouteLoadingFallback() {
  return (
    <div
      className="min-h-screen bg-[var(--brand-bg-cream)] flex flex-col"
      aria-busy="true"
    >
      <div className="h-16 md:h-20 w-full" />
    </div>
  );
}

export default function AppRoutes({ initialPages }: AppRoutesProps = {}) {
  const HomePage = initialPages?.Home ?? LazyHome;
  const ContactPage = initialPages?.Contact ?? LazyContact;
  const InsightsPage = initialPages?.Insights ?? LazyInsights;
  const BlogDetailsPage = initialPages?.BlogDetails ?? LazyBlogDetails;
  const HospitalManagementSoftwarePage =
    initialPages?.HospitalManagementSoftware ?? LazyHospitalManagementSoftware;
  const ClinicalManagementSoftwarePage =
    initialPages?.ClinicalManagementSoftware ?? LazyClinicalManagementSoftware;
  const LabManagementSoftwarePage =
    initialPages?.LabManagementSoftware ?? LazyLabManagementSoftware;
  const NotFoundPage = initialPages?.NotFound ?? LazyNotFound;

  return (
    <>
      <ScrollToTop />
      <div id="app-root">
        <Suspense fallback={<RouteLoadingFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/insights" element={<InsightsPage />} />
            <Route path="/insights/:slug" element={<BlogDetailsPage />} />
            <Route path="/blog" element={<InsightsPage />} />
            <Route path="/blog/:slug" element={<BlogDetailsPage />} />
            <Route
              path="/hospital-management-software"
              element={<HospitalManagementSoftwarePage />}
            />
            <Route
              path="/clinical-management-software"
              element={<ClinicalManagementSoftwarePage />}
            />
            <Route
              path="/lab-management-software"
              element={<LabManagementSoftwarePage />}
            />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>

        {/* Global floating components */}
        <WhatsAppFloat />
      </div>
    </>
  );
}
