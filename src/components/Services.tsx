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
    id: "1",
    slug: "web-development",
    titleKey: "webDevelopment.title",
    descriptionKey: "webDevelopment.description",
    icon: "💻",
    featuresKeys: [
      "webDevelopment.features.responsive",
      "webDevelopment.features.custom",
      "webDevelopment.features.ecommerce",
      "webDevelopment.features.cms"
    ]
  },
  {
    id: "2",
    slug: "mobile-app-development",
    titleKey: "mobileDevelopment.title",
    descriptionKey: "mobileDevelopment.description",
    icon: "📱",
    featuresKeys: [
      "mobileDevelopment.features.ios",
      "mobileDevelopment.features.android",
      "mobileDevelopment.features.reactNative",
      "mobileDevelopment.features.flutter"
    ]
  },
  {
    id: "3",
    slug: "ui-ux-design",
    titleKey: "uiUxDesign.title",
    descriptionKey: "uiUxDesign.description",
    icon: "🎨",
    featuresKeys: [
      "uiUxDesign.features.wireframing",
      "uiUxDesign.features.prototyping",
      "uiUxDesign.features.userResearch",
      "uiUxDesign.features.visualDesign"
    ]
  },
  {
    id: "4",
    slug: "cloud-services",
    titleKey: "cloudServices.title",
    descriptionKey: "cloudServices.description",
    icon: "☁️",
    featuresKeys: [
      "cloudServices.features.aws",
      "cloudServices.features.azure",
      "cloudServices.features.gcp",
      "cloudServices.features.serverless"
    ]
  },
  {
    id: "5",
    slug: "devops",
    titleKey: "devOps.title",
    descriptionKey: "devOps.description",
    icon: "⚙️",
    featuresKeys: [
      "devOps.features.cicd",
      "devOps.features.containerization",
      "devOps.features.infrastructure",
      "devOps.features.monitoring"
    ]
  },
  {
    id: "6",
    slug: "data-analytics",
    titleKey: "dataAnalytics.title",
    descriptionKey: "dataAnalytics.description",
    icon: "📊",
    featuresKeys: [
      "dataAnalytics.features.dataVisualization",
      "dataAnalytics.features.reporting",
      "dataAnalytics.features.bigData",
      "dataAnalytics.features.machineLeaning"
    ]
  },
  {
    id: "7",
    slug: "ecommerce-solutions",
    titleKey: "ecommerce.title",
    descriptionKey: "ecommerce.description",
    icon: "🛒",
    featuresKeys: [
      "ecommerce.features.onlineStore",
      "ecommerce.features.paymentGateway",
      "ecommerce.features.inventory",
      "ecommerce.features.mobileCommerce"
    ]
  },
  {
    id: "8",
    slug: "seo-digital-marketing",
    titleKey: "seoMarketing.title",
    descriptionKey: "seoMarketing.description",
    icon: "📈",
    featuresKeys: [
      "seoMarketing.features.searchOptimization",
      "seoMarketing.features.contentStrategy",
      "seoMarketing.features.analytics",
      "seoMarketing.features.socialMedia"
    ]
  },
  {
    id: "9",
    slug: "content-management-systems",
    titleKey: "cms.title",
    descriptionKey: "cms.description",
    icon: "📝",
    featuresKeys: [
      "cms.features.wordpress",
      "cms.features.customCms",
      "cms.features.ecommerce",
      "cms.features.maintenance"
    ]
  },
  {
    id: "10",
    slug: "it-consulting",
    titleKey: "itConsulting.title",
    descriptionKey: "itConsulting.description",
    icon: "💼",
    featuresKeys: [
      "itConsulting.features.strategy",
      "itConsulting.features.systemAnalysis",
      "itConsulting.features.projectManagement",
      "itConsulting.features.training"
    ]
  },
  {
    id: "11",
    slug: "ai-ml",
    titleKey: "aiMl.title",
    descriptionKey: "aiMl.description",
    icon: "🤖",
    featuresKeys: [
      "aiMl.features.machineLearning",
      "aiMl.features.nlp",
      "aiMl.features.computerVision",
      "aiMl.features.dataScience"
    ]
  },
  {
    id: "12",
    slug: "cybersecurity",
    titleKey: "cybersecurity.title",
    descriptionKey: "cybersecurity.description",
    icon: "🔒",
    featuresKeys: [
      "cybersecurity.features.assessment",
      "cybersecurity.features.protection",
      "cybersecurity.features.monitoring",
      "cybersecurity.features.compliance"
    ]
  },
  {
    id: "13",
    slug: "blockchain-development",
    titleKey: "blockchain.title",
    descriptionKey: "blockchain.description",
    icon: "⛓️",
    featuresKeys: [
      "blockchain.features.smartContracts",
      "blockchain.features.dapps",
      "blockchain.features.tokenization",
      "blockchain.features.web3Integration"
    ]
  },
  {
    id: "14",
    slug: "ar-vr-development",
    titleKey: "arVr.title",
    descriptionKey: "arVr.description",
    icon: "🥽",
    featuresKeys: [
      "arVr.features.augmentedReality",
      "arVr.features.virtualReality",
      "arVr.features.interactiveExperiences",
      "arVr.features.3dModeling"
    ]
  },
  {
    id: "15",
    slug: "iot-solutions",
    titleKey: "iot.title",
    descriptionKey: "iot.description",
    icon: "🔌",
    featuresKeys: [
      "iot.features.deviceManagement",
      "iot.features.sensorIntegration",
      "iot.features.dataCollection",
      "iot.features.remoteMonitoring"
    ]
  },
  {
    id: "16",
    slug: "business-intelligence",
    titleKey: "businessIntelligence.title",
    descriptionKey: "businessIntelligence.description",
    icon: "📊",
    featuresKeys: [
      "businessIntelligence.features.dataWarehouse",
      "businessIntelligence.features.dashboards",
      "businessIntelligence.features.reporting",
      "businessIntelligence.features.dataVisualization"
    ]
  },
  {
    id: "17",
    slug: "enterprise-software",
    titleKey: "enterpriseSoftware.title",
    descriptionKey: "enterpriseSoftware.description",
    icon: "🏢",
    featuresKeys: [
      "enterpriseSoftware.features.customSolutions",
      "enterpriseSoftware.features.systemIntegration",
      "enterpriseSoftware.features.workflowAutomation",
      "enterpriseSoftware.features.legacyModernization"
    ]
  },
  {
    id: "18",
    slug: "quality-assurance",
    titleKey: "qualityAssurance.title",
    descriptionKey: "qualityAssurance.description",
    icon: "✅",
    featuresKeys: [
      "qualityAssurance.features.manualTesting",
      "qualityAssurance.features.automatedTesting",
      "qualityAssurance.features.performanceTesting",
      "qualityAssurance.features.securityTesting"
    ]
  },
  {
    id: "19",
    slug: "staff-augmentation",
    titleKey: "staffAugmentation.title",
    descriptionKey: "staffAugmentation.description",
    icon: "👥",
    featuresKeys: [
      "staffAugmentation.features.dedicatedTeams",
      "staffAugmentation.features.skillGapFilling",
      "staffAugmentation.features.projectScaling",
      "staffAugmentation.features.expertConsulting"
    ]
  },
  {
    id: "20",
    slug: "digital-transformation",
    titleKey: "digitalTransformation.title",
    descriptionKey: "digitalTransformation.description",
    icon: "🔄",
    featuresKeys: [
      "digitalTransformation.features.strategyDevelopment",
      "digitalTransformation.features.processReengineering",
      "digitalTransformation.features.technologyModernization",
      "digitalTransformation.features.changeManagement"
    ]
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
      </section>
    </div>
  );
};

export default Services; 