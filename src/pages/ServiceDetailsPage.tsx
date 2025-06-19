import React from "react";
import ServiceDetails from "../components/ServiceDetails";
import { useTranslation } from "react-i18next";

export function ServiceDetailsPage() {
  const { t } = useTranslation();
  
  return (
    <div className="page-container">
      <title>{t('services.detailsPageTitle')}</title>
      <ServiceDetails />
    </div>
  );
}

export default ServiceDetailsPage; 