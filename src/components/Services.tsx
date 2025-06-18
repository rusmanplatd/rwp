import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { ExternalLink } from "lucide-react";

// Define the type for service objects
export interface ServiceItem {
  id: string;
  titleKey: string;
  descriptionKey: string;
  icon: string;
  featuresKeys: string[];
}

// Service data with translation keys
export const services: ServiceItem[] = [
  {
    id: "1",
    titleKey: "services.webDevelopment.title",
    descriptionKey: "services.webDevelopment.description",
    icon: "💻",
    featuresKeys: [
      "services.webDevelopment.features.responsive",
      "services.webDevelopment.features.frontend",
      "services.webDevelopment.features.backend",
      "services.webDevelopment.features.api"
    ]
  },
  {
    id: "2",
    titleKey: "services.mobileDevelopment.title",
    descriptionKey: "services.mobileDevelopment.description",
    icon: "📱",
    featuresKeys: [
      "services.mobileDevelopment.features.ios",
      "services.mobileDevelopment.features.android",
      "services.mobileDevelopment.features.reactNative",
      "services.mobileDevelopment.features.flutter"
    ]
  },
  {
    id: "3",
    titleKey: "services.uiUxDesign.title",
    descriptionKey: "services.uiUxDesign.description",
    icon: "🎨",
    featuresKeys: [
      "services.uiUxDesign.features.wireframing",
      "services.uiUxDesign.features.prototyping",
      "services.uiUxDesign.features.userResearch",
      "services.uiUxDesign.features.visualDesign"
    ]
  },
  {
    id: "4",
    titleKey: "services.cloudServices.title",
    descriptionKey: "services.cloudServices.description",
    icon: "☁️",
    featuresKeys: [
      "services.cloudServices.features.aws",
      "services.cloudServices.features.azure",
      "services.cloudServices.features.gcp",
      "services.cloudServices.features.serverless"
    ]
  },
  {
    id: "5",
    titleKey: "services.devOps.title",
    descriptionKey: "services.devOps.description",
    icon: "⚙️",
    featuresKeys: [
      "services.devOps.features.cicd",
      "services.devOps.features.containerization",
      "services.devOps.features.infrastructure",
      "services.devOps.features.monitoring"
    ]
  },
  {
    id: "6",
    titleKey: "services.dataAnalytics.title",
    descriptionKey: "services.dataAnalytics.description",
    icon: "📊",
    featuresKeys: [
      "services.dataAnalytics.features.dataVisualization",
      "services.dataAnalytics.features.reporting",
      "services.dataAnalytics.features.bigData",
      "services.dataAnalytics.features.machineLeaning"
    ]
  }
];

const Services = () => {
  const { t } = useTranslation();
  
  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      {/* Services Section */}
      <section id="services" className="mb-16 animate-slideUpFadeIn" style={{ animationDelay: "0.4s" }}>
        <h2 className="text-2xl font-bold mb-6">{t("services.title")}</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-8">
          {t("services.description")}
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <Card key={service.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="font-semibold text-lg mb-2">{t(service.titleKey as any)}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">{t(service.descriptionKey as any)}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {service.featuresKeys.map((featureKey, index) => (
                    <Badge key={index} variant="outline">{t(featureKey as any)}</Badge>
                  ))}
                </div>
                <Link 
                  to={`/services/${service.id}`} 
                  className="text-blue-600 dark:text-blue-400 flex items-center text-sm hover:underline"
                >
                  {t("services.learnMore")} <ExternalLink className="ml-1 h-3 w-3" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Services; 