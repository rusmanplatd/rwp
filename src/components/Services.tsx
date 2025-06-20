import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { ExternalLink } from "lucide-react";

// Define the type for service objects
export interface ServiceItem {
  id: string;
  slug: string;
  titleKey: string;
  descriptionKey: string;
  icon: string;
  featuresKeys: string[];
}

// Service data with translation keys
export const services: ServiceItem[] = [
  {
    id: "laravel",
    slug: "laravel-development",
    titleKey: "laravel.title",
    descriptionKey: "laravel.description",
    icon: "🚀",
    featuresKeys: [
      "laravel.features.mvc",
      "laravel.features.eloquent",
      "laravel.features.blade",
      "laravel.features.api",
      "laravel.features.security",
    ],
  },
  {
    id: "nodejs",
    slug: "nodejs-development",
    titleKey: "nodejs.title",
    descriptionKey: "nodejs.description",
    icon: "⚡",
    featuresKeys: [
      "nodejs.features.javascript",
      "nodejs.features.typescript",
      "nodejs.features.performance",
      "nodejs.features.ecosystem",
      "nodejs.features.runtimes",
    ],
  },
  {
    id: "golang",
    slug: "golang-development",
    titleKey: "golang.title",
    descriptionKey: "golang.description",
    icon: "🔄",
    featuresKeys: [
      "golang.features.performance",
      "golang.features.concurrency",
      "golang.features.simplicity",
      "golang.features.compilation",
      "golang.features.ecosystem",
    ],
  },
  {
    id: "linux",
    slug: "linux-server-management",
    titleKey: "linux.title",
    descriptionKey: "linux.description",
    icon: "🐧",
    featuresKeys: [
      "linux.features.setup",
      "linux.features.security",
      "linux.features.monitoring",
      "linux.features.optimization",
      "linux.features.maintenance",
    ],
  },
  {
    id: "opensource",
    slug: "opensource-application-management",
    titleKey: "opensource.title",
    descriptionKey: "opensource.description",
    icon: "🔓",
    featuresKeys: [
      "opensource.features.setup",
      "opensource.features.customization",
      "opensource.features.integration",
      "opensource.features.upgrades",
      "opensource.features.support",
    ],
  }
];

const Services = () => {
  const { t } = useTranslation(['services']);
  
  // Use dynamic translation to handle dynamic keys
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const tDynamic = t as any;
  
  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      {/* Services Section */}
      <section id="services" className="mb-16 animate-slideUpFadeIn" style={{ animationDelay: "0.4s" }}>
        <h2 className="text-2xl font-bold mb-6">{t("title")}</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-8">
          {t("description")}
        </p>
        
        {services.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <Card key={service.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="text-4xl mb-4">{service.icon}</div>
                  <h3 className="font-semibold text-lg mb-2">{tDynamic(service.titleKey)}</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">{tDynamic(service.descriptionKey)}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {service.featuresKeys.map((featureKey, index) => (
                      <Badge key={index} variant="outline">{tDynamic(featureKey)}</Badge>
                    ))}
                  </div>
                  <Link 
                    to={`/services/${service.slug}`} 
                    className="text-blue-600 dark:text-blue-400 flex items-center text-sm hover:underline"
                  >
                    {t("learnMore")} <ExternalLink className="ml-1 h-3 w-3" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400">No services available at the moment.</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Services; 