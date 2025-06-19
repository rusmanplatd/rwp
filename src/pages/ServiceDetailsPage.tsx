import React from "react";
import ServiceDetails from "../components/ServiceDetails";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import { SEO } from "../components/SEO";

export function ServiceDetailsPage() {
  const { t } = useTranslation();
  const { serviceSlug } = useParams<{ serviceSlug: string }>();
  
  return (
    <div className="page-container">
      <SEO 
        title={t('services.detailsPageTitle')}
        description={t('services.detailsDescription', 'Detailed information about this service')}
        canonical={`/services/${serviceSlug}`}
        keywords={['service', serviceSlug || '', 'details']}
      />
      <ServiceDetails />
    </div>
  );
}

export default ServiceDetailsPage; 